#!/usr/bin/env node
/* =====================================================================
   Batch 45 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000 for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch39/batch40.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-btc-taproot-internal-key-tweak",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "How does the Taproot internal key tweak create the output key?",
    "shortQ": "A Taproot output key Q is derived from an internal public key P plus a tweak: Q = P + hash_TapTweak(P_x || merkle_root)·G. If there is no script tree the merkle root is empty, giving a key-path-only output. Spending by the key path requires a Schnorr signature for Q, which proves knowledge of the tweaked secret; wallets must apply the same tweak to spend.",
    "title": "Taproot Output Key: Internal Key Tweak and Merkle Root | AutoCat",
    "desc": "A Taproot output key Q is derived from an internal public key P plus a tweak: Q = P + hash_TapTweak(P_x || merkle_root)·G.",
    "keywords": "crypto btc taproot internal key, bitcoin · taproot, how does the taproot internal key tweak create the output key",
    "lede": "BIP-341 tweaks the internal key so the output key commits to the optional script tree without revealing it until a script path spend.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Taproot output key Q is derived from an internal public key P plus a tweak: Q = P + hash_TapTweak(P_x || merkle_root)·G."
      },
      {
        "b": "Most common cause.",
        "t": "A wallet signs with the untweaked internal key and the signature fails for the output key."
      },
      {
        "b": "The fix.",
        "t": "Use a wallet or library that performs BIP-341 tweaking when creating and signing for the output key."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "BIP-341 tweaks the internal key so the output key commits to the optional script tree without revealing it until a script path spend."
        ],
        "code": {
          "lines": [
            "tweak = tagged_hash(\"TapTweak\", internal_key_x || merkle_root)",
            "Q = P + tweak * G  (x-only 32-byte output key)",
            "",
            "// no scripts -> merkle_root = empty"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A wallet signs with the untweaked internal key and the signature fails for the output key.",
          "The merkle root is included in the tweak for a key-only address and the derived address is wrong.",
          "The internal key is confused with the output key in descriptor exports."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a wallet or library that performs BIP-341 tweaking when creating and signing for the output key.",
          "Verify the derived address against the descriptor's tr() output.",
          "For script trees, include the merkle root in the tweak on both sides."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Taproot internal key tweak create the output key?",
        "a": "A Taproot output key Q is derived from an internal public key P plus a tweak: Q = P + hash_TapTweak(P_x || merkle_root)·G. If there is no script tree the merkle root is empty, giving a key-path-only output. Spending by the key path requires a Schnorr signature for Q, which proves knowledge of the tweaked secret; wallets must apply the same tweak to spend."
      },
      {
        "q": "Can the internal key spend without a script?",
        "a": "Yes, the key path is always available for Q; no script is revealed and the spend looks like any P2TR payment."
      },
      {
        "q": "Why x-only keys?",
        "a": "BIP-340 Schnorr uses 32-byte x-only public keys and BIP-341 uses the same format for output and internal keys."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-txid-vs-wtxid-witness.html",
        "t": "Why is my Bitcoin transaction ID different from the wtxid in the block explorer?",
        "d": "The txid hashes the transaction without its SegWit witness data, while the wtxid hashes the whole transaction including signatures; keeping…"
      },
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      }
    ]
  },
  {
    "slug": "crypto-btc-taproot-key-path-spend-sighash",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "What is the default sighash for a Taproot key path spend?",
    "shortQ": "A Taproot key path spend uses a Schnorr signature and defaults to SIGHASH_DEFAULT (0x00), which behaves like SIGHASH_ALL (signs all inputs and outputs) without an extra byte in the signature. SIGHASH_DEFAULT is only valid in Taproot; other flags (SIGHASH_SINGLE, NONE, ANYONECANPAY) can be combined. The signature commits to the amount and scriptPubKey of every input through the BIP-341 sighash, unlike legacy SegWit v0 rules.",
    "title": "Taproot Key Path Sighash: SIGHASH_DEFAULT (0x00) | AutoCat",
    "desc": "A Taproot key path spend uses a Schnorr signature and defaults to SIGHASH_DEFAULT (0x00), which behaves like SIGHASH_ALL (signs all inputs and outputs) without an extra byte in the signature.",
    "keywords": "crypto btc taproot key path, bitcoin · taproot, what is the default sighash for a taproot key path spend",
    "lede": "BIP-341 defined a new signature hash for Taproot that commits to input amounts and previous outputs, with SIGHASH_DEFAULT as a shorter ALL.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Taproot key path spend uses a Schnorr signature and defaults to SIGHASH_DEFAULT (0x00), which behaves like SIGHASH_ALL (signs all inputs and outputs) without an extra byte in the signature."
      },
      {
        "b": "Most common cause.",
        "t": "A legacy ECDSA signature or DER encoding is placed in the Taproot witness and validation fails."
      },
      {
        "b": "The fix.",
        "t": "Sign Taproot key path spends with Schnorr (BIP-340) and the BIP-341 sighash."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "BIP-341 defined a new signature hash for Taproot that commits to input amounts and previous outputs, with SIGHASH_DEFAULT as a shorter ALL."
        ],
        "code": {
          "lines": [
            "// Taproot sighash flags",
            "0x00 SIGHASH_DEFAULT  (acts like ALL)",
            "0x01 SIGHASH_ALL",
            "0x02 SIGHASH_NONE, 0x03 SIGHASH_SINGLE",
            "0x80 SIGHASH_ANYONECANPAY",
            "",
            "// witness: [schnorr_signature]"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A legacy ECDSA signature or DER encoding is placed in the Taproot witness and validation fails.",
          "The wallet adds a 0x01 byte to a SIGHASH_DEFAULT signature and the signature length is invalid.",
          "SIGHASH_SINGLE is used with output index >= input index and the sighash is invalid."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Sign Taproot key path spends with Schnorr (BIP-340) and the BIP-341 sighash.",
          "Let the wallet choose SIGHASH_DEFAULT for normal payments.",
          "Avoid ANYONECANPAY or SINGLE unless you know the commitment changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the default sighash for a Taproot key path spend?",
        "a": "A Taproot key path spend uses a Schnorr signature and defaults to SIGHASH_DEFAULT (0x00), which behaves like SIGHASH_ALL (signs all inputs and outputs) without an extra byte in the signature. SIGHASH_DEFAULT is only valid in Taproot; other flags (SIGHASH_SINGLE, NONE, ANYONECANPAY) can be combined. The signature commits to the amount and scriptPubKey of every input through the BIP-341 sighash, unlike legacy SegWit v0 rules."
      },
      {
        "q": "Is a Taproot signature 64 or 65 bytes?",
        "a": "64 bytes for SIGHASH_DEFAULT, 65 bytes when an explicit sighash flag is appended."
      },
      {
        "q": "Does Taproot still use DER?",
        "a": "No. BIP-340 Schnorr signatures are fixed-size, not DER, for Taproot outputs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-taproot-script-path-spend.html",
        "t": "What is the difference between a Taproot key-path spend and a script-path spend?",
        "d": "A Taproot key-path spend reveals only one Schnorr signature for the output key and looks like any ordinary payment, while a script-path…"
      },
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      }
    ]
  },
  {
    "slug": "crypto-btc-taproot-bech32m-address-format",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "Why do Taproot addresses start with bc1p and use bech32m?",
    "shortQ": "Taproot addresses are witness version 1 outputs encoded with bech32m (BIP-350), which start with bc1p (the witness version 1 character plus the separator rules). SegWit v0 addresses (bc1q...) use the older bech32. The distinct checksum prevents sending a v1 output to a v0 decoder that might misinterpret the program length, which was the reason for BIP-350.",
    "title": "Taproot Address: bc1p and Bech32m Encoding (BIP-350) | AutoCat",
    "desc": "Taproot addresses are witness version 1 outputs encoded with bech32m (BIP-350), which start with bc1p (the witness version 1 character plus the separator rules).",
    "keywords": "crypto btc taproot bech32m address, bitcoin · taproot, why do taproot addresses start with bc1p and use bech32m",
    "lede": "Bech32m changes the checksum constant for witness versions other than 0, so v0 and v1+ addresses cannot be confused.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Taproot addresses are witness version 1 outputs encoded with bech32m (BIP-350), which start with bc1p (the witness version 1 character plus the separator rules)."
      },
      {
        "b": "Most common cause.",
        "t": "A decoded v0 decoder is used for a v1 address and the checksum fails."
      },
      {
        "b": "The fix.",
        "t": "Use a wallet that supports bech32m for bc1p addresses."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Bech32m changes the checksum constant for witness versions other than 0, so v0 and v1+ addresses cannot be confused."
        ],
        "code": {
          "lines": [
            "// witness v0: bech32  -> bc1q... (P2WPKH 42 chars / P2WSH 62 chars)",
            "// witness v1: bech32m -> bc1p... (P2TR, 62 chars)",
            "",
            "// bech32 vs bech32m differ in the checksum constant (1 vs 0x2bc830a3)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A decoded v0 decoder is used for a v1 address and the checksum fails.",
          "The address type is copied from a legacy 1... or 3... address and the Taproot spend is impossible.",
          "The exchange supports bc1q but not bc1p and the withdrawal is rejected."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a wallet that supports bech32m for bc1p addresses.",
          "Check the destination exchange supports Taproot addresses before withdrawing.",
          "Validate the address with the BIP-350 bech32m spec in your own code."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do Taproot addresses start with bc1p and use bech32m?",
        "a": "Taproot addresses are witness version 1 outputs encoded with bech32m (BIP-350), which start with bc1p (the witness version 1 character plus the separator rules). SegWit v0 addresses (bc1q...) use the older bech32. The distinct checksum prevents sending a v1 output to a v0 decoder that might misinterpret the program length, which was the reason for BIP-350."
      },
      {
        "q": "Can Taproot funds be sent to a bc1q address?",
        "a": "No, the address encodes the output type; spending a v1 output needs the Taproot key/script, sending to a v0 address is a different output type."
      },
      {
        "q": "Why did BIP-350 need a new checksum?",
        "a": "Bech32's checksum could accept length-ambiguous programs, so bech32m changes the constant for v1+ encodings."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      },
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      }
    ]
  },
  {
    "slug": "crypto-btc-taproot-control-block-merkle",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "What is in a Taproot control block for a script path spend?",
    "shortQ": "A Taproot script path spend reveals the leaf script and its control block in the witness. The control block is 33 + 32×m bytes: the first byte holds the leaf version (0xc0 for tapscript) in the top 7 bits and the parity bit of the output key in the lowest bit; the next 32 bytes are the internal key, followed by m 32-byte hashes of the sibling nodes up to the merkle root. The verifier recomputes the tweak from this path and checks that it matches the output key.",
    "title": "Taproot Control Block: Leaf Version, Parity and Merkle Path | AutoCat",
    "desc": "A Taproot script path spend reveals the leaf script and its control block in the witness. The control block is 33 + 32×m bytes: the first byte holds the leaf version (0xc0 for tapscript) in the top 7…",
    "keywords": "crypto btc taproot control block, bitcoin · taproot, what is in a taproot control block for a script path spend",
    "lede": "The control block proves the leaf is part of the committed script tree; the parity bit allows reconstructing the full output point from the x-only key.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Taproot script path spend reveals the leaf script and its control block in the witness."
      },
      {
        "b": "Most common cause.",
        "t": "The parity bit is not flipped when the output key corresponds to the odd y-coordinate."
      },
      {
        "b": "The fix.",
        "t": "Use a library's taproot builder to generate the control block."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "The control block proves the leaf is part of the committed script tree; the parity bit allows reconstructing the full output point from the x-only key."
        ],
        "code": {
          "lines": [
            "control_block = [leaf_version | parity_bit] || internal_key(32) || proof_hashes(m*32)",
            "// leaf version 0xc0 = tapscript",
            "// witness: [...script args, script, control_block]",
            "",
            "// control block size: 33 + 32*m"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The parity bit is not flipped when the output key corresponds to the odd y-coordinate.",
          "The merkle proof hashes are in reverse order and the recomputed root is wrong.",
          "The control block's leaf version does not match the script's version."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a library's taproot builder to generate the control block.",
          "Verify the witness control block against the UTXO's scriptPubKey before broadcasting.",
          "Keep the script tree and leaf versions consistent when exporting descriptors."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is in a Taproot control block for a script path spend?",
        "a": "A Taproot script path spend reveals the leaf script and its control block in the witness. The control block is 33 + 32×m bytes: the first byte holds the leaf version (0xc0 for tapscript) in the top 7 bits and the parity bit of the output key in the lowest bit; the next 32 bytes are the internal key, followed by m 32-byte hashes of the sibling nodes up to the merkle root. The verifier recomputes the tweak from this path and checks that it matches the output key."
      },
      {
        "q": "What does the parity bit mean?",
        "a": "It selects the y-coordinate (even/odd) of the output key so the full point can be reconstructed from the x-only key."
      },
      {
        "q": "How many leaves can a tree have?",
        "a": "The merkle path length m reflects the tree depth (up to 128); each extra level adds 32 bytes to the witness."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-txid-vs-wtxid-witness.html",
        "t": "Why is my Bitcoin transaction ID different from the wtxid in the block explorer?",
        "d": "The txid hashes the transaction without its SegWit witness data, while the wtxid hashes the whole transaction including signatures; keeping…"
      },
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      }
    ]
  },
  {
    "slug": "crypto-btc-taproot-annex-field",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "What is the annex in a Taproot witness?",
    "shortQ": "The Taproot annex is an optional element at the end of the witness stack that begins with the byte 0x50. If present, it is not interpreted by the base consensus rules but is committed to in the signature hash, so it can carry extra data for protocols (for example commitments or channel data) without making the spend invalid. An annex can only appear in Taproot spends; wallets that do not expect it must still hash it correctly.",
    "title": "Taproot Annex: Witness Field for Commitments and Extensions | AutoCat",
    "desc": "The Taproot annex is an optional element at the end of the witness stack that begins with the byte 0x50.",
    "keywords": "crypto btc taproot annex field, bitcoin · taproot, what is the annex in a taproot witness",
    "lede": "BIP-341 defines the annex as a witness element starting with 0x50 and folds its hash into the sighash under SIGHASH_DEFAULT and other flags.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Taproot annex is an optional element at the end of the witness stack that begins with the byte 0x50."
      },
      {
        "b": "Most common cause.",
        "t": "Any extra witness data without 0x50 is treated as script arguments and may fail validation."
      },
      {
        "b": "The fix.",
        "t": "Only add an annex with a protocol that defines it (for example Lightning's Taproot channels)."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "BIP-341 defines the annex as a witness element starting with 0x50 and folds its hash into the sighash under SIGHASH_DEFAULT and other flags."
        ],
        "code": {
          "lines": [
            "witness = [signature, annex]",
            "annex[0] == 0x50",
            "// annex is included in the sighash: sha_annex(compact_size(annex) || annex)"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Any extra witness data without 0x50 is treated as script arguments and may fail validation.",
          "The signature is computed without the annex and is invalid when the annex is present.",
          "An annex is used on a legacy or SegWit v0 spend and is not valid there."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Only add an annex with a protocol that defines it (for example Lightning's Taproot channels).",
          "Compute the sighash including the annex hash.",
          "For ordinary spends omit the annex."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the annex in a Taproot witness?",
        "a": "The Taproot annex is an optional element at the end of the witness stack that begins with the byte 0x50. If present, it is not interpreted by the base consensus rules but is committed to in the signature hash, so it can carry extra data for protocols (for example commitments or channel data) without making the spend invalid. An annex can only appear in Taproot spends; wallets that do not expect it must still hash it correctly."
      },
      {
        "q": "Does the annex cost extra fee?",
        "a": "Yes, it is witness data and counts toward weight (with the witness discount)."
      },
      {
        "q": "Can a wallet strip an annex?",
        "a": "Stripping it would change the sighash and invalidate signatures; wallets must preserve it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      },
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?",
        "d": "A multisig PSBT has to be built from the same descriptor, with the same xpubs and derivation paths, as the wallet that holds it; Sparrow…"
      }
    ]
  },
  {
    "slug": "crypto-btc-taproot-sigops-budget",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "How does the Taproot script sigops budget work?",
    "shortQ": "Tapscript validation has a sigops budget rather than a fixed count per block: each script execution gets a budget of 50 + the witness size in bytes (the initial budget includes the witness data), and each signature check costs 50 budget units. Complex scripts with many checks need enough witness bytes or validation fails. This replaces the old per-block sigops limit for Taproot spends and keeps worst-case validation bounded by witness size.",
    "title": "Taproot Script Sigops Budget: Witness-Scaled Validation Limit | AutoCat",
    "desc": "Tapscript validation has a sigops budget rather than a fixed count per block: each script execution gets a budget of 50 + the witness size in bytes (the initial budget includes the witness data), and…",
    "keywords": "crypto btc taproot sigops budget, bitcoin · taproot, how does the taproot script sigops budget work",
    "lede": "BIP-342 replaced the static sigops count for Tapscript with a per-input budget proportional to the witness, so fees paid for witness bytes also pay for signature checks.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Tapscript validation has a sigops budget rather than a fixed count per block: each script execution gets a budget of 50 + the witness size in bytes (the initial budget includes the witness data), and each signature check costs 50 budget units."
      },
      {
        "b": "Most common cause.",
        "t": "A script with many checksigs and small signatures runs out of budget and fails."
      },
      {
        "b": "The fix.",
        "t": "Keep the number of signature checks small per script; split into multiple inputs if needed."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "BIP-342 replaced the static sigops count for Tapscript with a per-input budget proportional to the witness, so fees paid for witness bytes also pay for signature checks."
        ],
        "code": {
          "lines": [
            "budget = 50 + len(witness_serialized_as_in_tx)",
            "each OP_CHECKSIG* -> budget -= 50",
            "// budget < 0 -> validation failure",
            "",
            "// e.g. 1 signature needs witness >= ~50 bytes"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A script with many checksigs and small signatures runs out of budget and fails.",
          "The budget is assumed to equal a legacy sigops limit per block.",
          "The witness size used for the budget is miscounted (missing the script or control block)."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep the number of signature checks small per script; split into multiple inputs if needed.",
          "Account for the script and control block bytes in the witness when estimating budget.",
          "Test complex scripts on signet/testnet before mainnet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Taproot script sigops budget work?",
        "a": "Tapscript validation has a sigops budget rather than a fixed count per block: each script execution gets a budget of 50 + the witness size in bytes (the initial budget includes the witness data), and each signature check costs 50 budget units. Complex scripts with many checks need enough witness bytes or validation fails. This replaces the old per-block sigops limit for Taproot spends and keeps worst-case validation bounded by witness size."
      },
      {
        "q": "Does each OP_CHECKSIG cost 50 budget units?",
        "a": "Yes in Tapscript; a failed verification that is not followed by VERIFY still deducts the budget."
      },
      {
        "q": "Do unused public keys still cost?",
        "a": "A signature check that executes costs budget even if the signature is an empty vector; check the opcode semantics."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-segwit-vs-taproot-address-types.html",
        "t": "Which Bitcoin address type should I use — legacy 1, P2SH 3, SegWit bc1q or Taproot bc1p?",
        "d": "Native SegWit (bc1q...) costs the least for ordinary sends and is accepted almost everywhere, while Taproot (bc1p...) is the newest script…"
      },
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Why does my exchange reject a bc1p Taproot address, and how do I send Bitcoin to it?",
        "d": "A bc1p address is a Taproot (SegWit version 1, bech32m) address, and an exchange that has not enabled Taproot deposits will reject it as an…"
      }
    ]
  },
  {
    "slug": "crypto-btc-taproot-musig2-key-aggregation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "How does MuSig2 aggregate keys for a Taproot multisig?",
    "shortQ": "MuSig2 (BIP-327) lets several signers combine their public keys into one aggregate key that becomes a Taproot internal key, and later produce one Schnorr signature with two rounds of communication (nonce exchange, then partial signatures). On-chain the spend is a key path spend with a single signature, so it looks and costs like a single-sig spend. It requires all signers to be online for the rounds unless a coordinator pre-collects nonces.",
    "title": "MuSig2 on Taproot: Interactive Key Aggregation (BIP-327) | AutoCat",
    "desc": "MuSig2 (BIP-327) lets several signers combine their public keys into one aggregate key that becomes a Taproot internal key, and later produce one Schnorr signature with two rounds of communication…",
    "keywords": "crypto btc taproot musig2 key, bitcoin · taproot, how does musig2 aggregate keys for a taproot multisig",
    "lede": "Key aggregation collapses an n-of-n multisig into one key for privacy and fee savings; the participants run the interactive signing protocol off-chain.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MuSig2 (BIP-327) lets several signers combine their public keys into one aggregate key that becomes a Taproot internal key, and later produce one Schnorr signature with two rounds of communication (nonce exchange, then partial signatures)."
      },
      {
        "b": "Most common cause.",
        "t": "Signers are not online at the same time and the nonce rounds cannot complete."
      },
      {
        "b": "The fix.",
        "t": "Use a battle-tested MuSig2 library (BIP-327 reference implementations) and never reuse nonces."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Key aggregation collapses an n-of-n multisig into one key for privacy and fee savings; the participants run the interactive signing protocol off-chain."
        ],
        "code": {
          "lines": [
            "// round 1: each signer sends public nonce R_i",
            "// round 2: each signer sends partial signature s_i",
            "// aggregate signature s = sum(s_i) for aggregate key Q",
            "",
            "// on-chain: key path spend, 1 schnorr sig"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Signers are not online at the same time and the nonce rounds cannot complete.",
          "Public nonces are reused across sessions and the secret leaks.",
          "The MuSig2 key is expected to support k-of-n; it is n-of-n without scripts."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a battle-tested MuSig2 library (BIP-327 reference implementations) and never reuse nonces.",
          "For k-of-n thresholds combine MuSig2 with a tapscript leaf or use a multisig script.",
          "Coordinate the two rounds securely through authenticated channels."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does MuSig2 aggregate keys for a Taproot multisig?",
        "a": "MuSig2 (BIP-327) lets several signers combine their public keys into one aggregate key that becomes a Taproot internal key, and later produce one Schnorr signature with two rounds of communication (nonce exchange, then partial signatures). On-chain the spend is a key path spend with a single signature, so it looks and costs like a single-sig spend. It requires all signers to be online for the rounds unless a coordinator pre-collects nonces."
      },
      {
        "q": "How does MuSig2 spend on-chain look?",
        "a": "Like a normal single-key Taproot spend: one signature, no script or signer list revealed."
      },
      {
        "q": "Is MuSig2 safe with hardware wallets?",
        "a": "Only if the hardware wallet supports MuSig2 (nonce generation and partial signing); many do not yet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-txid-vs-wtxid-witness.html",
        "t": "Why is my Bitcoin transaction ID different from the wtxid in the block explorer?",
        "d": "The txid hashes the transaction without its SegWit witness data, while the wtxid hashes the whole transaction including signatures; keeping…"
      },
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Why does my exchange reject a bc1p Taproot address, and how do I send Bitcoin to it?",
        "d": "A bc1p address is a Taproot (SegWit version 1, bech32m) address, and an exchange that has not enabled Taproot deposits will reject it as an…"
      }
    ]
  },
  {
    "slug": "crypto-btc-taproot-witness-v1-version-byte",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "How does a Bitcoin node recognize a Taproot output from its scriptPubKey?",
    "shortQ": "A Taproot output's scriptPubKey is OP_1 (0x51) followed by a 32-byte push (0x20) of the x-only output key Q: 51 20 <32 bytes>, 34 bytes total. The witness program version is 1 so the address is bc1p... encoded in bech32m. Nodes treat witness v1 with a 32-byte program as Taproot (BIP-341); other lengths or versions are unknown witness versions or future soft forks.",
    "title": "Taproot scriptPubKey: OP_1 and 32-Byte Program | AutoCat",
    "desc": "A Taproot output's scriptPubKey is OP_1 (0x51) followed by a 32-byte push (0x20) of the x-only output key Q: 51 20 , 34 bytes total. The witness program version is 1 so the address is bc1p...",
    "keywords": "crypto btc taproot witness v1, bitcoin · taproot, how does a bitcoin node recognize a taproot output from its scriptpubkey",
    "lede": "SegWit encodes the witness version as OP_1..OP_16 plus a program length; v1 with a 32-byte program is defined as Taproot by BIP-341.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Taproot output's scriptPubKey is OP_1 (0x51) followed by a 32-byte push (0x20) of the x-only output key Q: 51 20 <32 bytes>, 34 bytes total."
      },
      {
        "b": "Most common cause.",
        "t": "The output key is written as a 33-byte compressed key and the scriptPubKey is invalid for Taproot."
      },
      {
        "b": "The fix.",
        "t": "Derive the scriptPubKey with a library (descriptor tr() or address payload)."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "SegWit encodes the witness version as OP_1..OP_16 plus a program length; v1 with a 32-byte program is defined as Taproot by BIP-341."
        ],
        "code": {
          "lines": [
            "// P2TR scriptPubKey",
            "OP_1 (0x51) OP_PUSHBYTES_32 (0x20) <32-byte x-only output key>",
            "// 34 bytes total",
            "",
            "// P2WPKH: OP_0 0x14 <20 bytes>  (witness v0)"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The output key is written as a 33-byte compressed key and the scriptPubKey is invalid for Taproot.",
          "A v0 address's 20-byte program is treated as a v1 key.",
          "The scriptPubKey version byte is set to OP_0 with a 32-byte program (P2WSH) and it is mistaken for Taproot."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Derive the scriptPubKey with a library (descriptor tr() or address payload).",
          "Check the version byte and program length together.",
          "Decode the address to the witness program before constructing the output."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Bitcoin node recognize a Taproot output from its scriptPubKey?",
        "a": "A Taproot output's scriptPubKey is OP_1 (0x51) followed by a 32-byte push (0x20) of the x-only output key Q: 51 20 <32 bytes>, 34 bytes total. The witness program version is 1 so the address is bc1p... encoded in bech32m. Nodes treat witness v1 with a 32-byte program as Taproot (BIP-341); other lengths or versions are unknown witness versions or future soft forks."
      },
      {
        "q": "What is a witness program?",
        "a": "The payload after the version opcode in a SegWit scriptPubKey; v0 uses 20 or 32 bytes, v1 32 bytes for Taproot."
      },
      {
        "q": "Can a P2WSH also be 32 bytes?",
        "a": "Yes: v0 with 32 bytes is P2WSH, different from v1 with 32 bytes (Taproot); the version opcode tells them apart."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      },
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Why does my exchange reject a bc1p Taproot address, and how do I send Bitcoin to it?",
        "d": "A bc1p address is a Taproot (SegWit version 1, bech32m) address, and an exchange that has not enabled Taproot deposits will reject it as an…"
      }
    ]
  },
  {
    "slug": "crypto-btc-segwit-p2wpkh-vs-p2sh-p2wpkh",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "What is the difference between P2WPKH and P2SH-P2WPKH addresses?",
    "shortQ": "Native SegWit P2WPKH addresses start with bc1q and pay directly to a witness v0 program (OP_0 + 20-byte key hash), with the lowest fees. Wrapped SegWit P2SH-P2WPKH addresses start with 3 and pay to a P2SH script whose redeemScript is the witness program; they were a compatibility bridge for old wallets and cost a bit more in fees because the redeemScript appears in the input. Both spend via a witness.",
    "title": "P2WPKH vs P2SH-P2WPKH: Native SegWit vs Wrapped SegWit | AutoCat",
    "desc": "Native SegWit P2WPKH addresses start with bc1q and pay directly to a witness v0 program (OP_0 + 20-byte key hash), with the lowest fees.",
    "keywords": "crypto btc segwit p2wpkh vs, bitcoin · taproot, what is the difference between p2wpkh and p2sh-p2wpkh addresses",
    "lede": "P2SH-wrapped SegWit puts the witness program inside a P2SH redemption, so legacy wallets that do not understand bech32 can still receive to a 3-address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Native SegWit P2WPKH addresses start with bc1q and pay directly to a witness v0 program (OP_0 + 20-byte key hash), with the lowest fees."
      },
      {
        "b": "Most common cause.",
        "t": "A 3-address is assumed to be legacy P2SH multisig; it may be wrapped SegWit."
      },
      {
        "b": "The fix.",
        "t": "Prefer native bc1q (P2WPKH) when the recipient supports it for cheaper fees."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "P2SH-wrapped SegWit puts the witness program inside a P2SH redemption, so legacy wallets that do not understand bech32 can still receive to a 3-address."
        ],
        "code": {
          "lines": [
            "// P2WPKH: scriptPubKey = OP_0 0x14 <20-byte hash160(pubkey)>",
            "address bc1q...",
            "// P2SH-P2WPKH: scriptPubKey = OP_HASH160 <hash160(redeemScript)> OP_EQUAL",
            "redeemScript = OP_0 0x14 <20-byte hash>",
            "address 3..."
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A 3-address is assumed to be legacy P2SH multisig; it may be wrapped SegWit.",
          "Fees are estimated as native SegWit for a wrapped input and are slightly low.",
          "Sending from bc1q to an old wallet that cannot decode bech32."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Prefer native bc1q (P2WPKH) when the recipient supports it for cheaper fees.",
          "Use wrapped P2SH for compatibility with older wallets or exchanges.",
          "Estimate the input weight including the redeemScript for wrapped spends."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between P2WPKH and P2SH-P2WPKH addresses?",
        "a": "Native SegWit P2WPKH addresses start with bc1q and pay directly to a witness v0 program (OP_0 + 20-byte key hash), with the lowest fees. Wrapped SegWit P2SH-P2WPKH addresses start with 3 and pay to a P2SH script whose redeemScript is the witness program; they were a compatibility bridge for old wallets and cost a bit more in fees because the redeemScript appears in the input. Both spend via a witness."
      },
      {
        "q": "Are wrapped SegWit fees much higher?",
        "a": "Slightly: the redeemScript adds bytes to each input's witness, so the transaction is a bit heavier."
      },
      {
        "q": "Can I convert between them?",
        "a": "You can send funds from one to the other like any payment; the address types are different output scripts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Why does my exchange reject a bc1p Taproot address, and how do I send Bitcoin to it?",
        "d": "A bc1p address is a Taproot (SegWit version 1, bech32m) address, and an exchange that has not enabled Taproot deposits will reject it as an…"
      },
      {
        "h": "/qa/crypto-btc-segwit-vs-taproot-address-types.html",
        "t": "Which Bitcoin address type should I use — legacy 1, P2SH 3, SegWit bc1q or Taproot bc1p?",
        "d": "Native SegWit (bc1q...) costs the least for ordinary sends and is accepted almost everywhere, while Taproot (bc1p...) is the newest script…"
      }
    ]
  },
  {
    "slug": "crypto-btc-segwit-p2wsh-script-hash",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "How does P2WSH commit to a witness script?",
    "shortQ": "P2WSH pays to the SHA-256 hash of a witness script (32 bytes, OP_0 0x20 <hash>). To spend, the witness supplies the script and its inputs; the node verifies that sha256(script) equals the program and then runs the script. P2WSH supports any script (multisig, timelocks, HTLCs) and, unlike P2SH, uses SHA-256 and has no P2SH-style push-size limit, with a 10,000-byte standard script size cap.",
    "title": "P2WSH: SHA-256 Witness Script Hash and Witness Stack | AutoCat",
    "desc": "P2WSH pays to the SHA-256 hash of a witness script (32 bytes, OP_0 0x20 ). To spend, the witness supplies the script and its inputs; the node verifies that sha256(script) equals the program and then…",
    "keywords": "crypto btc segwit p2wsh script, bitcoin · taproot, how does p2wsh commit to a witness script",
    "lede": "The witness program is a sha256 commitment to the script; the spending witness reveals the script so it can be hashed and executed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "P2WSH pays to the SHA-256 hash of a witness script (32 bytes, OP_0 0x20 <hash>)."
      },
      {
        "b": "Most common cause.",
        "t": "The witness supplies the wrong script or input order and the hash check fails."
      },
      {
        "b": "The fix.",
        "t": "Compute sha256 of the exact witness script bytes for the address."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "The witness program is a sha256 commitment to the script; the spending witness reveals the script so it can be hashed and executed."
        ],
        "code": {
          "lines": [
            "// P2WSH scriptPubKey: OP_0 0x20 sha256(witnessScript)",
            "// witness: [script inputs..., witnessScript]",
            "// verify sha256(witnessScript) == program, then execute"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The witness supplies the wrong script or input order and the hash check fails.",
          "The script is expected to be hashed with HASH160 (that is P2SH).",
          "A 10,000-byte standardness cap is exceeded by a large script."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute sha256 of the exact witness script bytes for the address.",
          "Test the full witness stack (script and arguments) in a simulator before broadcasting.",
          "Keep scripts under the standard size or use Taproot for large scripts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does P2WSH commit to a witness script?",
        "a": "P2WSH pays to the SHA-256 hash of a witness script (32 bytes, OP_0 0x20 <hash>). To spend, the witness supplies the script and its inputs; the node verifies that sha256(script) equals the program and then runs the script. P2WSH supports any script (multisig, timelocks, HTLCs) and, unlike P2SH, uses SHA-256 and has no P2SH-style push-size limit, with a 10,000-byte standard script size cap."
      },
      {
        "q": "Does P2WSH use SHA-256?",
        "a": "Yes. P2SH uses HASH160; P2WSH uses a 32-byte SHA-256 of the witness script."
      },
      {
        "q": "What scripts can P2WSH hold?",
        "a": "Any valid Bitcoin Script, including multisig, CLTV/CSV timelocks and HTLCs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      },
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Why does my exchange reject a bc1p Taproot address, and how do I send Bitcoin to it?",
        "d": "A bc1p address is a Taproot (SegWit version 1, bech32m) address, and an exchange that has not enabled Taproot deposits will reject it as an…"
      }
    ]
  },
  {
    "slug": "crypto-btc-segwit-witness-discount-formula",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "How is SegWit witness discount calculated in transaction weight?",
    "shortQ": "Transaction weight = 3 × base size + total size, so non-witness bytes weigh 4 units per byte while witness bytes weigh 1 unit (a 75% discount). Virtual size (vsize) = ceil(weight / 4) and fees are usually quoted in sat/vB. For example a native P2WPKH input has a base size of 41 bytes (164 WU) and a witness of about 108 bytes, so its total input weight is around 272 WU (68 vB) versus 148 vB for a legacy P2PKH input.",
    "title": "SegWit Weight: Base x3 + Total, Witness Counts 1/4 | AutoCat",
    "desc": "Transaction weight = 3 × base size + total size, so non-witness bytes weigh 4 units per byte while witness bytes weigh 1 unit (a 75% discount).",
    "keywords": "crypto btc segwit witness discount, bitcoin · taproot, how is segwit witness discount calculated in transaction weight",
    "lede": "SegWit reweights transaction data so witness data costs less, lowering fees for inputs that use signatures in the witness.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Transaction weight = 3 × base size + total size, so non-witness bytes weigh 4 units per byte while witness bytes weigh 1 unit (a 75% discount)."
      },
      {
        "b": "Most common cause.",
        "t": "Witness bytes are counted at the same weight as base bytes and the fee is overestimated."
      },
      {
        "b": "The fix.",
        "t": "Compute vsize from weight (base × 3 + total) divided by 4, rounded up."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "SegWit reweights transaction data so witness data costs less, lowering fees for inputs that use signatures in the witness."
        ],
        "code": {
          "lines": [
            "weight = base_size * 3 + total_size",
            "vsize = ceil(weight / 4)",
            "// base bytes weigh 4 WU, witness bytes 1 WU",
            "",
            "// fee = vsize * fee_rate (sat/vB)"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Witness bytes are counted at the same weight as base bytes and the fee is overestimated.",
          "vsize is rounded down instead of up and the fee rate is slightly low.",
          "Weight is confused with the raw byte size in fee estimation."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compute vsize from weight (base × 3 + total) divided by 4, rounded up.",
          "Price transactions at sat/vB times vsize.",
          "Use a wallet/library that computes weight for your input types."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is SegWit witness discount calculated in transaction weight?",
        "a": "Transaction weight = 3 × base size + total size, so non-witness bytes weigh 4 units per byte while witness bytes weigh 1 unit (a 75% discount). Virtual size (vsize) = ceil(weight / 4) and fees are usually quoted in sat/vB. For example a native P2WPKH input has a base size of 41 bytes (164 WU) and a witness of about 108 bytes, so its total input weight is around 272 WU (68 vB) versus 148 vB for a legacy P2PKH input."
      },
      {
        "q": "What is a weight unit?",
        "a": "1/4 of a virtual byte; a standard transaction is limited to 400,000 WU (100,000 vB)."
      },
      {
        "q": "Is the witness always discounted?",
        "a": "Yes for witness data in SegWit spends; the base transaction data is always 4 WU per byte."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-txid-vs-wtxid-witness.html",
        "t": "Why is my Bitcoin transaction ID different from the wtxid in the block explorer?",
        "d": "The txid hashes the transaction without its SegWit witness data, while the wtxid hashes the whole transaction including signatures; keeping…"
      },
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?",
        "d": "A multisig PSBT has to be built from the same descriptor, with the same xpubs and derivation paths, as the wallet that holds it; Sparrow…"
      }
    ]
  },
  {
    "slug": "crypto-btc-segwit-malleability-wtxid-benefit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "How does SegWit fix transaction malleability and what is wtxid?",
    "shortQ": "Before SegWit, changing a signature could change the transaction id (txid), breaking protocols that relied on it (like Lightning). SegWit stores signatures in the witness, which is not part of the txid: the txid is computed over the non-witness data, and the wtxid (hash including the witness) identifies the full transaction for the mempool and peer relay. This is why child transactions can safely reference an unconfirmed SegWit parent's txid.",
    "title": "SegWit Malleability Fix: txid Excludes the Witness (wtxid) | AutoCat",
    "desc": "Before SegWit, changing a signature could change the transaction id (txid), breaking protocols that relied on it (like Lightning).",
    "keywords": "crypto btc segwit malleability wtxid, bitcoin · taproot, how does segwit fix transaction malleability and what is wtxid",
    "lede": "The txid commits to the transaction without witness; the wtxid commits to everything and is used for witness-aware block and mempool hashing.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Before SegWit, changing a signature could change the transaction id (txid), breaking protocols that relied on it (like Lightning)."
      },
      {
        "b": "Most common cause.",
        "t": "A SegWit transaction is malleated by changing the witness and the txid is expected to change; it does not."
      },
      {
        "b": "The fix.",
        "t": "Use txid for referencing the transaction in payments and chains of unconfirmed spends."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The txid commits to the transaction without witness; the wtxid commits to everything and is used for witness-aware block and mempool hashing."
        ],
        "code": {
          "lines": [
            "txid  = double_sha256(version || inputs || outputs || locktime)",
            "wtxid = double_sha256(version || inputs || outputs || witness || locktime)",
            "",
            "// coinbase wtxid is defined as all zeros"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A SegWit transaction is malleated by changing the witness and the txid is expected to change; it does not.",
          "The wtxid is used where the txid is required (for example in a payment reference).",
          "The coinbase wtxid is computed normally; it is defined as 0x000...0."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use txid for referencing the transaction in payments and chains of unconfirmed spends.",
          "Use wtxid for block/witness commitments and when the full witness matters.",
          "Recompute the txid without witness bytes for SegWit transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does SegWit fix transaction malleability and what is wtxid?",
        "a": "Before SegWit, changing a signature could change the transaction id (txid), breaking protocols that relied on it (like Lightning). SegWit stores signatures in the witness, which is not part of the txid: the txid is computed over the non-witness data, and the wtxid (hash including the witness) identifies the full transaction for the mempool and peer relay. This is why child transactions can safely reference an unconfirmed SegWit parent's txid."
      },
      {
        "q": "Can third parties still change a SegWit transaction?",
        "a": "They can change the witness (for example if not signed) but not the txid, so the id stays stable; wallets should sign the witness fully."
      },
      {
        "q": "What is BIP-141's witness commitment?",
        "a": "Blocks commit to all wtxids in the coinbase's witness commitment so the witness data is part of the block hash security."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-txid-vs-wtxid-witness.html",
        "t": "Why is my Bitcoin transaction ID different from the wtxid in the block explorer?",
        "d": "The txid hashes the transaction without its SegWit witness data, while the wtxid hashes the whole transaction including signatures; keeping…"
      },
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Why does my exchange reject a bc1p Taproot address, and how do I send Bitcoin to it?",
        "d": "A bc1p address is a Taproot (SegWit version 1, bech32m) address, and an exchange that has not enabled Taproot deposits will reject it as an…"
      }
    ]
  },
  {
    "slug": "crypto-btc-script-checksig-vs-checksigverify",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "What is the difference between OP_CHECKSIG and OP_CHECKSIGVERIFY?",
    "shortQ": "OP_CHECKSIG pops a signature and a public key and pushes true or false onto the stack. OP_CHECKSIGVERIFY does the same check but fails the script immediately if the signature is invalid and leaves nothing on the stack. Scripts that need to branch or combine results use CHECKSIG with boolean operators (OP_BOOLAND, OP_NOT); scripts that just require the signature to be valid use CHECKSIGVERIFY to save stack work and bytes.",
    "title": "Bitcoin Script: OP_CHECKSIG vs OP_CHECKSIGVERIFY | AutoCat",
    "desc": "OP_CHECKSIG pops a signature and a public key and pushes true or false onto the stack. OP_CHECKSIGVERIFY does the same check but fails the script immediately if the signature is invalid and leaves…",
    "keywords": "crypto btc script checksig vs, bitcoin · taproot, what is the difference between op_checksig and op_checksigverify",
    "lede": "Both opcodes verify a signature; the VERIFY variant aborts on failure instead of pushing a boolean.",
    "short": [
      {
        "b": "The short answer.",
        "t": "OP_CHECKSIG pops a signature and a public key and pushes true or false onto the stack."
      },
      {
        "b": "Most common cause.",
        "t": "CHECKSIGVERIFY is used where the result must be combined with another condition and the script always fails."
      },
      {
        "b": "The fix.",
        "t": "Use CHECKSIGVERIFY for a single required check; CHECKSIG when branching on the result."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Both opcodes verify a signature; the VERIFY variant aborts on failure instead of pushing a boolean."
        ],
        "code": {
          "lines": [
            "// CHECKSIG: <sig> <pubkey> OP_CHECKSIG -> <bool>",
            "// CHECKSIGVERIFY: <sig> <pubkey> OP_CHECKSIGVERIFY -> fail or continue",
            "",
            "// P2PKH: ... OP_CHECKSIG (leaves true)",
            "// Tapscript <pubkey> OP_CHECKSIG (leaves true)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "CHECKSIGVERIFY is used where the result must be combined with another condition and the script always fails.",
          "CHECKSIG leaves a value on the stack that a later opcode consumes by mistake.",
          "The opcode is used with the wrong key type (Tapscript expects x-only keys)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use CHECKSIGVERIFY for a single required check; CHECKSIG when branching on the result.",
          "Test the script with a script simulator to see the stack.",
          "In Tapscript use OP_CHECKSIGADD for multisig instead of repeated CHECKSIG."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between OP_CHECKSIG and OP_CHECKSIGVERIFY?",
        "a": "OP_CHECKSIG pops a signature and a public key and pushes true or false onto the stack. OP_CHECKSIGVERIFY does the same check but fails the script immediately if the signature is invalid and leaves nothing on the stack. Scripts that need to branch or combine results use CHECKSIG with boolean operators (OP_BOOLAND, OP_NOT); scripts that just require the signature to be valid use CHECKSIGVERIFY to save stack work and bytes."
      },
      {
        "q": "What is OP_CHECKSIGADD in Tapscript?",
        "a": "It checks a signature and adds the result to a running count; multisig scripts use N CHECKSIGADD and compare the count to a threshold."
      },
      {
        "q": "Can CHECKSIG fail without aborting?",
        "a": "Yes, it pushes false and the script continues; the script fails only if the final stack is false or empty."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-txid-vs-wtxid-witness.html",
        "t": "Why is my Bitcoin transaction ID different from the wtxid in the block explorer?",
        "d": "The txid hashes the transaction without its SegWit witness data, while the wtxid hashes the whole transaction including signatures; keeping…"
      },
      {
        "h": "/qa/crypto-btc-segwit-vs-taproot-address-types.html",
        "t": "Which Bitcoin address type should I use — legacy 1, P2SH 3, SegWit bc1q or Taproot bc1p?",
        "d": "Native SegWit (bc1q...) costs the least for ordinary sends and is accepted almost everywhere, while Taproot (bc1p...) is the newest script…"
      }
    ]
  },
  {
    "slug": "crypto-btc-script-csv-cltv-relative-locktime",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "What is the difference between CLTV and CSV in Bitcoin scripts?",
    "shortQ": "OP_CHECKLOCKTIMEVERIFY (CLTV, BIP-65) enforces an absolute locktime: the script requires the transaction's nLockTime to be at least a given block height or timestamp. OP_CHECKSEQUENCEVERIFY (CSV, BIP-112) enforces a relative locktime: the input's sequence value must encode a delay (blocks or 512-second units) relative to the confirmation of the output being spent. CLTV is used for 'not before date X' and CSV for 'at least N blocks after receiving'.",
    "title": "Bitcoin Locktimes: OP_CHECKLOCKTIMEVERIFY vs CSV | AutoCat",
    "desc": "OP_CHECKLOCKTIMEVERIFY (CLTV, BIP-65) enforces an absolute locktime: the script requires the transaction's nLockTime to be at least a given block height or timestamp.",
    "keywords": "crypto btc script csv cltv, bitcoin · taproot, what is the difference between cltv and csv in bitcoin scripts",
    "lede": "CLTV checks the transaction-level nLockTime; CSV checks the input's nSequence relative to the spending output's age (BIP-68).",
    "short": [
      {
        "b": "The short answer.",
        "t": "OP_CHECKLOCKTIMEVERIFY (CLTV, BIP-65) enforces an absolute locktime: the script requires the transaction's nLockTime to be at least a given block height or timestamp."
      },
      {
        "b": "Most common cause.",
        "t": "A height is compared against a timestamp nLockTime and the lock has no effect or fails."
      },
      {
        "b": "The fix.",
        "t": "Use CLTV for a fixed height/time bound and CSV for 'after N blocks from receipt'."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "CLTV checks the transaction-level nLockTime; CSV checks the input's nSequence relative to the spending output's age (BIP-68)."
        ],
        "code": {
          "lines": [
            "// CLTV absolute",
            "<locktime> OP_CHECKLOCKTIMEVERIFY OP_DROP ...",
            "// nLockTime must be >= locktime, same type (height vs time)",
            "",
            "// CSV relative",
            "<delay> OP_CHECKSEQUENCEVERIFY OP_DROP ...",
            "// nSequence encodes the delay (blocks or 512s units)"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A height is compared against a timestamp nLockTime and the lock has no effect or fails.",
          "nSequence is set to 0xffffffff and CSV fails because relative locktime is disabled.",
          "The delay units are mixed (blocks vs time) between script and transaction."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use CLTV for a fixed height/time bound and CSV for 'after N blocks from receipt'.",
          "Set nLockTime/nSequence with matching types and values.",
          "Test with a script simulator and small values on signet."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between CLTV and CSV in Bitcoin scripts?",
        "a": "OP_CHECKLOCKTIMEVERIFY (CLTV, BIP-65) enforces an absolute locktime: the script requires the transaction's nLockTime to be at least a given block height or timestamp. OP_CHECKSEQUENCEVERIFY (CSV, BIP-112) enforces a relative locktime: the input's sequence value must encode a delay (blocks or 512-second units) relative to the confirmation of the output being spent. CLTV is used for 'not before date X' and CSV for 'at least N blocks after receiving'."
      },
      {
        "q": "Can CLTV be bypassed by setting nLockTime high?",
        "a": "Raising nLockTime only delays the transaction; it must still be below the max and match the type (height vs time)."
      },
      {
        "q": "What is BIP-68?",
        "a": "The consensus rule that interprets nSequence as a relative locktime, which CSV builds on."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?",
        "d": "A multisig PSBT has to be built from the same descriptor, with the same xpubs and derivation paths, as the wallet that holds it; Sparrow…"
      },
      {
        "h": "/qa/crypto-btc-segwit-vs-taproot-address-types.html",
        "t": "Which Bitcoin address type should I use — legacy 1, P2SH 3, SegWit bc1q or Taproot bc1p?",
        "d": "Native SegWit (bc1q...) costs the least for ordinary sends and is accepted almost everywhere, while Taproot (bc1p...) is the newest script…"
      }
    ]
  },
  {
    "slug": "crypto-btc-script-op-return-80-bytes",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "What is the OP_RETURN data limit and what is it used for?",
    "shortQ": "OP_RETURN outputs are provably unspendable script outputs that carry arbitrary data (for example timestamps, commitments, Ordinals metadata, Runes runestones or BRC-20 inscriptions). The standard relay policy has long limited the data push to 80 bytes per output, and datacarrier options in node software set whether larger data is relayed; multiple OP_RETURN outputs per transaction became relayable in newer core policies. Miners may include a non-standard OP_RETURN if it pays fees.",
    "title": "Bitcoin OP_RETURN: 80-Byte Data Outputs and Policy Limits | AutoCat",
    "desc": "OP_RETURN outputs are provably unspendable script outputs that carry arbitrary data (for example timestamps, commitments, Ordinals metadata, Runes runestones or BRC-20 inscriptions).",
    "keywords": "crypto btc script op return, bitcoin · taproot, what is the op_return data limit and what is it used for",
    "lede": "OP_RETURN marks the output as unspendable and lets the transaction embed data without bloating the UTXO set.",
    "short": [
      {
        "b": "The short answer.",
        "t": "OP_RETURN outputs are provably unspendable script outputs that carry arbitrary data (for example timestamps, commitments, Ordinals metadata, Runes runestones or BRC-20 inscriptions)."
      },
      {
        "b": "Most common cause.",
        "t": "The OP_RETURN data is expected to be spendable later; it is unspendable by design."
      },
      {
        "b": "The fix.",
        "t": "Keep data at or below the standard carrier limit for reliable relay."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "OP_RETURN marks the output as unspendable and lets the transaction embed data without bloating the UTXO set."
        ],
        "code": {
          "lines": [
            "// scriptPubKey",
            "OP_RETURN <push data>",
            "",
            "// standard carrier size: 80 bytes of data historically",
            "// Runes runestone: OP_RETURN OP_13 ...",
            "// BRC-20: JSON in OP_RETURN"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The OP_RETURN data is expected to be spendable later; it is unspendable by design.",
          "A large data push above the node's datacarrier size is rejected by some nodes.",
          "The OP_RETURN output is counted as a normal change output."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep data at or below the standard carrier limit for reliable relay.",
          "Use an indexer that decodes the protocol (Ordinals, Runes, BRC-20) for the data.",
          "OP_RETURN outputs need no extra fee beyond their bytes but add weight to the transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the OP_RETURN data limit and what is it used for?",
        "a": "OP_RETURN outputs are provably unspendable script outputs that carry arbitrary data (for example timestamps, commitments, Ordinals metadata, Runes runestones or BRC-20 inscriptions). The standard relay policy has long limited the data push to 80 bytes per output, and datacarrier options in node software set whether larger data is relayed; multiple OP_RETURN outputs per transaction became relayable in newer core policies. Miners may include a non-standard OP_RETURN if it pays fees."
      },
      {
        "q": "Is OP_RETURN data stored forever?",
        "a": "The transaction stays in the blockchain; whether full nodes keep the data is a policy/indexer question, but the transaction bytes remain in blocks."
      },
      {
        "q": "Can OP_RETURN hold an Ordinals inscription?",
        "a": "Inscriptions use witness data in a Taproot spend, not OP_RETURN; Runes use OP_RETURN for the runestone."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      },
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      }
    ]
  },
  {
    "slug": "crypto-btc-script-1-of-2-multisig-taproot",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "How do I build a 1-of-2 multisig in Taproot?",
    "shortQ": "A 1-of-2 Taproot multisig can be built as a script tree with two leaves, each requiring one of the two keys (for example <pubkeyA> OP_CHECKSIG and <pubkeyB> OP_CHECKSIG), plus optionally a key path for a cooperative spend. The address is the tweaked internal key committing to the merkle root of the leaves; spending via script reveals one leaf and its control block, spending via key path reveals nothing. This hides the participants' scripts until a script path is used.",
    "title": "Taproot 1-of-2 Multisig: Script Tree with Two Leaves | AutoCat",
    "desc": "A 1-of-2 Taproot multisig can be built as a script tree with two leaves, each requiring one of the two keys (for example  OP_CHECKSIG and  OP_CHECKSIG), plus optionally a key path for a cooperative…",
    "keywords": "crypto btc script 1 of, bitcoin · taproot, how do i build a 1-of-2 multisig in taproot",
    "lede": "Taproot puts the alternatives in a script tree; the script path spend reveals only the leaf used, improving privacy over a classic bare multisig.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A 1-of-2 Taproot multisig can be built as a script tree with two leaves, each requiring one of the two keys (for example <pubkeyA> OP_CHECKSIG and <pubkeyB> OP_CHECKSIG), plus optionally a key path for a cooperative spend."
      },
      {
        "b": "Most common cause.",
        "t": "The script leaf uses a compressed pubkey instead of x-only and fails validation."
      },
      {
        "b": "The fix.",
        "t": "Use a Taproot descriptor (tr() with script tree) from a wallet that supports it."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Taproot puts the alternatives in a script tree; the script path spend reveals only the leaf used, improving privacy over a classic bare multisig."
        ],
        "code": {
          "lines": [
            "// leaves",
            "<pubkeyA> OP_CHECKSIG",
            "<pubkeyB> OP_CHECKSIG",
            "// merkle root = hash of the two leaves",
            "// internal key P (optional cooperative key)",
            "// output key Q = tweak(P, root)",
            "",
            "witness (script path): [sig, script, control_block]"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The script leaf uses a compressed pubkey instead of x-only and fails validation.",
          "The control block parity bit is wrong and the script path spend is rejected.",
          "The internal key is omitted and a key path spend is expected."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a Taproot descriptor (tr() with script tree) from a wallet that supports it.",
          "Decide whether a cooperative key path is wanted; if not, use a NUMS internal key.",
          "Verify the script path spend on a simulator."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I build a 1-of-2 multisig in Taproot?",
        "a": "A 1-of-2 Taproot multisig can be built as a script tree with two leaves, each requiring one of the two keys (for example <pubkeyA> OP_CHECKSIG and <pubkeyB> OP_CHECKSIG), plus optionally a key path for a cooperative spend. The address is the tweaked internal key committing to the merkle root of the leaves; spending via script reveals one leaf and its control block, spending via key path reveals nothing. This hides the participants' scripts until a script path is used."
      },
      {
        "q": "Why use Taproot for multisig instead of P2WSH?",
        "a": "Taproot reveals only the used leaf and uses smaller Schnorr signatures; P2WSH reveals the whole script."
      },
      {
        "q": "What is a NUMS internal key?",
        "a": "A provably unspendable internal key (nothing up my sleeve) so only the script path can spend."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      },
      {
        "h": "/qa/crypto-btc-psbt-partially-signed-explained.html",
        "t": "What is a PSBT in Bitcoin, and why does a transaction pass between wallets before it is signed?",
        "d": "A Partially Signed Bitcoin Transaction (BIP-174) is a standard file that carries the unsigned transaction plus the UTXO, script and…"
      }
    ]
  },
  {
    "slug": "crypto-btc-script-miniscript-descriptor-policy",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "What does Miniscript add to Bitcoin script and descriptors?",
    "shortQ": "Miniscript is a structured language that describes Bitcoin Script spending conditions (keys, timelocks, thresholds) in a way that can be analyzed and composed. A Miniscript expression compiles to a descriptor (for example tr() with miniscript leaves) and to the actual Script, and it supports properties like satisfaction size estimation and malleability analysis, which makes complex wallets (multisig with timelocks, inheritance) easier to verify and import across software.",
    "title": "Miniscript: Descriptors, Policies and Script Compilation | AutoCat",
    "desc": "Miniscript is a structured language that describes Bitcoin Script spending conditions (keys, timelocks, thresholds) in a way that can be analyzed and composed.",
    "keywords": "crypto btc script miniscript descriptor, bitcoin · taproot, what does miniscript add to bitcoin script and descriptors",
    "lede": "Descriptors describe output scripts; Miniscript extends them with a policy language that wallets can analyze (who can spend, when, and at what cost).",
    "short": [
      {
        "b": "The short answer.",
        "t": "Miniscript is a structured language that describes Bitcoin Script spending conditions (keys, timelocks, thresholds) in a way that can be analyzed and composed."
      },
      {
        "b": "Most common cause.",
        "t": "A hand-written script is trusted without checking the policy it implements."
      },
      {
        "b": "The fix.",
        "t": "Write the spending policy in Miniscript and compile it with a reviewed tool."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Descriptors describe output scripts; Miniscript extends them with a policy language that wallets can analyze (who can spend, when, and at what cost)."
        ],
        "code": {
          "lines": [
            "// policy example",
            "or(pk(A), and(pk(B), after(800000)))",
            "// miniscript expression in a descriptor",
            "tr(KEY, {pk(A), and_v(v:pkh(B), older(...))})",
            "",
            "// tools: miniscript compiler, descriptors checksum"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A hand-written script is trusted without checking the policy it implements.",
          "Miniscript is expected to be consensus-enforced; it is a compiler tool that produces standard scripts.",
          "The descriptor checksum is not verified and the wallet imports a truncated descriptor."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Write the spending policy in Miniscript and compile it with a reviewed tool.",
          "Keep the descriptor and its checksum backed up with the seed.",
          "Test every spending path in a simulator."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Miniscript add to Bitcoin script and descriptors?",
        "a": "Miniscript is a structured language that describes Bitcoin Script spending conditions (keys, timelocks, thresholds) in a way that can be analyzed and composed. A Miniscript expression compiles to a descriptor (for example tr() with miniscript leaves) and to the actual Script, and it supports properties like satisfaction size estimation and malleability analysis, which makes complex wallets (multisig with timelocks, inheritance) easier to verify and import across software."
      },
      {
        "q": "Is Miniscript a consensus change?",
        "a": "No. It compiles to standard Bitcoin Script; nodes only see the script."
      },
      {
        "q": "Do hardware wallets support Miniscript?",
        "a": "Some do (via descriptor support); check before relying on it for recovery."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      },
      {
        "h": "/qa/crypto-btc-taproot-script-path-spend.html",
        "t": "What is the difference between a Taproot key-path spend and a script-path spend?",
        "d": "A Taproot key-path spend reveals only one Schnorr signature for the output key and looks like any ordinary payment, while a script-path…"
      }
    ]
  },
  {
    "slug": "crypto-btc-descriptor-p2tr-output-key",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "What does a tr() descriptor look like for a Taproot output?",
    "shortQ": "A Taproot descriptor starts with tr(INTERNAL_KEY) for a key-path-only output, or tr(INTERNAL_KEY, SCRIPT_TREE) when there are scripts, where the script tree is a list or nested tree of leaves. The descriptor ends with an optional #checksum that protects against typos. Wallets and Bitcoin Core import descriptors to derive addresses and sign; the descriptor fully determines the scriptPubKey and address.",
    "title": "Bitcoin tr() Descriptor: Internal Key, Script Tree and Checksum | AutoCat",
    "desc": "A Taproot descriptor starts with tr(INTERNAL_KEY) for a key-path-only output, or tr(INTERNAL_KEY, SCRIPT_TREE) when there are scripts, where the script tree is a list or nested tree of leaves.",
    "keywords": "crypto btc descriptor p2tr output, bitcoin · taproot, what does a tr() descriptor look like for a taproot output",
    "lede": "Descriptors are a precise, checksummed textual format for output scripts that replaced ambiguous address-based wallet imports.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Taproot descriptor starts with tr(INTERNAL_KEY) for a key-path-only output, or tr(INTERNAL_KEY, SCRIPT_TREE) when there are scripts, where the script tree is a list or nested tree of leaves."
      },
      {
        "b": "Most common cause.",
        "t": "The checksum is missing or wrong and the wallet refuses the import."
      },
      {
        "b": "The fix.",
        "t": "Copy the descriptor and its checksum exactly from the wallet."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Descriptors are a precise, checksummed textual format for output scripts that replaced ambiguous address-based wallet imports."
        ],
        "code": {
          "lines": [
            "tr(xpub.../0/*)",
            "tr(KEY, {pk(A), pk(B)})",
            "tr(KEY, {pk(A), {pk(B), pk(C)}})",
            "",
            "// checksum: tr(...)#8char"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The checksum is missing or wrong and the wallet refuses the import.",
          "The internal key is given as a private key in a shared descriptor and leaks it.",
          "The script tree ordering differs from the expected merkle root."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Copy the descriptor and its checksum exactly from the wallet.",
          "Use xpubs or public keys in shared descriptors, never private keys.",
          "Import into Bitcoin Core with importdescriptors and verify derived addresses."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a tr() descriptor look like for a Taproot output?",
        "a": "A Taproot descriptor starts with tr(INTERNAL_KEY) for a key-path-only output, or tr(INTERNAL_KEY, SCRIPT_TREE) when there are scripts, where the script tree is a list or nested tree of leaves. The descriptor ends with an optional #checksum that protects against typos. Wallets and Bitcoin Core import descriptors to derive addresses and sign; the descriptor fully determines the scriptPubKey and address."
      },
      {
        "q": "What is the checksum for?",
        "a": "It is an 8-character error-detecting code that catches typos or truncation in a descriptor."
      },
      {
        "q": "Can a descriptor describe a script tree?",
        "a": "Yes. tr() with a tree shows the leaves; the merkle root is computed from them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-psbt-partially-signed-explained.html",
        "t": "What is a PSBT in Bitcoin, and why does a transaction pass between wallets before it is signed?",
        "d": "A Partially Signed Bitcoin Transaction (BIP-174) is a standard file that carries the unsigned transaction plus the UTXO, script and…"
      },
      {
        "h": "/qa/crypto-btc-segwit-vs-taproot-address-types.html",
        "t": "Which Bitcoin address type should I use — legacy 1, P2SH 3, SegWit bc1q or Taproot bc1p?",
        "d": "Native SegWit (bc1q...) costs the least for ordinary sends and is accepted almost everywhere, while Taproot (bc1p...) is the newest script…"
      }
    ]
  },
  {
    "slug": "crypto-btc-bip86-taproot-derivation-path",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "What derivation path do Taproot wallets use (BIP-86)?",
    "shortQ": "BIP-86 defines the standard Taproot derivation path m/86'/0'/0'/0/i for external addresses and /1/i for change, using the account and coin type (0' for mainnet, 1' for testnet) and the BIP-341 tweak for the output key. Wallets following BIP-86 derive the same addresses from a seed; other paths (BIP-44/49/84) give P2PKH/P2SH-P2WPKH/P2WPKH addresses instead.",
    "title": "BIP-86 Taproot Derivation: m/86'/0'/0'/0/i | AutoCat",
    "desc": "BIP-86 defines the standard Taproot derivation path m/86'/0'/0'/0/i for external addresses and /1/i for change, using the account and coin type (0' for mainnet, 1' for testnet) and the BIP-341 tweak…",
    "keywords": "crypto btc bip86 taproot derivation, bitcoin · taproot, what derivation path do taproot wallets use (bip-86)",
    "lede": "BIP-86's purpose field 86 distinguishes Taproot accounts from SegWit v0 (84) and legacy (44/49) paths in the same seed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BIP-86 defines the standard Taproot derivation path m/86'/0'/0'/0/i for external addresses and /1/i for change, using the account and coin type (0' for mainnet, 1' for testnet) and the BIP-341 tweak for the output key."
      },
      {
        "b": "Most common cause.",
        "t": "A seed restored in a BIP-84 wallet shows no Taproot funds; use a BIP-86 path wallet."
      },
      {
        "b": "The fix.",
        "t": "Use a wallet that supports BIP-86 for Taproot accounts; note the path in backups."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "BIP-86's purpose field 86 distinguishes Taproot accounts from SegWit v0 (84) and legacy (44/49) paths in the same seed."
        ],
        "code": {
          "lines": [
            "m / 86' / 0' / 0' / 0 / i   -> external Taproot",
            "m / 86' / 0' / 0' / 1 / i   -> change",
            "",
            "// BIP-84: m/84'/0'/0'/0/i  P2WPKH",
            "// BIP-49: m/49'/0'/0'/0/i  P2SH-P2WPKH",
            "// BIP-44: m/44'/0'/0'/0/i  P2PKH"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A seed restored in a BIP-84 wallet shows no Taproot funds; use a BIP-86 path wallet.",
          "The account index or coin type is wrong and the addresses differ.",
          "The Taproot tweak is applied when deriving child keys instead of only at the output key."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a wallet that supports BIP-86 for Taproot accounts; note the path in backups.",
          "Restore the seed with the same BIP purpose (86) and account index.",
          "Verify the first derived address matches the wallet's receive address."
        ]
      }
    ],
    "faq": [
      {
        "q": "What derivation path do Taproot wallets use (BIP-86)?",
        "a": "BIP-86 defines the standard Taproot derivation path m/86'/0'/0'/0/i for external addresses and /1/i for change, using the account and coin type (0' for mainnet, 1' for testnet) and the BIP-341 tweak for the output key. Wallets following BIP-86 derive the same addresses from a seed; other paths (BIP-44/49/84) give P2PKH/P2SH-P2WPKH/P2WPKH addresses instead."
      },
      {
        "q": "Does BIP-86 add a script tree?",
        "a": "No. BIP-86 is key-path-only Taproot; script trees use other descriptors."
      },
      {
        "q": "Are BIP-86 addresses bc1p?",
        "a": "Yes. Every BIP-86 address is a Taproot output (witness v1, bech32m), so it starts with bc1p and is 62 characters long."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-segwit-vs-taproot-address-types.html",
        "t": "Which Bitcoin address type should I use — legacy 1, P2SH 3, SegWit bc1q or Taproot bc1p?",
        "d": "Native SegWit (bc1q...) costs the least for ordinary sends and is accepted almost everywhere, while Taproot (bc1p...) is the newest script…"
      },
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?",
        "d": "A multisig PSBT has to be built from the same descriptor, with the same xpubs and derivation paths, as the wallet that holds it; Sparrow…"
      }
    ]
  },
  {
    "slug": "crypto-btc-bip84-bip86-bip44-derivation-difference",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Taproot",
    "question": "Why do BIP-44, BIP-84 and BIP-86 give different Bitcoin addresses?",
    "shortQ": "Each BIP purpose number selects a different output type for the same seed: BIP-44 uses legacy P2PKH (addresses starting with 1), BIP-49 uses P2SH-wrapped SegWit (3), BIP-84 uses native SegWit P2WPKH (bc1q), and BIP-86 uses Taproot P2TR (bc1p). The purpose number is part of the derivation path, so the derived keys and addresses differ; funds sent to a path the wallet does not scan appear missing after restore.",
    "title": "BIP-44 vs BIP-84 vs BIP-86: Address Types per Purpose | AutoCat",
    "desc": "Each BIP purpose number selects a different output type for the same seed: BIP-44 uses legacy P2PKH (addresses starting with 1), BIP-49 uses P2SH-wrapped SegWit (3), BIP-84 uses native SegWit P2WPKH…",
    "keywords": "crypto btc bip84 bip86 bip44, bitcoin · taproot, why do bip-44, bip-84 and bip-86 give different bitcoin addresses",
    "lede": "The purpose field in the BIP-43 hierarchy separates address structures so a single seed can host multiple account types without collisions.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Each BIP purpose number selects a different output type for the same seed: BIP-44 uses legacy P2PKH (addresses starting with 1), BIP-49 uses P2SH-wrapped SegWit (3), BIP-84 uses native SegWit P2WPKH (bc1q), and BIP-86 uses Taproot P2TR (bc1p)."
      },
      {
        "b": "Most common cause.",
        "t": "A seed restored with only BIP-84 misses funds at BIP-86 Taproot addresses."
      },
      {
        "b": "The fix.",
        "t": "Keep the path and address type recorded with the backup."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "The purpose field in the BIP-43 hierarchy separates address structures so a single seed can host multiple account types without collisions."
        ],
        "code": {
          "lines": [
            "44' -> 1...   P2PKH",
            "49' -> 3...   P2SH-P2WPKH",
            "84' -> bc1q... P2WPKH",
            "86' -> bc1p... P2TR",
            "",
            "// restore: scan the same purpose path"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A seed restored with only BIP-84 misses funds at BIP-86 Taproot addresses.",
          "The wallet's default path changes between versions and the old receive addresses are not scanned.",
          "The derivation path is assumed to affect the private key only; it changes the key and the address type."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep the path and address type recorded with the backup.",
          "When restoring, import all four script types or the specific descriptors used.",
          "Generate receive addresses from the wallet itself and test with a small amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do BIP-44, BIP-84 and BIP-86 give different Bitcoin addresses?",
        "a": "Each BIP purpose number selects a different output type for the same seed: BIP-44 uses legacy P2PKH (addresses starting with 1), BIP-49 uses P2SH-wrapped SegWit (3), BIP-84 uses native SegWit P2WPKH (bc1q), and BIP-86 uses Taproot P2TR (bc1p). The purpose number is part of the derivation path, so the derived keys and addresses differ; funds sent to a path the wallet does not scan appear missing after restore."
      },
      {
        "q": "Can one seed hold all four address types?",
        "a": "Yes. Each purpose path derives separate accounts; wallets can scan all of them if they support the types."
      },
      {
        "q": "Which type has the lowest fees?",
        "a": "Taproot (BIP-86) and native SegWit (BIP-84) are cheapest; legacy P2PKH inputs are the largest."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-segwit-vs-taproot-address-types.html",
        "t": "Which Bitcoin address type should I use — legacy 1, P2SH 3, SegWit bc1q or Taproot bc1p?",
        "d": "Native SegWit (bc1q...) costs the least for ordinary sends and is accepted almost everywhere, while Taproot (bc1p...) is the newest script…"
      },
      {
        "h": "/qa/crypto-btc-taproot-script-path-spend.html",
        "t": "What is the difference between a Taproot key-path spend and a script-path spend?",
        "d": "A Taproot key-path spend reveals only one Schnorr signature for the output key and looks like any ordinary payment, while a script-path…"
      }
    ]
  },
  {
    "slug": "crypto-btc-utxo-receive-vs-change-chain",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "Why does my Bitcoin wallet use two different address chains (receive and change)?",
    "shortQ": "A BIP-32/BIP-44-style wallet derives two chains per account: external addresses (the last path index 0/i) are shown to you for receiving payments, and internal change addresses (index 1/i) receive the leftover from your own transactions. Change addresses are not shared so the change is not linked to your public receive address on the blockchain, which is why a wallet can have many addresses with balances after you spend.",
    "title": "Bitcoin Receive vs Change Addresses: External and Internal Chains | AutoCat",
    "desc": "A BIP-32/BIP-44-style wallet derives two chains per account: external addresses (the last path index 0/i) are shown to you for receiving payments, and internal change addresses (index 1/i) receive…",
    "keywords": "crypto btc utxo receive vs, bitcoin · utxo & fees, why does my bitcoin wallet use two different address chains (receive and change)",
    "lede": "The change index separates addresses used in public payment requests from those only used as outputs of your own transactions, improving privacy.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A BIP-32/BIP-44-style wallet derives two chains per account: external addresses (the last path index 0/i) are shown to you for receiving payments, and internal change addresses (index 1/i) receive the leftover from your own transactions."
      },
      {
        "b": "Most common cause.",
        "t": "A restored wallet is scanned only for receive chain addresses and the change balance looks missing."
      },
      {
        "b": "The fix.",
        "t": "Let the wallet generate addresses; back up the seed and the path."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The change index separates addresses used in public payment requests from those only used as outputs of your own transactions, improving privacy."
        ],
        "code": {
          "lines": [
            "m / purpose' / coin' / account' / 0 / i  -> external (receive)",
            "m / purpose' / coin' / account' / 1 / i  -> internal (change)",
            "",
            "// wallet scans both chains for UTXOs"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A restored wallet is scanned only for receive chain addresses and the change balance looks missing.",
          "The user sends more to a change address thinking it is unused.",
          "The gap limit is too low and the wallet stops scanning before the used addresses."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Let the wallet generate addresses; back up the seed and the path.",
          "When restoring, scan both chains with a sufficient gap limit.",
          "Do not reuse change addresses for payments."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Bitcoin wallet use two different address chains (receive and change)?",
        "a": "A BIP-32/BIP-44-style wallet derives two chains per account: external addresses (the last path index 0/i) are shown to you for receiving payments, and internal change addresses (index 1/i) receive the leftover from your own transactions. Change addresses are not shared so the change is not linked to your public receive address on the blockchain, which is why a wallet can have many addresses with balances after you spend."
      },
      {
        "q": "Can I receive to a change address?",
        "a": "Yes technically, but wallets do not show it and the next restore might miss it; use external addresses."
      },
      {
        "q": "Why does my balance show as many small amounts?",
        "a": "Each UTXO sits on its own address; the wallet sums them into one balance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Why does my Bitcoin wallet say 'Insufficient funds' when I have enough balance?",
        "d": "A Bitcoin wallet can only spend UTXOs that are confirmed and not already reserved; coins from an unconfirmed incoming transaction, change…"
      },
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "How does Replace-by-Fee (RBF) unstick a Bitcoin transaction, and why is RBF not available?",
        "d": "RBF lets you replace an unconfirmed transaction with a higher-fee one using the same inputs, only if the original signals replaceability…"
      }
    ]
  },
  {
    "slug": "crypto-btc-utxo-frozen-coin-control",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "What does freezing a coin (UTXO) in a Bitcoin wallet do?",
    "shortQ": "Coin control lets you choose which UTXOs a transaction spends; freezing (locking) a UTXO tells the wallet to exclude it from automatic selection. People freeze outputs to avoid spending KYC-linked coins together with private coins, to keep inscription/Ordinals UTXOs unspent, or to hold an unconfirmed output until it confirms. The freeze is a wallet-level setting; the blockchain has no concept of frozen coins.",
    "title": "Bitcoin Coin Control: Freezing and Selecting UTXOs | AutoCat",
    "desc": "Coin control lets you choose which UTXOs a transaction spends; freezing (locking) a UTXO tells the wallet to exclude it from automatic selection.",
    "keywords": "crypto btc utxo frozen coin, bitcoin · utxo & fees, what does freezing a coin (utxo) in a bitcoin wallet do",
    "lede": "UTXO selection is a wallet decision; freezing a UTXO keeps it out of selection so it is not accidentally spent or merged.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Coin control lets you choose which UTXOs a transaction spends; freezing (locking) a UTXO tells the wallet to exclude it from automatic selection."
      },
      {
        "b": "Most common cause.",
        "t": "A frozen UTXO is expected to be blocked at the protocol level; it is only hidden from your wallet."
      },
      {
        "b": "The fix.",
        "t": "Use coin control to select exact inputs for privacy-sensitive payments."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "UTXO selection is a wallet decision; freezing a UTXO keeps it out of selection so it is not accidentally spent or merged."
        ],
        "code": {
          "lines": [
            "// wallet UI: Coin Control -> select/freeze UTXO",
            "// Bitcoin Core: lockunspent true [{txid, vout}]",
            "// listlockunspent to review"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A frozen UTXO is expected to be blocked at the protocol level; it is only hidden from your wallet.",
          "An inscription UTXO is spent as fee input by a wallet that does not recognize it.",
          "The freeze is forgotten after restoring the wallet on another device."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use coin control to select exact inputs for privacy-sensitive payments.",
          "Keep Ordinals/inscription UTXOs in a wallet that protects them or freeze them.",
          "Label UTXOs with their source before merging."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does freezing a coin (UTXO) in a Bitcoin wallet do?",
        "a": "Coin control lets you choose which UTXOs a transaction spends; freezing (locking) a UTXO tells the wallet to exclude it from automatic selection. People freeze outputs to avoid spending KYC-linked coins together with private coins, to keep inscription/Ordinals UTXOs unspent, or to hold an unconfirmed output until it confirms. The freeze is a wallet-level setting; the blockchain has no concept of frozen coins."
      },
      {
        "q": "Does freezing cost a fee?",
        "a": "No. Freezing is a local wallet setting; the UTXO stays on-chain and only spending it costs a network fee."
      },
      {
        "q": "Does freezing prevent double spending?",
        "a": "No. The blockchain has no frozen coins; the setting only stops your wallet's automatic coin selection from using that UTXO."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-batch-transaction-multiple-outputs.html",
        "t": "How does a Bitcoin batching transaction pay many recipients, and how much does it save?",
        "d": "A batch is one Bitcoin transaction with many recipient outputs: the input and header cost is paid once instead of once per payment, so each…"
      },
      {
        "h": "/qa/crypto-exodus-wallet-high-btc-fee.html",
        "t": "Why is Exodus quoting such a high Bitcoin network fee, and how do I lower it?",
        "d": "Bitcoin fees are set by the mempool and sized in sat/vB by the transaction's inputs and outputs; Exodus's fastest preset follows current…"
      }
    ]
  },
  {
    "slug": "crypto-btc-utxo-dust-threshold-by-script-type",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "What is the Bitcoin dust limit for P2PKH, P2WPKH and P2TR outputs?",
    "shortQ": "The dust limit is the smallest output a standard node will relay, set so the cost to spend the output exceeds its value at a reference fee rate. It depends on the output type: about 546 satoshis for P2PKH (1...), 540 for P2SH, 294 for native SegWit P2WPKH (bc1q), 330 for P2WSH and 330 for Taproot P2TR (bc1p). Below the limit, a wallet either adds the amount to the fee or refuses to create the output.",
    "title": "Bitcoin Dust Limits: 546 P2PKH, 294 P2WPKH, 330 P2TR | AutoCat",
    "desc": "The dust limit is the smallest output a standard node will relay, set so the cost to spend the output exceeds its value at a reference fee rate.",
    "keywords": "crypto btc utxo dust threshold, bitcoin · utxo & fees, what is the bitcoin dust limit for p2pkh, p2wpkh and p2tr outputs",
    "lede": "Dust is defined per output script size relative to the cost of an input spending it; Core's policy computes it from the template transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The dust limit is the smallest output a standard node will relay, set so the cost to spend the output exceeds its value at a reference fee rate."
      },
      {
        "b": "Most common cause.",
        "t": "546 sat is assumed to be the dust limit for a bc1p output; Taproot dust is 330."
      },
      {
        "b": "The fix.",
        "t": "Let the wallet decide change: below dust it goes to the fee."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Dust is defined per output script size relative to the cost of an input spending it; Core's policy computes it from the template transaction."
        ],
        "code": {
          "lines": [
            "// Core dust thresholds (satoshis)",
            "P2PKH:  546",
            "P2SH:   540",
            "P2WPKH: 294",
            "P2WSH:  330",
            "P2TR:   330"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "546 sat is assumed to be the dust limit for a bc1p output; Taproot dust is 330.",
          "A wallet adds dust change to the fee and the user loses the amount silently.",
          "A change output below dust is created and the transaction is rejected as non-standard."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Let the wallet decide change: below dust it goes to the fee.",
          "For small payments use a script type with a lower dust threshold.",
          "Check the recipient output is above dust before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Bitcoin dust limit for P2PKH, P2WPKH and P2TR outputs?",
        "a": "The dust limit is the smallest output a standard node will relay, set so the cost to spend the output exceeds its value at a reference fee rate. It depends on the output type: about 546 satoshis for P2PKH (1...), 540 for P2SH, 294 for native SegWit P2WPKH (bc1q), 330 for P2WSH and 330 for Taproot P2TR (bc1p). Below the limit, a wallet either adds the amount to the fee or refuses to create the output."
      },
      {
        "q": "Is the dust limit a consensus rule?",
        "a": "No. It is a relay policy; a miner could include a dust output, but standard nodes do not relay it."
      },
      {
        "q": "Why do dust limits differ?",
        "a": "A bigger scriptPubKey costs more to create and more to spend later; the limit is derived from those costs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-utxo-consolidation-fee.html",
        "t": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
        "d": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small UTXOs…"
      },
      {
        "h": "/qa/crypto-btc-mempool-fee-tiers-sat-vb.html",
        "t": "How do I read Bitcoin mempool fee estimates in sat/vB and choose a confirmation target?",
        "d": "Bitcoin fee estimators report satoshis per virtual byte for a confirmation target such as next block, half an hour, an hour or economy;…"
      }
    ]
  },
  {
    "slug": "crypto-btc-utxo-pending-change-cpfp",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "Can I spend the change output of an unconfirmed Bitcoin transaction?",
    "shortQ": "Yes, a wallet can spend an unconfirmed change output, but the new transaction depends on the parent confirming first. Miners can include only the parent or both; a child with a high enough fee can pull the parent in via CPFP (child pays for parent) because the combined fee rate is attractive. If the parent is stuck, either wait, bump it with RBF, or push a child with CPFP.",
    "title": "Spending Unconfirmed Change: CPFP and Parent-Child Chains | AutoCat",
    "desc": "Yes, a wallet can spend an unconfirmed change output, but the new transaction depends on the parent confirming first.",
    "keywords": "crypto btc utxo pending change, bitcoin · utxo & fees, can i spend the change output of an unconfirmed bitcoin transaction",
    "lede": "Unconfirmed outputs are valid as inputs but create a dependency chain; package relay/policy decides whether a child without the parent can propagate.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes, a wallet can spend an unconfirmed change output, but the new transaction depends on the parent confirming first."
      },
      {
        "b": "Most common cause.",
        "t": "The child is expected to confirm without the parent; it cannot."
      },
      {
        "b": "The fix.",
        "t": "Wait for the parent or use CPFP with a clearly higher combined fee rate."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Unconfirmed outputs are valid as inputs but create a dependency chain; package relay/policy decides whether a child without the parent can propagate."
        ],
        "code": {
          "lines": [
            "// parent tx (unconfirmed) -> change vout i",
            "// child spends vout i",
            "// CPFP: child fee + parent fee / combined size must be high enough",
            "",
            "// RBF: replace parent if it signals"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The child is expected to confirm without the parent; it cannot.",
          "The child's fee is high but not enough to raise the combined rate.",
          "The parent was replaced with RBF and the old change output no longer exists."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait for the parent or use CPFP with a clearly higher combined fee rate.",
          "Use RBF on the parent if it signals replacement.",
          "Keep a confirmed UTXO for urgent payments."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I spend the change output of an unconfirmed Bitcoin transaction?",
        "a": "Yes, a wallet can spend an unconfirmed change output, but the new transaction depends on the parent confirming first. Miners can include only the parent or both; a child with a high enough fee can pull the parent in via CPFP (child pays for parent) because the combined fee rate is attractive. If the parent is stuck, either wait, bump it with RBF, or push a child with CPFP."
      },
      {
        "q": "What is CPFP?",
        "a": "Child Pays For Parent: the child's high fee makes the combined package attractive to a miner, pulling both in."
      },
      {
        "q": "Does CPFP work if the parent doesn't signal RBF?",
        "a": "Yes. CPFP does not need RBF; it pays for inclusion through a child transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-batch-transaction-multiple-outputs.html",
        "t": "How does a Bitcoin batching transaction pay many recipients, and how much does it save?",
        "d": "A batch is one Bitcoin transaction with many recipient outputs: the input and header cost is paid once instead of once per payment, so each…"
      },
      {
        "h": "/qa/crypto-exodus-wallet-high-btc-fee.html",
        "t": "Why is Exodus quoting such a high Bitcoin network fee, and how do I lower it?",
        "d": "Bitcoin fees are set by the mempool and sized in sat/vB by the transaction's inputs and outputs; Exodus's fastest preset follows current…"
      }
    ]
  },
  {
    "slug": "crypto-btc-utxo-consolidation-timing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "When is the best time to consolidate Bitcoin UTXOs?",
    "shortQ": "Consolidation spends many small UTXOs into one larger output. It costs a fee based on the number of inputs, so the best time is when mempool fees are low (a few sat/vB) and you do not need to spend immediately. Consolidating during a fee spike can cost more than the future savings; consolidating small UTXOs also reduces future transaction sizes. Combine only UTXOs you are comfortable linking on-chain.",
    "title": "Bitcoin UTXO Consolidation: Best Time and Cost | AutoCat",
    "desc": "Consolidation spends many small UTXOs into one larger output. It costs a fee based on the number of inputs, so the best time is when mempool fees are low (a few sat/vB) and you do not need to spend…",
    "keywords": "crypto btc utxo consolidation timing, bitcoin · utxo & fees, when is the best time to consolidate bitcoin utxos",
    "lede": "Each input adds weight; a consolidation transaction pays for all inputs once and yields a single UTXO that is cheap to spend later.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Consolidation spends many small UTXOs into one larger output."
      },
      {
        "b": "Most common cause.",
        "t": "Consolidation is done during a fee spike and costs more than it saves."
      },
      {
        "b": "The fix.",
        "t": "Consolidate when mempool fees are low (check mempool.space)."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Each input adds weight; a consolidation transaction pays for all inputs once and yields a single UTXO that is cheap to spend later."
        ],
        "code": {
          "lines": [
            "// inputs: N UTXOs (e.g. 50 P2WPKH inputs ~ 68 vB each)",
            "// output: 1 P2WPKH (~31 vB) + overhead",
            "",
            "// cost = vsize * current fee rate",
            "// future saving: fewer inputs when spending"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Consolidation is done during a fee spike and costs more than it saves.",
          "KYC and non-KYC UTXOs are merged and link identities on-chain.",
          "An inscription or rare UTXO is swept into consolidation and lost as an inscription."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Consolidate when mempool fees are low (check mempool.space).",
          "Exclude inscription UTXOs with coin control.",
          "Separate coins by privacy group before consolidating."
        ]
      }
    ],
    "faq": [
      {
        "q": "When is the best time to consolidate Bitcoin UTXOs?",
        "a": "Consolidation spends many small UTXOs into one larger output. It costs a fee based on the number of inputs, so the best time is when mempool fees are low (a few sat/vB) and you do not need to spend immediately. Consolidating during a fee spike can cost more than the future savings; consolidating small UTXOs also reduces future transaction sizes. Combine only UTXOs you are comfortable linking on-chain."
      },
      {
        "q": "Does consolidation change privacy?",
        "a": "It links all merged UTXOs to one output, which can reveal they belong to one wallet."
      },
      {
        "q": "How many inputs should I consolidate?",
        "a": "Enough to keep future transactions small; very large consolidations can be slow to relay and costly in one go."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Why does my Bitcoin wallet say 'Insufficient funds' when I have enough balance?",
        "d": "A Bitcoin wallet can only spend UTXOs that are confirmed and not already reserved; coins from an unconfirmed incoming transaction, change…"
      },
      {
        "h": "/qa/crypto-btc-utxo-consolidation-fee.html",
        "t": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
        "d": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small UTXOs…"
      }
    ]
  },
  {
    "slug": "crypto-btc-outpoint-txid-vout-explained",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "What is a transaction outpoint (txid and vout) in Bitcoin?",
    "shortQ": "A UTXO is identified by an outpoint: the transaction id (txid) of the transaction that created it and the output index (vout, starting at 0) within that transaction. Every input in a Bitcoin transaction references an outpoint it spends; a raw transaction shows prevout txid and vout for each input. Locking or freeing a coin in a wallet operates on these outpoints.",
    "title": "Bitcoin Outpoint: txid + vout Identifies a UTXO | AutoCat",
    "desc": "A UTXO is identified by an outpoint: the transaction id (txid) of the transaction that created it and the output index (vout, starting at 0) within that transaction.",
    "keywords": "crypto btc outpoint txid vout, bitcoin · utxo & fees, what is a transaction outpoint (txid and vout) in bitcoin",
    "lede": "Bitcoin has no accounts; value is tracked as outputs, and an outpoint is the pointer to one unspent output.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A UTXO is identified by an outpoint: the transaction id (txid) of the transaction that created it and the output index (vout, starting at 0) within that transaction."
      },
      {
        "b": "Most common cause.",
        "t": "vout is treated as the transaction's output count rather than a zero-based index."
      },
      {
        "b": "The fix.",
        "t": "Reference UTXOs by txid and vout exactly as the wallet shows."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Bitcoin has no accounts; value is tracked as outputs, and an outpoint is the pointer to one unspent output."
        ],
        "code": {
          "lines": [
            "outpoint = txid (32 bytes, hex) || vout (uint32)",
            "// raw tx input: prev_txid, prev_vout, scriptSig, sequence",
            "",
            "// example: txid 4a5e...c9 vout 1"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "vout is treated as the transaction's output count rather than a zero-based index.",
          "The txid is taken from a SegWit wtxid and the outpoint does not exist.",
          "The same outpoint is spent twice (double spend) and one transaction is rejected."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Reference UTXOs by txid and vout exactly as the wallet shows.",
          "Use the txid (not wtxid) for outpoints.",
          "Check an outpoint is unspent on an explorer before manual construction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a transaction outpoint (txid and vout) in Bitcoin?",
        "a": "A UTXO is identified by an outpoint: the transaction id (txid) of the transaction that created it and the output index (vout, starting at 0) within that transaction. Every input in a Bitcoin transaction references an outpoint it spends; a raw transaction shows prevout txid and vout for each input. Locking or freeing a coin in a wallet operates on these outpoints."
      },
      {
        "q": "Can vout be 0?",
        "a": "Yes, outputs are numbered from 0; the first output is vout 0."
      },
      {
        "q": "What is a coinbase outpoint?",
        "a": "The outpoint of a coinbase transaction's output, spendable after 100 confirmations."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
        "d": "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while…"
      },
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Why does my Bitcoin transaction fail with 'min relay fee not met'?",
        "d": "Bitcoin nodes refuse to relay a transaction whose fee rate is below their minimum relay fee, usually 1 sat/vB on the default node but…"
      }
    ]
  },
  {
    "slug": "crypto-btc-fee-rate-vbytes-formula-inputs",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "How do I estimate a Bitcoin transaction fee from inputs, outputs and sat/vB?",
    "shortQ": "Fee = vsize × fee rate: for a typical transaction, start with about 10.5 vB overhead, add the input sizes (P2PKH ~148 vB, P2SH-P2WPKH ~91 vB, P2WPKH ~68 vB, P2TR key path ~57.5-58 vB) and output sizes (~34 vB P2PKH, ~31 vB P2WPKH/P2TR, ~43 vB P2WSH), then multiply the total by the fee rate in sat/vB. Add a bit for signatures and script path spends.",
    "title": "Bitcoin Fee Estimation: Input vsize, Output vsize and sat/vB | AutoCat",
    "desc": "Fee = vsize × fee rate: for a typical transaction, start with about 10.5 vB overhead, add the input sizes (P2PKH ~148 vB, P2SH-P2WPKH ~91 vB, P2WPKH ~68 vB, P2TR key path ~57.5-58 vB) and output…",
    "keywords": "crypto btc fee rate vbytes, bitcoin · utxo & fees, how do i estimate a bitcoin transaction fee from inputs, outputs and sat/vb",
    "lede": "Weight-based fee estimation uses the vsize of each input and output type, which wallets know from the UTXO's script type.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fee = vsize × fee rate: for a typical transaction, start with about 10.5 vB overhead, add the input sizes (P2PKH ~148 vB, P2SH-P2WPKH ~91 vB, P2WPKH ~68 vB, P2TR key path ~57.5-58 vB) and output sizes (~34 vB P2PKH, ~31 vB P2WPKH/P2TR, ~43 vB P2WSH), then multiply the total by the fee rate in sat/vB."
      },
      {
        "b": "Most common cause.",
        "t": "The fee is computed from raw byte size instead of vsize and overpays for SegWit inputs."
      },
      {
        "b": "The fix.",
        "t": "Determine each UTXO's script type before estimating its input vsize."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Weight-based fee estimation uses the vsize of each input and output type, which wallets know from the UTXO's script type."
        ],
        "code": {
          "lines": [
            "// approximate vsize",
            "overhead: ~10.5 vB",
            "P2PKH in: 148, P2SH-P2WPKH in: 91, P2WPKH in: 68, P2TR in: 57.5",
            "P2PKH out: 34, P2WPKH/P2TR out: 31, P2WSH out: 43",
            "",
            "fee = ceil(vsize * sat_per_vb)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The fee is computed from raw byte size instead of vsize and overpays for SegWit inputs.",
          "The script type of an input is assumed to be P2WPKH when it is P2PKH.",
          "A script path Taproot spend is estimated like a key path and underpays."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Determine each UTXO's script type before estimating its input vsize.",
          "Add the change output if it is above dust.",
          "Use the wallet's estimate or a coin selection library that computes vsize."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I estimate a Bitcoin transaction fee from inputs, outputs and sat/vB?",
        "a": "Fee = vsize × fee rate: for a typical transaction, start with about 10.5 vB overhead, add the input sizes (P2PKH ~148 vB, P2SH-P2WPKH ~91 vB, P2WPKH ~68 vB, P2TR key path ~57.5-58 vB) and output sizes (~34 vB P2PKH, ~31 vB P2WPKH/P2TR, ~43 vB P2WSH), then multiply the total by the fee rate in sat/vB. Add a bit for signatures and script path spends."
      },
      {
        "q": "What fee rate should I use?",
        "a": "Check the mempool and pick a rate for your urgency: low for waiting, higher for next-block confirmation."
      },
      {
        "q": "Is the fee charged per input?",
        "a": "The fee is for the whole transaction's vsize, which grows with the number and type of inputs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Why does my Bitcoin transaction fail with 'min relay fee not met'?",
        "d": "Bitcoin nodes refuse to relay a transaction whose fee rate is below their minimum relay fee, usually 1 sat/vB on the default node but…"
      },
      {
        "h": "/qa/crypto-btc-mempool-fee-tiers-sat-vb.html",
        "t": "How do I read Bitcoin mempool fee estimates in sat/vB and choose a confirmation target?",
        "d": "Bitcoin fee estimators report satoshis per virtual byte for a confirmation target such as next block, half an hour, an hour or economy;…"
      }
    ]
  },
  {
    "slug": "crypto-btc-vsize-calc-overhead",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "Why does my Bitcoin transaction's virtual size differ from its byte size?",
    "shortQ": "A SegWit transaction's virtual size (vsize) is smaller than its serialized byte size because witness bytes are discounted: weight = base_size × 3 + total_size and vsize = ceil(weight / 4). Fee rates are in sat/vB of vsize, not raw bytes. A transaction with 200 bytes of base data and 100 bytes of witness is 300 bytes but 175 vB, so paying 300 × rate would overpay.",
    "title": "Bitcoin vsize vs Size: Weight Units and SegWit Discount | AutoCat",
    "desc": "A SegWit transaction's virtual size (vsize) is smaller than its serialized byte size because witness bytes are discounted: weight = base_size × 3 + total_size and vsize = ceil(weight / 4).",
    "keywords": "crypto btc vsize calc overhead, bitcoin · utxo & fees, why does my bitcoin transaction's virtual size differ from its byte size",
    "lede": "SegWit weight units price base bytes at 4 WU and witness bytes at 1 WU; vsize is weight divided by 4.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A SegWit transaction's virtual size (vsize) is smaller than its serialized byte size because witness bytes are discounted: weight = base_size × 3 + total_size and vsize = ceil(weight / 4)."
      },
      {
        "b": "Most common cause.",
        "t": "Raw byte size is multiplied by the fee rate and the transaction overpays."
      },
      {
        "b": "The fix.",
        "t": "Compute weight and vsize, then multiply by the fee rate."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "SegWit weight units price base bytes at 4 WU and witness bytes at 1 WU; vsize is weight divided by 4."
        ],
        "code": {
          "lines": [
            "weight = base * 3 + total   (total = base + witness)",
            "vsize = ceil(weight / 4)",
            "",
            "// example: base 200, witness 100 -> total 300",
            "// weight = 600 + 300 = 900 -> vsize 225"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Raw byte size is multiplied by the fee rate and the transaction overpays.",
          "vsize is rounded down and the fee rate is marginally under.",
          "Witness bytes are excluded from the weight altogether."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute weight and vsize, then multiply by the fee rate.",
          "Use a wallet/library that reports vsize.",
          "Check the explorer shows the same vsize and fee rate."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Bitcoin transaction's virtual size differ from its byte size?",
        "a": "A SegWit transaction's virtual size (vsize) is smaller than its serialized byte size because witness bytes are discounted: weight = base_size × 3 + total_size and vsize = ceil(weight / 4). Fee rates are in sat/vB of vsize, not raw bytes. A transaction with 200 bytes of base data and 100 bytes of witness is 300 bytes but 175 vB, so paying 300 × rate would overpay."
      },
      {
        "q": "Is the fee based on vsize for legacy transactions too?",
        "a": "Yes, but for legacy transactions vsize equals the byte size (no witness discount)."
      },
      {
        "q": "What is the transaction weight limit?",
        "a": "Standard transactions are limited to 400,000 weight units (100,000 vB)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-utxo-consolidation-fee.html",
        "t": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
        "d": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small UTXOs…"
      },
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Why does my Bitcoin transaction fail with 'min relay fee not met'?",
        "d": "Bitcoin nodes refuse to relay a transaction whose fee rate is below their minimum relay fee, usually 1 sat/vB on the default node but…"
      }
    ]
  },
  {
    "slug": "crypto-btc-rbf-bump-fee-rule-calculation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "What fee does a Bitcoin RBF replacement need to pay?",
    "shortQ": "Under BIP-125, a replacement transaction must pay a higher absolute fee than the transaction(s) it replaces, and also a higher fee rate, with an increment of at least the node's incremental relay fee (about 1 sat/vB) on top. Some nodes/policies also require the new transaction to pay for any new inputs' bandwidth. In practice, when bumping a stuck transaction, raise the fee rate by enough to cover the original fee plus the bump in the new vsize.",
    "title": "Bitcoin RBF Rules: Higher Fee and Higher Fee Rate than Original | AutoCat",
    "desc": "Under BIP-125, a replacement transaction must pay a higher absolute fee than the transaction(s) it replaces, and also a higher fee rate, with an increment of at least the node's incremental relay fee…",
    "keywords": "crypto btc rbf bump fee, bitcoin · utxo & fees, what fee does a bitcoin rbf replacement need to pay",
    "lede": "Replacement rules prevent spam and ensure miners prefer the replacement: the new transaction must outbid the old one in fee and fee rate.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Under BIP-125, a replacement transaction must pay a higher absolute fee than the transaction(s) it replaces, and also a higher fee rate, with an increment of at least the node's incremental relay fee (about 1 sat/vB) on top."
      },
      {
        "b": "Most common cause.",
        "t": "The bump keeps the same fee rate and the replacement is rejected."
      },
      {
        "b": "The fix.",
        "t": "Use the wallet's bumpfee, which computes the required increase."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Replacement rules prevent spam and ensure miners prefer the replacement: the new transaction must outbid the old one in fee and fee rate."
        ],
        "code": {
          "lines": [
            "new_fee > old_fee (all replaced txs)",
            "new_fee_rate > old_fee_rate + incremental_relay_fee",
            "// e.g. old 1000 sat at 5 sat/vB (200 vB)",
            "// new 300 vB: need fee > 1000 + (6 * 300) ~ 2800 sat"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bump keeps the same fee rate and the replacement is rejected.",
          "The new transaction adds inputs and the needed fee grows with them.",
          "The old transaction did not signal RBF and the replacement is rejected by nodes."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the wallet's bumpfee, which computes the required increase.",
          "Compute the new fee from the new vsize times a higher rate, above the old absolute fee.",
          "Signal RBF with nSequence 0xfffffffd (or below 0xfffffffe) on the original transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fee does a Bitcoin RBF replacement need to pay?",
        "a": "Under BIP-125, a replacement transaction must pay a higher absolute fee than the transaction(s) it replaces, and also a higher fee rate, with an increment of at least the node's incremental relay fee (about 1 sat/vB) on top. Some nodes/policies also require the new transaction to pay for any new inputs' bandwidth. In practice, when bumping a stuck transaction, raise the fee rate by enough to cover the original fee plus the bump in the new vsize."
      },
      {
        "q": "What if the original did not signal RBF?",
        "a": "Standard nodes won't replace it; you can only wait or use CPFP if a child exists."
      },
      {
        "q": "Is there a maximum replacement fee?",
        "a": "No protocol maximum, but nodes have a maxfeerate safety limit for absurd fees."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Why does my Bitcoin wallet say 'Insufficient funds' when I have enough balance?",
        "d": "A Bitcoin wallet can only spend UTXOs that are confirmed and not already reserved; coins from an unconfirmed incoming transaction, change…"
      },
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Why does my Bitcoin transaction fail with 'min relay fee not met'?",
        "d": "Bitcoin nodes refuse to relay a transaction whose fee rate is below their minimum relay fee, usually 1 sat/vB on the default node but…"
      }
    ]
  },
  {
    "slug": "crypto-btc-sequence-rbf-signal-0xfffffffd",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "How do I signal RBF in a Bitcoin transaction's nSequence?",
    "shortQ": "A transaction signals BIP-125 replaceability when at least one input has an nSequence value lower than 0xfffffffe (the common choice is 0xfffffffd). Wallets that want RBF on by default set this sequence on inputs. A sequence of 0xffffffff disables both nLockTime and RBF for the input; 0xfffffffe allows locktime but not RBF. Note nSequence is also used for relative locktimes (BIP-68) when its high bit is clear.",
    "title": "RBF Signaling: nSequence Below 0xfffffffe Enables Replacement | AutoCat",
    "desc": "A transaction signals BIP-125 replaceability when at least one input has an nSequence value lower than 0xfffffffe (the common choice is 0xfffffffd).",
    "keywords": "crypto btc sequence rbf signal, bitcoin · utxo & fees, how do i signal rbf in a bitcoin transaction's nsequence",
    "lede": "BIP-125 opted-in RBF is signaled per input via nSequence; nodes will only replace transactions that signal.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A transaction signals BIP-125 replaceability when at least one input has an nSequence value lower than 0xfffffffe (the common choice is 0xfffffffd)."
      },
      {
        "b": "Most common cause.",
        "t": "All inputs are left at 0xffffffff and the transaction cannot be replaced."
      },
      {
        "b": "The fix.",
        "t": "Set nSequence to 0xfffffffd on inputs when creating a replaceable transaction."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "BIP-125 opted-in RBF is signaled per input via nSequence; nodes will only replace transactions that signal."
        ],
        "code": {
          "lines": [
            "0xffffffff -> final, no RBF, no locktime",
            "0xfffffffe -> locktime allowed, no RBF signal",
            "0xfffffffd -> signals RBF (and locktime)",
            "",
            "// set nSequence = 0xfffffffd on at least one input"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "All inputs are left at 0xffffffff and the transaction cannot be replaced.",
          "RBF is expected to be enabled by nLockTime; it is sequence-based.",
          "nSequence is set to a small value (< 0x80000000) and it is interpreted as a relative locktime instead of just an RBF signal."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set nSequence to 0xfffffffd on inputs when creating a replaceable transaction.",
          "Use the wallet's RBF option rather than editing raw fields.",
          "For time-locked inputs avoid mixing relative-locktime values with RBF."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I signal RBF in a Bitcoin transaction's nSequence?",
        "a": "A transaction signals BIP-125 replaceability when at least one input has an nSequence value lower than 0xfffffffe (the common choice is 0xfffffffd). Wallets that want RBF on by default set this sequence on inputs. A sequence of 0xffffffff disables both nLockTime and RBF for the input; 0xfffffffe allows locktime but not RBF. Note nSequence is also used for relative locktimes (BIP-68) when its high bit is clear."
      },
      {
        "q": "Does every input need to signal RBF?",
        "a": "BIP-125 requires at least one input to signal; all inputs are replaced together."
      },
      {
        "q": "Can a replaced transaction be replaced again?",
        "a": "Yes, as long as the replacement also signals and pays the higher fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "How does Replace-by-Fee (RBF) unstick a Bitcoin transaction, and why is RBF not available?",
        "d": "RBF lets you replace an unconfirmed transaction with a higher-fee one using the same inputs, only if the original signals replaceability…"
      },
      {
        "h": "/qa/crypto-btc-batch-transaction-multiple-outputs.html",
        "t": "How does a Bitcoin batching transaction pay many recipients, and how much does it save?",
        "d": "A batch is one Bitcoin transaction with many recipient outputs: the input and header cost is paid once instead of once per payment, so each…"
      }
    ]
  },
  {
    "slug": "crypto-btc-nlocktime-blockheight-vs-timestamp",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "Does nLockTime use a block height or a timestamp?",
    "shortQ": "nLockTime is either a block height (values below 500,000,000) or a Unix timestamp (values at or above 500,000,000). A transaction with nLockTime is not final until the block height/timestamp is reached, provided at least one input has nSequence below 0xffffffff (otherwise the transaction is treated as final anyway). Wallets often set nLockTime to the current block height for fee sniping protection.",
    "title": "Bitcoin nLockTime: Block Height Below 500M, Timestamps Above | AutoCat",
    "desc": "nLockTime is either a block height (values below 500,000,000) or a Unix timestamp (values at or above 500,000,000).",
    "keywords": "crypto btc nlocktime blockheight vs, bitcoin · utxo & fees, does nlocktime use a block height or a timestamp",
    "lede": "Bitcoin uses the 500,000,000 threshold to distinguish height-based and time-based locktimes; nSequence non-final enables the lock.",
    "short": [
      {
        "b": "The short answer.",
        "t": "nLockTime is either a block height (values below 500,000,000) or a Unix timestamp (values at or above 500,000,000)."
      },
      {
        "b": "Most common cause.",
        "t": "A timestamp value is set as nLockTime while nSequence is 0xffffffff and the lock is ignored."
      },
      {
        "b": "The fix.",
        "t": "Use a height below 500M or a timestamp above it, and set an input sequence below 0xffffffff."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Bitcoin uses the 500,000,000 threshold to distinguish height-based and time-based locktimes; nSequence non-final enables the lock."
        ],
        "code": {
          "lines": [
            "nLockTime < 500_000_000 -> block height",
            "nLockTime >= 500_000_000 -> unix timestamp",
            "nSequence == 0xffffffff -> locktime disabled for that input",
            "",
            "// common: nLockTime = current block height"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A timestamp value is set as nLockTime while nSequence is 0xffffffff and the lock is ignored.",
          "A block height is given above 500M and it is interpreted as a year-1987 timestamp.",
          "The locktime is expected to prevent spending until a date, but nSequence disables it."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a height below 500M or a timestamp above it, and set an input sequence below 0xffffffff.",
          "Use OP_CHECKLOCKTIMEVERIFY in the script for a hard consensus lock.",
          "Test with small heights on signet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does nLockTime use a block height or a timestamp?",
        "a": "nLockTime is either a block height (values below 500,000,000) or a Unix timestamp (values at or above 500,000,000). A transaction with nLockTime is not final until the block height/timestamp is reached, provided at least one input has nSequence below 0xffffffff (otherwise the transaction is treated as final anyway). Wallets often set nLockTime to the current block height for fee sniping protection."
      },
      {
        "q": "Is nLockTime enforced by consensus?",
        "a": "Yes as a finality rule, but the transaction is still valid to broadcast; miners won't include it before the lock and nSequence rules."
      },
      {
        "q": "Why set nLockTime to the current height?",
        "a": "Anti-fee-sniping: it stops a miner from re-mining old transactions with fees in a reorg."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exodus-wallet-high-btc-fee.html",
        "t": "Why is Exodus quoting such a high Bitcoin network fee, and how do I lower it?",
        "d": "Bitcoin fees are set by the mempool and sized in sat/vB by the transaction's inputs and outputs; Exodus's fastest preset follows current…"
      },
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
        "d": "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while…"
      }
    ]
  },
  {
    "slug": "crypto-btc-bip68-relative-locktime-16bit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "How does BIP-68 relative locktime encode a delay in nSequence?",
    "shortQ": "BIP-68 turns nSequence into a relative locktime when bit 31 (the disable flag) is clear. Bit 22 selects the unit: 0 means blocks, 1 means 512-second units; the low 16 bits hold the delay value. The input can only be included in a block at least that many blocks (or 512-second units) after the output it spends was confirmed. OP_CHECKSEQUENCEVERIFY in a script enforces the same rule.",
    "title": "BIP-68 Relative Locktime: Blocks or 512-Second Units in nSequence | AutoCat",
    "desc": "BIP-68 turns nSequence into a relative locktime when bit 31 (the disable flag) is clear. Bit 22 selects the unit: 0 means blocks, 1 means 512-second units; the low 16 bits hold the delay value.",
    "keywords": "crypto btc bip68 relative locktime, bitcoin · utxo & fees, how does bip-68 relative locktime encode a delay in nsequence",
    "lede": "Relative locktime lets a script or wallet say 'locked for N blocks after receipt' using the input's sequence field rather than an absolute height.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BIP-68 turns nSequence into a relative locktime when bit 31 (the disable flag) is clear."
      },
      {
        "b": "Most common cause.",
        "t": "The sequence value is above 0x80000000 and relative locktime is disabled."
      },
      {
        "b": "The fix.",
        "t": "Encode the delay with the right type bit and value, bit 31 clear."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Relative locktime lets a script or wallet say 'locked for N blocks after receipt' using the input's sequence field rather than an absolute height."
        ],
        "code": {
          "lines": [
            "nSequence bits:",
            "bit 31: disable flag (1 = no relative lock)",
            "bit 22: type (0 blocks, 1 = 512s units)",
            "bits 0-15: value",
            "",
            "// 144 blocks: 0x00400090 (type 0) -> 144"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The sequence value is above 0x80000000 and relative locktime is disabled.",
          "A delay is entered as blocks when the type bit is set for time units.",
          "The script uses CSV with a value the spending input's sequence does not satisfy."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Encode the delay with the right type bit and value, bit 31 clear.",
          "Use OP_CHECKSEQUENCEVERIFY with the same value in the script.",
          "Verify with a simulator and testnet transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does BIP-68 relative locktime encode a delay in nSequence?",
        "a": "BIP-68 turns nSequence into a relative locktime when bit 31 (the disable flag) is clear. Bit 22 selects the unit: 0 means blocks, 1 means 512-second units; the low 16 bits hold the delay value. The input can only be included in a block at least that many blocks (or 512-second units) after the output it spends was confirmed. OP_CHECKSEQUENCEVERIFY in a script enforces the same rule."
      },
      {
        "q": "What is the maximum relative delay in blocks?",
        "a": "65,535 blocks (the 16-bit value); in time units 65,535 × 512 seconds."
      },
      {
        "q": "Does CSV require BIP-68?",
        "a": "Yes; OP_CHECKSEQUENCEVERIFY relies on transaction version >= 2 and BIP-68 sequence semantics."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-utxo-consolidation-fee.html",
        "t": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
        "d": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small UTXOs…"
      },
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "How does Replace-by-Fee (RBF) unstick a Bitcoin transaction, and why is RBF not available?",
        "d": "RBF lets you replace an unconfirmed transaction with a higher-fee one using the same inputs, only if the original signals replaceability…"
      }
    ]
  },
  {
    "slug": "crypto-btc-tx-standardness-100kvb-weight",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "What makes a Bitcoin transaction non-standard and refuse to relay?",
    "shortQ": "Standardness is a relay policy, not consensus: nodes reject transactions that exceed 400,000 weight units (100,000 vB), have outputs below dust, use non-standard scripts (bare multisig with too many keys, unknown witness versions), have too many sigops, or pay below the minimum relay fee (1 sat/vB). A miner could include a non-standard transaction, but standard nodes will not relay it, so a wallet must build standard transactions to be broadcast.",
    "title": "Bitcoin Standardness: 100k vB Weight, Dust, Script Rules | AutoCat",
    "desc": "Standardness is a relay policy, not consensus: nodes reject transactions that exceed 400,000 weight units (100,000 vB), have outputs below dust, use non-standard scripts (bare multisig with too many…",
    "keywords": "crypto btc tx standardness 100kvb, bitcoin · utxo & fees, what makes a bitcoin transaction non-standard and refuse to relay",
    "lede": "Policy rules protect the network from spam and malleability vectors; wallets and nodes enforce them before mempool acceptance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Standardness is a relay policy, not consensus: nodes reject transactions that exceed 400,000 weight units (100,000 vB), have outputs below dust, use non-standard scripts (bare multisig with too many keys, unknown witness versions), have too many sigops, or pay below the minimum relay fee (1 sat/vB)."
      },
      {
        "b": "Most common cause.",
        "t": "A large batch transaction exceeds 100k vB and is rejected by peers."
      },
      {
        "b": "The fix.",
        "t": "Split large batches into several standard transactions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Policy rules protect the network from spam and malleability vectors; wallets and nodes enforce them before mempool acceptance."
        ],
        "code": {
          "lines": [
            "// common standardness limits",
            "max weight: 400,000 WU (100,000 vB)",
            "min relay fee: 1 sat/vB",
            "dust outputs: rejected",
            "script limits, sigops limits, version/sequence rules",
            "",
            "// error: min relay fee not met / dust / too-long"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A large batch transaction exceeds 100k vB and is rejected by peers.",
          "A dust change output is created and the transaction is non-standard.",
          "The fee rate is below the node's minrelaytxfee and the tx is not accepted."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Split large batches into several standard transactions.",
          "Let the wallet handle dust and change.",
          "Check the node accepts the tx (testmempoolaccept) before broadcasting."
        ]
      }
    ],
    "faq": [
      {
        "q": "What makes a Bitcoin transaction non-standard and refuse to relay?",
        "a": "Standardness is a relay policy, not consensus: nodes reject transactions that exceed 400,000 weight units (100,000 vB), have outputs below dust, use non-standard scripts (bare multisig with too many keys, unknown witness versions), have too many sigops, or pay below the minimum relay fee (1 sat/vB). A miner could include a non-standard transaction, but standard nodes will not relay it, so a wallet must build standard transactions to be broadcast."
      },
      {
        "q": "Can a non-standard transaction be mined?",
        "a": "Yes by a miner that includes it directly, but it will not propagate through the network."
      },
      {
        "q": "Is standardness the same on every node?",
        "a": "Defaults match Bitcoin Core policy; some nodes run custom policies (e.g., Knots) with extra restrictions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
        "d": "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while…"
      },
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why is my Bitcoin transaction still unconfirmed, and how do I unstick it?",
        "d": "Its fee rate is below what miners are taking; use RBF or CPFP to raise it"
      }
    ]
  },
  {
    "slug": "crypto-btc-high-fee-transaction-not-confirming",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "Why is my high-fee Bitcoin transaction still unconfirmed?",
    "shortQ": "A transaction with a fee rate that looked high when sent can sit unconfirmed if the mempool backlog grew and the market rate moved above it, or if the fee was attached to a different vsize than assumed (large witness/script path). Being in the mempool is not a guarantee; check the transaction's current fee rate against the mempool's minimum and bump it with RBF if it signals, or use a child transaction (CPFP) to accelerate it.",
    "title": "High-Fee Bitcoin Tx Stuck: Mempool Backlog and Fee Estimation | AutoCat",
    "desc": "A transaction with a fee rate that looked high when sent can sit unconfirmed if the mempool backlog grew and the market rate moved above it, or if the fee was attached to a different vsize than…",
    "keywords": "crypto btc high fee transaction, bitcoin · utxo & fees, why is my high-fee bitcoin transaction still unconfirmed",
    "lede": "Miners select by fee rate (sat/vB) from the mempool; a backlog pushes the inclusion threshold up and lower-rate transactions wait.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A transaction with a fee rate that looked high when sent can sit unconfirmed if the mempool backlog grew and the market rate moved above it, or if the fee was attached to a different vsize than assumed (large witness/script path)."
      },
      {
        "b": "Most common cause.",
        "t": "The fee was calculated on raw bytes instead of vsize, so the effective rate is lower than thought."
      },
      {
        "b": "The fix.",
        "t": "Calculate the effective fee rate from the actual vsize on an explorer."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Miners select by fee rate (sat/vB) from the mempool; a backlog pushes the inclusion threshold up and lower-rate transactions wait."
        ],
        "code": {
          "lines": [
            "// check: tx fee / vsize = fee rate",
            "// mempool.space: next block min fee rate",
            "// if rate < current market -> wait or bump",
            "",
            "// RBF: wallet bumpfee / CPFP: child with high fee"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The fee was calculated on raw bytes instead of vsize, so the effective rate is lower than thought.",
          "The mempool spiked after sending and the rate is now below the next-block threshold.",
          "The transaction has a low-fee ancestor in the mempool that miners must include first."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Calculate the effective fee rate from the actual vsize on an explorer.",
          "Use RBF bump or CPFP if the rate is below the current market.",
          "Check unconfirmed ancestors; an ancestor chain needs a package-level fee bump."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my high-fee Bitcoin transaction still unconfirmed?",
        "a": "A transaction with a fee rate that looked high when sent can sit unconfirmed if the mempool backlog grew and the market rate moved above it, or if the fee was attached to a different vsize than assumed (large witness/script path). Being in the mempool is not a guarantee; check the transaction's current fee rate against the mempool's minimum and bump it with RBF if it signals, or use a child transaction (CPFP) to accelerate it."
      },
      {
        "q": "How long can a transaction stay in the mempool?",
        "a": "Default mempool expiry is about two weeks; after that it is dropped and must be rebroadcast."
      },
      {
        "q": "Does a higher absolute fee always help?",
        "a": "Only the fee rate matters for selection; a large transaction with a high absolute fee can still have a low rate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Why does my Bitcoin wallet say 'Insufficient funds' when I have enough balance?",
        "d": "A Bitcoin wallet can only spend UTXOs that are confirmed and not already reserved; coins from an unconfirmed incoming transaction, change…"
      },
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
        "d": "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while…"
      }
    ]
  },
  {
    "slug": "crypto-btc-sendrawtransaction-maxfeerate-error",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "Why does sendrawtransaction reject my transaction with max feerate exceeded?",
    "shortQ": "Bitcoin Core's sendrawtransaction has a maxfeerate parameter (default 0.10 BTC per 1,000 vB) and refuses transactions whose fee rate exceeds it, as a safety check against bugs that would burn funds in fees. The error mentions 'max feerate' or 'absurdly-high-fee'. Fix the fee calculation or, if the high fee is intentional, broadcast through a node/API using the explicit maxfeerate field (or set it to 0 to disable the check).",
    "title": "Bitcoin Core maxfeerate: Absurdly High Fee Rejection | AutoCat",
    "desc": "Bitcoin Core's sendrawtransaction has a maxfeerate parameter (default 0.10 BTC per 1,000 vB) and refuses transactions whose fee rate exceeds it, as a safety check against bugs that would burn funds…",
    "keywords": "crypto btc sendrawtransaction maxfeerate error, bitcoin · utxo & fees, why does sendrawtransaction reject my transaction with max feerate exceeded",
    "lede": "The maxfeerate guard catches wallet bugs (like a fee computed in the wrong unit) before an irreversible broadcast.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bitcoin Core's sendrawtransaction has a maxfeerate parameter (default 0.10 BTC per 1,000 vB) and refuses transactions whose fee rate exceeds it, as a safety check against bugs that would burn funds in fees."
      },
      {
        "b": "Most common cause.",
        "t": "The fee was computed in satoshis per byte and multiplied twice, producing an absurd rate."
      },
      {
        "b": "The fix.",
        "t": "Recheck fee = vsize × rate and the change output amount."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "The maxfeerate guard catches wallet bugs (like a fee computed in the wrong unit) before an irreversible broadcast."
        ],
        "code": {
          "lines": [
            "sendrawtransaction \"hex\" maxfeerate",
            "// default maxfeerate: 0.10 BTC/kvB",
            "// error: \"max feerate exceeded\" or \"absurdly-high-fee\"",
            "",
            "// override (only if intentional): maxfeerate: 0"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The fee was computed in satoshis per byte and multiplied twice, producing an absurd rate.",
          "The transaction fee was set to the entire input value by mistake.",
          "The wallet used a very high fee to force confirmation and the node refused."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Recheck fee = vsize × rate and the change output amount.",
          "Use testmempoolaccept to preview errors before broadcasting.",
          "Only override maxfeerate when you are sure the fee is intentional."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does sendrawtransaction reject my transaction with max feerate exceeded?",
        "a": "Bitcoin Core's sendrawtransaction has a maxfeerate parameter (default 0.10 BTC per 1,000 vB) and refuses transactions whose fee rate exceeds it, as a safety check against bugs that would burn funds in fees. The error mentions 'max feerate' or 'absurdly-high-fee'. Fix the fee calculation or, if the high fee is intentional, broadcast through a node/API using the explicit maxfeerate field (or set it to 0 to disable the check)."
      },
      {
        "q": "Is maxfeerate a consensus rule?",
        "a": "No. It is a Bitcoin Core RPC safety limit; a miner could still include the transaction if broadcast elsewhere."
      },
      {
        "q": "What is an 'absurd fee' in practice?",
        "a": "Core treats more than 0.1 BTC/kvB as above the default threshold; most wallets stay far below."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-nlocktime-sequence-anti-fee-sniping.html",
        "t": "What are nLockTime and nSequence in a Bitcoin transaction, and why is locktime set to a recent block?",
        "d": "nLockTime is the earliest block height or timestamp a transaction may be mined, and nSequence is a per-input field that enables or disables…"
      },
      {
        "h": "/qa/crypto-btc-cpfp-child-pays-for-parent.html",
        "t": "My Bitcoin transaction is stuck and it does not signal RBF — how does CPFP work?",
        "d": "CPFP pays for the stuck transaction by spending one of its unconfirmed outputs in a new child transaction with a high fee, so a miner that…"
      }
    ]
  },
  {
    "slug": "crypto-btc-bumpfee-wallet-rbf-command",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "How do I bump the fee of a stuck transaction in Bitcoin Core or a wallet?",
    "shortQ": "In Bitcoin Core, walletbumpfee (or bumpfee in the console) replaces a stuck wallet transaction with a higher-fee version, adding the extra fee from a new change output or a specified input. It requires the original transaction to be replaceable (RBF signaled) and unconfirmed; you can set the new fee rate or let the wallet estimate. Most GUI wallets expose this as 'Speed up' or 'Bump fee'. If the transaction didn't signal RBF, use CPFP instead.",
    "title": "Bitcoin bumpfee: Replacing a Stuck Transaction with Higher Fee | AutoCat",
    "desc": "In Bitcoin Core, walletbumpfee (or bumpfee in the console) replaces a stuck wallet transaction with a higher-fee version, adding the extra fee from a new change output or a specified input.",
    "keywords": "crypto btc bumpfee wallet rbf, bitcoin · utxo & fees, how do i bump the fee of a stuck transaction in bitcoin core or a wallet",
    "lede": "bumpfee creates a replacement transaction spending the same inputs (and maybe new ones) with a higher fee, under BIP-125 rules.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Bitcoin Core, walletbumpfee (or bumpfee in the console) replaces a stuck wallet transaction with a higher-fee version, adding the extra fee from a new change output or a specified input."
      },
      {
        "b": "Most common cause.",
        "t": "bumpfee is called on a transaction that did not signal RBF and it fails."
      },
      {
        "b": "The fix.",
        "t": "Use bumpfee/bump fee on an unconfirmed RBF-signaling transaction."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "bumpfee creates a replacement transaction spending the same inputs (and maybe new ones) with a higher fee, under BIP-125 rules."
        ],
        "code": {
          "lines": [
            "bitcoin-cli bumpfee <txid> '{\"fee_rate\": 20}'",
            "// or GUI: transaction details -> bump fee",
            "",
            "// requires: unconfirmed + RBF signal",
            "// alternative: CPFP with a child"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "bumpfee is called on a transaction that did not signal RBF and it fails.",
          "The transaction has already confirmed and no replacement is possible.",
          "The bumped fee is computed from raw bytes and the new rate is still below market."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use bumpfee/bump fee on an unconfirmed RBF-signaling transaction.",
          "If RBF is unavailable, create a CPFP child spending the unconfirmed change with a high fee.",
          "Check the new fee rate against mempool.space before broadcasting."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I bump the fee of a stuck transaction in Bitcoin Core or a wallet?",
        "a": "In Bitcoin Core, walletbumpfee (or bumpfee in the console) replaces a stuck wallet transaction with a higher-fee version, adding the extra fee from a new change output or a specified input. It requires the original transaction to be replaceable (RBF signaled) and unconfirmed; you can set the new fee rate or let the wallet estimate. Most GUI wallets expose this as 'Speed up' or 'Bump fee'. If the transaction didn't signal RBF, use CPFP instead."
      },
      {
        "q": "Can bumpfee add new inputs?",
        "a": "Yes, with additional inputs specified if the original inputs cannot cover the higher fee and change."
      },
      {
        "q": "Does bumping cancel the old transaction?",
        "a": "It replaces it; only one version can be confirmed and the old one is dropped after the replacement confirms."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Why does my Bitcoin wallet say 'Insufficient funds' when I have enough balance?",
        "d": "A Bitcoin wallet can only spend UTXOs that are confirmed and not already reserved; coins from an unconfirmed incoming transaction, change…"
      },
      {
        "h": "/qa/crypto-btc-batch-transaction-multiple-outputs.html",
        "t": "How does a Bitcoin batching transaction pay many recipients, and how much does it save?",
        "d": "A batch is one Bitcoin transaction with many recipient outputs: the input and header cost is paid once instead of once per payment, so each…"
      }
    ]
  },
  {
    "slug": "crypto-btc-replacement-already-confirmed-error",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "Why can I not replace my Bitcoin transaction anymore?",
    "shortQ": "A transaction can only be replaced while it is unconfirmed in the mempool and if it signals RBF (nSequence < 0xfffffffe). Once it is confirmed, or if all inputs use 0xffffffff (non-signaling), no standard replacement is possible. If the transaction is confirmed, the fee is fixed; if it is non-signaling and stuck, the only standard leverage is CPFP with a child that spends one of its outputs.",
    "title": "Bitcoin RBF Too Late: Transaction Confirmed or Non-Signaling | AutoCat",
    "desc": "A transaction can only be replaced while it is unconfirmed in the mempool and if it signals RBF (nSequence < 0xfffffffe).",
    "keywords": "crypto btc replacement already confirmed, bitcoin · utxo & fees, why can i not replace my bitcoin transaction anymore",
    "lede": "Replacement requires an unconfirmed original that opted in via BIP-125 signaling; confirmations make the state irreversible without a reorg.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A transaction can only be replaced while it is unconfirmed in the mempool and if it signals RBF (nSequence < 0xfffffffe)."
      },
      {
        "b": "Most common cause.",
        "t": "The user keeps retrying bumpfee on a confirmed transaction."
      },
      {
        "b": "The fix.",
        "t": "Check the explorer for confirmations before trying to replace."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Replacement requires an unconfirmed original that opted in via BIP-125 signaling; confirmations make the state irreversible without a reorg."
        ],
        "code": {
          "lines": [
            "// replacement impossible if:",
            "// - tx already confirmed",
            "// - no input signals RBF",
            "// - tx was evicted from mempool (rebroadcast needed first)",
            "",
            "// CPFP still possible if a child output exists"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user keeps retrying bumpfee on a confirmed transaction.",
          "All inputs are 0xffffffff and the transaction cannot be replaced.",
          "The original was dropped from the mempool and the node no longer knows it."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the explorer for confirmations before trying to replace.",
          "If unconfirmed and non-signaling, use CPFP or wait.",
          "If dropped from mempool, rebroadcast it (or its child) to the network."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can I not replace my Bitcoin transaction anymore?",
        "a": "A transaction can only be replaced while it is unconfirmed in the mempool and if it signals RBF (nSequence < 0xfffffffe). Once it is confirmed, or if all inputs use 0xffffffff (non-signaling), no standard replacement is possible. If the transaction is confirmed, the fee is fixed; if it is non-signaling and stuck, the only standard leverage is CPFP with a child that spends one of its outputs."
      },
      {
        "q": "Can I replace a confirmed transaction?",
        "a": "Not without a blockchain reorg; the transaction is final once confirmed."
      },
      {
        "q": "What if a replacement transaction was already confirmed?",
        "a": "Then the original can no longer be included and is dropped from mempools."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why is my Bitcoin transaction still unconfirmed, and how do I unstick it?",
        "d": "Its fee rate is below what miners are taking; use RBF or CPFP to raise it"
      },
      {
        "h": "/qa/crypto-btc-nlocktime-sequence-anti-fee-sniping.html",
        "t": "What are nLockTime and nSequence in a Bitcoin transaction, and why is locktime set to a recent block?",
        "d": "nLockTime is the earliest block height or timestamp a transaction may be mined, and nSequence is a per-input field that enables or disables…"
      }
    ]
  },
  {
    "slug": "crypto-btc-fee-sniping-wallet-locktime",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "What is fee sniping and why do wallets set nLockTime to the current block?",
    "shortQ": "Fee sniping is a reorg attack where a miner rewinds the chain by a block to claim the high fees of transactions in recent blocks again, replacing them with slightly different transactions. Setting nLockTime to the current block height makes a transaction invalid in any block below that height, reducing the incentive for a one-block reorg. Most modern wallets set this automatically; it is not a lock on your coins, just a minimum block height.",
    "title": "Bitcoin Fee Sniping: Anti-Fee-Sniping nLockTime in Wallets | AutoCat",
    "desc": "Fee sniping is a reorg attack where a miner rewinds the chain by a block to claim the high fees of transactions in recent blocks again, replacing them with slightly different transactions.",
    "keywords": "crypto btc fee sniping wallet, bitcoin · utxo & fees, what is fee sniping and why do wallets set nlocktime to the current block",
    "lede": "nLockTime at the current height prevents the transaction from being mined in an earlier block during a reorg, protecting fee revenue from being re-mined.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fee sniping is a reorg attack where a miner rewinds the chain by a block to claim the high fees of transactions in recent blocks again, replacing them with slightly different transactions."
      },
      {
        "b": "Most common cause.",
        "t": "nLockTime is expected to delay spending until that height in the future; it is the current height."
      },
      {
        "b": "The fix.",
        "t": "Let the wallet set anti-fee-sniping locktime automatically."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "nLockTime at the current height prevents the transaction from being mined in an earlier block during a reorg, protecting fee revenue from being re-mined."
        ],
        "code": {
          "lines": [
            "// wallet sets",
            "nLockTime = current block height",
            "input nSequence = 0xfffffffd (non-final)",
            "",
            "// transaction invalid for blocks < nLockTime"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "nLockTime is expected to delay spending until that height in the future; it is the current height.",
          "All inputs use 0xffffffff and nLockTime is ignored.",
          "A wallet sets nLockTime to a future height and the transaction waits."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Let the wallet set anti-fee-sniping locktime automatically.",
          "Keep at least one input's nSequence below 0xffffffff so the locktime applies.",
          "Check nLockTime isn't mistakenly far in the future when debugging a stuck tx."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is fee sniping and why do wallets set nLockTime to the current block?",
        "a": "Fee sniping is a reorg attack where a miner rewinds the chain by a block to claim the high fees of transactions in recent blocks again, replacing them with slightly different transactions. Setting nLockTime to the current block height makes a transaction invalid in any block below that height, reducing the incentive for a one-block reorg. Most modern wallets set this automatically; it is not a lock on your coins, just a minimum block height."
      },
      {
        "q": "Is fee sniping common?",
        "a": "It is rare; the protection is a cheap, standard defense that wallets apply by default."
      },
      {
        "q": "Does nLockTime delay confirmation?",
        "a": "Only until the current block height is reached, which is immediate for a current-height value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why is my Bitcoin transaction still unconfirmed, and how do I unstick it?",
        "d": "Its fee rate is below what miners are taking; use RBF or CPFP to raise it"
      },
      {
        "h": "/qa/crypto-btc-nlocktime-sequence-anti-fee-sniping.html",
        "t": "What are nLockTime and nSequence in a Bitcoin transaction, and why is locktime set to a recent block?",
        "d": "nLockTime is the earliest block height or timestamp a transaction may be mined, and nSequence is a per-input field that enables or disables…"
      }
    ]
  },
  {
    "slug": "crypto-btc-batch-payout-many-outputs-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "How much does a Bitcoin batch payout with many outputs cost?",
    "shortQ": "A batch payout sends one transaction with a few inputs and many outputs; the fee is the total vsize times the fee rate. Each additional P2WPKH/P2TR output adds about 31 vB, far less than a separate transaction (which needs its own input ~57-68 vB plus overhead), so batching cuts the cost per recipient. Watch the 100,000 vB standardness limit: around 3,000 outputs in one transaction exceeds it and needs splitting.",
    "title": "Bitcoin Batch Payout: One Input, Many Outputs, Lower Fees | AutoCat",
    "desc": "A batch payout sends one transaction with a few inputs and many outputs; the fee is the total vsize times the fee rate.",
    "keywords": "crypto btc batch payout many, bitcoin · utxo & fees, how much does a bitcoin batch payout with many outputs cost",
    "lede": "Outputs are much cheaper than inputs; sharing one input and overhead across many recipients lowers the marginal cost per payment.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A batch payout sends one transaction with a few inputs and many outputs; the fee is the total vsize times the fee rate."
      },
      {
        "b": "Most common cause.",
        "t": "Each recipient is sent a separate transaction and pays input costs every time."
      },
      {
        "b": "The fix.",
        "t": "Batch payouts into one transaction per 1,000-2,000 outputs to stay standard."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Outputs are much cheaper than inputs; sharing one input and overhead across many recipients lowers the marginal cost per payment."
        ],
        "code": {
          "lines": [
            "// batch: 1 P2WPKH input + N P2WPKH outputs",
            "vsize ~ 10.5 + 68 + 31*N",
            "N=100 -> ~3,178 vB",
            "N=3000 -> ~93,078 vB (near 100k limit)",
            "",
            "fee = vsize * sat_per_vb"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Each recipient is sent a separate transaction and pays input costs every time.",
          "The batch grows past the 100k vB standardness limit and is not relayed.",
          "Dust-sized outputs are created for tiny payouts and the transaction is non-standard."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Batch payouts into one transaction per 1,000-2,000 outputs to stay standard.",
          "Use P2WPKH or P2TR outputs for the smallest size.",
          "Check each output is above dust."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does a Bitcoin batch payout with many outputs cost?",
        "a": "A batch payout sends one transaction with a few inputs and many outputs; the fee is the total vsize times the fee rate. Each additional P2WPKH/P2TR output adds about 31 vB, far less than a separate transaction (which needs its own input ~57-68 vB plus overhead), so batching cuts the cost per recipient. Watch the 100,000 vB standardness limit: around 3,000 outputs in one transaction exceeds it and needs splitting."
      },
      {
        "q": "Is batching cheaper for a single recipient?",
        "a": "It shares the fee across recipients; for one recipient a simple tx is cheaper."
      },
      {
        "q": "Can I batch different output types?",
        "a": "Yes; outputs of different script types have different sizes, estimate their vsize individually."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Why does my Bitcoin transaction fail with 'min relay fee not met'?",
        "d": "Bitcoin nodes refuse to relay a transaction whose fee rate is below their minimum relay fee, usually 1 sat/vB on the default node but…"
      },
      {
        "h": "/qa/crypto-exodus-wallet-high-btc-fee.html",
        "t": "Why is Exodus quoting such a high Bitcoin network fee, and how do I lower it?",
        "d": "Bitcoin fees are set by the mempool and sized in sat/vB by the transaction's inputs and outputs; Exodus's fastest preset follows current…"
      }
    ]
  },
  {
    "slug": "crypto-btc-fee-estimation-economical-vs-fastest",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · UTXO & Fees",
    "question": "How do Bitcoin fee estimators pick an economical vs fastest fee rate?",
    "shortQ": "Bitcoin Core's estimatesmartfee takes a confirmation target (in blocks) and returns a fee rate with a confidence level: a 1-2 block target gives a high (fast) rate, a 6+ block target gives an economical rate. Wallets also query mempool APIs for next-block rates. Estimates can be wrong when the mempool changes quickly or when the node has little historical data (it may return an error); you should pick a target based on urgency and check the current mempool.",
    "title": "Bitcoin Fee Estimation: estimatesmartfee Targets and Confidence | AutoCat",
    "desc": "Bitcoin Core's estimatesmartfee takes a confirmation target (in blocks) and returns a fee rate with a confidence level: a 1-2 block target gives a high (fast) rate, a 6+ block target gives an…",
    "keywords": "crypto btc fee estimation economical, bitcoin · utxo & fees, how do bitcoin fee estimators pick an economical vs fastest fee rate",
    "lede": "Fee estimation analyzes recent blocks and the mempool to predict the fee rate needed for inclusion within a number of blocks.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bitcoin Core's estimatesmartfee takes a confirmation target (in blocks) and returns a fee rate with a confidence level: a 1-2 block target gives a high (fast) rate, a 6+ block target gives an economical rate."
      },
      {
        "b": "Most common cause.",
        "t": "The lowest fee estimate is used for an urgent payment and it sits unconfirmed."
      },
      {
        "b": "The fix.",
        "t": "Pick the target by urgency (1-2 blocks fast, 6 economical, 144 cheap)."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Fee estimation analyzes recent blocks and the mempool to predict the fee rate needed for inclusion within a number of blocks."
        ],
        "code": {
          "lines": [
            "estimatesmartfee 2   -> fast (next blocks)",
            "estimatesmartfee 6   -> economical",
            "estimatesmartfee 144 -> slow/cheap",
            "",
            "// result: feerate (BTC/kvB), blocks, errors"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The lowest fee estimate is used for an urgent payment and it sits unconfirmed.",
          "estimatesmartfee returns an error on a fresh node and the wallet defaults wrongly.",
          "BTC/kvB is confused with sat/vB (multiply by 100,000)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pick the target by urgency (1-2 blocks fast, 6 economical, 144 cheap).",
          "Cross-check with mempool.space's next-block fee.",
          "Convert BTC/kvB to sat/vB correctly (1 BTC/kvB = 100,000 sat/vB)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Bitcoin fee estimators pick an economical vs fastest fee rate?",
        "a": "Bitcoin Core's estimatesmartfee takes a confirmation target (in blocks) and returns a fee rate with a confidence level: a 1-2 block target gives a high (fast) rate, a 6+ block target gives an economical rate. Wallets also query mempool APIs for next-block rates. Estimates can be wrong when the mempool changes quickly or when the node has little historical data (it may return an error); you should pick a target based on urgency and check the current mempool."
      },
      {
        "q": "Why is my estimate higher than the explorer's?",
        "a": "Estimators use different data windows and targets; the explorer shows the current mempool median."
      },
      {
        "q": "Can the estimate change after I send?",
        "a": "Yes. The estimate is a snapshot; the mempool can move between estimate and confirmation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-nlocktime-sequence-anti-fee-sniping.html",
        "t": "What are nLockTime and nSequence in a Bitcoin transaction, and why is locktime set to a recent block?",
        "d": "nLockTime is the earliest block height or timestamp a transaction may be mined, and nSequence is a per-input field that enables or disables…"
      },
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why is my Bitcoin transaction still unconfirmed, and how do I unstick it?",
        "d": "Its fee rate is below what miners are taking; use RBF or CPFP to raise it"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-channel-capacity-local-remote-balance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What do channel capacity, local balance and remote balance mean in Lightning?",
    "shortQ": "A Lightning channel's capacity is the total bitcoin locked in its 2-of-2 funding output. The local balance is the part you can send; the remote balance is the part the peer can send you (your inbound liquidity). Sending reduces local and increases remote; receiving does the opposite. A channel with all capacity on your side can send but cannot receive until you spend or rebalance.",
    "title": "Lightning Channel: Capacity, Local and Remote Balance | AutoCat",
    "desc": "A Lightning channel's capacity is the total bitcoin locked in its 2-of-2 funding output. The local balance is the part you can send; the remote balance is the part the peer can send you (your inbound…",
    "keywords": "crypto btc ln channel capacity, bitcoin · lightning, what do channel capacity, local balance and remote balance mean in lightning",
    "lede": "The channel's commitment transactions split the capacity between the two parties; every payment moves sats from one side to the other inside that fixed capacity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Lightning channel's capacity is the total bitcoin locked in its 2-of-2 funding output."
      },
      {
        "b": "Most common cause.",
        "t": "Inbound and outbound liquidity are confused; receiving fails because remote balance is zero."
      },
      {
        "b": "The fix.",
        "t": "Check both local and remote balance before sending or receiving."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "The channel's commitment transactions split the capacity between the two parties; every payment moves sats from one side to the other inside that fixed capacity."
        ],
        "code": {
          "lines": [
            "capacity = local_balance + remote_balance (+ in-flight HTLCs/reserves)",
            "send  -> local down, remote up",
            "receive -> remote down, local up",
            "",
            "// lncli listchannels -> local_balance / remote_balance"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Inbound and outbound liquidity are confused; receiving fails because remote balance is zero.",
          "The channel is expected to grow when receiving; the capacity is fixed unless you splice or open a new channel.",
          "In-flight HTLCs are ignored and the spendable balance is overestimated."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check both local and remote balance before sending or receiving.",
          "Open channels with balanced liquidity or use multiple peers for inbound.",
          "Rebalance or splice when one side is empty."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do channel capacity, local balance and remote balance mean in Lightning?",
        "a": "A Lightning channel's capacity is the total bitcoin locked in its 2-of-2 funding output. The local balance is the part you can send; the remote balance is the part the peer can send you (your inbound liquidity). Sending reduces local and increases remote; receiving does the opposite. A channel with all capacity on your side can send but cannot receive until you spend or rebalance."
      },
      {
        "q": "Can I receive more than the remote balance?",
        "a": "No, not in that channel; the peer must have balance on its side to send to you."
      },
      {
        "q": "Does closing a channel return the full capacity?",
        "a": "It returns the local balance minus on-chain fees to you, and the remote balance to the peer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "How does BTCPay Server accept Bitcoin and Lightning without a custodian?",
        "d": "BTCPay Server is open-source and self-hosted. You run it on your own server or VPS, connect your own Bitcoin full node and optionally a…"
      },
      {
        "h": "/qa/crypto-btc-ln-watchtower-justice-transaction.html",
        "t": "What is a Lightning watchtower, and what happens if my node is offline when a channel is closed?",
        "d": "A watchtower watches the blockchain for old channel states on your behalf and, if your peer broadcasts a revoked commitment, submits a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-channel-funding-2of2-multisig",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "How is a Lightning channel funded on-chain?",
    "shortQ": "Opening a channel creates a funding transaction that locks both parties' sats into a 2-of-2 multisig output (P2WSH of a 2-of-2 script, or a Taproot script in newer taproot channels). The channel is usable once the funding transaction reaches the required confirmations (often 1 or 3 depending on the peer) and the channel opening is announced or kept private. Closing the channel spends that funding output with the commitment or a cooperative close transaction.",
    "title": "Lightning Channel Funding: 2-of-2 Multisig Funding Output | AutoCat",
    "desc": "Opening a channel creates a funding transaction that locks both parties' sats into a 2-of-2 multisig output (P2WSH of a 2-of-2 script, or a Taproot script in newer taproot channels).",
    "keywords": "crypto btc ln channel funding, bitcoin · lightning, how is a lightning channel funded on-chain",
    "lede": "The funding output is the on-chain anchor of a Lightning channel; the commitment transactions that settle balances are pre-signed off-chain spends of it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Opening a channel creates a funding transaction that locks both parties' sats into a 2-of-2 multisig output (P2WSH of a 2-of-2 script, or a Taproot script in newer taproot channels)."
      },
      {
        "b": "Most common cause.",
        "t": "The channel is used before the funding transaction confirms and payments fail."
      },
      {
        "b": "The fix.",
        "t": "Wait for the channel to become active after the funding confirms."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The funding output is the on-chain anchor of a Lightning channel; the commitment transactions that settle balances are pre-signed off-chain spends of it."
        ],
        "code": {
          "lines": [
            "// funding tx: 2-of-2 multisig output (P2WSH or P2TR)",
            "// channel capacity = funding output value",
            "// open: fundchannel / openchannel -> funding txid",
            "// confirmations (e.g. 1-3) -> channel active"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The channel is used before the funding transaction confirms and payments fail.",
          "The funding output is a normal single-sig output and the channel cannot be negotiated.",
          "The funding transaction is never broadcast (CPFP not used) and the channel doesn't open."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait for the channel to become active after the funding confirms.",
          "Keep the funding transaction id to monitor confirmation.",
          "Use the node's openchannel command that builds the multisig correctly."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a Lightning channel funded on-chain?",
        "a": "Opening a channel creates a funding transaction that locks both parties' sats into a 2-of-2 multisig output (P2WSH of a 2-of-2 script, or a Taproot script in newer taproot channels). The channel is usable once the funding transaction reaches the required confirmations (often 1 or 3 depending on the peer) and the channel opening is announced or kept private. Closing the channel spends that funding output with the commitment or a cooperative close transaction."
      },
      {
        "q": "Can a channel have more than two participants?",
        "a": "Standard channels are 2-of-2 between you and a peer; multiparty channels are a research feature (channel factories)."
      },
      {
        "q": "Is the funding transaction different from the close?",
        "a": "Yes: funding locks the sats, close spends the funding output back to the parties."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-watchtower-justice-transaction.html",
        "t": "What is a Lightning watchtower, and what happens if my node is offline when a channel is closed?",
        "d": "A watchtower watches the blockchain for old channel states on your behalf and, if your peer broadcasts a revoked commitment, submits a…"
      },
      {
        "h": "/qa/crypto-btc-ln-invoice-expired-not-paid.html",
        "t": "My Lightning invoice expired before it was paid — what happens to the payment now?",
        "d": "A BOLT-11 invoice carries an expiry time, one hour by default, after which the recipient node rejects a new payment; if the payment was…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-bolt11-invoice-fields",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What do the fields in a BOLT11 Lightning invoice mean?",
    "shortQ": "A BOLT11 invoice starts with lnbc (mainnet), then the amount (for example 1m = 0.001 BTC or 1u = 1,000 sat if allowed), a timestamp and tagged fields: p (payment hash), d (description), x (expiry in seconds), n (payee node pubkey), h (description hash), c (min final CLTV), r (route hints), s (payment secret). Wallets use these to build a payment; an expired or already-paid invoice should not be paid again.",
    "title": "BOLT11 Invoice: lnbc Prefix, Payment Hash, Expiry Fields | AutoCat",
    "desc": "A BOLT11 invoice starts with lnbc (mainnet), then the amount (for example 1m = 0.001 BTC or 1u = 1,000 sat if allowed), a timestamp and tagged fields: p (payment hash), d (description), x (expiry in…",
    "keywords": "crypto btc ln bolt11 invoice, bitcoin · lightning, what do the fields in a bolt11 lightning invoice mean",
    "lede": "BOLT11 is a bech32-encoded payment request; the fields tell the payer how much, to whom, how long the invoice is valid and which route hints to use.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A BOLT11 invoice starts with lnbc (mainnet), then the amount (for example 1m = 0.001 BTC or 1u = 1,000 sat if allowed), a timestamp and tagged fields: p (payment hash), d (description), x (expiry in seconds), n (payee node pubkey), h (description hash), c (min final CLTV), r (route hints), s (payment secret)."
      },
      {
        "b": "Most common cause.",
        "t": "The amount multiplier (m/u/n) is read as satoshis and the payment is off by 10^3."
      },
      {
        "b": "The fix.",
        "t": "Decode the invoice with a standard library before paying; check amount and expiry."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "BOLT11 is a bech32-encoded payment request; the fields tell the payer how much, to whom, how long the invoice is valid and which route hints to use."
        ],
        "code": {
          "lines": [
            "lnbc<amount><multiplier>1<timestamp>...",
            "p<payment_hash>  d<description>  x<expiry_seconds>",
            "n<payee_pubkey>  h<description_hash>  c<min_final_cltv>",
            "r<route_hint>  s<payment_secret>",
            "",
            "// multipliers: m=10^-3 BTC, u=10^-6 BTC, n=10^-9 BTC, p=10^-12"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The amount multiplier (m/u/n) is read as satoshis and the payment is off by 10^3.",
          "An expired invoice (x field + timestamp) is paid and the node rejects it.",
          "Route hints are ignored and the payment finds no route."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Decode the invoice with a standard library before paying; check amount and expiry.",
          "Honor route hints from the invoice.",
          "Show the description and payee to the payer before confirming."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do the fields in a BOLT11 Lightning invoice mean?",
        "a": "A BOLT11 invoice starts with lnbc (mainnet), then the amount (for example 1m = 0.001 BTC or 1u = 1,000 sat if allowed), a timestamp and tagged fields: p (payment hash), d (description), x (expiry in seconds), n (payee node pubkey), h (description hash), c (min final CLTV), r (route hints), s (payment secret). Wallets use these to build a payment; an expired or already-paid invoice should not be paid again."
      },
      {
        "q": "What does the x field mean?",
        "a": "Expiry in seconds from the invoice timestamp; after timestamp + x the invoice is no longer valid."
      },
      {
        "q": "Is a BOLT11 invoice reusable?",
        "a": "A standard invoice is for one payment; paying twice fails because the payment hash is already settled."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      },
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "How does BTCPay Server accept Bitcoin and Lightning without a custodian?",
        "d": "BTCPay Server is open-source and self-hosted. You run it on your own server or VPS, connect your own Bitcoin full node and optionally a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-rebalance-payment-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What does rebalancing a Lightning channel cost?",
    "shortQ": "Rebalancing moves balance from one of your channels to another by sending a payment out through one channel and back to yourself through the other (a circular payment). You pay the routing fees of that circular path in sats, which is worth it when you need inbound liquidity on the receiving channel for a payment or to keep channels balanced. The cost is the fee the route charges, typically a few sats to tens of sats for small amounts on low-fee peers.",
    "title": "Lightning Channel Rebalance: Circular Payment and Fee Cost | AutoCat",
    "desc": "Rebalancing moves balance from one of your channels to another by sending a payment out through one channel and back to yourself through the other (a circular payment).",
    "keywords": "crypto btc ln rebalance payment, bitcoin · lightning, what does rebalancing a lightning channel cost",
    "lede": "A circular self-payment shifts local balance from the outgoing channel to the incoming one; the fee is paid to intermediate routing nodes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Rebalancing moves balance from one of your channels to another by sending a payment out through one channel and back to yourself through the other (a circular payment)."
      },
      {
        "b": "Most common cause.",
        "t": "A circular payment is expected to be free; it pays routing fees."
      },
      {
        "b": "The fix.",
        "t": "Use a rebalance tool (lncli rebalance or bos rebalance) with a max fee limit."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "A circular self-payment shifts local balance from the outgoing channel to the incoming one; the fee is paid to intermediate routing nodes."
        ],
        "code": {
          "lines": [
            "// circular rebalance",
            "you -> (channel A) -> route -> (channel B) -> you",
            "// result: A local decreases, B local increases",
            "// cost = routing fees along the cycle"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A circular payment is expected to be free; it pays routing fees.",
          "The rebalance fails with no route and fees are not refunded (HTLCs failed back).",
          "Rebalancing too often costs more in fees than opening a new channel."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a rebalance tool (lncli rebalance or bos rebalance) with a max fee limit.",
          "Compare rebalance cost with opening a new channel or using a swap service.",
          "Rebalance when you actually need inbound liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does rebalancing a Lightning channel cost?",
        "a": "Rebalancing moves balance from one of your channels to another by sending a payment out through one channel and back to yourself through the other (a circular payment). You pay the routing fees of that circular path in sats, which is worth it when you need inbound liquidity on the receiving channel for a payment or to keep channels balanced. The cost is the fee the route charges, typically a few sats to tens of sats for small amounts on low-fee peers."
      },
      {
        "q": "Does a rebalance change my total balance?",
        "a": "Your total stays the same minus fees; it only redistributes between channels."
      },
      {
        "q": "Is a failed rebalance costly?",
        "a": "Failed HTLCs are returned and you pay nothing on-chain; you may pay nothing or minimal off-chain fees."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-lightning-invoice-settled-vs-accepted.html",
        "t": "When is a Lightning invoice considered paid for a merchant?",
        "d": "A Lightning invoice is final only when it is settled: the payment has completed and the funds are yours. An accepted status means the…"
      },
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "How does BTCPay Server accept Bitcoin and Lightning without a custodian?",
        "d": "BTCPay Server is open-source and self-hosted. You run it on your own server or VPS, connect your own Bitcoin full node and optionally a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-watchtower-setup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "How does a Lightning watchtower protect my channel?",
    "shortQ": "A watchtower is a service that watches the blockchain for a counterparty broadcasting an old (revoked) channel state and, if it sees one, broadcasts a penalty transaction that sweeps the channel funds to you. It works from encrypted blobs you register with it (hash of the commitment tx and the necessary revocation data) so it cannot steal your funds. It helps when your node is offline; it does not replace backups or the channel monitor data.",
    "title": "Lightning Watchtower: Breach Detection and Penalty Transaction | AutoCat",
    "desc": "A watchtower is a service that watches the blockchain for a counterparty broadcasting an old (revoked) channel state and, if it sees one, broadcasts a penalty transaction that sweeps the channel…",
    "keywords": "crypto btc ln watchtower setup, bitcoin · lightning, how does a lightning watchtower protect my channel",
    "lede": "Breach remedy needs the revocation secret for the old commitment; the tower stores encrypted hints and acts only when the revoked state appears on-chain.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A watchtower is a service that watches the blockchain for a counterparty broadcasting an old (revoked) channel state and, if it sees one, broadcasts a penalty transaction that sweeps the channel funds to you."
      },
      {
        "b": "Most common cause.",
        "t": "A watchtower is assumed to back up the wallet; it only watches for breaches."
      },
      {
        "b": "The fix.",
        "t": "Configure a watchtower (your own or a service) on the node."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Breach remedy needs the revocation secret for the old commitment; the tower stores encrypted hints and acts only when the revoked state appears on-chain."
        ],
        "code": {
          "lines": [
            "// tower registration (LND)",
            "lncli tower info",
            "// channel notifier registers encrypted breach hints with the tower",
            "",
            "// on breach: tower publishes justice tx -> funds to you"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A watchtower is assumed to back up the wallet; it only watches for breaches.",
          "The node has no tower configured and an old state broadcast while offline is not punished.",
          "The tower data is deleted and a breach cannot be answered."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Configure a watchtower (your own or a service) on the node.",
          "Keep the channel backup / SCB and the seed safe as well.",
          "Verify the tower is connected and accepting channel hints."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Lightning watchtower protect my channel?",
        "a": "A watchtower is a service that watches the blockchain for a counterparty broadcasting an old (revoked) channel state and, if it sees one, broadcasts a penalty transaction that sweeps the channel funds to you. It works from encrypted blobs you register with it (hash of the commitment tx and the necessary revocation data) so it cannot steal your funds. It helps when your node is offline; it does not replace backups or the channel monitor data."
      },
      {
        "q": "Can a watchtower steal funds?",
        "a": "It receives only encrypted hints and the penalty transaction pays you; it cannot spend your funds."
      },
      {
        "q": "Do I need a watchtower for every channel?",
        "a": "It protects channels against revoked-state broadcasts; it is recommended for channels you cannot monitor 24/7."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      },
      {
        "h": "/qa/crypto-exchops-lightning-invoice-settled-vs-accepted.html",
        "t": "When is a Lightning invoice considered paid for a merchant?",
        "d": "A Lightning invoice is final only when it is settled: the payment has completed and the funds are yours. An accepted status means the…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-channel-splice",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What is a Lightning channel splice and how does it work?",
    "shortQ": "A splice changes a channel's capacity on-chain without closing it: both peers cooperate to spend the funding output into a new funding output with more (splice-in) or less (splice-out) bitcoin. The channel remains open with its history and the new capacity takes effect after the splice transaction confirms. Splicing replaces the old close-and-reopen flow and reduces on-chain fees and downtime, when the implementation and peer support it.",
    "title": "Lightning Channel Splice: Resizing Without Closing | AutoCat",
    "desc": "A splice changes a channel's capacity on-chain without closing it: both peers cooperate to spend the funding output into a new funding output with more (splice-in) or less (splice-out) bitcoin.",
    "keywords": "crypto btc ln channel splice, bitcoin · lightning, what is a lightning channel splice and how does it work",
    "lede": "The splice transaction replaces the funding UTXO; gossip and commitment transactions are updated to refer to the new funding outpoint.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A splice changes a channel's capacity on-chain without closing it: both peers cooperate to spend the funding output into a new funding output with more (splice-in) or less (splice-out) bitcoin."
      },
      {
        "b": "Most common cause.",
        "t": "The channel is expected to be usable at full capacity immediately; it waits for the splice tx confirmation."
      },
      {
        "b": "The fix.",
        "t": "Use a node implementation and peer that support splicing (check versions)."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "The splice transaction replaces the funding UTXO; gossip and commitment transactions are updated to refer to the new funding outpoint."
        ],
        "code": {
          "lines": [
            "// splice-in: funding tx now outputs a larger 2-of-2",
            "// splice-out: part of capacity paid to an on-chain address",
            "// channel stays open during the splice (with limits)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The channel is expected to be usable at full capacity immediately; it waits for the splice tx confirmation.",
          "The peer does not support splicing and the negotiation fails.",
          "An in-flight HTLC during the splice blocks or must be settled first."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a node implementation and peer that support splicing (check versions).",
          "Settle pending HTLCs before splicing.",
          "Wait for the splice transaction to confirm and verify the new capacity."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Lightning channel splice and how does it work?",
        "a": "A splice changes a channel's capacity on-chain without closing it: both peers cooperate to spend the funding output into a new funding output with more (splice-in) or less (splice-out) bitcoin. The channel remains open with its history and the new capacity takes effect after the splice transaction confirms. Splicing replaces the old close-and-reopen flow and reduces on-chain fees and downtime, when the implementation and peer support it."
      },
      {
        "q": "Is splicing a standard yet?",
        "a": "It is specified as BOLT draft and supported by some implementations (e.g., Core Lightning); check peer support."
      },
      {
        "q": "Does splicing cost on-chain fees?",
        "a": "Yes, the splice transaction pays on-chain fees proportional to its size."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "What happens when a Lightning channel force closes, and when will my funds be available?",
        "d": "A force close broadcasts your last commitment transaction instead of asking the peer to cooperate; your balance is held by a CSV timelock…"
      },
      {
        "h": "/qa/crypto-btc-ln-inbound-liquidity-receive.html",
        "t": "Why can't I receive Lightning payments even though my node has channels open?",
        "d": "Opening a channel gives you outbound capacity, not inbound: to receive, the remote peer must have put funds on your side of a channel, so…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-bolt12-offer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What is a BOLT12 offer and how is it different from a BOLT11 invoice?",
    "shortQ": "A BOLT12 offer is a reusable payment request that a payer can fetch and use for multiple payments, unlike a BOLT11 invoice that is single-use and carries a fixed amount and expiry. An offer is a bech32-encoded string (starting lno1) that includes the payee's node id and blinded paths so the payer can request an invoice from the payee over onion messages. It supports reusable addresses, variable amounts and better privacy, but needs both sides to support BOLT12.",
    "title": "BOLT12 Offer: Reusable Lightning Payment Requests | AutoCat",
    "desc": "A BOLT12 offer is a reusable payment request that a payer can fetch and use for multiple payments, unlike a BOLT11 invoice that is single-use and carries a fixed amount and expiry.",
    "keywords": "crypto btc ln bolt12 offer, bitcoin · lightning, what is a bolt12 offer and how is it different from a bolt11 invoice",
    "lede": "BOLT12 replaces the one-shot invoice with an offer -> invoice request -> invoice flow over onion messages, hiding the payer from the network.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A BOLT12 offer is a reusable payment request that a payer can fetch and use for multiple payments, unlike a BOLT11 invoice that is single-use and carries a fixed amount and expiry."
      },
      {
        "b": "Most common cause.",
        "t": "An offer is used like a BOLT11 invoice with a fixed amount and single payment; that is the BOLT11 model."
      },
      {
        "b": "The fix.",
        "t": "Use a BOLT12-capable wallet/node on both sides."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "BOLT12 replaces the one-shot invoice with an offer -> invoice request -> invoice flow over onion messages, hiding the payer from the network."
        ],
        "code": {
          "lines": [
            "// offer: lno1... (bech32)",
            "// flow: offer -> invoice_request (onion message) -> invoice -> payment",
            "// supports amountless, reusable, blinded paths"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An offer is used like a BOLT11 invoice with a fixed amount and single payment; that is the BOLT11 model.",
          "The counterparty's node does not support BOLT12 and the offer cannot be paid.",
          "The payer's wallet requires the payee to be online for the onion message exchange."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a BOLT12-capable wallet/node on both sides.",
          "Create an offer with a description and optional amount.",
          "Pay an offer by requesting an invoice over onion messages as the flow requires."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a BOLT12 offer and how is it different from a BOLT11 invoice?",
        "a": "A BOLT12 offer is a reusable payment request that a payer can fetch and use for multiple payments, unlike a BOLT11 invoice that is single-use and carries a fixed amount and expiry. An offer is a bech32-encoded string (starting lno1) that includes the payee's node id and blinded paths so the payer can request an invoice from the payee over onion messages. It supports reusable addresses, variable amounts and better privacy, but needs both sides to support BOLT12."
      },
      {
        "q": "Is BOLT12 widely supported?",
        "a": "Support is growing (Core Lightning and others); many mobile wallets still only do BOLT11."
      },
      {
        "q": "Does BOLT12 improve privacy?",
        "a": "Yes, blinded paths hide the payee's node and the onion message flow hides the payer from intermediate nodes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      },
      {
        "h": "/qa/crypto-btc-ln-inbound-liquidity-receive.html",
        "t": "Why can't I receive Lightning payments even though my node has channels open?",
        "d": "Opening a channel gives you outbound capacity, not inbound: to receive, the remote peer must have put funds on your side of a channel, so…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-channel-dust-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What happens to HTLCs below the Lightning dust limit?",
    "shortQ": "In Lightning, an HTLC whose value is below the dust limit (set by the channel's fee rate and output size) is not added as a separate output in the commitment transaction; it is 'trimmed' and its value is added to the fee of the party that offered it. Small payments can still be routed off-chain, but if a channel force-closes while a sub-dust HTLC is pending, that amount is effectively paid to miners as fee instead of being claimable.",
    "title": "Lightning Dust Limit: Trimmed HTLCs Below Channel Reserve | AutoCat",
    "desc": "In Lightning, an HTLC whose value is below the dust limit (set by the channel's fee rate and output size) is not added as a separate output in the commitment transaction; it is 'trimmed' and its…",
    "keywords": "crypto btc ln channel dust, bitcoin · lightning, what happens to htlcs below the lightning dust limit",
    "lede": "Dust HTLCs are uneconomical to settle on-chain, so they are trimmed into fees; the limit rises when on-chain fees are high.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Lightning, an HTLC whose value is below the dust limit (set by the channel's fee rate and output size) is not added as a separate output in the commitment transaction; it is 'trimmed' and its value is added to the fee of the party that offered it."
      },
      {
        "b": "Most common cause.",
        "t": "A small payment is expected to be claimable on-chain after a force close."
      },
      {
        "b": "The fix.",
        "t": "For tiny amounts, rely on cooperative close or settle before force closing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Dust HTLCs are uneconomical to settle on-chain, so they are trimmed into fees; the limit rises when on-chain fees are high."
        ],
        "code": {
          "lines": [
            "// commitment tx",
            "HTLC value < dust limit -> trimmed -> goes to fee",
            "// dust limit depends on on-chain fee rate (dust_limit_satoshis in channel)",
            "",
            "// sub-dust payments still work off-chain"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A small payment is expected to be claimable on-chain after a force close.",
          "The dust limit is assumed constant; it adjusts with fee rates.",
          "Many tiny HTLCs in flight are expected to sum to a claimable balance on-chain."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "For tiny amounts, rely on cooperative close or settle before force closing.",
          "Avoid force closing a channel with many small HTLCs pending.",
          "Set channel dust limits compatible with current fee levels."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to HTLCs below the Lightning dust limit?",
        "a": "In Lightning, an HTLC whose value is below the dust limit (set by the channel's fee rate and output size) is not added as a separate output in the commitment transaction; it is 'trimmed' and its value is added to the fee of the party that offered it. Small payments can still be routed off-chain, but if a channel force-closes while a sub-dust HTLC is pending, that amount is effectively paid to miners as fee instead of being claimable."
      },
      {
        "q": "Can sub-dust payments be sent at all?",
        "a": "Yes, they are valid off-chain and settle normally while the channel is open."
      },
      {
        "q": "Who loses the trimmed amount?",
        "a": "The offering party's HTLC is added to the commitment fee if the channel force closes; the other party is unaffected."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "How does BTCPay Server accept Bitcoin and Lightning without a custodian?",
        "d": "BTCPay Server is open-source and self-hosted. You run it on your own server or VPS, connect your own Bitcoin full node and optionally a…"
      },
      {
        "h": "/qa/crypto-btc-ln-invoice-expired-not-paid.html",
        "t": "My Lightning invoice expired before it was paid — what happens to the payment now?",
        "d": "A BOLT-11 invoice carries an expiry time, one hour by default, after which the recipient node rejects a new payment; if the payment was…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-holding-invoice-hodl",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What is a Lightning hold (HODL) invoice?",
    "shortQ": "A hold invoice lets a merchant accept an incoming payment but withhold the preimage, so the HTLC stays in flight (pending) instead of settling immediately. The merchant can later settle it (release the preimage) when the service is delivered, or cancel it (fail the HTLC) to refund the payer. It is used for atomic swaps, escrow-like flows and payment processing where the goods or another chain transfer must complete first; the payer's funds are locked until the merchant decides or the HTLC times out.",
    "title": "Lightning HODL Invoice: Accept Payment, Settle or Cancel Later | AutoCat",
    "desc": "A hold invoice lets a merchant accept an incoming payment but withhold the preimage, so the HTLC stays in flight (pending) instead of settling immediately.",
    "keywords": "crypto btc ln holding invoice, bitcoin · lightning, what is a lightning hold (hodl) invoice",
    "lede": "Payments settle when the preimage is revealed; a hold invoice knows the preimage but delays revealing it, keeping the payment in an accepted-not-settled state.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A hold invoice lets a merchant accept an incoming payment but withhold the preimage, so the HTLC stays in flight (pending) instead of settling immediately."
      },
      {
        "b": "Most common cause.",
        "t": "The merchant expects funds immediately; with a hold invoice they are pending until settled."
      },
      {
        "b": "The fix.",
        "t": "Settle or cancel hold invoices within the HTLC expiry window."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Payments settle when the preimage is revealed; a hold invoice knows the preimage but delays revealing it, keeping the payment in an accepted-not-settled state."
        ],
        "code": {
          "lines": [
            "// create: payment_hash = sha256(preimage), store preimage",
            "// invoice accepted -> HTLC pending",
            "// settle: reveal preimage -> payment settles",
            "// cancel: fail HTLC -> payer refunded"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The merchant expects funds immediately; with a hold invoice they are pending until settled.",
          "The merchant never settles or cancels and the HTLC times out, failing the payment.",
          "A hold invoice is used for a normal retail payment and the payer sees a long pending status."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Settle or cancel hold invoices within the HTLC expiry window.",
          "Show the payer that the payment is pending until delivery.",
          "Use hold invoices only where a two-step flow is needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Lightning hold (HODL) invoice?",
        "a": "A hold invoice lets a merchant accept an incoming payment but withhold the preimage, so the HTLC stays in flight (pending) instead of settling immediately. The merchant can later settle it (release the preimage) when the service is delivered, or cancel it (fail the HTLC) to refund the payer. It is used for atomic swaps, escrow-like flows and payment processing where the goods or another chain transfer must complete first; the payer's funds are locked until the merchant decides or the HTLC times out."
      },
      {
        "q": "What if the merchant goes offline with a hold invoice?",
        "a": "The HTLC eventually times out and is returned to the payer if the invoice is not settled in time."
      },
      {
        "q": "Is the preimage safe with the merchant?",
        "a": "Yes; if the merchant reveals it, the payment settles; before that the payer's funds remain locked."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-invoice-expired-not-paid.html",
        "t": "My Lightning invoice expired before it was paid — what happens to the payment now?",
        "d": "A BOLT-11 invoice carries an expiry time, one hour by default, after which the recipient node rejects a new payment; if the payment was…"
      },
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-mpp-multipart-payment",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "How does a multi-path payment (MPP) work in Lightning?",
    "shortQ": "Multi-path payments split a single payment into several parts (HTLCs) sent over different routes, all to the same payment hash. The receiver sets the total amount in the invoice's payment_secret/amount field and only settles when the sum of parts matches; this lets a payment larger than any single channel's capacity succeed by using several channels. If any part fails, the whole payment fails and the parts are returned.",
    "title": "Lightning Multi-Path Payments: One Payment, Many Routes | AutoCat",
    "desc": "Multi-path payments split a single payment into several parts (HTLCs) sent over different routes, all to the same payment hash.",
    "keywords": "crypto btc ln mpp multipart, bitcoin · lightning, how does a multi-path payment (mpp) work in lightning",
    "lede": "MPP relies on the payment_secret and total amount so the receiver can reassemble parts; each part is an independent HTLC with its own route.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Multi-path payments split a single payment into several parts (HTLCs) sent over different routes, all to the same payment hash."
      },
      {
        "b": "Most common cause.",
        "t": "A payment fails although some channels have capacity; the sender does not split across routes."
      },
      {
        "b": "The fix.",
        "t": "Use an implementation that supports MPP (LND, CLN, Eclair) on both ends."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "MPP relies on the payment_secret and total amount so the receiver can reassemble parts; each part is an independent HTLC with its own route."
        ],
        "code": {
          "lines": [
            "// invoice includes: amount + payment_secret",
            "// payer splits e.g. 1M sat into 5 x 200k sat parts",
            "// receiver accepts parts until total is reached",
            "// all parts settle together via preimage"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A payment fails although some channels have capacity; the sender does not split across routes.",
          "The receiver does not support MPP or the invoice lacks the payment_secret.",
          "A part is delayed and the whole set waits or fails at expiry."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use an implementation that supports MPP (LND, CLN, Eclair) on both ends.",
          "Ensure the invoice has amount and payment_secret.",
          "Retry with more time if parts fail due to transient routes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a multi-path payment (MPP) work in Lightning?",
        "a": "Multi-path payments split a single payment into several parts (HTLCs) sent over different routes, all to the same payment hash. The receiver sets the total amount in the invoice's payment_secret/amount field and only settles when the sum of parts matches; this lets a payment larger than any single channel's capacity succeed by using several channels. If any part fails, the whole payment fails and the parts are returned."
      },
      {
        "q": "Is MPP atomic?",
        "a": "Yes. The payment settles only if all parts arrive; otherwise all parts fail back."
      },
      {
        "q": "Does MPP cost more in fees?",
        "a": "Each part pays its route fee, so fees are summed across parts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-lightning-invoice-settled-vs-accepted.html",
        "t": "When is a Lightning invoice considered paid for a merchant?",
        "d": "A Lightning invoice is final only when it is settled: the payment has completed and the funds are yours. An accepted status means the…"
      },
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-trampoline-routing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What is trampoline routing in Lightning?",
    "shortQ": "Trampoline routing lets a lightweight client outsource route finding to a trampoline node: the sender picks one or two trampoline nodes and sends an onion that tells them to find the rest of the route to the destination. The client does not need the full gossip graph or to compute routes, but it trusts the trampoline node not to steal (HTLCs ensure payment) and it pays the trampoline's fees. It is useful for mobile wallets with limited connectivity.",
    "title": "Lightning Trampoline Routing: Delegating Route Finding | AutoCat",
    "desc": "Trampoline routing lets a lightweight client outsource route finding to a trampoline node: the sender picks one or two trampoline nodes and sends an onion that tells them to find the rest of the…",
    "keywords": "crypto btc ln trampoline routing, bitcoin · lightning, what is trampoline routing in lightning",
    "lede": "The trampoline node builds the inner onion for the remaining hops, so the sender's onion only spans to the trampoline.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Trampoline routing lets a lightweight client outsource route finding to a trampoline node: the sender picks one or two trampoline nodes and sends an onion that tells them to find the rest of the route to the destination."
      },
      {
        "b": "Most common cause.",
        "t": "The trampoline is expected to be trustless for payment correctness; it can fail to route but cannot take the funds."
      },
      {
        "b": "The fix.",
        "t": "Use trampoline routing on mobile wallets with limited graph sync."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The trampoline node builds the inner onion for the remaining hops, so the sender's onion only spans to the trampoline."
        ],
        "code": {
          "lines": [
            "// sender -> trampoline node -> ... -> destination",
            "// onion has two layers: outer to trampoline, inner built by trampoline",
            "// fees: trampoline fee + routing fees"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The trampoline is expected to be trustless for payment correctness; it can fail to route but cannot take the funds.",
          "The client expects the same privacy as full onion routing; the trampoline learns the destination.",
          "The trampoline node is offline and the payment fails."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use trampoline routing on mobile wallets with limited graph sync.",
          "Pick reliable trampoline nodes and set fee limits.",
          "Fall back to normal routing when you have the graph."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is trampoline routing in Lightning?",
        "a": "Trampoline routing lets a lightweight client outsource route finding to a trampoline node: the sender picks one or two trampoline nodes and sends an onion that tells them to find the rest of the route to the destination. The client does not need the full gossip graph or to compute routes, but it trusts the trampoline node not to steal (HTLCs ensure payment) and it pays the trampoline's fees. It is useful for mobile wallets with limited connectivity."
      },
      {
        "q": "Does trampoline routing leak my destination?",
        "a": "The trampoline node learns the destination and amount; the rest of the network does not."
      },
      {
        "q": "Is trampoline the same as multi-path?",
        "a": "No. Trampoline delegates routing; MPP splits one payment across multiple routes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      },
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "How does BTCPay Server accept Bitcoin and Lightning without a custodian?",
        "d": "BTCPay Server is open-source and self-hosted. You run it on your own server or VPS, connect your own Bitcoin full node and optionally a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-keysend-tlv",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "How does keysend (spontaneous payment) work in Lightning?",
    "shortQ": "Keysend sends a payment to a node's public key without an invoice: the sender picks a random preimage, sets the payment hash to its hash, and includes the preimage in a TLV record (type 5482373484) in the onion so the receiver can settle. It is used for donations, podcast boosts and tipping where no invoice exists. The receiver must support keysend and the TLV record; some implementations also add a sender-data TLV.",
    "title": "Lightning Keysend: Spontaneous Payments with TLV Preimage | AutoCat",
    "desc": "Keysend sends a payment to a node's public key without an invoice: the sender picks a random preimage, sets the payment hash to its hash, and includes the preimage in a TLV record (type 5482373484)…",
    "keywords": "crypto btc ln keysend tlv, bitcoin · lightning, how does keysend (spontaneous payment) work in lightning",
    "lede": "Ordinarily the receiver generates the preimage; keysend reverses it by sending the preimage to the receiver inside the onion's TLV payload.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Keysend sends a payment to a node's public key without an invoice: the sender picks a random preimage, sets the payment hash to its hash, and includes the preimage in a TLV record (type 5482373484) in the onion so the receiver can settle."
      },
      {
        "b": "Most common cause.",
        "t": "A keysend payment is sent to a node that does not accept keysend and it fails."
      },
      {
        "b": "The fix.",
        "t": "Confirm the receiving node supports keysend (many public nodes do)."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Ordinarily the receiver generates the preimage; keysend reverses it by sending the preimage to the receiver inside the onion's TLV payload."
        ],
        "code": {
          "lines": [
            "// keysend onion TLV",
            "type 5482373484 = preimage (32 bytes)",
            "type 7629169 = sender data (podcast boost etc.)",
            "",
            "// payment_hash = sha256(preimage)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A keysend payment is sent to a node that does not accept keysend and it fails.",
          "The preimage is not included and the receiver cannot settle.",
          "The amount is below the node's minimum or above its max HTLC."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm the receiving node supports keysend (many public nodes do).",
          "Use a wallet with keysend support that adds the TLV.",
          "Include sender data TLV only if the receiver's app expects it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does keysend (spontaneous payment) work in Lightning?",
        "a": "Keysend sends a payment to a node's public key without an invoice: the sender picks a random preimage, sets the payment hash to its hash, and includes the preimage in a TLV record (type 5482373484) in the onion so the receiver can settle. It is used for donations, podcast boosts and tipping where no invoice exists. The receiver must support keysend and the TLV record; some implementations also add a sender-data TLV."
      },
      {
        "q": "Does keysend work across all nodes?",
        "a": "No; the receiver must accept spontaneous payments and the TLV preimage."
      },
      {
        "q": "Is keysend safe for the sender?",
        "a": "The payment settles only if the receiver reveals/uses the preimage you sent; there is no invoice to verify the receiver's identity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-watchtower-justice-transaction.html",
        "t": "What is a Lightning watchtower, and what happens if my node is offline when a channel is closed?",
        "d": "A watchtower watches the blockchain for old channel states on your behalf and, if your peer broadcasts a revoked commitment, submits a…"
      },
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "What happens when a Lightning channel force closes, and when will my funds be available?",
        "d": "A force close broadcasts your last commitment transaction instead of asking the peer to cooperate; your balance is held by a CSV timelock…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-channel-cooperative-close",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What happens in a cooperative channel close?",
    "shortQ": "A cooperative close is a mutually agreed settlement: both peers sign a closing transaction that spends the funding output and pays each side its current balance (minus the on-chain fee they agree on). It is cheaper and faster than a force close (no CSV delay) and leaves no pending HTLCs. If the peer is unresponsive, you must force close instead and wait for the timelock.",
    "title": "Lightning Cooperative Close: Mutual Close Transaction and Fees | AutoCat",
    "desc": "A cooperative close is a mutually agreed settlement: both peers sign a closing transaction that spends the funding output and pays each side its current balance (minus the on-chain fee they agree on).",
    "keywords": "crypto btc ln channel cooperative, bitcoin · lightning, what happens in a cooperative channel close",
    "lede": "The cooperative close negotiation shares the on-chain fee fairly (often proportional to balance) and both sides sign one close transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A cooperative close is a mutually agreed settlement: both peers sign a closing transaction that spends the funding output and pays each side its current balance (minus the on-chain fee they agree on)."
      },
      {
        "b": "Most common cause.",
        "t": "The close is expected to cost nothing; the on-chain close fee is paid from the channel balance."
      },
      {
        "b": "The fix.",
        "t": "Try a cooperative close first; set a reasonable fee rate."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "The cooperative close negotiation shares the on-chain fee fairly (often proportional to balance) and both sides sign one close transaction."
        ],
        "code": {
          "lines": [
            "// cooperative close",
            "funding output -> output to A + output to B",
            "// fee shared per agreement",
            "// no to_self_delay; funds spendable after 1 conf",
            "",
            "// lncli closechannel <txid> (omit force flag)"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The close is expected to cost nothing; the on-chain close fee is paid from the channel balance.",
          "The peer is offline and the cooperative close cannot complete.",
          "Pending HTLCs block negotiation and a force close is needed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Try a cooperative close first; set a reasonable fee rate.",
          "Settle pending HTLCs before closing.",
          "Use force close only when the peer is unresponsive."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens in a cooperative channel close?",
        "a": "A cooperative close is a mutually agreed settlement: both peers sign a closing transaction that spends the funding output and pays each side its current balance (minus the on-chain fee they agree on). It is cheaper and faster than a force close (no CSV delay) and leaves no pending HTLCs. If the peer is unresponsive, you must force close instead and wait for the timelock."
      },
      {
        "q": "How long does a cooperative close take?",
        "a": "Once both sign, it confirms in the next blocks; no CSV delay."
      },
      {
        "q": "Who pays the close fee?",
        "a": "It is negotiated and deducted from the channel's balance, usually shared by output size or agreement."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      },
      {
        "h": "/qa/crypto-btc-ln-watchtower-justice-transaction.html",
        "t": "What is a Lightning watchtower, and what happens if my node is offline when a channel is closed?",
        "d": "A watchtower watches the blockchain for old channel states on your behalf and, if your peer broadcasts a revoked commitment, submits a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-penalty-transaction-breach",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What is a breach (penalty) transaction in Lightning?",
    "shortQ": "If a peer broadcasts an old, revoked commitment transaction (trying to claim a balance it no longer has), the other party can spend the revoked outputs using the revocation secret and claim the entire channel balance as a penalty. This is the mechanism that enforces the latest state in Lightning: cheating is punishable by losing all channel funds. The penalty transaction must be broadcast before the revoked state's outputs become spendable (the CSV delay).",
    "title": "Lightning Breach Remedy: Revoked Commitment and Penalty | AutoCat",
    "desc": "If a peer broadcasts an old, revoked commitment transaction (trying to claim a balance it no longer has), the other party can spend the revoked outputs using the revocation secret and claim the…",
    "keywords": "crypto btc ln penalty transaction, bitcoin · lightning, what is a breach (penalty) transaction in lightning",
    "lede": "Each commitment has a revocation secret shared once superseded; the wronged party uses it to sweep the revoked outputs to itself.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If a peer broadcasts an old, revoked commitment transaction (trying to claim a balance it no longer has), the other party can spend the revoked outputs using the revocation secret and claim the entire channel balance as a penalty."
      },
      {
        "b": "Most common cause.",
        "t": "An old commitment is assumed harmless; it is a punishable breach."
      },
      {
        "b": "The fix.",
        "t": "Keep the node or a watchtower online to monitor for revoked commitments."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Each commitment has a revocation secret shared once superseded; the wronged party uses it to sweep the revoked outputs to itself."
        ],
        "code": {
          "lines": [
            "// breach: peer publishes revoked commitment",
            "// watch for tx spending the funding outpoint",
            "// build justice tx with revocation secret -> sweep all",
            "// before to_self_delay CSV expires"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An old commitment is assumed harmless; it is a punishable breach.",
          "The node is offline during the delay and misses the penalty window.",
          "The penalty sweeps only part of the outputs and the peer keeps a share."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep the node or a watchtower online to monitor for revoked commitments.",
          "Store old commitment revocation secrets securely (channel.db / SCB).",
          "Never restore an old channel state without the latest revocation data."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a breach (penalty) transaction in Lightning?",
        "a": "If a peer broadcasts an old, revoked commitment transaction (trying to claim a balance it no longer has), the other party can spend the revoked outputs using the revocation secret and claim the entire channel balance as a penalty. This is the mechanism that enforces the latest state in Lightning: cheating is punishable by losing all channel funds. The penalty transaction must be broadcast before the revoked state's outputs become spendable (the CSV delay)."
      },
      {
        "q": "Does the cheater still get anything?",
        "a": "No. A successful penalty sweeps the cheater's outputs to the honest party."
      },
      {
        "q": "What is the CSV delay for?",
        "a": "It gives the honest party time to notice a revoked commitment and broadcast the penalty."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "What happens when a Lightning channel force closes, and when will my funds be available?",
        "d": "A force close broadcasts your last commitment transaction instead of asking the peer to cooperate; your balance is held by a CSV timelock…"
      },
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "How does BTCPay Server accept Bitcoin and Lightning without a custodian?",
        "d": "BTCPay Server is open-source and self-hosted. You run it on your own server or VPS, connect your own Bitcoin full node and optionally a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-scb-static-channel-backup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What does a static channel backup (SCB) restore in Lightning?",
    "shortQ": "A static channel backup (SCB) stores the static data needed to ask peers to force close your channels if your node's database is lost: channel funding outpoints, peer node ids and remote addresses. On restore, your node reconnects to peers, requests a force close and scans the blockchain for the resulting outputs; you recover most funds but not the latest off-chain state, and pending HTLCs may be lost. It is not a full wallet backup and does not restore the channel database.",
    "title": "Lightning Static Channel Backup: Recover Funds After Node Loss | AutoCat",
    "desc": "A static channel backup (SCB) stores the static data needed to ask peers to force close your channels if your node's database is lost: channel funding outpoints, peer node ids and remote addresses.",
    "keywords": "crypto btc ln scb static, bitcoin · lightning, what does a static channel backup (scb) restore in lightning",
    "lede": "SCB lets peers close the channel on your behalf using the channel's funding data; your on-chain outputs are then swept using the seed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A static channel backup (SCB) stores the static data needed to ask peers to force close your channels if your node's database is lost: channel funding outpoints, peer node ids and remote addresses."
      },
      {
        "b": "Most common cause.",
        "t": "SCB is assumed to restore the latest channel state exactly; it only triggers remote force closes."
      },
      {
        "b": "The fix.",
        "t": "Back up the seed and the SCB file separately and continuously."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "SCB lets peers close the channel on your behalf using the channel's funding data; your on-chain outputs are then swept using the seed."
        ],
        "code": {
          "lines": [
            "// LND: channels.backup (SCB file) on every channel change",
            "// restore: lnd with --restorechanbackup",
            "// peers force close -> on-chain balances -> sweep with seed"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "SCB is assumed to restore the latest channel state exactly; it only triggers remote force closes.",
          "In-flight HTLCs are expected to be recovered.",
          "The seed is lost along with the SCB and the on-chain funds cannot be swept."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Back up the seed and the SCB file separately and continuously.",
          "On restore, keep the node online so peers can force close.",
          "Consider SCB + watchtower + remote encrypted channel backups."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a static channel backup (SCB) restore in Lightning?",
        "a": "A static channel backup (SCB) stores the static data needed to ask peers to force close your channels if your node's database is lost: channel funding outpoints, peer node ids and remote addresses. On restore, your node reconnects to peers, requests a force close and scans the blockchain for the resulting outputs; you recover most funds but not the latest off-chain state, and pending HTLCs may be lost. It is not a full wallet backup and does not restore the channel database."
      },
      {
        "q": "Can SCB recover off-chain balance immediately?",
        "a": "No; the channels are force closed on-chain and you sweep the resulting outputs after the delays."
      },
      {
        "q": "Is a channel.db backup better?",
        "a": "It holds full state but restoring an old db can lead to a breach; SCB recovery is safer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      },
      {
        "h": "/qa/crypto-btc-ln-watchtower-justice-transaction.html",
        "t": "What is a Lightning watchtower, and what happens if my node is offline when a channel is closed?",
        "d": "A watchtower watches the blockchain for old channel states on your behalf and, if your peer broadcasts a revoked commitment, submits a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-onchain-sweep-delay-csv",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "Why does my force-closed Lightning balance take time to be spendable on-chain?",
    "shortQ": "When you force close a channel, your own output (to_self_delay) is encumbered by a relative timelock (CSV) that blocks spending for the peer's configured delay, typically hundreds of blocks. The node sweeps the output once the delay expires; the peer's output is immediately spendable by them. This delay gives the counterparty time to publish a penalty if the closing state was revoked, so your on-chain funds appear only after the timelock.",
    "title": "Lightning Force Close: CSV Delay Before On-Chain Sweep | AutoCat",
    "desc": "When you force close a channel, your own output (to_self_delay) is encumbered by a relative timelock (CSV) that blocks spending for the peer's configured delay, typically hundreds of blocks.",
    "keywords": "crypto btc ln onchain sweep, bitcoin · lightning, why does my force-closed lightning balance take time to be spendable on-chain",
    "lede": "Commitment outputs have a CSV (to_self_delay) so a revoked state can be punished; the honest closer waits before sweeping.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When you force close a channel, your own output (to_self_delay) is encumbered by a relative timelock (CSV) that blocks spending for the peer's configured delay, typically hundreds of blocks."
      },
      {
        "b": "Most common cause.",
        "t": "The funds are expected immediately after the force close confirms."
      },
      {
        "b": "The fix.",
        "t": "Keep the node online to sweep after the CSV delay."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Commitment outputs have a CSV (to_self_delay) so a revoked state can be punished; the honest closer waits before sweeping."
        ],
        "code": {
          "lines": [
            "// force close tx outputs",
            "to_local: CSV delay (e.g. 144 blocks) then sweep",
            "to_remote: immediately spendable by peer",
            "// node sweeps after delay expires"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The funds are expected immediately after the force close confirms.",
          "The node is offline at the sweep time and the output sits unclaimed.",
          "The delay is confused with the channel's confirmation requirement."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep the node online to sweep after the CSV delay.",
          "Check the node's sweeper logs and transaction for the delayed sweep.",
          "Plan for the delay (hours to days) when force closing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my force-closed Lightning balance take time to be spendable on-chain?",
        "a": "When you force close a channel, your own output (to_self_delay) is encumbered by a relative timelock (CSV) that blocks spending for the peer's configured delay, typically hundreds of blocks. The node sweeps the output once the delay expires; the peer's output is immediately spendable by them. This delay gives the counterparty time to publish a penalty if the closing state was revoked, so your on-chain funds appear only after the timelock."
      },
      {
        "q": "How long is the CSV delay?",
        "a": "It is negotiated at channel open by the peer (often 144 blocks but can be different)."
      },
      {
        "q": "Can the sweep be sped up?",
        "a": "No. The CSV is a consensus timelock; you can only wait and sweep when it expires."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      },
      {
        "h": "/qa/crypto-btc-ln-invoice-expired-not-paid.html",
        "t": "My Lightning invoice expired before it was paid — what happens to the payment now?",
        "d": "A BOLT-11 invoice carries an expiry time, one hour by default, after which the recipient node rejects a new payment; if the payment was…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-inbound-channel-fee-lsps",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What is an inbound channel fee from a Lightning service provider (LSP)?",
    "shortQ": "To receive Lightning payments a node needs inbound liquidity: balance on the peer's side. An LSP (Lightning Service Provider) can open a channel to you with all or most of the capacity on their side, selling you inbound liquidity for a fee (often a percentage of the channel size or a fixed fee plus a channel-open fee). Services like Lightning's LSPS or swap services provide this for new nodes that have no channels.",
    "title": "Lightning Inbound Liquidity: LSP Fees and Channel Purchase | AutoCat",
    "desc": "To receive Lightning payments a node needs inbound liquidity: balance on the peer's side. An LSP (Lightning Service Provider) can open a channel to you with all or most of the capacity on their side,…",
    "keywords": "crypto btc ln inbound channel, bitcoin · lightning, what is an inbound channel fee from a lightning service provider (lsp)",
    "lede": "Inbound liquidity requires a peer to commit its own funds in a channel with you; LSPs sell that commitment as a service.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To receive Lightning payments a node needs inbound liquidity: balance on the peer's side."
      },
      {
        "b": "Most common cause.",
        "t": "A new node expects to receive immediately after opening its own empty channel."
      },
      {
        "b": "The fix.",
        "t": "Buy inbound liquidity when you need to receive more than you can route."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Inbound liquidity requires a peer to commit its own funds in a channel with you; LSPs sell that commitment as a service."
        ],
        "code": {
          "lines": [
            "// LSP flow: open channel with capacity on peer side",
            "// fee: fixed + percentage of inbound liquidity",
            "// e.g., paying for a 1M sat inbound channel"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A new node expects to receive immediately after opening its own empty channel.",
          "The LSP fee is compared only with the on-chain fee and looks expensive.",
          "The LSP's inbound liquidity is used by others and your receive capacity drops."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Buy inbound liquidity when you need to receive more than you can route.",
          "Compare LSP fees with opening a channel to a well-connected peer (with push amount).",
          "Monitor remote balance to keep inbound capacity."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an inbound channel fee from a Lightning service provider (LSP)?",
        "a": "To receive Lightning payments a node needs inbound liquidity: balance on the peer's side. An LSP (Lightning Service Provider) can open a channel to you with all or most of the capacity on their side, selling you inbound liquidity for a fee (often a percentage of the channel size or a fixed fee plus a channel-open fee). Services like Lightning's LSPS or swap services provide this for new nodes that have no channels."
      },
      {
        "q": "Can I get inbound liquidity for free?",
        "a": "Some peers (or swap services) provide it; otherwise you open a channel with a push amount or buy from an LSP."
      },
      {
        "q": "Is the LSP fee a one-time cost?",
        "a": "Usually a one-time channel/liquidity fee; the liquidity itself stays until you use it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-invoice-expired-not-paid.html",
        "t": "My Lightning invoice expired before it was paid — what happens to the payment now?",
        "d": "A BOLT-11 invoice carries an expiry time, one hour by default, after which the recipient node rejects a new payment; if the payment was…"
      },
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-node-alias-peer-connect",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "How do I connect my Lightning node to a peer?",
    "shortQ": "Lightning nodes are identified by a public key (a 66-character hex pubkey starting with 02/03) and connect via a host:port address (IPv4/IPv6, a domain or a .onion address for Tor). To open a channel you first connect to the peer (lncli connect pubkey@host:port) or use a command that connects and opens in one step. The peer must be reachable and accept connections; Tor peers need the node to run Tor.",
    "title": "Lightning Peer Connect: Pubkey, Host and Port (tor/clearnet) | AutoCat",
    "desc": "Lightning nodes are identified by a public key (a 66-character hex pubkey starting with 02/03) and connect via a host:port address (IPv4/IPv6, a domain or a .onion address for Tor).",
    "keywords": "crypto btc ln node alias, bitcoin · lightning, how do i connect my lightning node to a peer",
    "lede": "Lightning is a peer-to-peer network of nodes authenticated by node keys; the host/port is only transport, the pubkey identifies the peer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Lightning nodes are identified by a public key (a 66-character hex pubkey starting with 02/03) and connect via a host:port address (IPv4/IPv6, a domain or a .onion address for Tor)."
      },
      {
        "b": "Most common cause.",
        "t": "The node tries to open a channel without connecting to the peer and fails."
      },
      {
        "b": "The fix.",
        "t": "Use the peer's node URI (pubkey@host:port) from a node explorer or the peer's own info."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Lightning is a peer-to-peer network of nodes authenticated by node keys; the host/port is only transport, the pubkey identifies the peer."
        ],
        "code": {
          "lines": [
            "pubkey@host:port  (e.g. 02abc...@203.0.113.5:9735)",
            "lncli connect <pubkey>@<host>:<port>",
            "lncli openchannel --node_key <pubkey> --local_amt 500000",
            "",
            "// tor: <pubkey>@<onion>.onion:9735"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The node tries to open a channel without connecting to the peer and fails.",
          "The pubkey is mistyped and the node connects to a different peer.",
          "The peer is only reachable over Tor and the node has no Tor enabled."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the peer's node URI (pubkey@host:port) from a node explorer or the peer's own info.",
          "Connect first (lncli connect) and verify the peer shows in listpeers.",
          "Enable Tor if connecting to onion peers."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I connect my Lightning node to a peer?",
        "a": "Lightning nodes are identified by a public key (a 66-character hex pubkey starting with 02/03) and connect via a host:port address (IPv4/IPv6, a domain or a .onion address for Tor). To open a channel you first connect to the peer (lncli connect pubkey@host:port) or use a command that connects and opens in one step. The peer must be reachable and accept connections; Tor peers need the node to run Tor."
      },
      {
        "q": "Can two peers connect through a channel?",
        "a": "Channels need a direct peer connection; routing nodes do not relay the initial connect for channel opening."
      },
      {
        "q": "What if the peer is offline?",
        "a": "The connection fails or drops; you need the peer online to open or negotiate a channel."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-inbound-liquidity-receive.html",
        "t": "Why can't I receive Lightning payments even though my node has channels open?",
        "d": "Opening a channel gives you outbound capacity, not inbound: to receive, the remote peer must have put funds on your side of a channel, so…"
      },
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "How does BTCPay Server accept Bitcoin and Lightning without a custodian?",
        "d": "BTCPay Server is open-source and self-hosted. You run it on your own server or VPS, connect your own Bitcoin full node and optionally a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-payment-failed-incorrect-or-unknown",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "What does Lightning payment failed with INCORRECT_PAYMENT_AMOUNT or UNKNOWN_PAYMENT_HASH mean?",
    "shortQ": "Lightning errors distinguish final (receiver) failures from intermediate ones. INCORRECT_PAYMENT_AMOUNT means the receiver got a payment whose amount does not match the invoice (wrong amount or MPP total mismatch); UNKNOWN_PAYMENT_HASH means the receiver has no invoice or hold invoice matching the payment hash (expired, already paid, wrong invoice or wrong node). Both come from the destination node and usually mean the invoice or amount given to the sender was wrong or stale.",
    "title": "Lightning Payment Failed: Incorrect Amount, Unknown Hash | AutoCat",
    "desc": "Lightning errors distinguish final (receiver) failures from intermediate ones. INCORRECT_PAYMENT_AMOUNT means the receiver got a payment whose amount does not match the invoice (wrong amount or MPP…",
    "keywords": "crypto btc ln payment failed, bitcoin · lightning, what does lightning payment failed with incorrect_payment_amount or unknown_payment_hash mean",
    "lede": "The final node checks the payment hash against its invoices and the amount against the invoice; failing either returns a final failure code.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Lightning errors distinguish final (receiver) failures from intermediate ones."
      },
      {
        "b": "Most common cause.",
        "t": "The payment is sent with a rounded amount and the invoice expects exact base units."
      },
      {
        "b": "The fix.",
        "t": "Decode the invoice and pass its exact amount and payee."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "The final node checks the payment hash against its invoices and the amount against the invoice; failing either returns a final failure code."
        ],
        "code": {
          "lines": [
            "// final failures",
            "INCORRECT_PAYMENT_AMOUNT -> amount != invoice amount",
            "UNKNOWN_PAYMENT_HASH -> no matching invoice (expired/paid/wrong node)",
            "",
            "// check: invoice expiry, amount, payee pubkey"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The payment is sent with a rounded amount and the invoice expects exact base units.",
          "The invoice was already paid and is now unknown.",
          "The payer is using an invoice from another node (wrong destination)."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Decode the invoice and pass its exact amount and payee.",
          "Generate a fresh invoice for a new payment; check expiry.",
          "Confirm the payment hash and node match the invoice."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Lightning payment failed with INCORRECT_PAYMENT_AMOUNT or UNKNOWN_PAYMENT_HASH mean?",
        "a": "Lightning errors distinguish final (receiver) failures from intermediate ones. INCORRECT_PAYMENT_AMOUNT means the receiver got a payment whose amount does not match the invoice (wrong amount or MPP total mismatch); UNKNOWN_PAYMENT_HASH means the receiver has no invoice or hold invoice matching the payment hash (expired, already paid, wrong invoice or wrong node). Both come from the destination node and usually mean the invoice or amount given to the sender was wrong or stale."
      },
      {
        "q": "Which errors mean the receiver rejected the payment?",
        "a": "Final failures such as these two are from the destination node; intermediate failures (no route, fee) come from routing nodes."
      },
      {
        "q": "Do failed payments cost me fees?",
        "a": "Forwarded failed HTLCs do not settle; you generally pay no fees, only your time."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-inbound-liquidity-receive.html",
        "t": "Why can't I receive Lightning payments even though my node has channels open?",
        "d": "Opening a channel gives you outbound capacity, not inbound: to receive, the remote peer must have put funds on your side of a channel, so…"
      },
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "What happens when a Lightning channel force closes, and when will my funds be available?",
        "d": "A force close broadcasts your last commitment transaction instead of asking the peer to cooperate; your balance is held by a CSV timelock…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-max-payment-size-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Lightning",
    "question": "Why does my Lightning payment fail for being over the maximum payment size?",
    "shortQ": "Standard Lightning channels without the wumbo option cap each HTLC at about 0.16777215 BTC (16,777,215 satoshis), the original 24-bit msat limit. Large channels ('wumbo' channels, negotiated with the peer) can carry larger payments, but every channel along the route and the receiver's limits must also allow the amount. A payment over the limit fails with an error about the amount exceeding the maximum HTLC size on some hop.",
    "title": "Lightning Max Payment Size: Wumbo Channels and HTLC Limits | AutoCat",
    "desc": "Standard Lightning channels without the wumbo option cap each HTLC at about 0.16777215 BTC (16,777,215 satoshis), the original 24-bit msat limit.",
    "keywords": "crypto btc ln max payment, bitcoin · lightning, why does my lightning payment fail for being over the maximum payment size",
    "lede": "The maximum HTLC value is a channel parameter negotiated at open; without wumbo it is 2^24-1 msat = 16,777,215 sat.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Standard Lightning channels without the wumbo option cap each HTLC at about 0.16777215 BTC (16,777,215 satoshis), the original 24-bit msat limit."
      },
      {
        "b": "Most common cause.",
        "t": "The payment is bigger than a standard channel's max HTLC and is split or fails."
      },
      {
        "b": "The fix.",
        "t": "Split large payments with MPP or use multiple channels."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The maximum HTLC value is a channel parameter negotiated at open; without wumbo it is 2^24-1 msat = 16,777,215 sat."
        ],
        "code": {
          "lines": [
            "// standard max HTLC: 16,777,215 sat (~0.1678 BTC)",
            "// wumbo channels: larger limits negotiated with peer",
            "// route must have every hop allowing the amount"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The payment is bigger than a standard channel's max HTLC and is split or fails.",
          "The sender's channel is wumbo but an intermediate hop is not.",
          "The maximum HTLC limit applies to each hop and is confused with the channel capacity."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Split large payments with MPP or use multiple channels.",
          "Use wumbo channels (option_support_large_channel) with peers that support it.",
          "Check the receiver's max HTLC acceptance."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Lightning payment fail for being over the maximum payment size?",
        "a": "Standard Lightning channels without the wumbo option cap each HTLC at about 0.16777215 BTC (16,777,215 satoshis), the original 24-bit msat limit. Large channels ('wumbo' channels, negotiated with the peer) can carry larger payments, but every channel along the route and the receiver's limits must also allow the amount. A payment over the limit fails with an error about the amount exceeding the maximum HTLC size on some hop."
      },
      {
        "q": "What is a wumbo channel?",
        "a": "A channel with the large-channels option enabled, allowing capacity and HTLC sizes above the original limit."
      },
      {
        "q": "Is the limit per channel or per node?",
        "a": "It is negotiated per channel (max_htlc_value_in_flight) and the route takes the minimum across hops."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
        "d": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim…"
      },
      {
        "h": "/qa/crypto-exchops-lightning-invoice-settled-vs-accepted.html",
        "t": "When is a Lightning invoice considered paid for a merchant?",
        "d": "A Lightning invoice is final only when it is settled: the payment has completed and the funds are yours. An accepted status means the…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ordinals-content-type-text-html",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How does an Ordinals inscription store its content type and data?",
    "shortQ": "An Ordinals inscription embeds data in a Taproot script path spend using the envelope OP_FALSE OP_IF \"ord\" OP_1 <content-type> OP_0 <data chunks> OP_ENDIF. The content type is a MIME type string (for example image/png or text/html) stored in the envelope; the data is pushed in chunks up to 520 bytes each in the witness. Indexers like ord parse the envelope and attach the content to the first satoshi of the input.",
    "title": "Ordinals Inscriptions: Content-Type and Inscription Envelope | AutoCat",
    "desc": "An Ordinals inscription embeds data in a Taproot script path spend using the envelope OP_FALSE OP_IF \"ord\" OP_1  OP_0  OP_ENDIF.",
    "keywords": "crypto btc ordinals content type, bitcoin · ordinals & runes, how does an ordinals inscription store its content type and data",
    "lede": "The inscription is content written into the witness of a Taproot transaction, made permanent by the Taproot script commitment and tracked by ordinal theory indexers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An Ordinals inscription embeds data in a Taproot script path spend using the envelope OP_FALSE OP_IF \"ord\" OP_1 <content-type> OP_0 <data chunks> OP_ENDIF."
      },
      {
        "b": "Most common cause.",
        "t": "The content type is omitted and the indexer can't render the content."
      },
      {
        "b": "The fix.",
        "t": "Use a wallet or inscription tool that builds the Taproot envelope correctly."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "The inscription is content written into the witness of a Taproot transaction, made permanent by the Taproot script commitment and tracked by ordinal theory indexers."
        ],
        "code": {
          "lines": [
            "// inscription envelope (script)",
            "OP_FALSE OP_IF",
            "  \"ord\"",
            "  OP_1 <content-type>",
            "  OP_0 <data pushes <= 520 bytes>",
            "OP_ENDIF",
            "",
            "// content types: image/png, text/html, application/json, ..."
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The content type is omitted and the indexer can't render the content.",
          "The data is put in OP_RETURN instead of the witness envelope, which is not an inscription.",
          "The envelope is placed in a non-Taproot input and is invalid as an inscription."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a wallet or inscription tool that builds the Taproot envelope correctly.",
          "Keep content types standard MIME types and data chunks under the push limits.",
          "Check the inscription on an explorer (ordinals.com, ord) after broadcasting."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an Ordinals inscription store its content type and data?",
        "a": "An Ordinals inscription embeds data in a Taproot script path spend using the envelope OP_FALSE OP_IF \"ord\" OP_1 <content-type> OP_0 <data chunks> OP_ENDIF. The content type is a MIME type string (for example image/png or text/html) stored in the envelope; the data is pushed in chunks up to 520 bytes each in the witness. Indexers like ord parse the envelope and attach the content to the first satoshi of the input."
      },
      {
        "q": "Is an inscription a separate token?",
        "a": "No. It is data attached to a satoshi via Taproot witness; indexers display it as an inscription."
      },
      {
        "q": "Can an inscription be text/html?",
        "a": "Yes. HTML/JS content types exist and are displayed by some markets (with security risks when rendered)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?",
        "d": "Bitcoin rejects outputs below the dust threshold, and an Ordinals inscription lives on one specific satoshi in a UTXO, so spending or…"
      },
      {
        "h": "/qa/crypto-btc-utxo-consolidation-fee.html",
        "t": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
        "d": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small UTXOs…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ordinals-sat-rarity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "What are sat rarity classifications in Ordinal Theory?",
    "shortQ": "Ordinal theory ranks satoshis by the events they were mined in: common (any sat), uncommon (first sat of a block), rare (first sat of a difficulty adjustment period), epic (first sat of a halving epoch), legendary (first sat of a cycle) and mythic (the first sat of the genesis block). Rarer sats are tracked by indexers and can carry a premium in inscriptions; the first sat of each block is the most commonly traded 'uncommon' sat.",
    "title": "Ordinal Sat Rarity: Uncommon, Rare, Epic, Legendary, Mythic | AutoCat",
    "desc": "Ordinal theory ranks satoshis by the events they were mined in: common (any sat), uncommon (first sat of a block), rare (first sat of a difficulty adjustment period), epic (first sat of a halving…",
    "keywords": "crypto btc ordinals sat rarity, bitcoin · ordinals & runes, what are sat rarity classifications in ordinal theory",
    "lede": "Rarity is derived from the position of the satoshi in the issuance schedule (block height, difficulty period, halving epoch); it is a convention of ordinal indexers, not consensus.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Ordinal theory ranks satoshis by the events they were mined in: common (any sat), uncommon (first sat of a block), rare (first sat of a difficulty adjustment period), epic (first sat of a halving epoch), legendary (first sat of a cycle) and mythic (the first sat of the genesis block)."
      },
      {
        "b": "Most common cause.",
        "t": "Sat rarity is assumed to be a consensus rule; it is an indexer convention."
      },
      {
        "b": "The fix.",
        "t": "Use ordinal indexers (ord, Ordinals.com) to verify the sat number and rarity."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Rarity is derived from the position of the satoshi in the issuance schedule (block height, difficulty period, halving epoch); it is a convention of ordinal indexers, not consensus."
        ],
        "code": {
          "lines": [
            "common: any sat",
            "uncommon: first sat of a block",
            "rare: first sat of a difficulty period (2016 blocks)",
            "epic: first sat of a halving epoch",
            "legendary: first sat of a cycle",
            "mythic: sat 0 (genesis)"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Sat rarity is assumed to be a consensus rule; it is an indexer convention.",
          "The first sat of a block is confused with the coinbase output's first sat; the indexer tracks the sat number.",
          "Rarity is valued without checking the inscription's actual owner and transfer history."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use ordinal indexers (ord, Ordinals.com) to verify the sat number and rarity.",
          "Treat rarity as a collector convention with thin liquidity.",
          "Transfer inscriptions carefully; sat ownership follows the ordinal theory UTXO tracking."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are sat rarity classifications in Ordinal Theory?",
        "a": "Ordinal theory ranks satoshis by the events they were mined in: common (any sat), uncommon (first sat of a block), rare (first sat of a difficulty adjustment period), epic (first sat of a halving epoch), legendary (first sat of a cycle) and mythic (the first sat of the genesis block). Rarer sats are tracked by indexers and can carry a premium in inscriptions; the first sat of each block is the most commonly traded 'uncommon' sat."
      },
      {
        "q": "Does rarity affect the Bitcoin protocol?",
        "a": "No. All sats are equal to consensus; rarity is an indexer-level tracking feature."
      },
      {
        "q": "What is a sat number?",
        "a": "The ordinal index from 0 (genesis sat) assigned in mined order to every satoshi."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ordinals-inscription-not-showing-wallet.html",
        "t": "Why isn't my Ordinals inscription showing in my Bitcoin wallet?",
        "d": "An Ordinals inscription is content attached to a single satoshi inside a Taproot UTXO, so an ordinary Bitcoin wallet shows only the BTC…"
      },
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?",
        "d": "Bitcoin rejects outputs below the dust threshold, and an Ordinals inscription lives on one specific satoshi in a UTXO, so spending or…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ordinals-parent-child-provenance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "What are parent and child inscriptions in Ordinals?",
    "shortQ": "An inscription can declare a parent (another inscription's id) via a parent field in its envelope or metadata, creating a provenance tree where children are created by the owner of the parent. Parent-child links let collections prove they belong to an original inscription; indexers show the relationship, and some wallets restrict creating a child without owning the parent. It is an indexer-level rule, not enforced by Bitcoin consensus.",
    "title": "Ordinals Parent-Child Inscriptions: Provenance and Delegation | AutoCat",
    "desc": "An inscription can declare a parent (another inscription's id) via a parent field in its envelope or metadata, creating a provenance tree where children are created by the owner of the parent.",
    "keywords": "crypto btc ordinals parent child, bitcoin · ordinals & runes, what are parent and child inscriptions in ordinals",
    "lede": "Parents are referenced by inscription id in the child's envelope; indexers validate that the parent exists and record the tree.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An inscription can declare a parent (another inscription's id) via a parent field in its envelope or metadata, creating a provenance tree where children are created by the owner of the parent."
      },
      {
        "b": "Most common cause.",
        "t": "A child inscription is expected to be blocked by consensus if the parent isn't owned; only indexers enforce it."
      },
      {
        "b": "The fix.",
        "t": "Use an inscription tool that supports parents and check the parent id."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Parents are referenced by inscription id in the child's envelope; indexers validate that the parent exists and record the tree."
        ],
        "code": {
          "lines": [
            "// child envelope includes parent id",
            "\"parent\": \"<txid>i<index>\"",
            "// indexers show parent -> children tree",
            "",
            "// collection provenance: child of the collection parent"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A child inscription is expected to be blocked by consensus if the parent isn't owned; only indexers enforce it.",
          "The parent id is mistyped or points to a nonexistent inscription.",
          "Parent-child links are treated as proof of value rather than provenance metadata."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use an inscription tool that supports parents and check the parent id.",
          "Verify the tree on an indexer before buying a claimed collection item.",
          "Understand the link is convention; the market value depends on the collection's recognition."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are parent and child inscriptions in Ordinals?",
        "a": "An inscription can declare a parent (another inscription's id) via a parent field in its envelope or metadata, creating a provenance tree where children are created by the owner of the parent. Parent-child links let collections prove they belong to an original inscription; indexers show the relationship, and some wallets restrict creating a child without owning the parent. It is an indexer-level rule, not enforced by Bitcoin consensus."
      },
      {
        "q": "Are children separate inscriptions?",
        "a": "Yes, each child has its own inscription id and data, with a parent reference."
      },
      {
        "q": "Can parents be changed?",
        "a": "No; the parent reference is written in the child's inscription content at creation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      },
      {
        "h": "/qa/crypto-ordinals-inscription-not-showing-wallet.html",
        "t": "Why isn't my Ordinals inscription showing in my Bitcoin wallet?",
        "d": "An Ordinals inscription is content attached to a single satoshi inside a Taproot UTXO, so an ordinary Bitcoin wallet shows only the BTC…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ordinals-recursive-inscription",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "What is a recursive Ordinals inscription?",
    "shortQ": "A recursive inscription's content references other inscriptions by their ids (for example via /content/<id> in HTML) so that when rendered it loads those inscriptions as images, scripts or data. This lets on-chain generative art and collections reuse data stored in other inscriptions without re-inscribing everything, reducing cost. The rendering depends on the viewer (browser/indexer) resolving the references; some wallets do not render recursive content.",
    "title": "Recursive Inscriptions: Referencing Other Inscriptions in Content | AutoCat",
    "desc": "A recursive inscription's content references other inscriptions by their ids (for example via /content/ in HTML) so that when rendered it loads those inscriptions as images, scripts or data.",
    "keywords": "crypto btc ordinals recursive inscription, bitcoin · ordinals & runes, what is a recursive ordinals inscription",
    "lede": "Recursive inscriptions use content addressing to other inscriptions stored on-chain; the indexer serves them through its content endpoint.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A recursive inscription's content references other inscriptions by their ids (for example via /content/<id> in HTML) so that when rendered it loads those inscriptions as images, scripts or data."
      },
      {
        "b": "Most common cause.",
        "t": "Recursive content is expected to work offline; it needs a viewer that resolves inscription references."
      },
      {
        "b": "The fix.",
        "t": "Test how your target viewer renders the recursive content."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Recursive inscriptions use content addressing to other inscriptions stored on-chain; the indexer serves them through its content endpoint."
        ],
        "code": {
          "lines": [
            "// HTML content referencing another inscription",
            "<img src=\"/content/<inscription_id>\">",
            "// a script tag whose src points to /content/<id>",
            "",
            "// relative path /content/<id> is resolved by indexer"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Recursive content is expected to work offline; it needs a viewer that resolves inscription references.",
          "The referenced inscription is large and rendering is slow or blocked by the viewer.",
          "The recursion is used to embed other people's content and the viewer blocks it."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Test how your target viewer renders the recursive content.",
          "Keep referenced content available (it is on-chain as long as the inscription exists).",
          "Be aware recursive HTML/JS can be a security risk when rendered."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a recursive Ordinals inscription?",
        "a": "A recursive inscription's content references other inscriptions by their ids (for example via /content/<id> in HTML) so that when rendered it loads those inscriptions as images, scripts or data. This lets on-chain generative art and collections reuse data stored in other inscriptions without re-inscribing everything, reducing cost. The rendering depends on the viewer (browser/indexer) resolving the references; some wallets do not render recursive content."
      },
      {
        "q": "Is recursive content stored on Bitcoin?",
        "a": "The referencing inscription is on-chain; the referenced inscriptions are also on-chain, but the rendering happens in the viewer."
      },
      {
        "q": "Does recursion reduce inscription fees?",
        "a": "Yes, you avoid re-inscribing shared data at the cost of the small referencing code."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
        "d": "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while…"
      },
      {
        "h": "/qa/crypto-btc-utxo-consolidation-fee.html",
        "t": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
        "d": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small UTXOs…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ordinals-batch-inscription",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "Can one transaction contain several Ordinals inscriptions?",
    "shortQ": "Yes, batch inscribing creates several inscriptions in one transaction by committing to multiple Taproot script leaves (one envelope per leaf) and spending them in a single transaction, assigning each inscription to a different satoshi (often different outputs). This shares the transaction overhead across inscriptions and lowers the cost per inscription. Batch tools split the data across inputs/leaves and produce the commit and reveal steps.",
    "title": "Batch Inscribing: Several Inscriptions in One Transaction | AutoCat",
    "desc": "Yes, batch inscribing creates several inscriptions in one transaction by committing to multiple Taproot script leaves (one envelope per leaf) and spending them in a single transaction, assigning each…",
    "keywords": "crypto btc ordinals batch inscription, bitcoin · ordinals & runes, can one transaction contain several ordinals inscriptions",
    "lede": "Each inscription lives in its own Taproot leaf; a batch reveal transaction spends multiple commit outputs, each revealing an inscription.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes, batch inscribing creates several inscriptions in one transaction by committing to multiple Taproot script leaves (one envelope per leaf) and spending them in a single transaction, assigning each inscription to a different satoshi (often different outputs)."
      },
      {
        "b": "Most common cause.",
        "t": "The batch is expected to be a single commit and a single reveal with one script; each inscription needs its own leaf/commit."
      },
      {
        "b": "The fix.",
        "t": "Use an inscription service or ord's batch features that handle commit/reveal and sat assignment."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Each inscription lives in its own Taproot leaf; a batch reveal transaction spends multiple commit outputs, each revealing an inscription."
        ],
        "code": {
          "lines": [
            "// batch reveal",
            "tx inputs: several commit UTXOs (each with a Taproot leaf envelope)",
            "outputs: inscriptions assigned to satoshis",
            "",
            "// tools: batch inscribe via ord / launchpads"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The batch is expected to be a single commit and a single reveal with one script; each inscription needs its own leaf/commit.",
          "Outputs are not ordered as expected and inscriptions land on wrong satoshis.",
          "The reveal transaction fee is underestimated for many inputs."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use an inscription service or ord's batch features that handle commit/reveal and sat assignment.",
          "Check each inscription's content and owner on an explorer after reveal.",
          "Budget fees for the larger reveal transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can one transaction contain several Ordinals inscriptions?",
        "a": "Yes, batch inscribing creates several inscriptions in one transaction by committing to multiple Taproot script leaves (one envelope per leaf) and spending them in a single transaction, assigning each inscription to a different satoshi (often different outputs). This shares the transaction overhead across inscriptions and lowers the cost per inscription. Batch tools split the data across inputs/leaves and produce the commit and reveal steps."
      },
      {
        "q": "Do batch inscriptions share one id?",
        "a": "No. Each inscription in the batch has its own inscription id made from the reveal transaction id plus its index in that transaction."
      },
      {
        "q": "Are batch-inscribed items worth the same as singles?",
        "a": "The batch is only a cost optimization: each inscription is the same kind of data attached to its own satoshi, with its own id."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
        "d": "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while…"
      },
      {
        "h": "/qa/crypto-btc-utxo-consolidation-fee.html",
        "t": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
        "d": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small UTXOs…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ordinals-marketplace-escrow",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How do Ordinals marketplaces handle escrow and sales?",
    "shortQ": "Ordinals markets typically use PSBT-based sales: the seller signs a transaction that sends the inscription UTXO to the buyer and receives payment (or the marketplace's escrow address), and the buyer signs the same PSBT to pay. Some marketplaces hold the inscription in a marketplace-controlled escrow wallet while listed. Always check the PSBT's outputs and that the inscription input goes where expected before signing; a malicious listing can try to take the inscription without payment.",
    "title": "Ordinals Marketplace Escrow: PSBT Sales and Partial Signatures | AutoCat",
    "desc": "Ordinals markets typically use PSBT-based sales: the seller signs a transaction that sends the inscription UTXO to the buyer and receives payment (or the marketplace's escrow address), and the buyer…",
    "keywords": "crypto btc ordinals marketplace escrow, bitcoin · ordinals & runes, how do ordinals marketplaces handle escrow and sales",
    "lede": "A sale moves the inscription's UTXO to the buyer and a payment output to the seller in one atomic Bitcoin transaction, so neither side can cheat if the PSBT is correct.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Ordinals markets typically use PSBT-based sales: the seller signs a transaction that sends the inscription UTXO to the buyer and receives payment (or the marketplace's escrow address), and the buyer signs the same PSBT to pay."
      },
      {
        "b": "Most common cause.",
        "t": "The seller signs a PSBT without inspecting the outputs and loses the inscription."
      },
      {
        "b": "The fix.",
        "t": "Decode the PSBT and verify the inscription input and the payment output before signing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A sale moves the inscription's UTXO to the buyer and a payment output to the seller in one atomic Bitcoin transaction, so neither side can cheat if the PSBT is correct."
        ],
        "code": {
          "lines": [
            "// PSBT sale",
            "input: inscription UTXO (seller signs)",
            "output: buyer inscription address (or seller)",
            "output: seller payment / marketplace fee",
            "",
            "// verify outputs and fee before signing"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The seller signs a PSBT without inspecting the outputs and loses the inscription.",
          "The marketplace escrow is trusted without checking who controls it.",
          "The inscription input is not the one with the inscription (wrong UTXO)."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Decode the PSBT and verify the inscription input and the payment output before signing.",
          "Prefer non-custodial PSBT sales over deposits to escrow.",
          "Check the marketplace's fee and recipient addresses."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Ordinals marketplaces handle escrow and sales?",
        "a": "Ordinals markets typically use PSBT-based sales: the seller signs a transaction that sends the inscription UTXO to the buyer and receives payment (or the marketplace's escrow address), and the buyer signs the same PSBT to pay. Some marketplaces hold the inscription in a marketplace-controlled escrow wallet while listed. Always check the PSBT's outputs and that the inscription input goes where expected before signing; a malicious listing can try to take the inscription without payment."
      },
      {
        "q": "Can a marketplace take my inscription without paying?",
        "a": "If you sign a PSBT that sends it elsewhere, yes; inspect the outputs before signing."
      },
      {
        "q": "Is escrow safer?",
        "a": "Escrow adds custody risk; non-custodial PSBT sales avoid handing over the inscription before payment."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      },
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
        "d": "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while…"
      }
    ]
  },
  {
    "slug": "crypto-btc-ordinals-utxo-postage-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How big is the UTXO output for an inscription and what fee does it need?",
    "shortQ": "An inscription is held in a Taproot output UTXO: the output is a normal P2TR output (34 vB scriptPubKey, about 330 sat dust minimum), so the 'postage' value is just the dust that keeps the UTXO. The cost of inscribing is the commit + reveal transaction fees for the inscription's data bytes in the witness (plus the reveal input). After inscription, the inscribed UTXO holds only the postage; its market value is separate.",
    "title": "Ordinals UTXO Postage: 546 sat Dust Output and Inscription Fees | AutoCat",
    "desc": "An inscription is held in a Taproot output UTXO: the output is a normal P2TR output (34 vB scriptPubKey, about 330 sat dust minimum), so the 'postage' value is just the dust that keeps the UTXO.",
    "keywords": "crypto btc ordinals utxo postage, bitcoin · ordinals & runes, how big is the utxo output for an inscription and what fee does it need",
    "lede": "The inscription data is witness data paid as transaction fees; the UTXO itself only needs dust to exist and be spendable.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An inscription is held in a Taproot output UTXO: the output is a normal P2TR output (34 vB scriptPubKey, about 330 sat dust minimum), so the 'postage' value is just the dust that keeps the UTXO."
      },
      {
        "b": "Most common cause.",
        "t": "The postage is confused with the inscription's price or value."
      },
      {
        "b": "The fix.",
        "t": "Send at least the dust amount (around 330-546 sat) to the inscribed output."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "The inscription data is witness data paid as transaction fees; the UTXO itself only needs dust to exist and be spendable."
        ],
        "code": {
          "lines": [
            "// P2TR output: 34 vB, dust ~330 sat",
            "// inscription cost = commit tx fee + reveal tx fee (data in witness)",
            "// sat/vB * inscription bytes",
            "",
            "// postage: e.g. 546 sat sent to the inscribed address"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The postage is confused with the inscription's price or value.",
          "The inscription data is assumed to be free; the reveal tx pays for all its witness bytes.",
          "The output is below dust and is non-standard."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send at least the dust amount (around 330-546 sat) to the inscribed output.",
          "Estimate the reveal weight from the data size (chunks) and current fee rate.",
          "Use a batch or smaller content to reduce fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "How big is the UTXO output for an inscription and what fee does it need?",
        "a": "An inscription is held in a Taproot output UTXO: the output is a normal P2TR output (34 vB scriptPubKey, about 330 sat dust minimum), so the 'postage' value is just the dust that keeps the UTXO. The cost of inscribing is the commit + reveal transaction fees for the inscription's data bytes in the witness (plus the reveal input). After inscription, the inscribed UTXO holds only the postage; its market value is separate."
      },
      {
        "q": "Where is the inscription data stored?",
        "a": "In the witness of the reveal transaction, which is included in the block and paid for as witness data."
      },
      {
        "q": "Why does an inscription cost more than a normal tx?",
        "a": "The data bytes are large and witness data, so the transaction vsize and fee are larger."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?",
        "d": "Bitcoin rejects outputs below the dust threshold, and an Ordinals inscription lives on one specific satoshi in a UTXO, so spending or…"
      },
      {
        "h": "/qa/crypto-bitcoin-runes-etching-premine-mint-ended.html",
        "t": "Why can't I mint this Rune, and what do etching, premine and 'mint ended' mean?",
        "d": "A Rune is a fungible token etched into a Bitcoin transaction with a Runestone; the etch names it and can reserve a premine for the creator…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-rune-name-reservation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How are Runes names reserved and shortened over time?",
    "shortQ": "Runes are named by a sequence of letters A-Z (base-26, using the rune alphabet). Initially only names of 13 or more characters could be etched; the minimum length decreases by one letter every 17,500 blocks (about four months) until single-letter names become available. Names starting with a reserved pattern (for example names beginning with 'BC' or 'UNCOMMON' prefixes) are reserved for the protocol and cannot be etched by users, which prevents squatting on special names.",
    "title": "Runes Names: 13 Reserved Names and Progressive Activation | AutoCat",
    "desc": "Runes are named by a sequence of letters A-Z (base-26, using the rune alphabet). Initially only names of 13 or more characters could be etched; the minimum length decreases by one letter every 17,500…",
    "keywords": "crypto btc runes rune name, bitcoin · ordinals & runes, how are runes names reserved and shortened over time",
    "lede": "The rune name is part of the runestone etch and is locked by the protocol's activation schedule; names are not registered on a first-come service, the etch itself reserves them.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Runes are named by a sequence of letters A-Z (base-26, using the rune alphabet)."
      },
      {
        "b": "Most common cause.",
        "t": "A short rune name is attempted before its activation window and the etch is invalid."
      },
      {
        "b": "The fix.",
        "t": "Check the current minimum name length and the activation block before etching."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "The rune name is part of the runestone etch and is locked by the protocol's activation schedule; names are not registered on a first-come service, the etch itself reserves them."
        ],
        "code": {
          "lines": [
            "// rune name: letters A-Z, e.g. UNCOMMON•GOODS",
            "// min length shrinks every 17,500 blocks",
            "// reserved names protected by prefix (BC, UNCOMMON, etc.)",
            "",
            "// name assigned in the Runestone OP_RETURN etch"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A short rune name is attempted before its activation window and the etch is invalid.",
          "Reserved prefixes are used in an etch and rejected by indexers.",
          "The name is assumed to be UTF-8; Runes use A-Z letters only."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the current minimum name length and the activation block before etching.",
          "Avoid reserved prefixes.",
          "Verify the name is not already etched on a Runes indexer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are Runes names reserved and shortened over time?",
        "a": "Runes are named by a sequence of letters A-Z (base-26, using the rune alphabet). Initially only names of 13 or more characters could be etched; the minimum length decreases by one letter every 17,500 blocks (about four months) until single-letter names become available. Names starting with a reserved pattern (for example names beginning with 'BC' or 'UNCOMMON' prefixes) are reserved for the protocol and cannot be etched by users, which prevents squatting on special names."
      },
      {
        "q": "Can any person etch a short name?",
        "a": "Only once its length is activated by the block height schedule; before that, the etch is invalid."
      },
      {
        "q": "Are rune names case sensitive?",
        "a": "Runes names are uppercase A-Z letters separated by a spacer in display (•); the encoding is case-insensitive base-26."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?",
        "d": "Bitcoin rejects outputs below the dust threshold, and an Ordinals inscription lives on one specific satoshi in a UTXO, so spending or…"
      },
      {
        "h": "/qa/crypto-bitcoin-runes-etching-premine-mint-ended.html",
        "t": "Why can't I mint this Rune, and what do etching, premine and 'mint ended' mean?",
        "d": "A Rune is a fungible token etched into a Bitcoin transaction with a Runestone; the etch names it and can reserve a premine for the creator…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-etching-terms-cap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "What are the etching terms fields in a Runes runestone?",
    "shortQ": "A Runes etching can include optional mint terms: amount (units minted per mint), cap (maximum number of mints), start (block height when minting opens) and end (block height when it closes), plus a divisibility and a premine amount. These terms define a fair-mint window for the rune: anyone can mint until the cap is reached or the end block passes. If cap or amount is set, the rune is an open-mint rune; without terms it is a closed rune.",
    "title": "Runes Etching Terms: Cap, Amount, Start and End Blocks | AutoCat",
    "desc": "A Runes etching can include optional mint terms: amount (units minted per mint), cap (maximum number of mints), start (block height when minting opens) and end (block height when it closes), plus a…",
    "keywords": "crypto btc runes etching terms, bitcoin · ordinals & runes, what are the etching terms fields in a runes runestone",
    "lede": "Mint terms are encoded in the runestone's Etching struct in the OP_RETURN of the etching transaction; indexers enforce the caps and blocks.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Runes etching can include optional mint terms: amount (units minted per mint), cap (maximum number of mints), start (block height when minting opens) and end (block height when it closes), plus a divisibility and a premine amount."
      },
      {
        "b": "Most common cause.",
        "t": "The cap is assumed to be unlimited; after cap reaches zero no more mints are valid."
      },
      {
        "b": "The fix.",
        "t": "Read the etching terms from a Runes indexer before minting."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Mint terms are encoded in the runestone's Etching struct in the OP_RETURN of the etching transaction; indexers enforce the caps and blocks."
        ],
        "code": {
          "lines": [
            "// runestone etching fields",
            "divisibility, premine, symbol",
            "terms: amount, cap, start, end",
            "",
            "// open mint: amount+cap set; closed: no terms"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The cap is assumed to be unlimited; after cap reaches zero no more mints are valid.",
          "Minting is attempted before start or after end block and is rejected by indexers.",
          "The divisibility is set to 18 and the mint amount is written in whole runes instead of units."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the etching terms from a Runes indexer before minting.",
          "Mint only within start/end blocks and before the cap is reached.",
          "Compute amounts with the rune's divisibility."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the etching terms fields in a Runes runestone?",
        "a": "A Runes etching can include optional mint terms: amount (units minted per mint), cap (maximum number of mints), start (block height when minting opens) and end (block height when it closes), plus a divisibility and a premine amount. These terms define a fair-mint window for the rune: anyone can mint until the cap is reached or the end block passes. If cap or amount is set, the rune is an open-mint rune; without terms it is a closed rune."
      },
      {
        "q": "What is premine?",
        "a": "An amount assigned to the etching transaction's own output at creation, before any open mint."
      },
      {
        "q": "Who can mint an open rune?",
        "a": "Anyone who submits a valid runestone mint transaction until the cap or end block."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ordinals-inscription-not-showing-wallet.html",
        "t": "Why isn't my Ordinals inscription showing in my Bitcoin wallet?",
        "d": "An Ordinals inscription is content attached to a single satoshi inside a Taproot UTXO, so an ordinary Bitcoin wallet shows only the BTC…"
      },
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-rune-id-block-txindex",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How is a Rune ID formatted and derived?",
    "shortQ": "A Rune's ID is two numbers: the block height where it was etched and the transaction index within that block (starting at 0), written as height:index (for example 840000:1). The ID uniquely identifies the rune; its name is a separate assigned label. The etching transaction's OP_RETURN runestone creates the rune with the next ID in that block, so the first rune etched in block 840000 is 840000:0.",
    "title": "Rune ID: Block Height and Transaction Index (e.g. 840000:1) | AutoCat",
    "desc": "A Rune's ID is two numbers: the block height where it was etched and the transaction index within that block (starting at 0), written as height:index (for example 840000:1).",
    "keywords": "crypto btc runes rune id, bitcoin · ordinals & runes, how is a rune id formatted and derived",
    "lede": "Rune IDs use the same location scheme as Ordinals' outpoint-like coordinates: block height and transaction index in the block.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Rune's ID is two numbers: the block height where it was etched and the transaction index within that block (starting at 0), written as height:index (for example 840000:1)."
      },
      {
        "b": "Most common cause.",
        "t": "The second number is treated as an output index; it is the transaction index in the block."
      },
      {
        "b": "The fix.",
        "t": "Use the height:index ID from the etching transaction details."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Rune IDs use the same location scheme as Ordinals' outpoint-like coordinates: block height and transaction index in the block."
        ],
        "code": {
          "lines": [
            "// rune id: <block_height>:<tx_index_in_block>",
            "// e.g. 840000:1",
            "// name assigned separately (e.g. UNCOMMON•GOODS)",
            "",
            "// indexers map id <-> name"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The second number is treated as an output index; it is the transaction index in the block.",
          "The transaction index is assumed to start at 1; it starts at 0.",
          "The rune is identified by name only and a lookalike name is used."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the height:index ID from the etching transaction details.",
          "Verify the name-to-id mapping on a Runes indexer.",
          "When sending runes, use the rune ID in the runestone edict/pointer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a Rune ID formatted and derived?",
        "a": "A Rune's ID is two numbers: the block height where it was etched and the transaction index within that block (starting at 0), written as height:index (for example 840000:1). The ID uniquely identifies the rune; its name is a separate assigned label. The etching transaction's OP_RETURN runestone creates the rune with the next ID in that block, so the first rune etched in block 840000 is 840000:0."
      },
      {
        "q": "Can two runes have the same id?",
        "a": "No. Block height and transaction index uniquely identify the etching transaction."
      },
      {
        "q": "What is the rune name for?",
        "a": "A human-readable label assigned at etch time; the ID is the immutable identifier."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?",
        "d": "Bitcoin rejects outputs below the dust threshold, and an Ordinals inscription lives on one specific satoshi in a UTXO, so spending or…"
      },
      {
        "h": "/qa/crypto-ordinals-inscription-not-showing-wallet.html",
        "t": "Why isn't my Ordinals inscription showing in my Bitcoin wallet?",
        "d": "An Ordinals inscription is content attached to a single satoshi inside a Taproot UTXO, so an ordinary Bitcoin wallet shows only the BTC…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-supply-divisibility",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How do divisibility and supply work for a Rune?",
    "shortQ": "A rune has a total supply fixed at etching (premine plus cap × amount) and a divisibility setting from 0 to 38 decimal places. Amounts in runestones are integers in the smallest unit: with divisibility 2, one rune is 100 units, and the cap/amount fields are in units. Divisibility cannot change after etching, so the smallest unit defines what transfers and edicts can represent.",
    "title": "Runes Divisibility: Unit Precision and Total Supply | AutoCat",
    "desc": "A rune has a total supply fixed at etching (premine plus cap × amount) and a divisibility setting from 0 to 38 decimal places.",
    "keywords": "crypto btc runes supply divisibility, bitcoin · ordinals & runes, how do divisibility and supply work for a rune",
    "lede": "The runestone encodes amounts as integers scaled by 10^divisibility; indexers display them as decimal runes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A rune has a total supply fixed at etching (premine plus cap × amount) and a divisibility setting from 0 to 38 decimal places."
      },
      {
        "b": "Most common cause.",
        "t": "Whole-rune amounts are used where units are required and the transfer is off by 10^divisibility."
      },
      {
        "b": "The fix.",
        "t": "Read divisibility from the etching before constructing amounts."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "The runestone encodes amounts as integers scaled by 10^divisibility; indexers display them as decimal runes."
        ],
        "code": {
          "lines": [
            "// etching: divisibility 2, amount 1000 units per mint, cap 10",
            "// total supply = 10 * 1000 = 10,000 units = 100.00 runes",
            "",
            "// amounts in edicts are in units"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Whole-rune amounts are used where units are required and the transfer is off by 10^divisibility.",
          "The total supply is assumed to be just the premine, not premine + cap × amount.",
          "Divisibility is expected to be changeable later."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read divisibility from the etching before constructing amounts.",
          "Convert between units and displayed runes with 10^divisibility.",
          "Verify supply as premine + cap × amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do divisibility and supply work for a Rune?",
        "a": "A rune has a total supply fixed at etching (premine plus cap × amount) and a divisibility setting from 0 to 38 decimal places. Amounts in runestones are integers in the smallest unit: with divisibility 2, one rune is 100 units, and the cap/amount fields are in units. Divisibility cannot change after etching, so the smallest unit defines what transfers and edicts can represent."
      },
      {
        "q": "What's the max divisibility?",
        "a": "38 decimal places, the protocol maximum; most runes use 0-18."
      },
      {
        "q": "Can a rune's supply change after etching?",
        "a": "Only through its mint terms (cap × amount) until cap/end; after that the supply is fixed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-utxo-consolidation-fee.html",
        "t": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
        "d": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small UTXOs…"
      },
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
        "d": "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-runestone-pointer-field",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "What does the pointer field do in a Runes runestone?",
    "shortQ": "In a runestone, the pointer field names an output index (vout) of the transaction that receives the runes left over after edicts are applied (the 'unallocated' runes). On an etching or mint, the pointer tells indexers which output gets the premine or minted amount; if no pointer is given, default allocation rules apply (often the first non-OP_RETURN output). Edicts assign specific amounts to specific outputs before the pointer takes the remainder.",
    "title": "Runes Runestone Pointer: Choosing the Output for Minted Runes | AutoCat",
    "desc": "In a runestone, the pointer field names an output index (vout) of the transaction that receives the runes left over after edicts are applied (the 'unallocated' runes).",
    "keywords": "crypto btc runes runestone pointer, bitcoin · ordinals & runes, what does the pointer field do in a runes runestone",
    "lede": "The runestone is in OP_RETURN; edicts and the pointer decide how runes are distributed across the transaction's outputs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In a runestone, the pointer field names an output index (vout) of the transaction that receives the runes left over after edicts are applied (the 'unallocated' runes)."
      },
      {
        "b": "Most common cause.",
        "t": "The pointer is set to the OP_RETURN output (which is unspendable) and the runes are burned."
      },
      {
        "b": "The fix.",
        "t": "Set the pointer to a spendable output index."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The runestone is in OP_RETURN; edicts and the pointer decide how runes are distributed across the transaction's outputs."
        ],
        "code": {
          "lines": [
            "// runestone",
            "edicts: [ {runeId, amount, output}, ... ]",
            "pointer: <output index>  // gets remaining runes",
            "",
            "// output 0 often the OP_RETURN; pointer must be another vout"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The pointer is set to the OP_RETURN output (which is unspendable) and the runes are burned.",
          "The pointer is expected to allocate all runes; edicts are applied first.",
          "The output index is miscounted because the OP_RETURN is output 0."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set the pointer to a spendable output index.",
          "Verify the transaction's outputs: OP_RETURN is usually vout 0.",
          "Check the runes' location on an indexer after the transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the pointer field do in a Runes runestone?",
        "a": "In a runestone, the pointer field names an output index (vout) of the transaction that receives the runes left over after edicts are applied (the 'unallocated' runes). On an etching or mint, the pointer tells indexers which output gets the premine or minted amount; if no pointer is given, default allocation rules apply (often the first non-OP_RETURN output). Edicts assign specific amounts to specific outputs before the pointer takes the remainder."
      },
      {
        "q": "What happens if runes are left unallocated with no pointer?",
        "a": "Indexers apply default allocation (typically to the first non-OP_RETURN output); check the indexer's rules."
      },
      {
        "q": "Can the pointer send runes to multiple outputs?",
        "a": "Only one pointer output exists per runestone; use edicts to assign amounts to other multiple outputs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?",
        "d": "Bitcoin rejects outputs below the dust threshold, and an Ordinals inscription lives on one specific satoshi in a UTXO, so spending or…"
      },
      {
        "h": "/qa/crypto-btc-taproot-script-path-spend.html",
        "t": "What is the difference between a Taproot key-path spend and a script-path spend?",
        "d": "A Taproot key-path spend reveals only one Schnorr signature for the output key and looks like any ordinary payment, while a script-path…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-edicts-output-range",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How do Runes edicts assign runes to outputs?",
    "shortQ": "A runestone can contain edicts, each a triple (rune ID, amount, output number): it assigns that amount of that rune to the transaction output at that index. Amount 0 in an edict means 'all remaining amount' of the rune (for that output). Multiple edicts can distribute several runes or split amounts across outputs; unallocated runes go to the pointer output. Edicts make rune transfers within one transaction precise.",
    "title": "Runes Edicts: Amount and Output Index for Transfers | AutoCat",
    "desc": "A runestone can contain edicts, each a triple (rune ID, amount, output number): it assigns that amount of that rune to the transaction output at that index.",
    "keywords": "crypto btc runes edicts output, bitcoin · ordinals & runes, how do runes edicts assign runes to outputs",
    "lede": "The runestone's edicts map rune balances to outputs; indexers apply them in order and track the balances.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A runestone can contain edicts, each a triple (rune ID, amount, output number): it assigns that amount of that rune to the transaction output at that index."
      },
      {
        "b": "Most common cause.",
        "t": "An edict output index points at the OP_RETURN output and runes are burned."
      },
      {
        "b": "The fix.",
        "t": "Use a wallet that builds runestones/edicts correctly."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "The runestone's edicts map rune balances to outputs; indexers apply them in order and track the balances."
        ],
        "code": {
          "lines": [
            "// edict: (rune_id, amount, output)",
            "// amount 0 -> all remaining of this rune",
            "",
            "// e.g. send 1000 rune units to vout 1, rest to pointer"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An edict output index points at the OP_RETURN output and runes are burned.",
          "Multiple edicts for one rune are assumed to be invalid; they accumulate.",
          "The amount is specified in runes instead of units."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a wallet that builds runestones/edicts correctly.",
          "Confirm the outputs and rune balances after sending.",
          "For a simple send, one edict plus a pointer is enough."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Runes edicts assign runes to outputs?",
        "a": "A runestone can contain edicts, each a triple (rune ID, amount, output number): it assigns that amount of that rune to the transaction output at that index. Amount 0 in an edict means 'all remaining amount' of the rune (for that output). Multiple edicts can distribute several runes or split amounts across outputs; unallocated runes go to the pointer output. Edicts make rune transfers within one transaction precise."
      },
      {
        "q": "Can one transaction move different runes?",
        "a": "Yes; edicts can reference different rune IDs, each with its own amounts."
      },
      {
        "q": "What does amount 0 mean in an edict?",
        "a": "Amount zero means the remaining quantity of that rune after previous edicts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
        "d": "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while…"
      },
      {
        "h": "/qa/crypto-ordinals-inscription-not-showing-wallet.html",
        "t": "Why isn't my Ordinals inscription showing in my Bitcoin wallet?",
        "d": "An Ordinals inscription is content attached to a single satoshi inside a Taproot UTXO, so an ordinary Bitcoin wallet shows only the BTC…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-cenotaph-burn",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "What is a Runes cenotaph and why are runes burned?",
    "shortQ": "A cenotaph is an invalid or deliberately burned runestone: if a runestone is malformed (for example references a rune being created in the same tx in a disallowed way, or has an unrecognized structure), indexers treat it as a cenotaph and any runes not properly transferred are burned. Cenotaphs also let someone voluntarily burn runes by constructing a runestone with outputs that can't claim them. Burning removes runes from circulation permanently.",
    "title": "Runes Cenotaph: Invalid Runestone That Burns Runes | AutoCat",
    "desc": "A cenotaph is an invalid or deliberately burned runestone: if a runestone is malformed (for example references a rune being created in the same tx in a disallowed way, or has an unrecognized…",
    "keywords": "crypto btc runes cenotaph burn, bitcoin · ordinals & runes, what is a runes cenotaph and why are runes burned",
    "lede": "Indexers define runestone validity rules; a cenotaph means the transaction's runes are destroyed, not transferred.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A cenotaph is an invalid or deliberately burned runestone: if a runestone is malformed (for example references a rune being created in the same tx in a disallowed way, or has an unrecognized structure), indexers treat it as a cenotaph and any runes not properly transferred are burned."
      },
      {
        "b": "Most common cause.",
        "t": "A malformed runestone is expected to just fail the transaction; it can still be mined and burn the runes."
      },
      {
        "b": "The fix.",
        "t": "Test runestones on signet/test before moving valuable runes."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Indexers define runestone validity rules; a cenotaph means the transaction's runes are destroyed, not transferred."
        ],
        "code": {
          "lines": [
            "// cenotaph: invalid runestone",
            "// runes in inputs are burned (not reassigned)",
            "// causes: malformed fields, invalid edicts, unknown semantics"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A malformed runestone is expected to just fail the transaction; it can still be mined and burn the runes.",
          "Burned runes are assumed recoverable.",
          "The cenotaph is caused by an incorrect output index for the pointer/edict."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Test runestones on signet/test before moving valuable runes.",
          "Double-check output indexes and fields.",
          "Use supported wallet software for rune transfers."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Runes cenotaph and why are runes burned?",
        "a": "A cenotaph is an invalid or deliberately burned runestone: if a runestone is malformed (for example references a rune being created in the same tx in a disallowed way, or has an unrecognized structure), indexers treat it as a cenotaph and any runes not properly transferred are burned. Cenotaphs also let someone voluntarily burn runes by constructing a runestone with outputs that can't claim them. Burning removes runes from circulation permanently."
      },
      {
        "q": "Can a cenotaph be reversed?",
        "a": "No. Once indexers treat the runestone as a cenotaph the runes are burned under the protocol rules and cannot be recovered."
      },
      {
        "q": "Do miners get the burned runes?",
        "a": "No. The burned runes are removed from the total supply; they are not paid to miners or to anyone else."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
        "d": "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while…"
      },
      {
        "h": "/qa/crypto-bitcoin-runes-etching-premine-mint-ended.html",
        "t": "Why can't I mint this Rune, and what do etching, premine and 'mint ended' mean?",
        "d": "A Rune is a fungible token etched into a Bitcoin transaction with a Runestone; the etch names it and can reserve a premine for the creator…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-premine-etching",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How does premine work when etching a Rune?",
    "shortQ": "A Runes etching can set a premine amount: runes assigned to the etching transaction's outputs (via the runestone pointer/edicts) at creation, before any open minting. The total supply is premine plus cap × amount. Premine is how a creator keeps an allocation; a premine of 100% with no mint terms means a closed rune held entirely by the etcher, while a premine of 0 leaves all supply to the open mint.",
    "title": "Runes Premine: Assigning Supply in the Etching Transaction | AutoCat",
    "desc": "A Runes etching can set a premine amount: runes assigned to the etching transaction's outputs (via the runestone pointer/edicts) at creation, before any open minting.",
    "keywords": "crypto btc runes premine etching, bitcoin · ordinals & runes, how does premine work when etching a rune",
    "lede": "The etching transaction's runestone includes the premine field, and the runes are allocated to the etching outputs like any runes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Runes etching can set a premine amount: runes assigned to the etching transaction's outputs (via the runestone pointer/edicts) at creation, before any open minting."
      },
      {
        "b": "Most common cause.",
        "t": "The premine is assumed free of supply effects; it is part of total supply."
      },
      {
        "b": "The fix.",
        "t": "Decide premine vs fair mint and read the terms from the etching."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The etching transaction's runestone includes the premine field, and the runes are allocated to the etching outputs like any runes."
        ],
        "code": {
          "lines": [
            "// etching",
            "premine: 1_000_000",
            "terms: amount 1000, cap 21000",
            "// total = premine + amount*cap",
            "",
            "// premine goes to pointer/edict outputs of the etch tx"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The premine is assumed free of supply effects; it is part of total supply.",
          "The premine output is the OP_RETURN and the runes are burned.",
          "Mint terms are added with premine 100% and the mint cap is zero."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Decide premine vs fair mint and read the terms from the etching.",
          "Verify the premine recipient output on the indexer.",
          "Check that premine + amount × cap is the total supply you expect."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does premine work when etching a Rune?",
        "a": "A Runes etching can set a premine amount: runes assigned to the etching transaction's outputs (via the runestone pointer/edicts) at creation, before any open minting. The total supply is premine plus cap × amount. Premine is how a creator keeps an allocation; a premine of 100% with no mint terms means a closed rune held entirely by the etcher, while a premine of 0 leaves all supply to the open mint."
      },
      {
        "q": "Can the premine be minted later?",
        "a": "The premine is created in the etching transaction; later minting follows the terms."
      },
      {
        "q": "Is premine a red flag?",
        "a": "A large premine gives the creator a concentrated supply that can be sold; check the terms and creator's holdings."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ordinals-inscription-not-showing-wallet.html",
        "t": "Why isn't my Ordinals inscription showing in my Bitcoin wallet?",
        "d": "An Ordinals inscription is content attached to a single satoshi inside a Taproot UTXO, so an ordinary Bitcoin wallet shows only the BTC…"
      },
      {
        "h": "/qa/crypto-bitcoin-runes-etching-premine-mint-ended.html",
        "t": "Why can't I mint this Rune, and what do etching, premine and 'mint ended' mean?",
        "d": "A Rune is a fungible token etched into a Bitcoin transaction with a Runestone; the etch names it and can reserve a premine for the creator…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-amount-format-letters",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How are Rune amounts encoded and displayed (letters and spacers)?",
    "shortQ": "A rune's name is encoded as a sequence of base-26 letters (A=0 … Z=25 with A-Z letters), and displayed with a '•' spacer separating the name from the amount in some apps (for example 1000•UNCOMMON•GOODS). Amounts in runestones are integers in the smallest unit (divisibility scales them); indexers display them with decimal places. The base-26 encoding is not ASCII text in the runestone; it is a number packed in the rune ID fields.",
    "title": "Runes Amount Encoding: Base-26 Names and Unit Amounts | AutoCat",
    "desc": "A rune's name is encoded as a sequence of base-26 letters (A=0 … Z=25 with A-Z letters), and displayed with a '•' spacer separating the name from the amount in some apps (for example…",
    "keywords": "crypto btc runes amount format, bitcoin · ordinals & runes, how are rune amounts encoded and displayed (letters and spacers)",
    "lede": "The runestone references rune IDs (height:index) and integer amounts; names and display formats are derived by indexers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A rune's name is encoded as a sequence of base-26 letters (A=0 … Z=25 with A-Z letters), and displayed with a '•' spacer separating the name from the amount in some apps (for example 1000•UNCOMMON•GOODS)."
      },
      {
        "b": "Most common cause.",
        "t": "The rune name is used where the rune ID is required by the runestone."
      },
      {
        "b": "The fix.",
        "t": "Use the rune ID from the etching transaction in your runestone."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "The runestone references rune IDs (height:index) and integer amounts; names and display formats are derived by indexers."
        ],
        "code": {
          "lines": [
            "// name letters: A=0, B=1, ..., Z=25 (base-26)",
            "// amount in units (integer); display = units / 10^divisibility",
            "",
            "// e.g. 1000•UNCOMMON•GOODS = 1000 runes (div 0)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The rune name is used where the rune ID is required by the runestone.",
          "The amount is treated as a decimal and rounded.",
          "Spacers in the display name are copied into on-chain data."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the rune ID from the etching transaction in your runestone.",
          "Convert units with the rune's divisibility.",
          "Let a wallet display the name; verify the ID matches."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are Rune amounts encoded and displayed (letters and spacers)?",
        "a": "A rune's name is encoded as a sequence of base-26 letters (A=0 … Z=25 with A-Z letters), and displayed with a '•' spacer separating the name from the amount in some apps (for example 1000•UNCOMMON•GOODS). Amounts in runestones are integers in the smallest unit (divisibility scales them); indexers display them with decimal places. The base-26 encoding is not ASCII text in the runestone; it is a number packed in the rune ID fields."
      },
      {
        "q": "Is the name stored in the runestone?",
        "a": "The runestone references rune IDs; the name is assigned at etching and derived/validated by indexers."
      },
      {
        "q": "Can two names encode the same rune?",
        "a": "Display names are unique per etched rune; indexers normalize the base-26 letters."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      },
      {
        "h": "/qa/crypto-bitcoin-runes-etching-premine-mint-ended.html",
        "t": "Why can't I mint this Rune, and what do etching, premine and 'mint ended' mean?",
        "d": "A Rune is a fungible token etched into a Bitcoin transaction with a Runestone; the etch names it and can reserve a premine for the creator…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-rune-transfer-validity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How do I send a Rune to another Bitcoin address?",
    "shortQ": "To send a rune, the transaction spends a UTXO that holds the rune balance and includes a runestone in an OP_RETURN output with an edict assigning the amount to the recipient's output (and a pointer for the remainder). The input must actually hold the rune (indexers track balances per outpoint); the recipient gets the rune on the output you designate, and the change output gets the rest. A malformed runestone (cenotaph) burns the runes.",
    "title": "Runes Transfer: Runestone Edict, Pointer and Output Rules | AutoCat",
    "desc": "To send a rune, the transaction spends a UTXO that holds the rune balance and includes a runestone in an OP_RETURN output with an edict assigning the amount to the recipient's output (and a pointer…",
    "keywords": "crypto btc runes rune transfer, bitcoin · ordinals & runes, how do i send a rune to another bitcoin address",
    "lede": "Runes live on transaction outputs; a transfer moves them by consuming a rune-holding outpoint and encoding new allocations in the runestone.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To send a rune, the transaction spends a UTXO that holds the rune balance and includes a runestone in an OP_RETURN output with an edict assigning the amount to the recipient's output (and a pointer for the remainder)."
      },
      {
        "b": "Most common cause.",
        "t": "The input UTXO selected does not hold the rune and the transfer is invalid."
      },
      {
        "b": "The fix.",
        "t": "Use a Runes-capable wallet that selects rune UTXOs and builds the runestone."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Runes live on transaction outputs; a transfer moves them by consuming a rune-holding outpoint and encoding new allocations in the runestone."
        ],
        "code": {
          "lines": [
            "// inputs: UTXO holding the rune",
            "// OP_RETURN: runestone with edict(s) + pointer",
            "// output: recipient (edict amount)",
            "// output: change (pointer remaining)"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The input UTXO selected does not hold the rune and the transfer is invalid.",
          "The edict/pointer indexes are wrong and the runes go to the wrong output or are burned.",
          "The change output is below dust or omitted and the remainder goes to the pointer output."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a Runes-capable wallet that selects rune UTXOs and builds the runestone.",
          "Verify the rune ID, amount and recipient output before signing.",
          "Check the recipient's balance on a Runes indexer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I send a Rune to another Bitcoin address?",
        "a": "To send a rune, the transaction spends a UTXO that holds the rune balance and includes a runestone in an OP_RETURN output with an edict assigning the amount to the recipient's output (and a pointer for the remainder). The input must actually hold the rune (indexers track balances per outpoint); the recipient gets the rune on the output you designate, and the change output gets the rest. A malformed runestone (cenotaph) burns the runes."
      },
      {
        "q": "Can a rune be sent to an exchange?",
        "a": "Only if the exchange supports runes and credits the specific rune; many do not."
      },
      {
        "q": "What happens to runes in the change output?",
        "a": "They remain yours at the change address as recorded by the indexer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-taproot-script-path-spend.html",
        "t": "What is the difference between a Taproot key-path spend and a script-path spend?",
        "d": "A Taproot key-path spend reveals only one Schnorr signature for the output key and looks like any ordinary payment, while a script-path…"
      },
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?",
        "d": "Bitcoin rejects outputs below the dust threshold, and an Ordinals inscription lives on one specific satoshi in a UTXO, so spending or…"
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-etching-reserved-name",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "Why are some Rune names reserved by the protocol?",
    "shortQ": "The Runes protocol reserves certain names for itself to prevent users from grabbing them: names starting with reserved prefixes such as 'BC' (the protocol developer's initials) or 'UNCOMMON•GOODS' and other special rune names are reserved and can only be etched by the protocol or are disallowed. Reserved names are protected by the indexers' validity rules so the protocol's own runes and future upgrades can keep their names.",
    "title": "Reserved Rune Names: BC Prefix and Protocol Names | AutoCat",
    "desc": "The Runes protocol reserves certain names for itself to prevent users from grabbing them: names starting with reserved prefixes such as 'BC' (the protocol developer's initials) or 'UNCOMMON•GOODS'…",
    "keywords": "crypto btc runes etching reserved, bitcoin · ordinals & runes, why are some rune names reserved by the protocol",
    "lede": "Reservation is a validity rule in the Runes indexer: an etch whose name matches a reserved prefix is invalid even if it is the first transaction to try.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Runes protocol reserves certain names for itself to prevent users from grabbing them: names starting with reserved prefixes such as 'BC' (the protocol developer's initials) or 'UNCOMMON•GOODS' and other special rune names are reserved and can only be etched by the protocol or are disallowed."
      },
      {
        "b": "Most common cause.",
        "t": "A reserved name is expected to be available to whoever etches first; it is not."
      },
      {
        "b": "The fix.",
        "t": "Choose a name that does not start with a reserved prefix."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Reservation is a validity rule in the Runes indexer: an etch whose name matches a reserved prefix is invalid even if it is the first transaction to try."
        ],
        "code": {
          "lines": [
            "// reserved name prefixes (per Runes spec)",
            "BC... (protocol reserved)",
            "UNCOMMON•GOODS",
            "",
            "// an etch with a reserved name -> invalid"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A reserved name is expected to be available to whoever etches first; it is not.",
          "The prefix rule is confused with plain name availability.",
          "The reserved rune is used in a transfer and the indexer treats it differently."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose a name that does not start with a reserved prefix.",
          "Read the Runes spec's reserved list before etching.",
          "Verify on a Runes indexer that the name is valid and unused."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why are some Rune names reserved by the protocol?",
        "a": "The Runes protocol reserves certain names for itself to prevent users from grabbing them: names starting with reserved prefixes such as 'BC' (the protocol developer's initials) or 'UNCOMMON•GOODS' and other special rune names are reserved and can only be etched by the protocol or are disallowed. Reserved names are protected by the indexers' validity rules so the protocol's own runes and future upgrades can keep their names."
      },
      {
        "q": "What is UNCOMMON•GOODS?",
        "a": "A reserved rune etched by the protocol creator (with a long open mint)."
      },
      {
        "q": "Why reserve names?",
        "a": "So the protocol can implement features/upgrades without name conflicts and to prevent squatting."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?",
        "d": "Bitcoin rejects outputs below the dust threshold, and an Ordinals inscription lives on one specific satoshi in a UTXO, so spending or…"
      },
      {
        "h": "/qa/crypto-btc-utxo-consolidation-fee.html",
        "t": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
        "d": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small UTXOs…"
      }
    ]
  },
  {
    "slug": "crypto-btc-brc20-transfer-inscribe",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Ordinals & Runes",
    "question": "How does a BRC-20 transfer work (inscribe then send)?",
    "shortQ": "BRC-20 is an Ordinals-based token standard whose operations are JSON inscriptions: deploy, mint and transfer. To send BRC-20 tokens, you first inscribe a transfer inscription with the token tick and amount, then send that transfer inscription to the recipient's address (after it confirms); a BRC-20 indexer credits the recipient and marks the transfer inscription as used. The transfer inscription is single-use and the intermediate inscription must be kept intact.",
    "title": "BRC-20 Transfer: Inscribe the JSON, Then Send It | AutoCat",
    "desc": "BRC-20 is an Ordinals-based token standard whose operations are JSON inscriptions: deploy, mint and transfer.",
    "keywords": "crypto btc brc20 transfer inscribe, bitcoin · ordinals & runes, how does a brc-20 transfer work (inscribe then send)",
    "lede": "BRC-20 indexers read JSON inscriptions in order; a transfer inscription is only valid when the sender has the balance and the inscription is transferred to the recipient.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BRC-20 is an Ordinals-based token standard whose operations are JSON inscriptions: deploy, mint and transfer."
      },
      {
        "b": "Most common cause.",
        "t": "The transfer JSON is sent as an ordinary payment without inscribing and no indexer sees it."
      },
      {
        "b": "The fix.",
        "t": "Use a BRC-20 wallet that handles commit/reveal and the inscription transfer."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "BRC-20 indexers read JSON inscriptions in order; a transfer inscription is only valid when the sender has the balance and the inscription is transferred to the recipient."
        ],
        "code": {
          "lines": [
            "// transfer inscription",
            "{\"p\":\"brc-20\",\"op\":\"transfer\",\"tick\":\"ordi\",\"amt\":\"100\"}",
            "// then send the inscribed sat to recipient",
            "// indexer validates and credits"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transfer JSON is sent as an ordinary payment without inscribing and no indexer sees it.",
          "The transfer inscription is split/merged with other UTXOs and becomes invalid.",
          "The indexer's rules (blacklist, self-transfer) mark it invalid."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a BRC-20 wallet that handles commit/reveal and the inscription transfer.",
          "Wait for the inscription to confirm before sending it.",
          "Verify the tick name case and the indexer's rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a BRC-20 transfer work (inscribe then send)?",
        "a": "BRC-20 is an Ordinals-based token standard whose operations are JSON inscriptions: deploy, mint and transfer. To send BRC-20 tokens, you first inscribe a transfer inscription with the token tick and amount, then send that transfer inscription to the recipient's address (after it confirms); a BRC-20 indexer credits the recipient and marks the transfer inscription as used. The transfer inscription is single-use and the intermediate inscription must be kept intact."
      },
      {
        "q": "Why does BRC-20 need two steps?",
        "a": "The transfer JSON must be inscribed before the inscription can be sent; the second transfer marks the transfer."
      },
      {
        "q": "Is BRC-20 the same as Runes?",
        "a": "No. BRC-20 uses JSON inscriptions on Ordinals; Runes is a separate protocol using OP_RETURN runestones."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ordinals-inscription-not-showing-wallet.html",
        "t": "Why isn't my Ordinals inscription showing in my Bitcoin wallet?",
        "d": "An Ordinals inscription is content attached to a single satoshi inside a Taproot UTXO, so an ordinary Bitcoin wallet shows only the BTC…"
      },
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?",
        "d": "Bitcoin rejects outputs below the dust threshold, and an Ordinals inscription lives on one specific satoshi in a UTXO, so spending or…"
      }
    ]
  },
  {
    "slug": "crypto-btc-extended-key-xpub-tpub-zpub",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "What is the difference between xpub, tpub and zpub extended keys?",
    "shortQ": "An extended public key (xpub) contains a public key and chain code that let a wallet derive all child public keys for an account without the private keys. xpub is the mainnet BIP-32 prefix, tpub is the testnet prefix, and zpub/ypub (SLIP-132) are alternate prefixes used by some wallets to mark the script type (native SegWit P2WPKH / wrapped P2SH-P2WPKH). zpub is not a different key, just a different version prefix; tools must convert it back to xpub for descriptor use.",
    "title": "Bitcoin Extended Keys: xpub, tpub and zpub (SLIP-132) | AutoCat",
    "desc": "An extended public key (xpub) contains a public key and chain code that let a wallet derive all child public keys for an account without the private keys.",
    "keywords": "crypto btc extended key xpub, bitcoin · keys & nodes, what is the difference between xpub, tpub and zpub extended keys",
    "lede": "BIP-32 defines the serialization of keys with version bytes; SLIP-132 reuses those bytes to indicate the address type for wallet compatibility.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An extended public key (xpub) contains a public key and chain code that let a wallet derive all child public keys for an account without the private keys."
      },
      {
        "b": "Most common cause.",
        "t": "A zpub is imported into a wallet expecting xpub and derivation fails or addresses are wrong."
      },
      {
        "b": "The fix.",
        "t": "Use xpub descriptors (wpkh(xpub/...)) in Bitcoin Core or wallets that accept descriptors."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "BIP-32 defines the serialization of keys with version bytes; SLIP-132 reuses those bytes to indicate the address type for wallet compatibility."
        ],
        "code": {
          "lines": [
            "xpub...  mainnet BIP32",
            "tpub...  testnet",
            "zpub...  SLIP-132 native SegWit (P2WPKH)",
            "ypub...  SLIP-132 wrapped SegWit (P2SH-P2WPKH)",
            "",
            "// convert zpub -> xpub for import (version bytes 04b24746 -> 0488b21e)"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A zpub is imported into a wallet expecting xpub and derivation fails or addresses are wrong.",
          "An xpub is shared publicly with a privacy-sensitive wallet; all addresses and balances become visible.",
          "tpub and xpub are mixed and a testnet key is used on mainnet."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use xpub descriptors (wpkh(xpub/...)) in Bitcoin Core or wallets that accept descriptors.",
          "Convert SLIP-132 prefixes with a tool before import if needed.",
          "Treat an xpub as private for privacy: anyone with it sees all addresses."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between xpub, tpub and zpub extended keys?",
        "a": "An extended public key (xpub) contains a public key and chain code that let a wallet derive all child public keys for an account without the private keys. xpub is the mainnet BIP-32 prefix, tpub is the testnet prefix, and zpub/ypub (SLIP-132) are alternate prefixes used by some wallets to mark the script type (native SegWit P2WPKH / wrapped P2SH-P2WPKH). zpub is not a different key, just a different version prefix; tools must convert it back to xpub for descriptor use."
      },
      {
        "q": "Can I spend with an xpub?",
        "a": "No. It only derives addresses and watch-only balances; spending needs the private keys."
      },
      {
        "q": "Is zpub standard BIP-32?",
        "a": "No. It is SLIP-132 convention; the underlying key material is BIP-32."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      },
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Why does Bitcoin Core say 'Wallet file not found', or need a rescan or reindex?",
        "d": "Bitcoin Core loads wallets explicitly since version 0.21, so a wallet directory moved or not listed is invisible until you load it; a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-wif-private-key-format",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "What is a Bitcoin WIF private key format?",
    "shortQ": "Wallet Import Format (WIF) encodes a 32-byte private key in base58check with a version byte 0x80 and, for compressed public keys, an appended 0x01 byte. An uncompressed key's WIF starts with 5; a compressed key's WIF starts with K or L. WIF is just an encoding — anyone with the string controls the key — so it should never be shared or typed into websites.",
    "title": "Bitcoin WIF: Base58 Private Key Format (5, K or L) | AutoCat",
    "desc": "Wallet Import Format (WIF) encodes a 32-byte private key in base58check with a version byte 0x80 and, for compressed public keys, an appended 0x01 byte.",
    "keywords": "crypto btc wif private key, bitcoin · keys & nodes, what is a bitcoin wif private key format",
    "lede": "WIF adds a version byte and checksum to the raw secret for import into wallets; the checksum catches typos.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Wallet Import Format (WIF) encodes a 32-byte private key in base58check with a version byte 0x80 and, for compressed public keys, an appended 0x01 byte."
      },
      {
        "b": "Most common cause.",
        "t": "A WIF is pasted into a website or chat and the funds are stolen."
      },
      {
        "b": "The fix.",
        "t": "Never share a WIF; use seeds or hardware wallets for storage."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "WIF adds a version byte and checksum to the raw secret for import into wallets; the checksum catches typos."
        ],
        "code": {
          "lines": [
            "WIF = base58check(0x80 || 32-byte key || [0x01 if compressed])",
            "5...   uncompressed",
            "K.../L...  compressed",
            "",
            "// never share; import only into your own wallet"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A WIF is pasted into a website or chat and the funds are stolen.",
          "An uncompressed WIF is imported into a SegWit wallet and the addresses differ.",
          "The compressed flag is stripped and the same key generates different addresses."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Never share a WIF; use seeds or hardware wallets for storage.",
          "If a key was exposed, sweep the funds to a new wallet immediately.",
          "Check whether the WIF is compressed when importing into legacy wallets."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Bitcoin WIF private key format?",
        "a": "Wallet Import Format (WIF) encodes a 32-byte private key in base58check with a version byte 0x80 and, for compressed public keys, an appended 0x01 byte. An uncompressed key's WIF starts with 5; a compressed key's WIF starts with K or L. WIF is just an encoding — anyone with the string controls the key — so it should never be shared or typed into websites."
      },
      {
        "q": "Is a WIF the same as a seed phrase?",
        "a": "No. A WIF is a single private key; a seed phrase derives many keys via BIP-32."
      },
      {
        "q": "Can I convert a WIF to a seed phrase?",
        "a": "No; a WIF is one key. You can import it into a wallet as a single-key account."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-electrum-wallet-server-not-connected.html",
        "t": "Why does Electrum say it is not connected to a server, and how do I fix it?",
        "d": "Electrum is a thin wallet that reads the chain from an Electrum server; 'not connected' means its configured server is down, blocked by the…"
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-initial-block-download.html",
        "t": "Why does Bitcoin Core's initial block download take days?",
        "d": "Initial block download validates every block and transaction from genesis, checking scripts and building the UTXO set while downloading…"
      }
    ]
  },
  {
    "slug": "crypto-btc-p2pkh-base58-checksum",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "How is a legacy Bitcoin address (starting with 1) constructed?",
    "shortQ": "A legacy P2PKH address is base58check of version byte 0x00 followed by HASH160 (RIPEMD-160 of SHA-256) of the public key, giving a string starting with 1. Base58check appends a 4-byte double-SHA-256 checksum so typos are rejected. The address commits only to the key hash; the scriptPubKey is OP_DUP OP_HASH160 <hash> OP_EQUALVERIFY OP_CHECKSIG.",
    "title": "Bitcoin P2PKH Address: Base58Check and HASH160 | AutoCat",
    "desc": "A legacy P2PKH address is base58check of version byte 0x00 followed by HASH160 (RIPEMD-160 of SHA-256) of the public key, giving a string starting with 1.",
    "keywords": "crypto btc p2pkh base58 checksum, bitcoin · keys & nodes, how is a legacy bitcoin address (starting with 1) constructed",
    "lede": "Base58check encodes version + payload + checksum in a human-friendly alphabet without ambiguous characters.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A legacy P2PKH address is base58check of version byte 0x00 followed by HASH160 (RIPEMD-160 of SHA-256) of the public key, giving a string starting with 1."
      },
      {
        "b": "Most common cause.",
        "t": "The checksum is not validated and a mistyped address sends funds to an unrecoverable script."
      },
      {
        "b": "The fix.",
        "t": "Always validate the base58check checksum before sending."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Base58check encodes version + payload + checksum in a human-friendly alphabet without ambiguous characters."
        ],
        "code": {
          "lines": [
            "payload = 0x00 || hash160(pubkey)   (21 bytes)",
            "checksum = first4(double_sha256(payload))",
            "address = base58(payload || checksum)",
            "",
            "// scriptPubKey: OP_DUP OP_HASH160 <20-byte hash> OP_EQUALVERIFY OP_CHECKSIG"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The checksum is not validated and a mistyped address sends funds to an unrecoverable script.",
          "A version byte other than 0x00 (e.g. P2SH 0x05) is used and the address starts with 3.",
          "The public key hash is computed with SHA-256 only instead of HASH160."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Always validate the base58check checksum before sending.",
          "Use wallet-generated addresses; do not hand-modify them.",
          "Recognize 1... as legacy P2PKH, 3... as P2SH, bc1... as SegWit/Taproot."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a legacy Bitcoin address (starting with 1) constructed?",
        "a": "A legacy P2PKH address is base58check of version byte 0x00 followed by HASH160 (RIPEMD-160 of SHA-256) of the public key, giving a string starting with 1. Base58check appends a 4-byte double-SHA-256 checksum so typos are rejected. The address commits only to the key hash; the scriptPubKey is OP_DUP OP_HASH160 <hash> OP_EQUALVERIFY OP_CHECKSIG."
      },
      {
        "q": "Are legacy addresses less safe?",
        "a": "They are secure, but fees are higher (larger inputs) and they lack SegWit's fixes."
      },
      {
        "q": "Can funds at a 1... address be spent to a bc1... address?",
        "a": "Yes; address types only affect the output script, spending can go to any valid address."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-bitcoin-pruned-node-limits.html",
        "t": "Why can't I query old transactions on a pruned Bitcoin node?",
        "d": "A pruned node validates the full chain once but then deletes old block files to save space, keeping only the chainstate and recent blocks.…"
      },
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      }
    ]
  },
  {
    "slug": "crypto-btc-bip39-passphrase-25th-word",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "How does the BIP-39 passphrase (25th word) change a wallet?",
    "shortQ": "BIP-39 derives a 512-bit seed from the mnemonic plus an optional passphrase (sometimes called the 25th word). Any passphrase, even one character different, produces a completely different seed and therefore different addresses and balances. The passphrase is not stored in the mnemonic; restoring the mnemonic without the passphrase opens an empty or different wallet. It adds plausible deniability but must be backed up and remembered exactly.",
    "title": "BIP-39 Passphrase: The 25th Word Creates a Different Wallet | AutoCat",
    "desc": "BIP-39 derives a 512-bit seed from the mnemonic plus an optional passphrase (sometimes called the 25th word).",
    "keywords": "crypto btc bip39 passphrase 25th, bitcoin · keys & nodes, how does the bip-39 passphrase (25th word) change a wallet",
    "lede": "The seed = PBKDF2-HMAC-SHA512(mnemonic, \"mnemonic\" + passphrase, 2048 iterations); the passphrase is part of the derivation, not encoded in the words.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BIP-39 derives a 512-bit seed from the mnemonic plus an optional passphrase (sometimes called the 25th word)."
      },
      {
        "b": "Most common cause.",
        "t": "The passphrase is forgotten and the mnemonic alone opens a different (or empty) wallet."
      },
      {
        "b": "The fix.",
        "t": "Back up the passphrase separately and test a restore before relying on it."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "The seed = PBKDF2-HMAC-SHA512(mnemonic, \"mnemonic\" + passphrase, 2048 iterations); the passphrase is part of the derivation, not encoded in the words."
        ],
        "code": {
          "lines": [
            "seed = PBKDF2(mnemonic_sentence, \"mnemonic\" + passphrase, 2048, SHA512)",
            "",
            "// no passphrase -> default wallet",
            "// passphrase \"x\" -> different seed, different addresses"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The passphrase is forgotten and the mnemonic alone opens a different (or empty) wallet.",
          "The passphrase is stored with the mnemonic and the security benefit is lost.",
          "Case or Unicode normalization differences (spaces, accented chars) change the seed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Back up the passphrase separately and test a restore before relying on it.",
          "Type the passphrase exactly; watch for trailing spaces and keyboard layout.",
          "Use a hardware wallet's on-device passphrase entry when possible."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the BIP-39 passphrase (25th word) change a wallet?",
        "a": "BIP-39 derives a 512-bit seed from the mnemonic plus an optional passphrase (sometimes called the 25th word). Any passphrase, even one character different, produces a completely different seed and therefore different addresses and balances. The passphrase is not stored in the mnemonic; restoring the mnemonic without the passphrase opens an empty or different wallet. It adds plausible deniability but must be backed up and remembered exactly."
      },
      {
        "q": "Is the 25th word part of the checksum?",
        "a": "No. The 12/24 words include their own checksum; the passphrase is an extra input to seed derivation."
      },
      {
        "q": "Does a passphrase protect a stolen mnemonic?",
        "a": "Yes, if the attacker does not know the passphrase; without it they see a different wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Why does Bitcoin Core say 'Wallet file not found', or need a rescan or reindex?",
        "d": "Bitcoin Core loads wallets explicitly since version 0.21, so a wallet directory moved or not listed is invisible until you load it; a…"
      },
      {
        "h": "/qa/crypto-btc-zero-conf-double-spend-risk.html",
        "t": "Why is accepting a zero-confirmation Bitcoin payment risky, and how does a double spend work?",
        "d": "A zero-confirmation payment is only an unconfirmed transaction in the mempool: the sender can broadcast a conflicting transaction that pays…"
      }
    ]
  },
  {
    "slug": "crypto-btc-seed-entropy-12-vs-24-words",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "Is a 12-word seed less secure than a 24-word seed?",
    "shortQ": "A 12-word BIP-39 mnemonic encodes 128 bits of entropy plus a 4-bit checksum; a 24-word mnemonic encodes 256 bits plus an 8-bit checksum. Both are far beyond brute-force with current hardware, so 12 words is still secure if generated by a good random source. The bigger practical risk is how the words are generated, stored and typed (phishing, screenshots, malware), not the length.",
    "title": "BIP-39 Seed: 12 Words (128-bit) vs 24 Words (256-bit) | AutoCat",
    "desc": "A 12-word BIP-39 mnemonic encodes 128 bits of entropy plus a 4-bit checksum; a 24-word mnemonic encodes 256 bits plus an 8-bit checksum.",
    "keywords": "crypto btc seed entropy 12, bitcoin · keys & nodes, is a 12-word seed less secure than a 24-word seed",
    "lede": "BIP-39 maps entropy bits to words plus a checksum; more words mean more entropy and a longer checksum.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A 12-word BIP-39 mnemonic encodes 128 bits of entropy plus a 4-bit checksum; a 24-word mnemonic encodes 256 bits plus an 8-bit checksum."
      },
      {
        "b": "Most common cause.",
        "t": "A 12-word seed is considered insecure and a new wallet is created needlessly."
      },
      {
        "b": "The fix.",
        "t": "Generate seeds with a hardware wallet or a trusted offline RNG."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "BIP-39 maps entropy bits to words plus a checksum; more words mean more entropy and a longer checksum."
        ],
        "code": {
          "lines": [
            "12 words -> 128 bits entropy + 4-bit checksum",
            "15 -> 160 + 5",
            "18 -> 192 + 6",
            "21 -> 224 + 7",
            "24 -> 256 + 8"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A 12-word seed is considered insecure and a new wallet is created needlessly.",
          "The words are generated by a weak RNG or copied from a website.",
          "The checksum-valid word order is not verified on restore."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Generate seeds with a hardware wallet or a trusted offline RNG.",
          "Store backups offline, not as screenshots or cloud notes.",
          "Test the restore on a spare device before funding."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a 12-word seed less secure than a 24-word seed?",
        "a": "A 12-word BIP-39 mnemonic encodes 128 bits of entropy plus a 4-bit checksum; a 24-word mnemonic encodes 256 bits plus an 8-bit checksum. Both are far beyond brute-force with current hardware, so 12 words is still secure if generated by a good random source. The bigger practical risk is how the words are generated, stored and typed (phishing, screenshots, malware), not the length."
      },
      {
        "q": "Can a 12-word seed be upgraded to 24?",
        "a": "No. A seed phrase is fixed at creation; to move to a 24-word wallet you create a new one and send the funds over."
      },
      {
        "q": "Why does the last word not fit the pattern?",
        "a": "The last word includes the checksum bits, so it is constrained by the previous words."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-decoderawtransaction-fields.html",
        "t": "How do I decode a raw Bitcoin transaction and read its inputs, outputs and witness?",
        "d": "bitcoin-cli decoderawtransaction takes a raw transaction hex and prints its version, locktime, inputs with their prevout and sequence,…"
      },
      {
        "h": "/qa/crypto-btc-zero-conf-double-spend-risk.html",
        "t": "Why is accepting a zero-confirmation Bitcoin payment risky, and how does a double spend work?",
        "d": "A zero-confirmation payment is only an unconfirmed transaction in the mempool: the sender can broadcast a conflicting transaction that pays…"
      }
    ]
  },
  {
    "slug": "crypto-btc-importdescriptors-rescan-blockheight",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "Why does importdescriptors need a timestamp and rescan for a wallet?",
    "shortQ": "When importing a descriptor into Bitcoin Core with importdescriptors, each entry has a timestamp (or a 'now' flag): the wallet scans the blockchain from that timestamp to find past transactions for the addresses. If the timestamp is set to now when restoring an old wallet, previous funds are not found until a rescan from an earlier block; if it is set too early, the rescan takes longer. The rescan can be heavy for full wallets, so prune/assumeutxo setups matter.",
    "title": "Bitcoin Core importdescriptors: Timestamp, Rescan and Next Index | AutoCat",
    "desc": "When importing a descriptor into Bitcoin Core with importdescriptors, each entry has a timestamp (or a 'now' flag): the wallet scans the blockchain from that timestamp to find past transactions for…",
    "keywords": "crypto btc importdescriptors rescan blockheight, bitcoin · keys & nodes, why does importdescriptors need a timestamp and rescan for a wallet",
    "lede": "Wallets record the birth time of each descriptor to know where to start the rescan; transactions are indexed by block with time information for this.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When importing a descriptor into Bitcoin Core with importdescriptors, each entry has a timestamp (or a 'now' flag): the wallet scans the blockchain from that timestamp to find past transactions for the addresses."
      },
      {
        "b": "Most common cause.",
        "t": "A descriptor is imported with timestamp now and old balances show zero."
      },
      {
        "b": "The fix.",
        "t": "Use the wallet's birth timestamp (or a date before its first use) when restoring."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Wallets record the birth time of each descriptor to know where to start the rescan; transactions are indexed by block with time information for this."
        ],
        "code": {
          "lines": [
            "importdescriptors '[{\"desc\":\"wpkh(...)#checksum\",\"timestamp\":1700000000,\"active\":true}]'",
            "// timestamp 0 -> scan from genesis (slow)",
            "// \"now\" -> only new transactions"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A descriptor is imported with timestamp now and old balances show zero.",
          "The scan is expected to be instant; it takes minutes to hours on a full node.",
          "The descriptor checksum is wrong and the import fails."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the wallet's birth timestamp (or a date before its first use) when restoring.",
          "Wait for rescan completion and check getwalletinfo's scanning status.",
          "Import the descriptor set (receive + change ranges) with active true."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does importdescriptors need a timestamp and rescan for a wallet?",
        "a": "When importing a descriptor into Bitcoin Core with importdescriptors, each entry has a timestamp (or a 'now' flag): the wallet scans the blockchain from that timestamp to find past transactions for the addresses. If the timestamp is set to now when restoring an old wallet, previous funds are not found until a rescan from an earlier block; if it is set too early, the rescan takes longer. The rescan can be heavy for full wallets, so prune/assumeutxo setups matter."
      },
      {
        "q": "What is the descriptor checksum?",
        "a": "An 8-character error-detecting code appended after # that catches typos."
      },
      {
        "q": "Can I rescan without a timestamp?",
        "a": "You can rescanblockchain with start/end heights, but importdescriptors timestamps let the wallet know the start point."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-zero-conf-double-spend-risk.html",
        "t": "Why is accepting a zero-confirmation Bitcoin payment risky, and how does a double spend work?",
        "d": "A zero-confirmation payment is only an unconfirmed transaction in the mempool: the sender can broadcast a conflicting transaction that pays…"
      },
      {
        "h": "/qa/crypto-electrum-wallet-server-not-connected.html",
        "t": "Why does Electrum say it is not connected to a server, and how do I fix it?",
        "d": "Electrum is a thin wallet that reads the chain from an Electrum server; 'not connected' means its configured server is down, blocked by the…"
      }
    ]
  },
  {
    "slug": "crypto-btc-deriveaddresses-range-descriptor",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "How do I derive addresses from a Bitcoin descriptor in Bitcoin Core?",
    "shortQ": "deriveaddresses takes a descriptor and an optional range (for example [0,19] or [0,999]) and returns the addresses or scripts. For wildcard descriptors (with /* or /<0;1>/*), the range expands the wildcard index; the output is sorted into receive/change for multipath descriptors. It is how you verify that a descriptor matches the expected addresses before importing or restoring a wallet.",
    "title": "Bitcoin deriveaddresses: Descriptor Ranges and Checksums | AutoCat",
    "desc": "deriveaddresses takes a descriptor and an optional range (for example [0,19] or [0,999]) and returns the addresses or scripts.",
    "keywords": "crypto btc deriveaddresses range descriptor, bitcoin · keys & nodes, how do i derive addresses from a bitcoin descriptor in bitcoin core",
    "lede": "Descriptors describe a family of output scripts with variables; deriveaddresses evaluates the descriptor over the given index range.",
    "short": [
      {
        "b": "The short answer.",
        "t": "deriveaddresses takes a descriptor and an optional range (for example [0,19] or [0,999]) and returns the addresses or scripts."
      },
      {
        "b": "Most common cause.",
        "t": "The range is omitted for a wildcard descriptor and an error is returned (range required)."
      },
      {
        "b": "The fix.",
        "t": "Compare the derived first addresses with the wallet's displayed receive addresses."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Descriptors describe a family of output scripts with variables; deriveaddresses evaluates the descriptor over the given index range."
        ],
        "code": {
          "lines": [
            "deriveaddresses \"wpkh(xpub.../0/*)#checksum\" \"[0,4]\"",
            "deriveaddresses \"tr(xpub.../0/*)\" \"[0,1]\"",
            "// multipath: /<0;1>/* expands with index and change"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The range is omitted for a wildcard descriptor and an error is returned (range required).",
          "The wrong account or change branch is used and addresses differ from the wallet.",
          "The checksum is omitted or altered and the descriptor is rejected."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the derived first addresses with the wallet's displayed receive addresses.",
          "Use the exact descriptor and checksum from the wallet/backup.",
          "For multipath descriptors, pass the range for both branches."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I derive addresses from a Bitcoin descriptor in Bitcoin Core?",
        "a": "deriveaddresses takes a descriptor and an optional range (for example [0,19] or [0,999]) and returns the addresses or scripts. For wildcard descriptors (with /* or /<0;1>/*), the range expands the wildcard index; the output is sorted into receive/change for multipath descriptors. It is how you verify that a descriptor matches the expected addresses before importing or restoring a wallet."
      },
      {
        "q": "What is a wildcard descriptor?",
        "a": "A descriptor with /* at the end that can derive any index; deriveaddresses needs a range for it."
      },
      {
        "q": "Does deriveaddresses need a node?",
        "a": "Yes, it is a Bitcoin Core RPC; some libraries implement descriptor derivation offline."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-pruned-node-limits.html",
        "t": "Why can't I query old transactions on a pruned Bitcoin node?",
        "d": "A pruned node validates the full chain once but then deletes old block files to save space, keeping only the chainstate and recent blocks.…"
      }
    ]
  },
  {
    "slug": "crypto-btc-mempool-broadcast-unconfirmed-tx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "How do I broadcast a raw Bitcoin transaction that is not spreading?",
    "shortQ": "A raw signed transaction is broadcast with sendrawtransaction to a node, which validates and relays it to peers if it meets policy (standard, fee, free mempool space). If it does not spread, check the node's error (min relay fee, non-standard, missing inputs), try another node/API, or confirm the transaction isn't already in the mempool. Re-broadcasting the same raw hex is safe because it is the same txid.",
    "title": "Broadcasting Raw Transactions: sendrawtransaction and Peers | AutoCat",
    "desc": "A raw signed transaction is broadcast with sendrawtransaction to a node, which validates and relays it to peers if it meets policy (standard, fee, free mempool space).",
    "keywords": "crypto btc mempool broadcast unconfirmed, bitcoin · keys & nodes, how do i broadcast a raw bitcoin transaction that is not spreading",
    "lede": "Nodes gossip valid transactions to peers; a transaction spreads only if peers accept it into their mempools under their policy.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A raw signed transaction is broadcast with sendrawtransaction to a node, which validates and relays it to peers if it meets policy (standard, fee, free mempool space)."
      },
      {
        "b": "Most common cause.",
        "t": "The transaction pays less than the node's minrelayfee and peers reject it."
      },
      {
        "b": "The fix.",
        "t": "Run testmempoolaccept on a node to see the exact reject reason."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Nodes gossip valid transactions to peers; a transaction spreads only if peers accept it into their mempools under their policy."
        ],
        "code": {
          "lines": [
            "bitcoin-cli sendrawtransaction <hex>",
            "bitcoin-cli testmempoolaccept '[\"<hex>\"]'",
            "// errors: min relay fee not met, missing inputs, non-mandatory-script-verify-flag"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transaction pays less than the node's minrelayfee and peers reject it.",
          "An input is already spent or never confirmed and the tx is invalid.",
          "The node's mempool is full and it rejects small fee txs."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Run testmempoolaccept on a node to see the exact reject reason.",
          "Increase the fee with RBF and re-sign, or broadcast via another node/API.",
          "Check an explorer for the txid to see whether it is already in mempools."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I broadcast a raw Bitcoin transaction that is not spreading?",
        "a": "A raw signed transaction is broadcast with sendrawtransaction to a node, which validates and relays it to peers if it meets policy (standard, fee, free mempool space). If it does not spread, check the node's error (min relay fee, non-standard, missing inputs), try another node/API, or confirm the transaction isn't already in the mempool. Re-broadcasting the same raw hex is safe because it is the same txid."
      },
      {
        "q": "Is rebroadcasting safe?",
        "a": "Yes, the same raw transaction has the same txid; broadcasting it again only helps propagation."
      },
      {
        "q": "Why does a node reject a valid tx?",
        "a": "Relay policy (fee, standardness, mempool limits) can reject transactions that consensus would allow."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Why does Bitcoin Core say 'Wallet file not found', or need a rescan or reindex?",
        "d": "Bitcoin Core loads wallets explicitly since version 0.21, so a wallet directory moved or not listed is invisible until you load it; a…"
      },
      {
        "h": "/qa/crypto-btc-decoderawtransaction-fields.html",
        "t": "How do I decode a raw Bitcoin transaction and read its inputs, outputs and witness?",
        "d": "bitcoin-cli decoderawtransaction takes a raw transaction hex and prints its version, locktime, inputs with their prevout and sequence,…"
      }
    ]
  },
  {
    "slug": "crypto-btc-mempool-min-relay-fee-1-sat-vb",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "What is Bitcoin's minimum relay fee and how is it enforced?",
    "shortQ": "Bitcoin Core's default minrelaytxfee is 1 sat/vB (0.00001 BTC/kvB), meaning nodes will not relay a transaction paying less per virtual byte. The minimum is a relay policy, not consensus, and node operators can raise it (some run higher values). During a mempool backlog, even 1 sat/vB transactions can be dropped when the mempool hits its limit and evicts the lowest-fee transactions.",
    "title": "Bitcoin Min Relay Fee: 1 sat/vB Default and Node Settings | AutoCat",
    "desc": "Bitcoin Core's default minrelaytxfee is 1 sat/vB (0.00001 BTC/kvB), meaning nodes will not relay a transaction paying less per virtual byte.",
    "keywords": "crypto btc mempool min relay, bitcoin · keys & nodes, what is bitcoin's minimum relay fee and how is it enforced",
    "lede": "The relay fee filter protects nodes from spam; with a full mempool, transactions below the dynamic threshold are evicted.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bitcoin Core's default minrelaytxfee is 1 sat/vB (0.00001 BTC/kvB), meaning nodes will not relay a transaction paying less per virtual byte."
      },
      {
        "b": "Most common cause.",
        "t": "A 0 sat/vB transaction is broadcast on mainnet and nothing relays it."
      },
      {
        "b": "The fix.",
        "t": "Always pay at least 1 sat/vB; check the current mempool for the practical minimum."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "The relay fee filter protects nodes from spam; with a full mempool, transactions below the dynamic threshold are evicted."
        ],
        "code": {
          "lines": [
            "// Bitcoin Core default",
            "minrelaytxfee = 0.00001 BTC/kvB = 1 sat/vB",
            "// fee / vsize must be >= this to relay",
            "",
            "// mempool full: lowest fee rate txs are evicted"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A 0 sat/vB transaction is broadcast on mainnet and nothing relays it.",
          "The min relay fee is thought to be a consensus rule; miners could include lower-fee txs in theory.",
          "The mempool is full and 1 sat/vB txs are dropped despite meeting minrelaytxfee."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Always pay at least 1 sat/vB; check the current mempool for the practical minimum.",
          "If the mempool is full, pay the current fee to avoid eviction.",
          "Run your own node or use an API to see the current relay policy."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Bitcoin's minimum relay fee and how is it enforced?",
        "a": "Bitcoin Core's default minrelaytxfee is 1 sat/vB (0.00001 BTC/kvB), meaning nodes will not relay a transaction paying less per virtual byte. The minimum is a relay policy, not consensus, and node operators can raise it (some run higher values). During a mempool backlog, even 1 sat/vB transactions can be dropped when the mempool hits its limit and evicts the lowest-fee transactions."
      },
      {
        "q": "Can a miner include a 0-fee transaction?",
        "a": "Consensus allows it; a miner can include it directly, but standard nodes won't relay it."
      },
      {
        "q": "Is minrelaytxfee the same as the dust limit?",
        "a": "No. Dust is about output size; minrelaytxfee is the per-vB fee floor."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-zero-conf-double-spend-risk.html",
        "t": "Why is accepting a zero-confirmation Bitcoin payment risky, and how does a double spend work?",
        "d": "A zero-confirmation payment is only an unconfirmed transaction in the mempool: the sender can broadcast a conflicting transaction that pays…"
      },
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Why does Bitcoin Core say 'Wallet file not found', or need a rescan or reindex?",
        "d": "Bitcoin Core loads wallets explicitly since version 0.21, so a wallet directory moved or not listed is invisible until you load it; a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-mempool-explorer-not-showing-tx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "Why does my broadcast Bitcoin transaction not show on an explorer?",
    "shortQ": "If an explorer does not show a broadcast transaction, either it never reached that explorer's mempool view (broadcast failed or the node rejected it), it was evicted or expired from mempools, or the explorer's mempool indexing lags. Check the txid on several explorers (mempool.space, blockstream.info), run testmempoolaccept on a node, and confirm the raw hex was actually accepted by the broadcast endpoint. A transaction not in mempools will never confirm until rebroadcast.",
    "title": "Bitcoin Tx Not on Explorer: Mempool, Node and Propagation | AutoCat",
    "desc": "If an explorer does not show a broadcast transaction, either it never reached that explorer's mempool view (broadcast failed or the node rejected it), it was evicted or expired from mempools, or the…",
    "keywords": "crypto btc mempool explorer not, bitcoin · keys & nodes, why does my broadcast bitcoin transaction not show on an explorer",
    "lede": "Explorers show mempool and blockchain data from their own nodes; a transaction must be in a node's mempool to propagate and confirm.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If an explorer does not show a broadcast transaction, either it never reached that explorer's mempool view (broadcast failed or the node rejected it), it was evicted or expired from mempools, or the explorer's mempool indexing lags."
      },
      {
        "b": "Most common cause.",
        "t": "The broadcast returned an error and the user assumes it was sent."
      },
      {
        "b": "The fix.",
        "t": "Verify the broadcast response and txid; rebroadcast the raw hex."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Explorers show mempool and blockchain data from their own nodes; a transaction must be in a node's mempool to propagate and confirm."
        ],
        "code": {
          "lines": [
            "// check by txid",
            "mempool.space/tx/<txid>",
            "blockstream.info/tx/<txid>",
            "// node: bitcoin-cli getmempoolentry <txid>",
            "// re-broadcast the raw hex if missing"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The broadcast returned an error and the user assumes it was sent.",
          "The tx was dropped from mempools (mempool expiry ~2 weeks or eviction) and never rebroadcast.",
          "The txid was copied wrong (e.g., the wtxid)."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Verify the broadcast response and txid; rebroadcast the raw hex.",
          "Use getmempoolentry on a node to confirm presence.",
          "Search multiple explorers and compare; wait for propagation if just sent."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my broadcast Bitcoin transaction not show on an explorer?",
        "a": "If an explorer does not show a broadcast transaction, either it never reached that explorer's mempool view (broadcast failed or the node rejected it), it was evicted or expired from mempools, or the explorer's mempool indexing lags. Check the txid on several explorers (mempool.space, blockstream.info), run testmempoolaccept on a node, and confirm the raw hex was actually accepted by the broadcast endpoint. A transaction not in mempools will never confirm until rebroadcast."
      },
      {
        "q": "Does an explorer see the whole mempool?",
        "a": "Each explorer sees its own node's mempool and peers; propagation takes seconds, and evicted transactions disappear."
      },
      {
        "q": "Can a dropped transaction still confirm?",
        "a": "Only if it is rebroadcast and included by a miner before it is forgotten."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-confirmations-reorg-depth.html",
        "t": "How many Bitcoin confirmations are safe, and what happens to my deposit in a chain reorg?",
        "d": "Six confirmations is the usual guidance for a large payment and one is common for small ones, but an exchange sets its own credit…"
      },
      {
        "h": "/qa/crypto-btc-decoderawtransaction-fields.html",
        "t": "How do I decode a raw Bitcoin transaction and read its inputs, outputs and witness?",
        "d": "bitcoin-cli decoderawtransaction takes a raw transaction hex and prints its version, locktime, inputs with their prevout and sequence,…"
      }
    ]
  },
  {
    "slug": "crypto-btc-mempool-full-eviction-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "What happens to low-fee transactions when the Bitcoin mempool is full?",
    "shortQ": "Each node's mempool has a size limit (Bitcoin Core default 300 MB). When it fills, the node evicts the lowest-fee-rate transactions to make room for new ones, so a 1 sat/vB transaction can be dropped even though it is valid. Evicted transactions stay valid and can be rebroadcast later; to avoid eviction during a spike, pay a fee rate above the current mempool minimum, check mempool charts, or bump with RBF/CPFP.",
    "title": "Bitcoin Mempool Full: Eviction of Low-Fee Transactions | AutoCat",
    "desc": "Each node's mempool has a size limit (Bitcoin Core default 300 MB). When it fills, the node evicts the lowest-fee-rate transactions to make room for new ones, so a 1 sat/vB transaction can be dropped…",
    "keywords": "crypto btc mempool full eviction, bitcoin · keys & nodes, what happens to low-fee transactions when the bitcoin mempool is full",
    "lede": "Mempool eviction is by fee rate (descending package score); a full mempool raises the effective minimum fee dramatically.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Each node's mempool has a size limit (Bitcoin Core default 300 MB)."
      },
      {
        "b": "Most common cause.",
        "t": "The user expects a valid low-fee transaction to confirm eventually and it gets evicted."
      },
      {
        "b": "The fix.",
        "t": "Check the mempool minimum fee before sending; raise fees in a spike."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Mempool eviction is by fee rate (descending package score); a full mempool raises the effective minimum fee dramatically."
        ],
        "code": {
          "lines": [
            "// Core default maxmempool: 300 MB",
            "// when full: evict lowest feerate txs",
            "// check mempool.space for current floor fee rate"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expects a valid low-fee transaction to confirm eventually and it gets evicted.",
          "Evicted transactions are assumed invalid forever.",
          "The mempool is assumed to have no size limit."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the mempool minimum fee before sending; raise fees in a spike.",
          "Rebroadcast transactions that were evicted after the spike.",
          "Use RBF or CPFP to accelerate stuck ones."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to low-fee transactions when the Bitcoin mempool is full?",
        "a": "Each node's mempool has a size limit (Bitcoin Core default 300 MB). When it fills, the node evicts the lowest-fee-rate transactions to make room for new ones, so a 1 sat/vB transaction can be dropped even though it is valid. Evicted transactions stay valid and can be rebroadcast later; to avoid eviction during a spike, pay a fee rate above the current mempool minimum, check mempool charts, or bump with RBF/CPFP."
      },
      {
        "q": "Is eviction permanent?",
        "a": "No. The transaction can be rebroadcast later; it is valid as long as its inputs remain unspent."
      },
      {
        "q": "What is the default mempool size?",
        "a": "Bitcoin Core's default maxmempool is 300 MB, configurable by node operators."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-confirmations-reorg-depth.html",
        "t": "How many Bitcoin confirmations are safe, and what happens to my deposit in a chain reorg?",
        "d": "Six confirmations is the usual guidance for a large payment and one is common for small ones, but an exchange sets its own credit…"
      },
      {
        "h": "/qa/crypto-btc-zero-conf-double-spend-risk.html",
        "t": "Why is accepting a zero-confirmation Bitcoin payment risky, and how does a double spend work?",
        "d": "A zero-confirmation payment is only an unconfirmed transaction in the mempool: the sender can broadcast a conflicting transaction that pays…"
      }
    ]
  },
  {
    "slug": "crypto-btc-anchor-output-330-sat",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "What is a Lightning anchor output and why 330 sats?",
    "shortQ": "Anchor outputs (anchor channels) are small outputs added to Lightning commitment transactions so either party can fee-bump the commitment with CPFP when force closing. They are P2WSH outputs of about 330 sats (the dust limit for a P2WSH output at the anchor policy's fee rate), spendable by either party after a relative timelock for the commitment owner or immediately by the counterparty. Anchor channels replaced the old static commitment fee negotiation.",
    "title": "Lightning Anchor Outputs: 330-Sat Outputs for CPFP Fee Bumping | AutoCat",
    "desc": "Anchor outputs (anchor channels) are small outputs added to Lightning commitment transactions so either party can fee-bump the commitment with CPFP when force closing.",
    "keywords": "crypto btc anchor output 330, bitcoin · keys & nodes, what is a lightning anchor output and why 330 sats",
    "lede": "A commitment transaction with anchors has two small spendable outputs; adding a high-fee child (CPFP) makes the commitment (and the sweep) confirm during fee spikes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor outputs (anchor channels) are small outputs added to Lightning commitment transactions so either party can fee-bump the commitment with CPFP when force closing."
      },
      {
        "b": "Most common cause.",
        "t": "The 330 sats are expected to be the fee to confirm; they are a small output for CPFP, and an extra high-fee child pays the fee."
      },
      {
        "b": "The fix.",
        "t": "When force closing an anchor channel, use the node's anchor CPFP sweeper."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "A commitment transaction with anchors has two small spendable outputs; adding a high-fee child (CPFP) makes the commitment (and the sweep) confirm during fee spikes."
        ],
        "code": {
          "lines": [
            "// commitment tx with anchors",
            "anchor output 1: P2WSH 330 sat (local)",
            "anchor output 2: P2WSH 330 sat (remote)",
            "// anyone can CPFP by spending an anchor"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The 330 sats are expected to be the fee to confirm; they are a small output for CPFP, and an extra high-fee child pays the fee.",
          "Anchor outputs are assumed spendable by anyone immediately; there are relative timelock rules.",
          "The channel type is not anchor and the CPFP option does not exist."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "When force closing an anchor channel, use the node's anchor CPFP sweeper.",
          "Keep fee-bumping wallets/UTXOs ready for the child transaction.",
          "Check the channel commitment type (anchors) before planning fee bumps."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Lightning anchor output and why 330 sats?",
        "a": "Anchor outputs (anchor channels) are small outputs added to Lightning commitment transactions so either party can fee-bump the commitment with CPFP when force closing. They are P2WSH outputs of about 330 sats (the dust limit for a P2WSH output at the anchor policy's fee rate), spendable by either party after a relative timelock for the commitment owner or immediately by the counterparty. Anchor channels replaced the old static commitment fee negotiation."
      },
      {
        "q": "What is the to_self_delay for anchor outputs?",
        "a": "The commitment's regular CSV delay applies to main outputs; anchor outputs have their own timelock rule for the owner."
      },
      {
        "q": "Who pays for the CPFP?",
        "a": "The party sweeping its output pays the child fee; it can be spent by either party to push the commitment in."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      },
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Why does Bitcoin Core say 'Wallet file not found', or need a rescan or reindex?",
        "d": "Bitcoin Core loads wallets explicitly since version 0.21, so a wallet directory moved or not listed is invisible until you load it; a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-block-subsidy-3-125-btc-2024",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "What is the Bitcoin block subsidy after the 2024 halving?",
    "shortQ": "The block subsidy started at 50 BTC and halves every 210,000 blocks (about four years). The April 2024 halving cut it from 6.25 BTC to 3.125 BTC, so the coinbase transaction pays 3.125 BTC plus the transaction fees of the block. The subsidy continues halving until around 2140 when the total supply reaches 21 million BTC; after that miners rely on fees.",
    "title": "Bitcoin Block Subsidy: 3.125 BTC After April 2024 Halving | AutoCat",
    "desc": "The block subsidy started at 50 BTC and halves every 210,000 blocks (about four years). The April 2024 halving cut it from 6.25 BTC to 3.125 BTC, so the coinbase transaction pays 3.125 BTC plus the…",
    "keywords": "crypto btc block subsidy 3, bitcoin · keys & nodes, what is the bitcoin block subsidy after the 2024 halving",
    "lede": "The subsidy schedule is defined in consensus (GetBlockSubsidy) by the halving interval of 210,000 blocks; the coinbase output cannot exceed subsidy + fees.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The block subsidy started at 50 BTC and halves every 210,000 blocks (about four years)."
      },
      {
        "b": "Most common cause.",
        "t": "The subsidy is expected to be 6.25 BTC in the current epoch."
      },
      {
        "b": "The fix.",
        "t": "Compute the subsidy from the block height and halving interval."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "The subsidy schedule is defined in consensus (GetBlockSubsidy) by the halving interval of 210,000 blocks; the coinbase output cannot exceed subsidy + fees."
        ],
        "code": {
          "lines": [
            "subsidy = 50 BTC / 2^(height / 210000)",
            "// height 840000 (April 2024) -> 3.125 BTC",
            "// next halving ~1,050,000 -> 1.5625 BTC",
            "// coinbase <= subsidy + fees"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The subsidy is expected to be 6.25 BTC in the current epoch.",
          "Fees are confused with the subsidy in the coinbase total.",
          "The halving height is counted in time instead of blocks."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute the subsidy from the block height and halving interval.",
          "Read block rewards on an explorer (subsidy + fees).",
          "Use the 100-block maturity rule for coinbase outputs."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Bitcoin block subsidy after the 2024 halving?",
        "a": "The block subsidy started at 50 BTC and halves every 210,000 blocks (about four years). The April 2024 halving cut it from 6.25 BTC to 3.125 BTC, so the coinbase transaction pays 3.125 BTC plus the transaction fees of the block. The subsidy continues halving until around 2140 when the total supply reaches 21 million BTC; after that miners rely on fees."
      },
      {
        "q": "Does the subsidy halve exactly every 4 years?",
        "a": "It halves every 210,000 blocks, about four years depending on block timing."
      },
      {
        "q": "What happens after 2140?",
        "a": "The subsidy is zero and miners earn transaction fees only (subject to consensus)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-zero-conf-double-spend-risk.html",
        "t": "Why is accepting a zero-confirmation Bitcoin payment risky, and how does a double spend work?",
        "d": "A zero-confirmation payment is only an unconfirmed transaction in the mempool: the sender can broadcast a conflicting transaction that pays…"
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-initial-block-download.html",
        "t": "Why does Bitcoin Core's initial block download take days?",
        "d": "Initial block download validates every block and transaction from genesis, checking scripts and building the UTXO set while downloading…"
      }
    ]
  },
  {
    "slug": "crypto-btc-fee-market-halving-long-term",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "How does the Bitcoin fee market sustain miners after multiple halvings?",
    "shortQ": "Miner revenue = block subsidy + transaction fees, and each halving cuts the subsidy, so long-term security depends on fees rising as a share of miner income. Fees come from block space demand: if transactions want more space than blocks provide, fee rates rise. Whether fees will be enough after the subsidy becomes negligible is an open economic question; higher usage, more fee-paying transactions and a higher BTC price are the factors usually discussed.",
    "title": "Bitcoin Fee Market: Long-Term Miner Revenue After Halvings | AutoCat",
    "desc": "Miner revenue = block subsidy + transaction fees, and each halving cuts the subsidy, so long-term security depends on fees rising as a share of miner income.",
    "keywords": "crypto btc fee market halving, bitcoin · keys & nodes, how does the bitcoin fee market sustain miners after multiple halvings",
    "lede": "Bitcoin's block space is capped by block weight; fee revenue is the price paid for that scarce space and becomes the only reward when the subsidy ends.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Miner revenue = block subsidy + transaction fees, and each halving cuts the subsidy, so long-term security depends on fees rising as a share of miner income."
      },
      {
        "b": "Most common cause.",
        "t": "The subsidy is assumed to continue indefinitely."
      },
      {
        "b": "The fix.",
        "t": "Track fee share of miner revenue over time."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Bitcoin's block space is capped by block weight; fee revenue is the price paid for that scarce space and becomes the only reward when the subsidy ends."
        ],
        "code": {
          "lines": [
            "miner revenue = subsidy + sum(tx fees)",
            "// subsidy halves every 210,000 blocks",
            "// security budget depends on fee market + price"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The subsidy is assumed to continue indefinitely.",
          "Fees are assumed to always be tiny; during congestion they can exceed the subsidy per block.",
          "Fee market growth is treated as guaranteed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Track fee share of miner revenue over time.",
          "Understand fees depend on usage and block space demand.",
          "This is an economic risk, not a technical guarantee."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Bitcoin fee market sustain miners after multiple halvings?",
        "a": "Miner revenue = block subsidy + transaction fees, and each halving cuts the subsidy, so long-term security depends on fees rising as a share of miner income. Fees come from block space demand: if transactions want more space than blocks provide, fee rates rise. Whether fees will be enough after the subsidy becomes negligible is an open economic question; higher usage, more fee-paying transactions and a higher BTC price are the factors usually discussed."
      },
      {
        "q": "Did fees ever exceed the subsidy?",
        "a": "Yes, during busy periods fees have made up a large share of block rewards, sometimes more than the subsidy."
      },
      {
        "q": "Is Bitcoin inflation zero after 2140?",
        "a": "The subsidy ends around 2140, leaving a fixed supply of 21 million BTC."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-zero-conf-double-spend-risk.html",
        "t": "Why is accepting a zero-confirmation Bitcoin payment risky, and how does a double spend work?",
        "d": "A zero-confirmation payment is only an unconfirmed transaction in the mempool: the sender can broadcast a conflicting transaction that pays…"
      },
      {
        "h": "/qa/crypto-electrum-wallet-server-not-connected.html",
        "t": "Why does Electrum say it is not connected to a server, and how do I fix it?",
        "d": "Electrum is a thin wallet that reads the chain from an Electrum server; 'not connected' means its configured server is down, blocked by the…"
      }
    ]
  },
  {
    "slug": "crypto-btc-signet-vs-testnet4-difference",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "What is the difference between Bitcoin signet and testnet4?",
    "shortQ": "Both are test networks with valueless coins, but Signet is a separate chain where blocks are signed by a trusted signer (or federated signers), giving stable, predictable block production and preventing hashrate attacks; testnet4 is an open testnet with proof-of-work where anyone can mine and the chain can see reorgs or hash swings. Use signet for stable testing of wallets and apps, testnet4 for testing mining or open-network behavior.",
    "title": "Bitcoin Signet vs Testnet4: Test Networks and Faucets | AutoCat",
    "desc": "Both are test networks with valueless coins, but Signet is a separate chain where blocks are signed by a trusted signer (or federated signers), giving stable, predictable block production and…",
    "keywords": "crypto btc signet vs testnet4, bitcoin · keys & nodes, what is the difference between bitcoin signet and testnet4",
    "lede": "Signet's signed blocks guarantee no huge hashrate reorgs; testnet3 was retired in favor of testnet4 due to its issues (block storms, difficulty problems).",
    "short": [
      {
        "b": "The short answer.",
        "t": "Both are test networks with valueless coins, but Signet is a separate chain where blocks are signed by a trusted signer (or federated signers), giving stable, predictable block production and preventing hashrate attacks; testnet4 is an open testnet with proof-of-work where anyone can mine and the chain can see reorgs or hash swings."
      },
      {
        "b": "Most common cause.",
        "t": "Signet coins are expected to be mineable by anyone; blocks come from the signer."
      },
      {
        "b": "The fix.",
        "t": "Choose signet for deterministic tests, testnet4 for mining/open tests."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "Signet's signed blocks guarantee no huge hashrate reorgs; testnet3 was retired in favor of testnet4 due to its issues (block storms, difficulty problems)."
        ],
        "code": {
          "lines": [
            "signet: block signatures by a trusted signer",
            "testnet4: open PoW testnet (replaced testnet3)",
            "// coins have no value; faucets provide them"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Signet coins are expected to be mineable by anyone; blocks come from the signer.",
          "Testnet3 is still used and its faucet coins are hard to get.",
          "Testnet coins are sent to mainnet addresses or vice versa."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose signet for deterministic tests, testnet4 for mining/open tests.",
          "Use a faucet for each network and a separate wallet (address prefixes differ: tb1).",
          "Never treat testnet coins as valuable."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between Bitcoin signet and testnet4?",
        "a": "Both are test networks with valueless coins, but Signet is a separate chain where blocks are signed by a trusted signer (or federated signers), giving stable, predictable block production and preventing hashrate attacks; testnet4 is an open testnet with proof-of-work where anyone can mine and the chain can see reorgs or hash swings. Use signet for stable testing of wallets and apps, testnet4 for testing mining or open-network behavior."
      },
      {
        "q": "Are signet and testnet addresses different?",
        "a": "Yes. Signet addresses start with tb1 (like testnet); the chain is selected by the node and address prefix tb."
      },
      {
        "q": "Can I get testnet coins for free?",
        "a": "Faucets provide them; signet faucets are common for developers."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-confirmations-reorg-depth.html",
        "t": "How many Bitcoin confirmations are safe, and what happens to my deposit in a chain reorg?",
        "d": "Six confirmations is the usual guidance for a large payment and one is common for small ones, but an exchange sets its own credit…"
      },
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Why does Bitcoin Core say 'Wallet file not found', or need a rescan or reindex?",
        "d": "Bitcoin Core loads wallets explicitly since version 0.21, so a wallet directory moved or not listed is invisible until you load it; a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-exchange-deposit-address-reuse",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "Is it safe to reuse my exchange's Bitcoin deposit address?",
    "shortQ": "An exchange gives you a deposit address (often one per user or one per deposit) to credit your account. Reusing the same exchange deposit address for many withdrawals is technically safe for the exchange and your account, but it links all those payments publicly and can hurt your privacy; also if the exchange rotates the address, pays to an old one may mean a delayed manual credit or lost funds if the address is no longer monitored. Always copy the current deposit address from the exchange at withdrawal time.",
    "title": "Bitcoin Exchange Deposit Address Reuse and Privacy | AutoCat",
    "desc": "An exchange gives you a deposit address (often one per user or one per deposit) to credit your account.",
    "keywords": "crypto btc exchange deposit address, bitcoin · keys & nodes, is it safe to reuse my exchange's bitcoin deposit address",
    "lede": "Bitcoin addresses are not registered; an exchange credits a transaction by address, so it must watch addresses for each user.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An exchange gives you a deposit address (often one per user or one per deposit) to credit your account."
      },
      {
        "b": "Most common cause.",
        "t": "An old deposit address is reused after the exchange rotated it and the deposit is not credited automatically."
      },
      {
        "b": "The fix.",
        "t": "Copy the deposit address from the exchange each time; verify the network (BTC)."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Bitcoin addresses are not registered; an exchange credits a transaction by address, so it must watch addresses for each user."
        ],
        "code": {
          "lines": [
            "// exchange UI: Deposit -> BTC -> address (copy fresh)",
            "// reuse: privacy loss; rotated address: risk of lost deposit",
            "",
            "// always check the address on the exchange before sending"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An old deposit address is reused after the exchange rotated it and the deposit is not credited automatically.",
          "The user reuses a personal address for KYC'd exchange withdrawals and links private funds to identity.",
          "The deposit is sent on the wrong network (Lightning vs on-chain)."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Copy the deposit address from the exchange each time; verify the network (BTC).",
          "Use a fresh personal address for each withdrawal.",
          "If you sent to an old address, contact support with the txid."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is it safe to reuse my exchange's Bitcoin deposit address?",
        "a": "An exchange gives you a deposit address (often one per user or one per deposit) to credit your account. Reusing the same exchange deposit address for many withdrawals is technically safe for the exchange and your account, but it links all those payments publicly and can hurt your privacy; also if the exchange rotates the address, pays to an old one may mean a delayed manual credit or lost funds if the address is no longer monitored. Always copy the current deposit address from the exchange at withdrawal time."
      },
      {
        "q": "Why did the exchange change my address?",
        "a": "Exchanges rotate deposit addresses for security/privacy; the old one may still be watched or retired."
      },
      {
        "q": "Can an address be used for both BTC and BRC-20?",
        "a": "It can receive Ordinals/runes but the exchange may not credit non-BTC assets; use a dedicated wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-electrum-wallet-server-not-connected.html",
        "t": "Why does Electrum say it is not connected to a server, and how do I fix it?",
        "d": "Electrum is a thin wallet that reads the chain from an Electrum server; 'not connected' means its configured server is down, blocked by the…"
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-pruned-node-limits.html",
        "t": "Why can't I query old transactions on a pruned Bitcoin node?",
        "d": "A pruned node validates the full chain once but then deletes old block files to save space, keeping only the chainstate and recent blocks.…"
      }
    ]
  },
  {
    "slug": "crypto-btc-confirmations-exchange-credits",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "How many confirmations do Bitcoin exchanges require before crediting a deposit?",
    "shortQ": "Most exchanges credit a BTC deposit after a few confirmations: commonly 1-2 for smaller amounts and 3-6 for larger ones, with Lightning deposits credited instantly (payment settled). The exchange's terms state its confirmation requirement; until then the deposit shows as pending and cannot be traded or withdrawn. Confirmations count blocks built after the block that includes the transaction, so a 3-confirmation rule means waiting for that block plus two more.",
    "title": "Bitcoin Deposit Confirmations: Exchange Credit Rules | AutoCat",
    "desc": "Most exchanges credit a BTC deposit after a few confirmations: commonly 1-2 for smaller amounts and 3-6 for larger ones, with Lightning deposits credited instantly (payment settled).",
    "keywords": "crypto btc confirmations exchange credits, bitcoin · keys & nodes, how many confirmations do bitcoin exchanges require before crediting a deposit",
    "lede": "A transaction is included in one block (first confirmation); each subsequent block adds a confirmation, reducing reorg risk.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Most exchanges credit a BTC deposit after a few confirmations: commonly 1-2 for smaller amounts and 3-6 for larger ones, with Lightning deposits credited instantly (payment settled)."
      },
      {
        "b": "Most common cause.",
        "t": "The user sees the transaction in a block (1 conf) and expects instant credit when the exchange needs 3 or 6."
      },
      {
        "b": "The fix.",
        "t": "Read the exchange's confirmation requirement for BTC before depositing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A transaction is included in one block (first confirmation); each subsequent block adds a confirmation, reducing reorg risk."
        ],
        "code": {
          "lines": [
            "// inclusion block = 1 confirmation",
            "// exchange rule e.g. 3 confirmations for BTC",
            "// 6 confirmations = high confidence (reorg risk tiny)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sees the transaction in a block (1 conf) and expects instant credit when the exchange needs 3 or 6.",
          "The deposit is on Lightning and the exchange only credits over Lightning, not as on-chain BTC.",
          "The transaction pays a fee too low and stays unconfirmed, so confirmations never start."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the exchange's confirmation requirement for BTC before depositing.",
          "Check the deposit status page for the confirmation count.",
          "Use Lightning for instant small deposits if the exchange supports it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many confirmations do Bitcoin exchanges require before crediting a deposit?",
        "a": "Most exchanges credit a BTC deposit after a few confirmations: commonly 1-2 for smaller amounts and 3-6 for larger ones, with Lightning deposits credited instantly (payment settled). The exchange's terms state its confirmation requirement; until then the deposit shows as pending and cannot be traded or withdrawn. Confirmations count blocks built after the block that includes the transaction, so a 3-confirmation rule means waiting for that block plus two more."
      },
      {
        "q": "Why not credit after 1 confirmation?",
        "a": "Reorgs at 1 confirmation are rare but possible; exchanges wait for more to avoid double-spend losses."
      },
      {
        "q": "How long is 6 confirmations?",
        "a": "About an hour on average, since Bitcoin blocks arrive every 10 minutes on average and six blocks take roughly 60 minutes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-zero-conf-double-spend-risk.html",
        "t": "Why is accepting a zero-confirmation Bitcoin payment risky, and how does a double spend work?",
        "d": "A zero-confirmation payment is only an unconfirmed transaction in the mempool: the sender can broadcast a conflicting transaction that pays…"
      },
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      }
    ]
  },
  {
    "slug": "crypto-btc-address-format-conversion-between-types",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "Can I convert a Bitcoin address from one format to another?",
    "shortQ": "Addresses encode an output script type, not just a key, so you cannot simply re-encode one address as another format. The same public key can produce a legacy P2PKH (1...), wrapped SegWit (3... P2SH-P2WPKH), native SegWit (bc1q... P2WPKH) or Taproot (bc1p...) address, but a sender must pay to the exact address you provide; funds sent to the old format stay spendable by the same key if the wallet supports that script type. Conversion tools only work when you know the underlying public key/script, not from the address alone.",
    "title": "Bitcoin Address Conversion: 1... 3... bc1q bc1p, Same Keys? | AutoCat",
    "desc": "Addresses encode an output script type, not just a key, so you cannot simply re-encode one address as another format. The same public key can produce a legacy P2PKH (1...), wrapped SegWit (3...",
    "keywords": "crypto btc address format conversion, bitcoin · keys & nodes, can i convert a bitcoin address from one format to another",
    "lede": "An address commits to a script hash (hash160/sha256/tweaked key), and different formats use different scripts; the address alone does not reveal the public key.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Addresses encode an output script type, not just a key, so you cannot simply re-encode one address as another format."
      },
      {
        "b": "Most common cause.",
        "t": "An address is expected to be convertible to another format without the public key."
      },
      {
        "b": "The fix.",
        "t": "Provide the exact address format the sender supports; do not convert."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "An address commits to a script hash (hash160/sha256/tweaked key), and different formats use different scripts; the address alone does not reveal the public key."
        ],
        "code": {
          "lines": [
            "same pubkey -> 1... (P2PKH), 3... (P2SH-P2WPKH), bc1q... (P2WPKH), bc1p... (P2TR)",
            "// address alone cannot be converted (public key unknown until spent)",
            "// wallets just spend from the script the funds were sent to"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An address is expected to be convertible to another format without the public key.",
          "Funds sent to a 3... wrapped address are expected at bc1q when the wallet only scans native SegWit.",
          "An exchange only supports certain formats and the user assumes conversion is automatic."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Provide the exact address format the sender supports; do not convert.",
          "If you receive to an old format, use a wallet that scans that script type.",
          "Generate addresses from the wallet/descriptor you control."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I convert a Bitcoin address from one format to another?",
        "a": "Addresses encode an output script type, not just a key, so you cannot simply re-encode one address as another format. The same public key can produce a legacy P2PKH (1...), wrapped SegWit (3... P2SH-P2WPKH), native SegWit (bc1q... P2WPKH) or Taproot (bc1p...) address, but a sender must pay to the exact address you provide; funds sent to the old format stay spendable by the same key if the wallet supports that script type. Conversion tools only work when you know the underlying public key/script, not from the address alone."
      },
      {
        "q": "Can a 1... address be sent to bc1p directly?",
        "a": "Yes, a payer can send from any address type to any valid address type; the address format only shapes the output script."
      },
      {
        "q": "Do I lose funds sent to a different format address of my key?",
        "a": "No, if the key is the same and your wallet scans that script type; otherwise they may appear missing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-confirmations-reorg-depth.html",
        "t": "How many Bitcoin confirmations are safe, and what happens to my deposit in a chain reorg?",
        "d": "Six confirmations is the usual guidance for a large payment and one is common for small ones, but an exchange sets its own credit…"
      },
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Why does Bitcoin Core say 'Wallet file not found', or need a rescan or reindex?",
        "d": "Bitcoin Core loads wallets explicitly since version 0.21, so a wallet directory moved or not listed is invisible until you load it; a…"
      }
    ]
  },
  {
    "slug": "crypto-btc-multisig-p2wsh-vs-p2tr-descriptor",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "How do P2WSH and Taproot multisig descriptors differ?",
    "shortQ": "A P2WSH multisig descriptor looks like wsh(sortedmulti(2,xpubA/...,xpubB/...,xpubC/...)) — a 2-of-3 script hashed into a P2WSH output. A Taproot multisig descriptor uses tr() with an internal key and script leaves (for example tr(NUMS,{multi_a(2,...), ...})) where each leaf is a Tapscript multi_a (OP_CHECKSIGADD) policy. P2WSH reveals the full script and all keys on spend; Taproot reveals only the leaf used and allows a key path, with smaller signatures.",
    "title": "Multisig Descriptors: wsh(sortedmulti) vs tr() Script Tree | AutoCat",
    "desc": "A P2WSH multisig descriptor looks like wsh(sortedmulti(2,xpubA/...,xpubB/...,xpubC/...)) — a 2-of-3 script hashed into a P2WSH output.",
    "keywords": "crypto btc multisig p2wsh vs, bitcoin · keys & nodes, how do p2wsh and taproot multisig descriptors differ",
    "lede": "Descriptors encode the script and key origins; P2WSH uses SHA-256 script hashes while Taproot commits to a merkle tree of leaves and a tweaked internal key.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A P2WSH multisig descriptor looks like wsh(sortedmulti(2,xpubA/...,xpubB/...,xpubC/...)) — a 2-of-3 script hashed into a P2WSH output."
      },
      {
        "b": "Most common cause.",
        "t": "The P2WSH multisig script is reused as a Taproot leaf and the opcodes (CHECKMULTISIG) are invalid in tapscript."
      },
      {
        "b": "The fix.",
        "t": "Use the wallet's descriptor export to see the exact format and script."
      }
    ],
    "blocks": [
      {
        "h": "What the network enforces",
        "p": [
          "Descriptors encode the script and key origins; P2WSH uses SHA-256 script hashes while Taproot commits to a merkle tree of leaves and a tweaked internal key."
        ],
        "code": {
          "lines": [
            "// P2WSH 2-of-3",
            "wsh(sortedmulti(2,xpubA/0/*,xpubB/0/*,xpubC/0/*))",
            "// Taproot",
            "tr(NUMS, {multi_a(2,xpubA/0/*,xpubB/0/*,xpubC/0/*)})",
            "// spend reveals only the used leaf + control block"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The P2WSH multisig script is reused as a Taproot leaf and the opcodes (CHECKMULTISIG) are invalid in tapscript.",
          "The internal key is set to one of the signers and that key can spend by key path alone.",
          "sortedmulti ordering is changed and the address changes."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the wallet's descriptor export to see the exact format and script.",
          "For Taproot use multi_a leaves and a NUMS internal key if only script paths should spend.",
          "Verify the descriptor checksum and derived addresses."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do P2WSH and Taproot multisig descriptors differ?",
        "a": "A P2WSH multisig descriptor looks like wsh(sortedmulti(2,xpubA/...,xpubB/...,xpubC/...)) — a 2-of-3 script hashed into a P2WSH output. A Taproot multisig descriptor uses tr() with an internal key and script leaves (for example tr(NUMS,{multi_a(2,...), ...})) where each leaf is a Tapscript multi_a (OP_CHECKSIGADD) policy. P2WSH reveals the full script and all keys on spend; Taproot reveals only the leaf used and allows a key path, with smaller signatures."
      },
      {
        "q": "Can a P2WSH multisig be upgraded to Taproot?",
        "a": "No; it is a new script and address, so funds must be moved to the new descriptor."
      },
      {
        "q": "Which is cheaper to spend?",
        "a": "Taproot key path or a multi_a leaf is smaller (Schnorr signatures) than a P2WSH CHECKMULTISIG spend."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-confirmations-reorg-depth.html",
        "t": "How many Bitcoin confirmations are safe, and what happens to my deposit in a chain reorg?",
        "d": "Six confirmations is the usual guidance for a large payment and one is common for small ones, but an exchange sets its own credit…"
      },
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      }
    ]
  },
  {
    "slug": "crypto-btc-double-spend-zero-conf-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "Can a zero-confirmation Bitcoin payment be double-spent?",
    "shortQ": "Yes: before a transaction is confirmed, the sender can attempt a double spend by broadcasting another transaction spending the same inputs (a conflicting spend via RBF if signaled, or a direct double spend to miners). Most wallets wait for at least one confirmation for valuable payments. Zero-confirmation acceptance is a risk trade-off used for small amounts or with trusted senders; RBF makes replacement of an unconfirmed payment especially easy.",
    "title": "Zero-Confirmation Bitcoin: Double Spend and RBF Risk | AutoCat",
    "desc": "Yes: before a transaction is confirmed, the sender can attempt a double spend by broadcasting another transaction spending the same inputs (a conflicting spend via RBF if signaled, or a direct double…",
    "keywords": "crypto btc double spend zero, bitcoin · keys & nodes, can a zero-confirmation bitcoin payment be double-spent",
    "lede": "The mempool holds conflicting transactions as alternatives; miners choose one, and only confirmed transactions are irreversible.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes: before a transaction is confirmed, the sender can attempt a double spend by broadcasting another transaction spending the same inputs (a conflicting spend via RBF if signaled, or a direct double spend to miners)."
      },
      {
        "b": "Most common cause.",
        "t": "A zero-conf payment is treated as final and the sender replaces it with RBF."
      },
      {
        "b": "The fix.",
        "t": "Wait for confirmations for anything valuable."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The mempool holds conflicting transactions as alternatives; miners choose one, and only confirmed transactions are irreversible."
        ],
        "code": {
          "lines": [
            "// unconfirmed payment = mempool tx",
            "// sender can double spend or RBF replace",
            "// 1+ confirmation -> much safer",
            "// 6 confirmations -> standard high-value"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A zero-conf payment is treated as final and the sender replaces it with RBF.",
          "A double spend is attempted after the receiver releases goods.",
          "The receiver's node sees one transaction while another reaches miners."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Wait for confirmations for anything valuable.",
          "For zero-conf, monitor for conflicting transactions and cap the amount.",
          "Avoid accepting RBF-signaling transactions with zero confirmations for irreversible sales."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a zero-confirmation Bitcoin payment be double-spent?",
        "a": "Yes: before a transaction is confirmed, the sender can attempt a double spend by broadcasting another transaction spending the same inputs (a conflicting spend via RBF if signaled, or a direct double spend to miners). Most wallets wait for at least one confirmation for valuable payments. Zero-confirmation acceptance is a risk trade-off used for small amounts or with trusted senders; RBF makes replacement of an unconfirmed payment especially easy."
      },
      {
        "q": "Does RBF make double spends easier?",
        "a": "It allows replacing an unconfirmed transaction with a fee bump, which can redirect the payment or return it to the sender."
      },
      {
        "q": "Are all double spends successful?",
        "a": "No; miners pick one transaction and the other is rejected, but the risk exists until confirmed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-confirmations-reorg-depth.html",
        "t": "How many Bitcoin confirmations are safe, and what happens to my deposit in a chain reorg?",
        "d": "Six confirmations is the usual guidance for a large payment and one is common for small ones, but an exchange sets its own credit…"
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-initial-block-download.html",
        "t": "Why does Bitcoin Core's initial block download take days?",
        "d": "Initial block download validates every block and transaction from genesis, checking scripts and building the UTXO set while downloading…"
      }
    ]
  },
  {
    "slug": "crypto-btc-utxo-spent-check-gettxout",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bitcoin · Keys & Nodes",
    "question": "How do I check whether a Bitcoin UTXO is spent?",
    "shortQ": "Use the Bitcoin Core RPC gettxout(txid, vout) — it returns the output details if it is still in the UTXO set (unspent) and null if it is spent or never existed. Explorers show the same by marking an output as spent with the spending transaction. You can also check whether a txid output has a spending transaction by looking at the address/outpoint history. This is how you verify a coin is available before building a raw transaction or coin-control selection.",
    "title": "Bitcoin UTXO Spent Check: gettxout and Explorer Methods | AutoCat",
    "desc": "Use the Bitcoin Core RPC gettxout(txid, vout) — it returns the output details if it is still in the UTXO set (unspent) and null if it is spent or never existed.",
    "keywords": "crypto btc utxo spent check, bitcoin · keys & nodes, how do i check whether a bitcoin utxo is spent",
    "lede": "The UTXO set is the set of unspent transaction outputs; gettxout queries it directly and returns null for spent outputs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Use the Bitcoin Core RPC gettxout(txid, vout) — it returns the output details if it is still in the UTXO set (unspent) and null if it is spent or never existed."
      },
      {
        "b": "Most common cause.",
        "t": "The UTXO is spent by a pending transaction and not yet confirmed; the mempool state matters for building new txs."
      },
      {
        "b": "The fix.",
        "t": "Use gettxout for the definitive UTXO-set answer; consider mempool spends if unconfirmed."
      }
    ],
    "blocks": [
      {
        "h": "How the transaction or fee works",
        "p": [
          "The UTXO set is the set of unspent transaction outputs; gettxout queries it directly and returns null for spent outputs."
        ],
        "code": {
          "lines": [
            "bitcoin-cli gettxout <txid> <vout>",
            "// returns fields (value, scriptPubKey) -> unspent",
            "// null -> spent or unknown",
            "",
            "// explorer: output marked spent by txid"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The UTXO is spent by a pending transaction and not yet confirmed; the mempool state matters for building new txs.",
          "gettxout is called on a pruned node and historical info is limited.",
          "The vout index is wrong and the output is reported as spent."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use gettxout for the definitive UTXO-set answer; consider mempool spends if unconfirmed.",
          "Check the output on an explorer for its spending transaction.",
          "Use a node with txindex if you need historical transaction lookups."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check whether a Bitcoin UTXO is spent?",
        "a": "Use the Bitcoin Core RPC gettxout(txid, vout) — it returns the output details if it is still in the UTXO set (unspent) and null if it is spent or never existed. Explorers show the same by marking an output as spent with the spending transaction. You can also check whether a txid output has a spending transaction by looking at the address/outpoint history. This is how you verify a coin is available before building a raw transaction or coin-control selection."
      },
      {
        "q": "What if the spending tx is unconfirmed?",
        "a": "gettxout still shows the output as unspent in the UTXO set until the spending tx confirms; mempool checks are needed to see pending spends."
      },
      {
        "q": "Does a pruned node support gettxout?",
        "a": "Yes for the UTXO set (pruning removes old blocks, not the UTXO set)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-bip32-derivation-path-wallets.html",
        "t": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
        "d": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native…"
      },
      {
        "h": "/qa/crypto-btc-decoderawtransaction-fields.html",
        "t": "How do I decode a raw Bitcoin transaction and read its inputs, outputs and witness?",
        "d": "bitcoin-cli decoderawtransaction takes a raw transaction hex and prints its version, locktime, inputs with their prevout and sequence,…"
      }
    ]
  }
];
