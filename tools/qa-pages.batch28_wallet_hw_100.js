#!/usr/bin/env node
/* =====================================================================
   Batch 28 (staged 2026-12-21): one hundred crypto answers — wallets,
   derivation paths (BIP-39/BIP-44), passphrases, hardware wallets,
   multisig (Squads / Safe), blind signing, drainers, Permit2/SetAuthority
   and reading transaction simulations. Staged outside the site build: the
   autocat-gh qa/*.html, sitemap.xml and tests are left untouched.

   Slugs use four prefixes crypto-wallet-*, crypto-hardware-*,
   crypto-multisig-* and crypto-signing-*, disjoint from the main 500 and
   the sibling staged batches. Schema matches tools/qa-pages.batch21_crypto_2.js
   and batch24.
   ===================================================================== */
"use strict";

module.exports = [
{
  "slug": "crypto-wallet-bip44-account-index-path-different-address",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Derivation Paths",
  "question": "Why does the same seed phrase show a different address for account 2 in another wallet?",
  "shortQ": "Wallets disagree on where the account number sits in the BIP-44 path: MetaMask and most browser wallets count accounts at the last index (m/44'/60'/0'/0/i), while Ledger Live counts at the account component (m/44'/60'/i'/0/0), so the second account in one app is a different key from the second account in the other",
  "title": "Same Seed, Different Account 2 Address: BIP-44 Paths | AutoCat",
  "desc": "MetaMask counts EVM accounts at the address index while Ledger Live counts at the account index, so the same seed gives a different key at account 2.",
  "keywords": "bip44 account index, metamask ledger live different address, m/44'/60'/0'/0, m/44'/60'/1'/0/0, derivation path account 2, same seed different address account, eth derivation path",
  "lede": "A BIP-39 seed phrase is not an address; it is the root of a tree of keys described by BIP-32 and laid out by BIP-44. Different wallets walk that tree in a slightly different order. For the very first EVM account almost every wallet agrees on m/44'/60'/0'/0/0, which hides the difference — it only appears when you add a second account, and the address you expect is suddenly a key that sits somewhere else on the same tree.",
  "short": [
    { "b": "Account 1 matches; later ones drift.", "t": "MetaMask and Ledger Live both use m/44'/60'/0'/0/0 for the first EVM account, so the disagreement only shows up at account 2 and beyond." },
    { "b": "The path has five parts after m.", "t": "m / purpose' / coin_type' / account' / change / address_index — wallets choose which number they increment to mean 'account 2'." },
    { "b": "Pick the right path, not a new seed.", "t": "Restoring the seed in a wallet with the same layout, or adding the matching path where the app lets you pick, finds the missing account." }
  ],
  "blocks": [
    {
      "h": "Where the two layouts disagree",
      "p": [
        "BIP-44 divides the derivation path into purpose (44'), coin type (60' for Ethereum and EVM chains), account, change (0 for external receive addresses, 1 for internal change addresses) and address index. The standard does not force a wallet to put 'account number 2' in the same slot, and the two largest EVM conventions do not agree.",
        "Browser wallets such as MetaMask and Rabby keep the account component at 0' and walk the final address_index: account 2 is m/44'/60'/0'/0/0, 1, 2 and so on. Ledger Live keeps change and address_index at 0/0 and increments the account component instead: account 2 is m/44'/60'/1'/0/0. Both are valid BIP-44 paths, which is why neither wallet reports an error — it simply shows a different address."
      ],
      "table": {
        "head": ["Where you look", "Second EVM account path", "What happens"],
        "rows": [
          ["MetaMask, Rabby and most browser wallets", "m/44'/60'/0'/0/1", "Second account is the next address index under account 0"],
          ["Ledger Live (Ethereum app)", "m/44'/60'/1'/0/0", "Second account is the next account component"],
          ["A wallet that asks you to choose a path", "Either layout, if offered", "Pick the one matching the wallet that first showed the address"],
          ["Account discovery after restore", "Scans ahead in the wallet's own layout", "Finds funds only where the path matches what the sender used"]
        ]
      }
    },
    {
      "h": "How to find the missing account without resetting anything",
      "p": [
        "The seed phrase is fine and so are the funds; the address is simply derived along another branch. To find it, open the wallet that showed the address first and note the full path it used, or connect the same seed to an app that lets you choose between the MetaMask and Ledger Live layouts. Ledger Live itself separates the two as the 'Ledger Live' and 'MetaMask' account types for Ethereum.",
        "If you do not remember the path, look at the address you expect on a block explorer. That tells you the address exists on chain and has a history; from there, try the two layouts in a wallet that supports path selection and match the address character by character."
      ],
      "ul": [
        "<b>Do not wipe or re-seed the wallet first.</b> A reset changes nothing about which path the app walks, so the same address appears again.",
        "<b>Write the full path down</b> for every account you use: 'm/44'/60'/0'/0/1 (MetaMask)' is a backup of which branch holds your funds.",
        "<b>Match all characters</b> of the address, not the first and last four; address-poisoning tools generate lookalike addresses."
      ]
    },
    {
      "h": "The derivation tree in one picture",
      "p": [
        "The same seed with the same path always produces the same address on any BIP-32/BIP-44 compliant wallet. A different path produces a different private key that is just as valid, which is why two wallets can show two different 'account 2' addresses for one seed and both are correct."
      ],
      "code": {
        "lines": [
          "m / 44' / 60' / 0' / 0 / 0    <- 1st EVM account (MetaMask and Ledger Live agree)",
          "m / 44' / 60' / 0' / 0 / 1    <- 2nd account in MetaMask / Rabby",
          "m / 44' / 60' / 1' / 0 / 0    <- 2nd account in Ledger Live",
          "",
          "m / 44' / 501' / 0' / 0'      <- 1st Solana account (Phantom, Ed25519)",
          "purpose = 44  |  coin_type = 60 (ETH) or 501 (SOL)",
          "account / change / address_index = which branch and slot"
        ]
      },
      "warn": "When you import a seed into a new wallet, confirm the first receive address against the old wallet before you send anything. A different path is not a hack; it is normal, but it also means a 'missing' balance is usually just the wrong branch."
    }
  ],
  "faq": [
    {
      "q": "Why does account 1 match but account 2 does not?",
      "a": "Both conventions start with m/44'/60'/0'/0/0 for the first EVM account. They diverge on the next account: MetaMask increments the final address index, while Ledger Live increments the account component, so account 2 is a different key."
    },
    {
      "q": "Is my seed phrase broken if a wallet shows a different address?",
      "a": "No. The seed is valid; the wallet is walking a different BIP-44 path. Import the seed where you can pick the matching layout, or use the original wallet to see the account, and the expected address returns."
    },
    {
      "q": "Can I see my funds by adding more accounts in MetaMask?",
      "a": "Only if the funds sit on MetaMask's own layout (address index increments). An account created on Ledger Live's layout appears in MetaMask only when it is imported as an imported or watch-only account with that exact path."
    },
    {
      "q": "Which path should I write in my backup notes?",
      "a": "Write the full path the wallet shows for each funded account, for example m/44'/60'/0'/0/1, together with the wallet name. If the seed is ever restored elsewhere, that note is what tells you which branch to reopen."
    }
  ],
  "links": [
    { "h": "/qa/solana-seed-phrase-restores-different-address.html", "t": "Seed phrase restores a different address", "d": "Why the same words give another address when a wallet uses a different path." },
    { "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", "t": "Why a recovery phrase is invalid", "d": "The BIP-39 checksum and the mistakes that break it." },
    { "h": "/qa/crypto-wallet-bip39-passphrase-wallet-support.html", "t": "BIP-39 passphrase across wallets", "d": "Which apps expose the 25th-word field and which ignore it." }
  ]
},
{
  "slug": "crypto-wallet-bip39-wordlist-non-english-import",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · BIP-39",
  "question": "Can a BIP-39 recovery phrase use a non-English word list, and why does it fail to import?",
  "shortQ": "BIP-39 defines ten official word lists — English, Japanese, Korean, Spanish, Chinese (simplified and traditional), French, Italian, Czech and Portuguese — and each 2,048-word list spells different words for the same random entropy, so a wallet only accepts the list it was built for; most apps accept English only, and Japanese or Korean phrases also need Unicode NFKD normalisation",
  "title": "BIP-39 Word Lists Beyond English: Import Failures | AutoCat",
  "desc": "BIP-39 has ten official word lists that spell different words for the same entropy; an English-only wallet rejects a Korean or Japanese recovery phrase.",
  "keywords": "bip39 word list language, korean bip39 seed phrase, japanese mnemonic import, bip39 nfkd, 2048 word list, seed phrase different language, bip39 chinese wordlist",
  "lede": "The familiar 2,048-word English list is only one of ten officially published BIP-39 word lists. Each list maps the same eleven-bit indexes to words in another language, so one entropy value produces different-looking phrases in English, Korean or Japanese. A wallet that only ships the English list answers a Korean phrase with 'invalid recovery phrase' or a checksum error, even when the words and checksum are correct in the phrase's own language.",
  "short": [
    { "b": "Ten official lists, not one.", "t": "BIP-39 publishes word lists for English, Japanese, Korean, Spanish, Chinese (two scripts), French, Italian, Czech and Portuguese, each with 2,048 words." },
    { "b": "Same entropy, different words.", "t": "An index such as 0 maps to 'abandon' in English but to the word at the same position in the other list, so the phrase is not a translation of an English phrase." },
    { "b": "Most wallets ship English only.", "t": "If the import form rejects words that are clearly in the official list, the app likely has no list for that language; try a wallet that explicitly supports it." }
  ],
  "blocks": [
    {
      "h": "The official BIP-39 word lists",
      "p": [
        "BIP-39 defines 2,048 words per language so that each word encodes exactly 11 bits. Eleven words carry 121 bits of data plus a 7-bit check in a 12-word phrase; 24 words carry 264 bits split as 256 bits of entropy and an 8-bit checksum. The language list changes which word stands for an index, not how much entropy the phrase holds.",
        "Japanese and Korean list entries can contain characters that exist in more than one Unicode form, so the BIP-39 specification requires the phrase to be normalised with NFKD before the seed is calculated. A wallet that skips that step derives a different seed from the same visible characters."
      ],
      "table": {
        "head": ["Language list", "Words", "Notes"],
        "rows": [
          ["English", "2,048", "Default in nearly every wallet; most compatible choice"],
          ["Japanese", "2,048", "Uses ideographic spaces in the official spec; NFKD normalisation matters"],
          ["Korean", "2,048", "Hangul syllables; needs a wallet that ships the Korean list"],
          ["Spanish, French, Italian, Czech, Portuguese", "2,048 each", "Same indexes, different words; few browser wallets include them"],
          ["Chinese (simplified and traditional)", "2,048 each", "Two separate lists; the two scripts do not mix word-for-word"]
        ]
      }
    },
    {
      "h": "Why the import fails",
      "p": [
        "Most browser wallets and mobile apps bundle only the English list. When you paste a Korean or Japanese phrase, the app looks for each word in the English list, finds nothing, and reports 'invalid recovery phrase' or flags a word as misspelled. The checksum error front-end masks the real message: the app could not match the words, not that the word count or order is wrong.",
        "A second problem is pasting. Some phone keyboards and chat apps insert a different space character, a zero-width character, or full-width punctuation between words. Normalise the phrase to single ASCII spaces first, then use a wallet that lists the language in its import options."
      ],
      "ul": [
        "<b>Count the words first.</b> A valid BIP-39 phrase has 12, 15, 18, 21 or 24 words; anything else is rejected regardless of language.",
        "<b>Use the original language list.</b> Do not translate the phrase word by word; a translated word looks up a different index.",
        "<b>Normalise before pasting.</b> Replace every separator with one plain space and remove line breaks.",
        "<b>Check for a language selector.</b> If the app has none and rejects the phrase, choose a wallet that documents support for that list."
      ]
    },
    {
      "h": "What a word list check actually does",
      "p": [
        "A BIP-39 validator splits the phrase into indexes in the chosen list, rebuilds the bit string, takes the entropy and checks the first checksum bits against the hash of that entropy. Only after the word list matches can the checksum pass. That is why a phrase from the Korean list can fail at the lookup step and never reach the checksum step at all."
      ],
      "code": {
        "lines": [
          "12 words = 12 x 11 = 132 bits  ->  128 bits entropy + 4-bit checksum",
          "24 words = 24 x 11 = 264 bits  ->  256 bits entropy + 8-bit checksum",
          "",
          "index(abandon) = 0 in the English list",
          "index(0) in the Korean list is a completely different word",
          "",
          "normalisation required by BIP-39: Unicode NFKD before hashing"
        ]
      },
      "note": "A phrase written in a non-English list is exactly as valid as the same entropy in English; the only requirement is that the restoring wallet ships that list and applies NFKD normalisation."
    }
  ],
  "faq": [
    {
      "q": "Can I translate my English seed phrase to Korean and import it?",
      "a": "No. Translation maps words to different indexes. The official Korean list assigns each index its own word, so the same entropy written in Korean uses entirely different words, not a translation of the English ones."
    },
    {
      "q": "Why does my Japanese phrase show a checksum error in an English wallet?",
      "a": "Because the app checks every word against the English list first. Japanese words are not in the English list, so the lookup fails before any checksum can be calculated; use a wallet that supports the Japanese list."
    },
    {
      "q": "Does NFKD normalisation change my seed phrase?",
      "a": "It changes how the characters are stored before hashing, not the words you see. BIP-39 requires NFKD so that the same visible characters produce the same seed on every platform."
    },
    {
      "q": "Which wallets support non-English BIP-39 lists?",
      "a": "Support varies by app and version. Some desktop and hardware wallets let you choose the list language during restore, while many browser extensions only ship English. Test the restore on a second device before moving funds."
    }
  ],
  "links": [
    { "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", "t": "Invalid recovery phrase checksum word", "d": "How the BIP-39 checksum works and why one word causes a rejection." },
    { "h": "/qa/solana-seed-phrase-restores-different-address.html", "t": "Seed phrase restores a different address", "d": "Why the same words give another address in a differently built wallet." },
    { "h": "/qa/crypto-wallet-bip39-passphrase-wallet-support.html", "t": "BIP-39 passphrase across wallets", "d": "The optional 25th-word step and which wallets ask for it." }
  ]
},
{
  "slug": "crypto-wallet-bip39-passphrase-wallet-support",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Passphrase",
  "question": "Does the BIP-39 passphrase work the same across MetaMask, Phantom and Ledger?",
  "shortQ": "The passphrase itself is standard — any BIP-39 wallet that implements it feeds the same seed plus the same passphrase into PBKDF2 and opens the same hidden wallet — but each app must expose a field for it: Ledger and Trezor ask on the device, MetaMask's standard seed import has no passphrase field, and Phantom or Solflare normal import uses only the 12 or 24 words",
  "title": "BIP-39 Passphrase: MetaMask vs Phantom vs Ledger | AutoCat",
  "desc": "Every compliant wallet derives the same hidden wallet from a passphrase, but only some apps ask for one — and MetaMask, Phantom and Solflare usually do not.",
  "keywords": "bip39 passphrase metamask, phantom passphrase, ledger passphrase, solflare passphrase, 25th word wallet support, bip39 hidden wallet app, trezor passphrase",
  "lede": "A BIP-39 passphrase — often called the 25th word — is mixed into the seed derivation along with the recovery phrase. The maths is standard, so the same words plus the same passphrase always open the same hidden wallet in any wallet that supports the feature. The practical problem is that many popular apps do not give you a passphrase field at all, so the hidden wallet simply does not appear there and looks like an empty account.",
  "short": [
    { "b": "Same words plus passphrase, same wallet.", "t": "If two wallets both implement BIP-39 passphrase support, the same phrase and passphrase derive the identical hidden wallet and addresses." },
    { "b": "Support is uneven across apps.", "t": "Hardware wallets such as Ledger and Trezor ask on the device; MetaMask's normal import, Phantom and Solflare offer no passphrase field, so they only open the plain wallet." },
    { "b": "A passphrase is not a password.", "t": "It never goes to the wallet's server and is not stored; losing it loses that hidden wallet permanently, even if you still have the seed words." }
  ],
  "blocks": [
    {
      "h": "Who asks for the passphrase",
      "p": [
        "A wallet must deliberately add a passphrase input to its restore flow. Hardware wallets typically offer it because the phrase never leaves the device; desktop wallets such as Sparrow and Electrum expose it explicitly. The common browser and mobile wallets are more limited, and some hide the option behind an 'advanced' menu or only support it when a hardware wallet is connected.",
        "The table below reflects the normal restore flow of each app. Updates can add or move the option, so check the current app before relying on it."
      ],
      "table": {
        "head": ["Wallet", "Passphrase field in normal restore", "Where it is entered"],
        "rows": [
          ["Ledger (device)", "Yes, optional", "On the device during restore or attach to a PIN"],
          ["Trezor (device)", "Yes, optional", "On the device or in Trezor Suite, depending on model"],
          ["MetaMask", "No in the standard seed import", "Only via a connected hardware wallet or a compatible snap"],
          ["Phantom", "No in the normal seed import", "Hardware wallet passphrase is entered on the device"],
          ["Solflare", "No in the normal seed import", "Hardware wallet passphrase is entered on the device"],
          ["Sparrow, Electrum", "Yes", "In the wallet's restore dialog"]
        ]
      }
    },
    {
      "h": "Opening a hidden wallet that seems empty",
      "p": [
        "If a Ledger or Trezor was set up with a passphrase and the same seed is restored into MetaMask, Phantom or Solflare without a passphrase field, the app will show the plain wallet for that seed, which may hold nothing. That is not a different seed and nothing is wrong with the words; the funds sit on the passphrase branch that the app never asked about.",
        "To reach it, restore the seed in a wallet with passphrase support, or connect the hardware wallet and enter the passphrase on its screen. The address at index 0 of the hidden wallet should match what you saw when the passphrase was originally created."
      ],
      "ul": [
        "<b>Do not add or change words.</b> The passphrase is a separate field, not extra words appended to the phrase.",
        "<b>Check the device.</b> If the original wallet was hardware, enter the passphrase on the device, not in a website.",
        "<b>Write the passphrase backup separately</b> from the seed words and store both offline.",
        "<b>Set up a second independent backup</b> of the hidden wallet's seed plus passphrase before moving larger funds into it."
      ]
    },
    {
      "h": "What the passphrase changes",
      "p": [
        "BIP-39 derives the 512-bit seed by running PBKDF2-HMAC-SHA512 on the mnemonic sentence with the string 'mnemonic' plus the passphrase as salt. A single character difference produces a completely different seed, so every private key and address downstream changes. There is no checksum on the passphrase, which is why a typo opens a valid but empty wallet rather than showing an error."
      ],
      "code": {
        "lines": [
          "seed = PBKDF2-HMAC-SHA512(",
          "    password = NFKD(mnemonic sentence),",
          "    salt     = \"mnemonic\" + NFKD(passphrase),",
          "    iterations = 2048, dkLen = 64 bytes)",
          "",
          "same words + same passphrase = same hidden wallet",
          "same words + different passphrase = a different valid empty wallet",
          "no checksum -> a typo cannot be detected by the wallet"
        ]
      },
      "warn": "A scam support agent will offer to 'restore' a hidden wallet for you. Never type your seed phrase or passphrase into a website, a chat or a remote-support session."
    }
  ],
  "faq": [
    {
      "q": "Why is my passphrase wallet empty in MetaMask?",
      "a": "MetaMask's standard seed import has no passphrase field, so it opens the plain wallet derived from the seed words alone. Restore in a wallet with passphrase support or connect the hardware wallet to reach the hidden wallet."
    },
    {
      "q": "Does the BIP-39 passphrase work the same in Phantom?",
      "a": "Phantom's normal seed import asks only for the 12 or 24 words and does not offer a passphrase field, so a passphrase-protected wallet cannot be opened there by importing the words. Use a wallet with explicit passphrase support."
    },
    {
      "q": "Can I recover a hidden wallet if I forgot the passphrase?",
      "a": "No. Without the exact passphrase, including capitalisation and spaces, the hidden wallet cannot be derived. The seed words alone only open the plain wallet, so the passphrase must be backed up separately."
    },
    {
      "q": "Is the passphrase transmitted anywhere?",
      "a": "It should never leave the device or app. On a hardware wallet it is typed on the device; in a desktop wallet it stays on your machine. Any tool asking you to submit it online is trying to take the wallet."
    }
  ],
  "links": [
    { "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html", "t": "Trezor passphrase hidden wallet", "d": "Why a Trezor shows an empty wallet after a passphrase entry." },
    { "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", "t": "Invalid recovery phrase checksum word", "d": "How the BIP-39 checksum works and why one word causes a rejection." },
    { "h": "/qa/crypto-wallet-bip39-wordlist-non-english-import.html", "t": "BIP-39 word lists beyond English", "d": "Why a phrase using another official word list fails to import." }
  ]
},
{
  "slug": "crypto-wallet-12-vs-24-word-seed-restore",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Seed Phrase",
  "question": "Is a 12-word recovery phrase less safe than 24 words, and can they restore each other?",
  "shortQ": "A 12-word BIP-39 phrase carries 128 bits of entropy and a 24-word phrase carries 256 bits, so both are far beyond brute force today, but the two are different lengths with different checksum layouts and cannot restore each other — you cannot 'upgrade' a 12-word wallet to 24 words, and a 24-word phrase will not fit a 12-word form",
  "title": "12 vs 24-Word Seed Phrase: Safety and Restore Limits | AutoCat",
  "desc": "A 12-word phrase has 128 bits of entropy and a 24-word phrase 256 bits. Both resist brute force, but one length cannot restore the other.",
  "keywords": "12 word vs 24 word seed phrase, 128 bit vs 256 bit seed, bip39 entropy checksum, can 12 words restore 24, upgrade seed phrase to 24 words, seed phrase length",
  "lede": "Wallet setup screens ask you to choose 12 or 24 words and rarely explain what changes. Both are BIP-39 phrases generated from random entropy: 12 words pack 128 bits of randomness plus a 4-bit checksum, while 24 words pack 256 bits plus an 8-bit checksum. The practical difference is smaller than the number of words suggests, and the two formats are not interchangeable.",
  "short": [
    { "b": "12 words is 128 bits of entropy.", "t": "A 12-word BIP-39 phrase has 4 checksum bits among its 132 bits, leaving 128 bits of randomness — impractical to brute-force today." },
    { "b": "24 words is 256 bits.", "t": "A 24-word phrase has 256 bits of entropy and an 8-bit checksum; it is the strongest common format and the default on most hardware wallets." },
    { "b": "Lengths do not restore each other.", "t": "A wallet asking for 12 words will not accept a 24-word phrase, and a 12-word phrase cannot be padded into a 24-word one with a valid checksum." }
  ],
  "blocks": [
    {
      "h": "The numbers behind the word count",
      "p": [
        "BIP-39 encodes every 11 bits as one word from the 2,048-word list. For a 12-word phrase the bit string is 132 bits: 128 bits of entropy from the random generator plus the first 4 bits of the SHA-256 hash as a checksum. For 24 words the string is 264 bits: 256 bits of entropy plus the first 8 bits as a checksum. The checksum is the only thing that makes a mistyped phrase fail to import.",
        "The valid lengths are 12, 15, 18, 21 and 24 words with 128, 160, 192, 224 and 256 bits of entropy respectively; a phrase of any other length is invalid by definition."
      ],
      "table": {
        "head": ["Words", "Entropy", "Checksum bits", "Common use"],
        "rows": [
          ["12", "128 bits", "4", "Lightning, browser and mobile wallets; very common default"],
          ["15", "160 bits", "5", "Less common; some older wallets"],
          ["18", "192 bits", "6", "Some hardware and air-gapped wallets"],
          ["21", "224 bits", "7", "Rare"],
          ["24", "256 bits", "8", "Default on most modern hardware wallets"]
        ]
      }
    },
    {
      "h": "Can I convert one to the other?",
      "p": [
        "No. The words are an encoding of random entropy, not a password you can lengthen. Taking 12 words from a 24-word phrase and discarding the rest produces a string whose checksum is almost certainly invalid; appending 12 more words to a 12-word phrase produces the same kind of failure. Wallet restoration forms also check the expected word count before they calculate the checksum.",
        "If you want to move a wallet from 12 to 24 words, you create a new wallet with a fresh 24-word phrase and send the assets across. That is a migration, not a conversion; the old phrase remains a valid key to the old address until it is emptied and abandoned."
      ],
      "ul": [
        "<b>Never split a 24-word phrase in half</b> to fit a 12-word form; you will lose the entropy and the checksum.",
        "<b>Do not invent extra words.</b> A phrase with words appended fails the checksum and could expose the original phrase to a site that logs the input.",
        "<b>To migrate, create a new wallet</b> with 24 words, write the new backup, send a small test amount, then move the rest."
      ]
    },
    {
      "h": "Which should you choose",
      "p": [
        "The security difference comes down to 2^128 versus 2^256 possible phrases. Neither is brute-forced by search today, so the realistic risks are phishing, a photographed backup, a weak passphrase or a hardware wallet lost with its PIN, not guessing the phrase. A 12-word phrase on a hardware wallet with a passphrase can be stronger than a 24-word phrase written on a sticky note.",
        "Choose 24 words when the wallet offers it, especially for long-term storage, because the extra 128 bits cost nothing later. Treat either length as a bearer instrument: anyone who reads it controls the funds."
      ],
      "note": "The checksum makes a mistyped phrase fail in most wallets, but a phrase from a different language word list or with a wrong passphrase can still import as a valid empty wallet — checksum success is not proof you typed the exact original phrase."
    }
  ],
  "faq": [
    {
      "q": "Can a 12-word phrase be brute-forced?",
      "a": "At 128 bits of entropy, a brute-force search is far beyond current computing. Real losses come from phishing, copied backups, weak passphrases and compromised devices, not from guessing the phrase."
    },
    {
      "q": "Can I restore a 12-word seed in a 24-word wallet?",
      "a": "A wallet that accepts seed phrases generally reads the word count and checks it against the valid lengths. A 12-word phrase restores a 12-word wallet; you do not need 24 words for the same seed to work."
    },
    {
      "q": "Should I upgrade from 12 to 24 words?",
      "a": "If the funds matter long term, you can migrate by creating a new 24-word wallet and sending the assets to it. There is no in-place conversion; the two formats encode different lengths of entropy."
    },
    {
      "q": "Does 24 words make phishing less likely?",
      "a": "No. A phishing page asks for 24 words just as happily as 12. Length protects against guessing, not against you typing the phrase into a site that should never see it."
    }
  ],
  "links": [
    { "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", "t": "Why a recovery phrase is invalid", "d": "The BIP-39 checksum and the mistakes that break it." },
    { "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html", "t": "Typed a seed phrase on a site", "d": "What to do right now if a phishing page saw your words." },
    { "h": "/qa/crypto-wallet-verify-seed-backup-second-device.html", "t": "Verify a seed backup safely", "d": "How to test a backup on a second device without exposing it." }
  ]
},
{
  "slug": "crypto-wallet-same-seed-solana-ethereum-wallet",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Security",
  "question": "Should I use the same recovery phrase for my Solana and Ethereum wallets?",
  "shortQ": "One BIP-39 phrase can back both chains because wallets derive separate key pairs — secp256k1 for EVM chains and Ed25519 on Solana at m/44'/501'/0'/0' — so the chains never share a private key, but reusing the phrase makes one backup the single point of failure for every asset, and a separate phrase per purpose limits the damage of a leak",
  "title": "One Recovery Phrase for Solana and Ethereum: Safe? | AutoCat",
  "desc": "The same phrase derives separate keys for EVM and Solana, so it works, but it makes one backup the single point of failure for both chains' funds.",
  "keywords": "same seed solana ethereum, one seed phrase multiple chains, solana derivation path m/44'/501', wallet multi chain security, separate seed phrase per chain, bip39 multi chain",
  "lede": "Multichain wallets routinely show a Solana address and an Ethereum address derived from the same twelve or twenty-four words. That works because BIP-39 turns the phrase into a root seed and each chain's path uses a different curve: secp256k1 for Ethereum and EVM chains, Ed25519 for Solana. The question is not whether it works technically, but whether one backup should control everything you hold.",
  "short": [
    { "b": "Different curves, different keys.", "t": "EVM accounts use secp256k1 at m/44'/60'/… and Solana uses Ed25519 at m/44'/501'/0'/0', so the phrase yields two unrelated private keys." },
    { "b": "One backup controls both.", "t": "Anyone who reads the single paper backup gets every address on both chains, so the phrase is one point of failure for your whole portfolio." },
    { "b": "Split by purpose if you want a boundary.", "t": "A second phrase or a passphrase-protected branch keeps a hot Solana trading wallet from sharing a backup with long-term Ethereum savings." }
  ],
  "blocks": [
    {
      "h": "How one phrase serves two chains",
      "p": [
        "BIP-39 produces a 512-bit seed from the recovery phrase. A wallet then applies a chain-specific derivation path and curve: Ethereum and other EVM chains follow BIP-44 with coin type 60' and use secp256k1 keys; Solana follows its own hardened path m/44'/501'/0'/0' (Phantom and most Solana wallets) and uses Ed25519 keys. Because the inputs differ, the two private keys are unrelated even though they come from one phrase.",
        "Some wallets let you pick between Solana derivation schemes. If you import the same seed elsewhere and the Solana address changes, that is a path difference, not proof the seed was compromised."
      ],
      "table": {
        "head": ["Chain family", "Curve", "Typical path", "What it means"],
        "rows": [
          ["Ethereum and EVM chains", "secp256k1", "m/44'/60'/0'/0/0", "One 0x address works across EVM chains"],
          ["Solana", "Ed25519", "m/44'/501'/0'/0'", "Base58 address; each account uses a hardened path"],
          ["Bitcoin", "secp256k1", "m/44'/0'/0'/0/0 or m/84'/0'/0'/0/0", "Depends on the address type; different from EVM"],
          ["Passphrase branch", "same as above", "seed + passphrase", "A different root, so a different set of addresses on every chain"]
        ]
      }
    },
    {
      "h": "The real trade-off: one backup or several",
      "p": [
        "Technically, reusing the phrase is standard practice and many hardware wallets show all three chains from one backup. The risk is concentration. A single photograph of the words, a single successful phishing attempt or one house fire now affects Solana tokens, Ethereum funds and everything else. Splitting by risk — a hot trading phrase on the phone and a separate cold phrase on a hardware wallet — means a compromised hot wallet does not expose savings.",
        "You can also keep one phrase and use a BIP-39 passphrase for the cold branch. That separates the derived wallets while the base words still need to be protected, because an attacker with the words can try common passphrases; treat the passphrase as an extra layer, not a replacement for a separate backup."
      ],
      "ul": [
        "<b>Separate phrase for long-term storage.</b> A hardware-wallet seed that never touches a browser is a cleaner boundary than reusing the hot wallet's phrase.",
        "<b>Never import the cold phrase into a hot app.</b> Importing it puts the words on a device with browser extensions and a live internet connection.",
        "<b>Test cross-chain imports carefully.</b> Check that the first Solana and EVM addresses match what you expect before sending funds.",
        "<b>Write down which phrase covers which chain.</b> Confusion during recovery is more common than an actual leak."
      ]
    },
    {
      "h": "What not to assume from one seed",
      "p": [
        "Reusing the phrase does not put EVM funds at risk through a Solana dApp, and it does not merge the chains: each transaction is signed with one chain's key. What it does mean is that any recovery, backup or export you do on one wallet exposes the root of all of them. Keep the words offline, never enter them into a website, and remember that a screenshot of the phrase is a copy of every chain's keys at once."
      ],
      "note": "A passphrase branch is not visible in apps that do not ask for a passphrase. If you use one, record which wallet opens the branch so you do not conclude the phrase is empty when you restore it later."
    }
  ],
  "faq": [
    {
      "q": "Is it safe to use one seed phrase for Solana and Ethereum?",
      "a": "Technically yes: each chain derives a separate key pair along its own path. The risk is practical, because one leaked backup then controls all the addresses on both chains."
    },
    {
      "q": "Does a Solana dApp get access to my Ethereum funds?",
      "a": "No. A Solana transaction is signed with the Solana key and cannot spend EVM assets. The connection between the chains is only that the same recovery phrase backs both keys."
    },
    {
      "q": "Why is my Solana address different after importing the same seed?",
      "a": "Solana wallets use different derivation paths, for example Phantom's m/44'/501'/0'/0' versus another wallet's scheme. The seed is the same; the path the wallet walks differs."
    },
    {
      "q": "Should I make a separate seed phrase for each chain?",
      "a": "If the funds are large or the wallet is used in risky places, separating hot and cold phrases reduces what a single leak can reach. Both approaches work; choose based on how much sits behind one backup."
    }
  ],
  "links": [
    { "h": "/qa/solana-seed-phrase-restores-different-address.html", "t": "Seed phrase restores a different address", "d": "Why the same words give a different Solana address in another wallet." },
    { "h": "/qa/crypto-wallet-bip44-account-index-path-different-address.html", "t": "Same seed, different account 2 address", "d": "How EVM wallets disagree on where the account number sits." },
    { "h": "/qa/crypto-wallet-bip39-passphrase-wallet-support.html", "t": "BIP-39 passphrase across wallets", "d": "Which apps expose the 25th-word field and which ignore it." }
  ]
},
{
  "slug": "crypto-wallet-brainwallet-paper-wallet-safety",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Recovery",
  "question": "Are brainwallets and paper wallets still safe ways to store crypto?",
  "shortQ": "No. A brainwallet turns a memorable phrase into a private key by hashing it, so attackers test billions of guesses from leaked-password dictionaries and many such keys were swept years ago; a paper wallet is usually a raw single private key with no seed phrase or checksum, easy to copy wrongly, hard to back up, and swept by any malware or camera that sees the paper",
  "title": "Brainwallets and Paper Wallets: Why They Are Unsafe | AutoCat",
  "desc": "Brainwallets are hashed passphrases that attackers brute-force, and paper wallets are raw keys with no seed or checksum that are easy to lose or leak.",
  "keywords": "brainwallet unsafe, paper wallet risky, brainwallet brute force, paper wallet vs seed phrase, raw private key paper wallet, old paper wallet sweep, bip38 paper wallet",
  "lede": "Before seed phrases became standard, people stored crypto as a single private key printed on paper or as a passphrase hashed into a key. Both designs have aged badly. A brainwallet's security depends on the phrase being unguessable, which memorable phrases are not, and a paper wallet is a bare key that offers no checksum, no multi-address hierarchy and no protection if someone photographs it.",
  "short": [
    { "b": "Brainwallets are guessable.", "t": "The key is a hash of a phrase people can remember, and attackers run word lists and leaked-password corpora against that hash at enormous speed." },
    { "b": "Paper wallets hold one raw key.", "t": "A classic paper wallet prints a single private key, not a seed phrase; a typo or damaged character cannot be detected and all funds sit behind one key." },
    { "b": "Old paper wallets are swept instantly.", "t": "Any bot or piece of malware that sees the key or the QR code can move the balance the moment it is funded, with no second factor." }
  ],
  "blocks": [
    {
      "h": "Why the two designs fail",
      "p": [
        "A brainwallet derives its key from SHA-256 of a passphrase. Attackers do not need to target you: they hash dictionaries of common phrases, song lyrics, quotes and leaked passwords and watch those addresses for deposits. Automated sweepers run constantly, so a newly funded brainwallet is often emptied within minutes.",
        "A paper wallet avoids that problem by using a randomly generated private key, but the key is a single long string in WIF or hex. A single mistyped character produces a different valid-looking key and the funds are unreachable; the paper can be photographed, copied or physically lost, and there is no checksum to tell you the copy is intact. Many paper wallets also used weak key generation or an online generator that kept the key."
      ],
      "table": {
        "head": ["Design", "How the key is made", "Main failure", "Modern replacement"],
        "rows": [
          ["Brainwallet", "Hash of a memorable phrase", "Guessed from word lists; swept automatically", "Random BIP-39 seed on a hardware wallet"],
          ["Paper wallet (single key)", "Random private key printed as text and QR", "No checksum; single point of leak or loss", "Seed phrase backup written or stamped offline"],
          ["Password-encrypted paper wallet", "Single key encrypted with a passphrase", "Weak passphrase; forgotten password", "Hardware wallet with a PIN and secure element"],
          ["Online paper wallet generator", "Generated on a website", "The site may keep or log the key", "Offline / air-gapped generation with open-source tools"]
        ]
      }
    },
    {
      "h": "What to do with an old paper or brain wallet",
      "p": [
        "If you still have funds on a paper wallet, treat the paper as already compromised until you can move the funds. Import the private key into a fresh wallet to sweep the full balance, then send the funds to a new seed-based wallet with a new backup, and stop using the old key. Do the sweep on a clean device and double-check the destination address.",
        "For a brainwallet, move the balance first and change nothing about where the phrase was stored until it is empty. If the phrase was used anywhere else, assume it is public."
      ],
      "ul": [
        "<b>Sweep, do not reuse.</b> Import the old key into a temporary wallet and send everything to a fresh BIP-39 address.",
        "<b>Never print a new paper wallet.</b> Write a seed phrase on paper or steel and store it offline.",
        "<b>Do not photograph keys.</b> A photo in a cloud-synced gallery is a copy an attacker can reach.",
        "<b>Expect a covered keyboard or camera risk.</b> If the key was ever shown on a screen, re-key the wallet."
      ]
    },
    {
      "h": "What replaced them",
      "p": [
        "Modern wallets use BIP-39 seed phrases with checksums and BIP-32 hierarchical derivation, so one backup restores many addresses and a typo is usually caught. Hardware wallets keep the key inside a secure element and only release signatures after a PIN and, ideally, a passphrase. If you want physical backup, write or stamp the seed words offline rather than holding a raw private key."
      ],
      "warn": "Do not generate a paper wallet on a website or use a 'vanity address' generator you cannot inspect. A generator can keep a copy of every key it prints, and the loss happens silently."
    }
  ],
  "faq": [
    {
      "q": "Is a brainwallet safe if my passphrase is long?",
      "a": "A long, truly random phrase is harder to guess, but brainwallet phrases are chosen to be memorable and usually come from patterns attackers already include in their dictionaries. Do not rely on memory for key material."
    },
    {
      "q": "Can I still use an old paper wallet?",
      "a": "You can import its private key to move the funds, but do not keep using it. Use the sweep to send the balance to a fresh seed-based wallet instead of spending from it and leaving change."
    },
    {
      "q": "Does encrypting a paper wallet with a password make it safe?",
      "a": "Encryption helps only if the password is strong and unique and you never lose it. Anyone who sees the ciphertext can attack the password offline, and a forgotten password is as final as a lost key."
    },
    {
      "q": "What should I use instead?",
      "a": "A BIP-39 seed phrase generated on a hardware wallet, backed up offline on paper or steel, with a passphrase if you want a hidden branch. It is restorable on many wallets and catches typos with its checksum."
    }
  ],
  "links": [
    { "h": "/qa/crypto-keystore-json-password-forgotten.html", "t": "Forgot keystore JSON password", "d": "What can and cannot be recovered from a password-protected key file." },
    { "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html", "t": "Typed a seed phrase on a site", "d": "What to do right now if a phishing page saw your words." },
    { "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", "t": "Why a recovery phrase is invalid", "d": "The BIP-39 checksum and the mistakes that break it." }
  ]
},
{
  "slug": "crypto-wallet-verify-seed-backup-second-device",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Backup",
  "question": "How do I verify my seed phrase backup is correct without exposing it?",
  "shortQ": "Test the backup offline on a second device you already own: restore the seed on a spare hardware wallet or an air-gapped wallet app and confirm it produces the same first receive address — never type the phrase into a website, a 'seed checker' or a cloud note, because every online checker is a phishing target and a single wrong or captured entry is irreversible",
  "title": "Verify a Seed Phrase Backup Without Exposing It | AutoCat",
  "desc": "Restore the backup on a spare hardware wallet or air-gapped device and compare the first address; never type a seed into an online checker.",
  "keywords": "verify seed phrase backup, test seed phrase restore, seed checker scam, check seed phrase correct, second hardware wallet restore, seed backup verification offline",
  "lede": "A backup you have never restored is a guess. The only safe way to know the words on paper are right is a trial restore somewhere that cannot send them anywhere: a second hardware wallet, a spare phone in airplane mode with a reputable wallet, or an air-gapped device. The rule is simple — the phrase only ever goes into a wallet you control, and never into a browser tab that asks you to 'check' it.",
  "short": [
    { "b": "Restore on a second device.", "t": "Use a spare hardware wallet or an offline wallet app, enter the words once, and confirm it derives the same first receive address as your main wallet." },
    { "b": "There is no legitimate online checker.", "t": "Any site that asks for your full seed phrase to check 'validity' or 'balance' is designed to steal it; a wallet already checks the checksum on import." },
    { "b": "Verify the whole backup, not one word.", "t": "Check the word order, the word count and optional passphrase, and keep the test device offline until you erase it and restore your own seed again." }
  ],
  "blocks": [
    {
      "h": "A safe restore test, step by step",
      "p": [
        "Pick a device that is not your daily wallet. A spare hardware wallet that you can wipe afterward is the cleanest option; an old phone in airplane mode running a well-known open-source wallet works too. Restore the seed there, check that the first receive address matches the one shown in your original wallet, and if the wallet supports a passphrase, enter it and check the hidden branch's address as well.",
        "Write down the first address of each account you actually use before the test, on a separate card from the seed. After the test, wipe the test device and restore it from your own seed again so the test setup does not linger."
      ],
      "table": {
        "head": ["Check", "Where to look", "What proves the backup works"],
        "rows": [
          ["Word count and order", "Restore screen", "The device accepts the phrase with no checksum error"],
          ["First receive address", "Original wallet vs test wallet", "Both show the same address character for character"],
          ["Second account", "Add the account on both", "Path conventions match if the same wallet app is used"],
          ["Optional passphrase", "Test wallet with passphrase field", "The hidden wallet address matches your note"],
          ["Test device cleanup", "Reset / forget device", "Device shows no leftover wallet from the test"]
        ]
      }
    },
    {
      "h": "What never to do",
      "p": [
        "Never paste a seed phrase into a website, a Google search result, a chat bot, a support agent or a browser extension you have not installed deliberately. A genuine wallet validates the checksum itself the moment you restore; a separate 'seed checker' has no purpose except harvesting. No legitimate service needs your full seed phrase to check a balance, and a screenshot or cloud note is a permanent copy."
      ],
      "ul": [
        "<b>No online checkers.</b> A site that shows a green check after you type 12 words now owns those words.",
        "<b>No screenshots.</b> Screen capture syncs to cloud galleries and backups automatically.",
        "<b>No partial pastes.</b> Even a few words plus the address can narrow a brute-force attack.",
        "<b>No support screenshots.</b> Support staff never need the seed phrase, only a public address or a transaction hash."
      ]
    },
    {
      "h": "If the restore test fails",
      "p": [
        "If the second device rejects the phrase, look first at the word count and at the last word — the checksum is built into the final word, so a wrong last word causes most failures. Check that the list language matches the phrase, that no word was misread (similar words such as the classic look-alikes), and that the order runs left to right.",
        "If the phrase is accepted but the address differs, the issue is the derivation path or a missing passphrase, not the words. Compare the wallet app and path on both devices before concluding the backup is wrong."
      ],
      "warn": "If you already typed a seed phrase into a site or a stranger's 'checker', move the funds to a new wallet immediately. Changing words or re-checking the old phrase does not undo the leak."
    }
  ],
  "faq": [
    {
      "q": "Is there a safe way to check if a seed phrase is valid online?",
      "a": "No legitimate online service needs your full seed phrase to check it. Wallet apps validate the checksum on import, and any separate website asking for all the words is harvesting them."
    },
    {
      "q": "Do I need to test my 24-word backup if it was shown by the hardware wallet?",
      "a": "Yes. Writing the words down and reading them back once is not the same as a restore. A trial restore on a spare device catches a skipped word, a wrong order or an unreadable character while the funds are still safe."
    },
    {
      "q": "Will testing the backup erase my current wallet?",
      "a": "If you restore on a second device, your main wallet is untouched. Wiping the second device afterward is important so the test copy of your seed is not left on a spare device."
    },
    {
      "q": "The test restore shows a different address — is my backup wrong?",
      "a": "Not necessarily. A different address on the same valid words usually means a different derivation path or a missing passphrase. Compare the wallet application and path settings before assuming the backup is wrong."
    }
  ],
  "links": [
    { "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html", "t": "Typed a seed phrase on a site", "d": "What to do right now if a phishing page saw your words." },
    { "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", "t": "Why a recovery phrase is invalid", "d": "The BIP-39 checksum and the mistakes that break it." },
    { "h": "/qa/crypto-wallet-12-vs-24-word-seed-restore.html", "t": "12 vs 24-word seed phrases", "d": "How entropy and checksum change with the word count." }
  ]
},
{
  "slug": "crypto-wallet-phantom-move-new-phone",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Phantom · Migration",
  "question": "How do I move my Phantom wallet to a new phone without losing funds?",
  "shortQ": "Funds sit on the Solana blockchain, not inside the app, so install Phantom on the new phone, choose Import wallet with your 12-word Secret Recovery Phrase (or the private key of a single account), confirm that the same first address appears, then remove the old app — a wallet created through Sign in with Google or Apple uses an embedded login flow and may not show a seed phrase at all",
  "title": "Move Phantom to a New Phone Without Losing Funds | AutoCat",
  "desc": "Restore Phantom on the new phone with your Secret Recovery Phrase, confirm the same first address, then delete the old app; social-login wallets differ.",
  "keywords": "phantom new phone transfer, move phantom wallet, phantom import secret recovery phrase, phantom old phone remove, phantom backup seed, phantom google apple login wallet",
  "lede": "Switching phones does not move coins; it moves the key that controls the same addresses. Phantom is non-custodial, so the new phone has to be given the same recovery material — the 12-word Secret Recovery Phrase for a phrase-created wallet, or a private key for a single account. The address you see after restoring should match the old phone exactly before you delete anything.",
  "short": [
    { "b": "Install, then import, do not create new.", "t": "On the new phone choose Import wallet and enter the Secret Recovery Phrase; creating a new wallet makes a different address with no funds." },
    { "b": "Match the first address before deleting.", "t": "Check the shortened address and the full address on both phones; every account derived from the phrase should appear in order." },
    { "b": "Google or Apple login is a different flow.", "t": "A wallet made with Sign in with Google/Apple is an embedded wallet; restore it with that sign-in method and look for the export option if you need the seed." }
  ],
  "blocks": [
    {
      "h": "Step-by-step move",
      "p": [
        "Install Phantom from the official app store on the new phone. Choose Import wallet, enter the 12-word Secret Recovery Phrase in order, and set a new password. Phantom restores the first account automatically; any extra accounts you added have to be added again in the same order. Confirm the first address matches the one in your old wallet — write it down from the old phone first so you have something to compare against.",
        "Once the new phone shows the right address and balances, check your tokens and collectibles and any connected sites you use. Then uninstall Phantom from the old phone and revoke its connected sessions if you shared the device."
      ],
      "table": {
        "head": ["Step", "On the new phone", "Why it matters"],
        "rows": [
          ["1", "Install Phantom from the official store", "Avoid cloned or side-loaded apps"],
          ["2", "Import wallet with the 12-word phrase", "Same phrase derives the same Solana addresses"],
          ["3", "Confirm address and balances", "Proves the right phrase and path were used"],
          ["4", "Add any extra accounts", "Phantom may only restore account 1 by default"],
          ["5", "Remove Phantom from the old phone", "Stops a second live copy of the key"]
        ]
      }
    },
    {
      "h": "Wallets made with Google or Apple sign-in",
      "p": [
        "Phantom also offers Sign in with Google or Apple, which creates an embedded wallet tied to that account rather than a written-down phrase. If that is how the wallet was created, there may be no seed phrase shown on first run; instead, the recovery flow is to sign in with the same Google or Apple account on the new phone. Look in the wallet's security settings for the export or show-secret-recovery-phrase option if you want a portable backup, and store it offline.",
        "If you lost access to the Google or Apple account as well, recovery depends on the provider's login recovery; that is the trade-off of social-login wallets."
      ],
      "ul": [
        "<b>Use the same sign-in.</b> Sign in with the same Google or Apple account on the new phone to reach the same wallet.",
        "<b>Do not use 'new wallet'.</b> Starting a new wallet creates a fresh address and the old funds will not be there.",
        "<b>Export the phrase if offered.</b> It gives you a fallback that does not depend on the provider."
      ]
    },
    {
      "h": "If the new phone shows a different address",
      "p": [
        "The phrase was probably mistyped, or you are looking at a different account. Check the word count and the last word first; a wrong last word fails the checksum. If the wallet accepts the phrase but shows another address, you may be using a different derivation layout than the app that created the wallet, or you imported a private key of one account instead of the phrase.",
        "Do not send a test payment to the new address until it matches the old one. If you no longer have the old phone and are unsure, restore the phrase in a second known-good Solana wallet and compare the addresses before moving any funds."
      ],
      "warn": "Never type your Secret Recovery Phrase into a 'migration' website or a support chat, even one that promises to move the wallet for you. Phantom support never asks for the phrase."
    }
  ],
  "faq": [
    {
      "q": "Does uninstalling Phantom on the old phone lose my crypto?",
      "a": "No. The coins are on the Solana blockchain and the keys are recreated from the recovery phrase. Uninstalling only removes the app copy; without the phrase the wallet could not be restored."
    },
    {
      "q": "Why does Phantom on the new phone show only one account?",
      "a": "The import restores the first derived account by default. Add any additional accounts in Phantom on the new phone so it derives the next addresses in the same order."
    },
    {
      "q": "I used Sign in with Google — where is my seed phrase?",
      "a": "A social-login wallet is an embedded wallet; restore it by signing in with the same account on the new phone. Phantom's security settings may offer an export of the recovery phrase if you want a backup you hold."
    },
    {
      "q": "Can I move Phantom by exporting a private key instead?",
      "a": "A private key restores only that one account, not the whole wallet. For a full move use the Secret Recovery Phrase; use a private key only when you need one specific account."
    }
  ],
  "links": [
    { "h": "/qa/solana-phantom-forgot-password-reset.html", "t": "Forgot Phantom password", "d": "How to reset the app password and restore with the seed phrase." },
    { "h": "/qa/solana-keypair-json-64-bytes-vs-32-seed.html", "t": "Solana keypair JSON and seed bytes", "d": "Why a Solana keypair file has 64 numbers when the seed is 32 bytes." },
    { "h": "/qa/crypto-wallet-social-login-google-apple-recovery-phrase.html", "t": "Google or Apple login wallet recovery", "d": "Where the recovery phrase lives for embedded social-login wallets." }
  ]
},
{
  "slug": "crypto-wallet-metamask-export-private-key-per-account",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "MetaMask · Keys",
  "question": "How do I export a private key from MetaMask, and why is each account different?",
  "shortQ": "MetaMask derives every account from the same seed phrase but at a different BIP-44 index, so each account has its own private key and it is not the seed phrase; open Account details → Show private key, confirm your password, and treat it like cash — anyone who gets it controls that single account, while your other accounts stay out of reach",
  "title": "Export a MetaMask Private Key: Why Each Account Differs | AutoCat",
  "desc": "Each MetaMask account has its own private key derived from the same seed at a different index; exporting it exposes only that account but hands over control.",
  "keywords": "metamask export private key, metamask account private key, metamask show private key, different private key per account, metamask seed vs private key, import private key metamask",
  "lede": "In MetaMask one seed phrase sits behind all of your accounts, but each account is a separate key pair at a different index of the derivation tree. Exporting a private key gives you the key for exactly one address. That is useful for moving a single account into another tool, and dangerous for the same reason: the key is enough to spend everything at that address, and there is no password or second factor on the key itself.",
  "short": [
    { "b": "One seed, many account keys.", "t": "Account 1 and account 2 are derived at different BIP-44 indexes, so they have different private keys and different addresses." },
    { "b": "The private key is not the seed.", "t": "It controls one account only. Importing it elsewhere restores that address and no other accounts from your wallet." },
    { "b": "Anyone with it can spend.", "t": "The key alone authorizes transfers; never paste it into a website, chat or an untrusted tool, and never store it in the cloud." }
  ],
  "blocks": [
    {
      "h": "Exporting one account",
      "p": [
        "In MetaMask open the account menu, choose Account details, then Show private key and confirm with your MetaMask password. The key is shown once in a grey box with a copy button. Copy it straight into the destination you need — for example an offline tool or another wallet's import screen — and do not leave it on the clipboard longer than necessary.",
        "Each account has its own entry in the same menu, and the key you see is the key of the account selected at that moment. Watch-only accounts cannot export a key because MetaMask never had one."
      ],
      "table": {
        "head": ["Account type", "Can export private key?", "What the key restores"],
        "rows": [
          ["Account from your seed phrase", "Yes, one key per account", "That single address only"],
          ["Imported raw private key account", "Yes (the key you pasted)", "That single address"],
          ["Hardware wallet account", "No", "Nothing is stored in MetaMask; signing happens on the device"],
          ["Watch-only / address account", "No", "No key exists in MetaMask; it can only be observed"],
          ["Social or smart account", "Usually no raw key", "Depends on the provider and account type"]
        ]
      }
    },
    {
      "h": "Why account 1 and account 2 have different keys",
      "p": [
        "MetaMask follows m/44'/60'/0'/0/i, where i is the account index: account 1 is m/44'/60'/0'/0/0 and account 2 is m/44'/60'/0'/0/1. Each path yields a different secp256k1 key and 0x address from the same root seed. That is also why importing your seed in another wallet with a different layout can show different addresses, while importing one private key always gives that exact address anywhere."
      ],
      "code": {
        "lines": [
          "seed  (from the 12/24-word phrase)",
          "m/44'/60'/0'/0/0  -> private key K1 -> account 1 address",
          "m/44'/60'/0'/0/1  -> private key K2 -> account 2 address",
          "m/44'/60'/0'/0/2  -> private key K3 -> account 3 address",
          "",
          "Import K2 into another wallet -> only the account 2 address is restored"
        ]
      }
    },
    {
      "h": "Safer ways to move funds without exporting a key",
      "p": [
        "If the goal is to move an account to a new wallet, sending a transaction from MetaMask to the new address is usually safer than exporting the key; the private key never leaves the original wallet and you keep a single seed for recovery. Only export a raw key when a destination genuinely requires it, and after importing it, consider moving the funds to a fresh address derived from a seed rather than continuing to use a key that has been displayed on screen."
      ],
      "ul": [
        "<b>Clear the clipboard.</b> Clipboard hijackers watch for 64-character hex strings and swap the destination address.",
        "<b>Never paste a key into a website.</b> No legitimate dApp needs your private key; it connects to the wallet and requests signatures.",
        "<b>Be careful with screenshots.</b> Store the key offline only if you must keep it.",
        "<b>Move the funds after exposure.</b> If the key was ever seen by someone or something, send the balance to a new address."
      ],
      "warn": "A MetaMask support agent will never ask you to export your private key. A request to 'verify' the key on a site is a wallet drainer."
    }
  ],
  "faq": [
    {
      "q": "Is the MetaMask private key the same as my seed phrase?",
      "a": "No. The seed phrase is the root that derives every account; the private key is for one account at one index. A seed restores all accounts, while a private key restores only one address."
    },
    {
      "q": "Why does importing my private key show one account and not the others?",
      "a": "A raw private key contains only one key pair. Importing it into any wallet restores the address belonging to that key; the other accounts on your seed are not derivable from it."
    },
    {
      "q": "Can I export a private key from a hardware account in MetaMask?",
      "a": "No. A hardware wallet keeps the key on the device; MetaMask only sends signing requests to it. To back up a hardware account you use its recovery phrase, not a MetaMask key export."
    },
    {
      "q": "I pasted my private key into a site — what now?",
      "a": "Treat the account as compromised. Move all funds to a fresh address you control as soon as possible, ideally from a device you trust, and never reuse that key again."
    }
  ],
  "links": [
    { "h": "/qa/crypto-clipboard-hijacker-malware-address.html", "t": "Clipboard hijacker changed my address", "d": "Why a copied address can turn into an attacker's address." },
    { "h": "/qa/crypto-keystore-json-password-forgotten.html", "t": "Forgot keystore JSON password", "d": "What can and cannot be recovered from a password-protected key file." },
    { "h": "/qa/crypto-wallet-metamask-account-types-hardware-watch.html", "t": "MetaMask account types", "d": "Imported, watch-only and hardware accounts and what each can do." }
  ]
},
{
  "slug": "crypto-wallet-metamask-account-types-hardware-watch",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "MetaMask · Accounts",
  "question": "What are the imported, watch-only and hardware account types in MetaMask?",
  "shortQ": "MetaMask labels each account by how it can sign: a seed-derived account can be recreated from your Secret Recovery Phrase, an imported account stores a raw private key you pasted in and has no backup unless you kept that key, a hardware account signs only on a Ledger or Trezor, and a watch-only 'Ethereum address' entry can be watched but never spent from",
  "title": "MetaMask Account Types: Imported, Watch-Only, Hardware | AutoCat",
  "desc": "Seed accounts, imported keys, hardware wallets and watch-only addresses look alike in the list but differ in backup, signing and export rights.",
  "keywords": "metamask account types, metamask imported account, metamask watch only account, metamask hardware wallet account, metamask add account vs import, metamask account list",
  "lede": "MetaMask's account list mixes four different kinds of entry that look almost identical. Knowing which one you are looking at decides whether the funds can be recovered from your seed phrase, whether a key can be exported, and whether signing requires a device. Confusing an imported account with a seed account is a common reason people think a wallet 'lost' an address.",
  "short": [
    { "b": "Seed accounts are recoverable from the phrase.", "t": "Accounts you added from your Secret Recovery Phrase are derived at an index and come back automatically when you restore the phrase." },
    { "b": "Imported accounts live outside the seed.", "t": "An imported account is a raw private key pasted into MetaMask; the seed phrase does not back it up and removing the account loses it unless you saved the key." },
    { "b": "Hardware and watch-only never hold keys here.", "t": "A hardware account signs on the device, and a watch-only address has no key at all, so neither can export a private key from MetaMask." }
  ],
  "blocks": [
    {
      "h": "The four kinds of account",
      "p": [
        "MetaMask shows an account name and a shortened address, and only a small badge or label distinguishes where the key came from. Clicking the account name opens details that show whether the account is from the wallet seed, an imported key, a hardware device or just an address. That detail matters when you plan a backup or want to move to a new computer.",
        "Adding a new account under the same seed gives the next index; importing a private key adds a one-off key; connecting a hardware wallet adds device accounts; watch-only adds an address to view."
      ],
      "table": {
        "head": ["Type", "How it is added", "Backup", "Can spend / export key"],
        "rows": [
          ["Seed-derived account", "Add account from your Secret Recovery Phrase", "Your 12/24-word phrase", "Yes, key can be exported"],
          ["Imported account", "Import account with a private key", "Only the key you pasted", "Yes, key can be exported"],
          ["Hardware account", "Connect hardware wallet", "Hardware wallet seed", "Signs on device; no export in MetaMask"],
          ["Watch-only address", "Import account with an address", "None needed", "No key; view only"],
          ["Snap or smart account", "Installed via a Snap", "Depends on the Snap", "Depends on the Snap"]
        ]
      }
    },
    {
      "h": "Common mix-ups",
      "p": [
        "An imported account is not derived from your seed, so restoring MetaMask on a new machine with the phrase alone will not bring it back. You must import that private key again. Conversely, removing an imported account from MetaMask deletes the only copy if you never wrote the key down.",
        "A watch-only address shows balances but every send button is disabled; it is not an error or a stuck account. A hardware account shows a 'Hardware' label and asks you to connect the device and confirm on its screen for every signature."
      ],
      "ul": [
        "<b>Before removing an imported account, save its key.</b> Removal deletes the key from MetaMask.",
        "<b>When restoring, import keys again.</b> Seed restore brings back seed accounts only.",
        "<b>A hardware account needs the device.</b> Without the Ledger or Trezor, a hardware account cannot sign even if the address is visible.",
        "<b>Watch-only cannot sign.</b> If the send button is disabled, the address was added without a key."
      ]
    },
    {
      "h": "Which type should you use",
      "p": [
        "Keep long-term funds on seed-derived accounts backed by a hardware wallet. Use imported accounts only for keys you deliberately want separate from your seed, and write those keys down somewhere offline. Use watch-only entries to follow an address you do not control, such as a treasury or a cold wallet you keep in another app."
      ],
      "note": "If you are unsure where an account came from, open its details and check for the account type label before you assume the seed phrase can restore it."
    }
  ],
  "faq": [
    {
      "q": "Are imported accounts backed up by my MetaMask seed phrase?",
      "a": "No. An imported account is a raw private key that MetaMask did not derive from the seed. Restoring the seed on another device creates only the seed-derived accounts; you have to import the key again."
    },
    {
      "q": "Why can't I export a private key from my hardware account in MetaMask?",
      "a": "The key never leaves the hardware wallet. MetaMask holds only the public address and sends signing requests to the device, so there is no key inside MetaMask to show."
    },
    {
      "q": "What does a watch-only account do?",
      "a": "It shows the balance and activity of an address without holding a key. You can view it, but you cannot sign or send from it in MetaMask."
    },
    {
      "q": "What happens if I remove an imported account?",
      "a": "MetaMask deletes its copy of the key. If you exported and saved the private key beforehand, you can import it again; otherwise the account is gone for good unless the key exists elsewhere."
    }
  ],
  "links": [
    { "h": "/qa/crypto-wallet-metamask-export-private-key-per-account.html", "t": "Export a MetaMask private key", "d": "Why each account has its own key and how to export one safely." },
    { "h": "/qa/crypto-wallet-bip44-account-index-path-different-address.html", "t": "Same seed, different account 2 address", "d": "How account index conventions differ between wallets." },
    { "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html", "t": "Coinbase smart wallet passkey", "d": "How a smart-wallet account signs with a passkey instead of a seed." }
  ]
}
,
{
  "slug": "crypto-wallet-social-login-google-apple-recovery-phrase",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Embedded Wallets",
  "question": "If I created my wallet with Sign in with Google or Apple, where is my recovery phrase?",
  "shortQ": "A wallet created through Sign in with Google or Apple is an embedded wallet: the key is generated for you and tied to that account, so recovery on a new phone is the same social sign-in, not a written seed phrase — some apps also let you reveal or export a Secret Recovery Phrase in settings, while others keep it in their own backup system only",
  "title": "Google or Apple Login Wallet: Where Is the Seed? | AutoCat",
  "desc": "Social-login wallets tie the key to your Google or Apple account; recovery is the same sign-in, and some apps also offer a seed export.",
  "keywords": "phantom sign in with google recovery phrase, apple login wallet seed phrase, embedded wallet google login, social login crypto wallet backup, privy wallet recovery, sign in with apple wallet export seed",
  "lede": "Many phones now offer 'Continue with Google' or 'Sign in with Apple' as the first option when you open a wallet app. That creates an embedded wallet instead of showing you twelve words on a setup screen. The key still exists, but the recovery path is different from a traditional seed phrase wallet, and whether you can export the words depends on the app that created it.",
  "short": [
    { "b": "Recovery is usually the same login.", "t": "On a new phone, choose Sign in with Google or Apple and use the same account; the embedded wallet is restored without typing words." },
    { "b": "The seed may be hidden or exportable.", "t": "Some apps let you reveal the Secret Recovery Phrase in settings so you can back it up; others manage recovery through the provider and do not show one." },
    { "b": "Losing the login is the real risk.", "t": "If you lose the Google or Apple account and the app has no export, recovery depends on the provider's account recovery — back up the login and export the phrase if offered." }
  ],
  "blocks": [
    {
      "h": "What Google or Apple sign-in actually creates",
      "p": [
        "An embedded wallet is a key pair generated for your account by the app or a wallet infrastructure provider. The private key is held or split between the device and the provider's systems, and the Google or Apple login authorises access to it. Nothing is derived from your Google password, so changing that password does not change the wallet address.",
        "The important difference from a classic wallet is where the backup lives. A traditional wallet asks you to write twelve or twenty-four words and makes you responsible for them. A social-login wallet either exposes the same BIP-39 phrase behind a settings screen or keeps recovery in the provider's infrastructure tied to the login."
      ],
      "table": {
        "head": ["What you did", "Where the key lives", "How recovery works"],
        "rows": [
          ["Created wallet with Google/Apple login", "Device secure storage plus provider (embedded)", "Sign in with the same account on a new device"],
          ["Exported the recovery phrase in settings", "Your own offline backup as well", "Restore the phrase in a compatible wallet"],
          ["Lost the Google/Apple account", "Provider cannot verify you", "Provider account recovery is the only route"],
          ["Switched to a new phone, same login", "Restored automatically", "Sign in, then check the address matches"]
        ]
      }
    },
    {
      "h": "Finding or exporting the phrase",
      "p": [
        "Open the wallet's settings and look for Security, Recovery or Export Secret Recovery Phrase. If the app shows a phrase, treat it exactly like a hardware-wallet seed: write it on paper or steel, never photograph it, and never type it into a website. If the app has no such option, the wallet is designed so that the login is the recovery method.",
        "If you want a backup you fully control, create a standard wallet with a fresh seed phrase and send the assets there, rather than assuming the social login can be recovered forever. The old address stays valid, but the risk moves to a phrase you hold offline."
      ],
      "ul": [
        "<b>Use the same Google or Apple account.</b> A different account creates a different wallet, not a recovery.",
        "<b>Do not trust a 'recovery' site.</b> No third-party website can restore an embedded wallet by asking for a login code or a phrase.",
        "<b>Export only on a device you trust.</b> A revealed phrase on a shared computer or a screen recording is a leak.",
        "<b>Move large balances out.</b> An embedded hot wallet is convenient for spending, not for long-term storage."
      ]
    },
    {
      "h": "If you lose access to the login",
      "p": [
        "The Google or Apple account itself becomes the recovery factor, so protect it with two-factor authentication and a recovery method such as backup codes or a security key. If the login is gone and the wallet has no exported phrase, the provider's support is the only path, and that path may have limits. That is why an export, when offered, is worth taking early."
      ],
      "warn": "A message that says 'your Google login wallet needs verification' and asks for your login code, password or seed phrase is phishing. Sign in only from the wallet app or the official website you typed yourself."
    }
  ],
  "faq": [
    {
      "q": "How do I recover a Phantom wallet created with Sign in with Google?",
      "a": "Install the app on the new device and choose the same Google sign-in option; the embedded wallet is tied to that account. Check the settings for an export option if you want a phrase backup that does not depend on the login."
    },
    {
      "q": "Does Sign in with Google use my Google password as a seed phrase?",
      "a": "No. The login authorises access to a key generated by the wallet; it is not hashed into a key the way a brainwallet is. Changing your Google password does not change the wallet address."
    },
    {
      "q": "Can I import my Google-login wallet into MetaMask with a seed phrase?",
      "a": "Only if the app lets you reveal its Secret Recovery Phrase. Some embedded wallets export a standard BIP-39 phrase, which then works in any compatible wallet; others do not expose one and work only through the original provider."
    },
    {
      "q": "Is a social-login wallet safe for large amounts?",
      "a": "It is a hot embedded wallet tied to a consumer account, which is convenient for spending but adds the login and provider as risk. For large or long-term balances, use a hardware wallet with a seed phrase you store offline."
    }
  ],
  "links": [
    { "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html", "t": "Coinbase smart wallet passkey", "d": "How a smart-wallet account signs with a passkey instead of a seed phrase." },
    { "h": "/qa/solana-mobile-saga-seeker-seed-vault.html", "t": "Seeker Seed Vault storage", "d": "How a phone's secure seed vault stores a Solana recovery phrase." },
    { "h": "/qa/crypto-wallet-verify-seed-backup-second-device.html", "t": "Verify a seed backup safely", "d": "How to test an exported recovery phrase on a second device." }
  ]
},
{
  "slug": "crypto-wallet-connect-site-access-what-it-grants",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Permissions",
  "question": "Does connecting my wallet to a website give it access to my funds?",
  "shortQ": "No. Connecting shares the wallet's public address and opens a session the site can use to request signatures, which lets it read balances and show your account, but it cannot move funds until you approve a transaction or sign a message — the signature prompt from your wallet is the step that can authorise spending, so read it every time",
  "title": "Does Connecting a Wallet Give a Site Access to Funds? | AutoCat",
  "desc": "Connecting a wallet shares a public address and a session; the site can ask for signatures but cannot move funds until you approve something.",
  "keywords": "wallet connect website permission, does connecting wallet give access to funds, wallet connection vs signature, dapp wallet connect safe, disconnect wallet website, wallet session",
  "lede": "The 'Connect Wallet' button is the source of a lot of worry, and the honest answer is that connection alone moves nothing. A connected site learns your public address and receives a way to ask the wallet for approvals. The dangerous moment is later, when the site sends a transaction or a signature request and your wallet shows a popup. If you never approve that popup, the site cannot take your tokens.",
  "short": [
    { "b": "Connection shares an address, not a key.", "t": "The site receives your public address and the ability to request signatures while the session lasts. The private key never leaves the wallet." },
    { "b": "Signatures are the real gate.", "t": "A transaction approval or a typed-data signature is what can spend tokens; reading that popup and rejecting anything unexpected is the protection." },
    { "b": "Disconnect clears the session.", "t": "You can end a connection from the wallet's connected-sites list at any time; old approvals already on chain need a separate revoke." }
  ],
  "blocks": [
    {
      "h": "What the site gets when you connect",
      "p": [
        "On EVM chains the site receives the selected account address and the chain ID, plus a session topic or provider link it can use to send requests to the wallet. On Solana it receives the public key and can request transactions or message signatures. It can read public balances and token holdings by itself because that data is on chain — connecting does not make that private.",
        "What it does not receive is the private key, the seed phrase, or permission to sign anything. Every signature and transaction still shows up as a wallet popup that you have to approve, and that holds whether the site is honest or not."
      ],
      "table": {
        "head": ["What happens", "Can the site see it?", "Can it move funds?"],
        "rows": [
          ["Connect wallet", "Your public address and chain", "No"],
          ["Read balances and tokens", "Public chain data anyway", "No"],
          ["Request a message signature", "Signature if you approve", "Depends on what the message authorises"],
          ["Request a transaction", "Broadcast if you approve", "Only if you approve the transaction"],
          ["Old token approval on chain", "Visible to everyone", "Yes, within the approved amount until revoked"]
        ]
      }
    },
    {
      "h": "Where people actually lose funds",
      "p": [
        "Losses usually come from approving a bad signature rather than from the connect step: an unlimited token approval to a malicious contract, a Permit2 or typed-data signature that grants spending, or a transaction hidden in a busy interface. A fake site can show one thing on the page and put a different payload in the wallet popup, so the wallet popup is the only text you should trust.",
        "Some sites keep the connection open and send requests later. A connection you forgot about does not drain anything by itself, but it does let the site prompt you again. Review the connected sites list in your wallet periodically and disconnect the ones you do not use."
      ],
      "ul": [
        "<b>Read the popup, not the website.</b> Check the contract address, the action and the amount in the wallet prompt.",
        "<b>Reject unexpected prompts.</b> If you did not click a button, a signature request is a red flag.",
        "<b>Disconnect old sessions.</b> Remove sites you no longer use from the wallet's connected apps.",
        "<b>Revoke approvals separately.</b> Disconnecting does not undo an approval already written on chain."
      ]
    },
    {
      "h": "One network caveat",
      "p": [
        "Connecting tells the site which chain you are on. If the site supports another chain it may ask the wallet to switch networks or add a chain, which is a separate prompt. A malicious site can request a chain switch to a network with a fake token or a bad RPC; approve network changes only for chains you know."
      ],
      "note": "A website can show 'Connected' while your wallet has already locked. If the popup does not appear when you click a button, check the wallet app itself rather than trusting the page."
    }
  ],
  "faq": [
    {
      "q": "Can a connected website drain my wallet without me signing anything?",
      "a": "No. A connection only lets the site request signatures. Funds move only after you approve a transaction or a signature that authorises spending, so rejecting unexpected popups stops the attack."
    },
    {
      "q": "Is it safe to connect my wallet to a new dApp?",
      "a": "Connecting itself is low risk because it only shares your address. Check the domain carefully, then treat every signature prompt as a decision: read the contract and amount, and reject anything you did not expect."
    },
    {
      "q": "Does disconnecting a site revoke the token approval I gave it?",
      "a": "No. Disconnecting ends the session, while an approval is a record on the blockchain. You have to revoke the approval separately with a revoke tool or the token's approval function."
    },
    {
      "q": "Why does a website know my token balances already?",
      "a": "Balances are public chain data. Any address you have ever used can be read by anyone, so connecting did not reveal them; it only told the site which address is yours."
    }
  ],
  "links": [
    { "h": "/qa/solana-walletconnect-session-expired-qr.html", "t": "WalletConnect session expired", "d": "What happens when a WalletConnect session expires or its QR fails." },
    { "h": "/qa/crypto-malicious-browser-extension-drain.html", "t": "Malicious browser extension drain", "d": "How an extension can read or alter wallet requests in the browser." },
    { "h": "/qa/crypto-wallet-walletconnect-v2-pairing-exposure.html", "t": "WalletConnect v2 pairing exposure", "d": "What a pairing request shares with the dApp and for how long." }
  ]
},
{
  "slug": "crypto-wallet-custom-rpc-endpoint-metamask-risk",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "MetaMask · RPC",
  "question": "What can a custom RPC URL see or change when I add it to MetaMask?",
  "shortQ": "A custom RPC is the node MetaMask asks for balances, nonces, gas estimates and transaction simulations, so whoever runs it can see your IP and the addresses you query, delay or censor requests, and return false balances or a faked simulation; it cannot sign transactions or export your keys, but it can mislead you into approving something harmful",
  "title": "Custom RPC in MetaMask: What It Can See and Change | AutoCat",
  "desc": "A custom RPC endpoint sees your IP and queried addresses and can lie about balances or simulations; it cannot sign, but it can mislead you.",
  "keywords": "metamask custom rpc risk, metamask change rpc endpoint, malicious rpc metamask, custom rpc privacy, metamask network rpc url, metamask simulate rpc fake balance",
  "lede": "MetaMask does not talk to the Ethereum blockchain directly; it talks to an RPC endpoint, which is a server run by an infrastructure provider. The default endpoints are run by MetaMask's partners, and the 'Add network' screen lets you point the wallet at any URL you like. That flexibility is useful for a private or fast node, and it hands the operator a position of trust over what the wallet shows you.",
  "short": [
    { "b": "The RPC sees your traffic.", "t": "Every balance check, transaction history request and simulation leaves MetaMask through the RPC, which sees your IP address and the accounts you ask about." },
    { "b": "It can lie about state.", "t": "Whoever runs the RPC can report false balances, hold back a pending transaction or make a simulation look harmless while the real transaction is not." },
    { "b": "It cannot sign for you.", "t": "The private key stays inside the wallet, so the RPC cannot spend funds; the risk is misleading you into signing a bad transaction yourself." }
  ],
  "blocks": [
    {
      "h": "What the endpoint can and cannot do",
      "p": [
        "An RPC server answers whatever MetaMask asks. On a normal day it returns balances, nonce, gas price, estimates and the result of the simulation MetaMask shows before you sign. A malicious or compromised endpoint can return a fabricated answer at any of those steps — telling you the destination is a known contract or that the simulation shows no loss.",
        "The one thing it cannot do is produce a signature. Transactions are signed on your device (or hardware wallet) with your key and then broadcast; the RPC only relays the already-signed transaction. It can refuse to relay it, which is a denial of service, but it cannot change the signed content."
      ],
      "table": {
        "head": ["What the RPC handles", "What a bad endpoint could do", "What it cannot do"],
        "rows": [
          ["Balance and token list", "Show wrong or stale balances", "Change the value on chain"],
          ["Nonce and gas estimate", "Make a transaction fail or look cheap", "Sign or send without you"],
          ["Transaction simulation", "Show a harmless preview", "Alter the transaction you sign"],
          ["Broadcast signed transaction", "Hold, drop or delay it", "Change its contents or recipient"],
          ["Logs and receipts", "Hide an event or fake a confirmation", "Move funds from your wallet"]
        ]
      }
    },
    {
      "h": "Why a custom RPC is used at all",
      "p": [
        "People add an RPC for speed, rate limits, privacy or because a default endpoint is down. A dedicated provider can be faster than a public one, and an RPC you run yourself keeps your queries off a third party. Those are legitimate reasons. The rule is to use endpoints you can identify — the official endpoint published by the network or a known infrastructure provider — rather than a URL copied from a random tutorial or a chat message.",
        "If a site or a 'helper' gives you an RPC URL and asks you to add it, pause. That is a common way to route a wallet's view through an attacker-controlled node right before a transaction."
      ],
      "ul": [
        "<b>Check the URL before adding it.</b> A custom domain that is not the official provider or the chain's docs is a warning sign.",
        "<b>Prefer the default or your own node.</b> If you do not need a custom endpoint, remove it after the task.",
        "<b>Verify on an explorer.</b> Check the balance and the transaction on a public block explorer that does not use your wallet's RPC.",
        "<b>Reset the network if things look wrong.</b> In the network settings, restore the default RPC URL."
      ]
    },
    {
      "h": "When the simulation and the explorer disagree",
      "p": [
        "If your wallet's simulation, gas estimate or balance does not match a public explorer, the RPC is the first suspect. Switching back to the default endpoint and reopening the page often changes the preview. Do not approve a transaction while the two sources disagree; find out which one is wrong first."
      ],
      "warn": "A fake RPC cannot steal a key by itself, but it can make a drainer transaction look like a harmless transfer in the simulation. If a site told you to add its RPC just before a signature, reject it and report the site."
    }
  ],
  "faq": [
    {
      "q": "Can a custom RPC steal my crypto directly?",
      "a": "Not by itself. The RPC never sees your private key and cannot sign. It can, however, lie about balances and simulations and may trick you into approving a harmful transaction, so treat an unknown RPC as untrusted data."
    },
    {
      "q": "What does the RPC server see about me?",
      "a": "It sees your IP address and every request MetaMask sends: the accounts you query, the transactions you simulate and the signed transactions you broadcast. That is a privacy exposure even for an honest provider."
    },
    {
      "q": "Should I delete custom RPC networks after I use them?",
      "a": "If the network is not one you use regularly and you do not recognise the endpoint, yes. Remove the network or reset the RPC URL to the default so the wallet does not keep asking that server."
    },
    {
      "q": "How can I check whether my RPC is lying about a balance?",
      "a": "Look up the address on a public block explorer that is independent of your wallet's RPC. If the explorer disagrees with the wallet, switch back to the default endpoint and refresh before acting."
    }
  ],
  "links": [
    { "h": "/qa/crypto-metamask-unrecognized-chain-id.html", "t": "MetaMask unrecognized chain ID", "d": "What a chain ID error means when adding a custom network." },
    { "h": "/qa/crypto-rabby-wallet-simulation-mismatch.html", "t": "Rabby simulation mismatch", "d": "Why a wallet simulation can differ from what happens on chain." },
    { "h": "/qa/crypto-wallet-metamask-security-alert-blockaid.html", "t": "MetaMask security alerts", "d": "How MetaMask's transaction scanning warnings work." }
  ]
},
{
  "slug": "crypto-wallet-phantom-transaction-risky-warning",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Phantom · Security",
  "question": "What does Phantom's “This transaction could be risky” warning mean?",
  "shortQ": "It means Phantom's transaction scanner could not verify something in the request — an unfamiliar program, a dApp on a blocklist, an instruction that can move tokens or close accounts, or a pattern that matches known drainers — so it asks you to stop and read the details before signing; it is a warning, not proof of theft, and it can also flag brand-new legitimate contracts",
  "title": "Phantom “Transaction Could Be Risky” Warning Explained | AutoCat",
  "desc": "Phantom warns when its scanner cannot verify a transaction or matches drainer patterns; it asks you to read the instructions before signing.",
  "keywords": "phantom transaction could be risky, phantom risk warning, phantom malicious transaction, phantom drainer warning, phantom simulation warning, phantom transaction preview warning",
  "lede": "Phantom runs a check on each transaction and signature request before showing the approval sheet. When the result is not clean it shows a risk banner or puts the warning in the preview. The banner is a useful brake, but it is not a verdict: a new legitimate protocol can be flagged for being new, and a well-crafted drainer can sometimes avoid the known patterns. The warning is a prompt to read, not a button to dismiss.",
  "short": [
    { "b": "It flags what it cannot verify.", "t": "New programs, unknown dApps and instructions with unusual authority — approvals, account closes, authority changes — raise the warning." },
    { "b": "Known drainer patterns trigger it.", "t": "Phantom checks the site and program against blocklists and known drainer layouts, so a hit can mean the request really is malicious." },
    { "b": "Read the instructions before approving.", "t": "Open the transaction details, check the program, the accounts and the amount, and compare them with what the dApp promised." }
  ],
  "blocks": [
    {
      "h": "What the scanner looks at",
      "p": [
        "Before the approval screen, Phantom looks at the dApp's domain, the programs the transaction will call, the instructions and the accounts that will sign. It compares what it sees with known patterns — a signer account being handed to a program that can move tokens, an unlimited token approval, a close-account instruction, a memo or an authority change that does not fit the site's claim.",
        "The result is a score or a flag. A flag may show as a red warning that blocks the usual 'Confirm' flow until you open details, or as a softer notice. The exact wording changes between Phantom versions and between the extension and the mobile app, but the meaning is the same: the transaction is not a plain transfer and you should look closer."
      ],
      "table": {
        "head": ["What the warning points to", "Why it matters", "What to do"],
        "rows": [
          ["Unknown program in the instruction list", "The program can do whatever its code allows", "Check the program ID against the dApp's docs or an explorer"],
          ["Token account approval or close", "A delegate or close can move or lock tokens", "Confirm the delegate and amount are expected"],
          ["Signer account passed as writable", "A program may change the account's authority", "Reject unless you are deliberately changing settings"],
          ["Site on a blocklist", "The domain is linked to known drainer campaigns", "Close the tab; do not approve anything"],
          ["Brand-new contract", "New is not the same as malicious", "Do your own check before trusting a large transaction"]
        ]
      }
    },
    {
      "h": "How to tell a false positive from a real one",
      "p": [
        "A false positive usually comes from a legitimate but new program, a DEX router that batches swaps, or a devnet tool whose program is not in Phantom's list yet. A real warning usually arrives together with one of these signs: the site is not the one you meant to use, the transaction arrived without you clicking anything, the instructions include a program you have never heard of, or the request asks for more accounts or permissions than the action needs.",
        "If the site is a well-known app you reached by typing its address, and the transaction matches what you expected, the warning is probably about a new program — check the program on an explorer before approving. If you arrived from a link in a chat or a search ad, treat the warning as a stop sign."
      ],
      "ul": [
        "<b>Read the title of the transaction first.</b> Does it match the action the site said you were doing?",
        "<b>Check the program IDs.</b> A known DEX or staking program you trust is fine; an unknown one is not.",
        "<b>Look at who signs.</b> A transaction that changes an authority or closes an account is not a simple swap.",
        "<b>Reject and retry from the official site.</b> Type the dApp's address yourself before you try again."
      ]
    },
    {
      "h": "What Phantom cannot see",
      "p": [
        "The scanner sees the transaction you are about to sign, not your history and not the contract's future behaviour. A warning that does not appear is not a guarantee: a malicious site can show a harmless transaction first and a harmful one later, or ask for several signatures in a row. The warning is one layer; reading the instruction list yourself is the other."
      ],
      "warn": "Never dismiss a risk warning to 'get the airdrop' or 'fix the error'. If a site tells you to ignore Phantom's warning or sends you a 'trusted' RPC or wallet to bypass it, it is almost certainly a drainer."
    }
  ],
  "faq": [
    {
      "q": "Is a Phantom risk warning always a scam?",
      "a": "No. A new but legitimate program or a complex swap can trigger it. Check whether you reached the real site and whether the instructions match the action you started before deciding it is safe."
    },
    {
      "q": "Can I disable Phantom's transaction warnings?",
      "a": "The setting and its name change between versions, but you should not turn it off. The warning is one of the few moments when the wallet stops you before a signature; keep it on and read the details instead."
    },
    {
      "q": "Why did a warning appear on a site I used before?",
      "a": "A new version of the dApp may use a different program, or the domain or program may have appeared on a blocklist after a known exploit. Verify the domain and the program ID on an explorer."
    },
    {
      "q": "I already approved a transaction after a warning — what now?",
      "a": "Move any remaining funds to a fresh wallet, revoke token approvals and close any sessions from the dApp. If you signed an authority change or a seed entry, abandon the address completely."
    }
  ],
  "links": [
    { "h": "/qa/crypto-rabby-wallet-simulation-mismatch.html", "t": "Rabby simulation mismatch", "d": "Why a wallet simulation can differ from what happens on chain." },
    { "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", "t": "setApprovalForAll drainer", "d": "How an NFT approval drains a wallet and how to revoke it." },
    { "h": "/qa/crypto-wallet-phantom-simulate-instructions-read.html", "t": "Read Phantom instructions", "d": "How to read a Solana transaction's instruction list before signing." }
  ]
},
{
  "slug": "crypto-wallet-metamask-security-alert-blockaid",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "MetaMask · Security",
  "question": "Why does MetaMask show a security alert or mark a transaction as malicious?",
  "shortQ": "MetaMask runs transaction and signature checks through its security partners, mainly Blockaid, against known malicious contracts, drainer addresses and phishing domains; an alert can be a true hit or a false positive on a brand-new contract, so never approve blindly — open the details, verify the site and the contract yourself, and if the request appeared without your click, reject it",
  "title": "MetaMask Security Alerts and Malicious Warnings: Why | AutoCat",
  "desc": "MetaMask's security alerts come from transaction scanning against known drainer and phishing lists; treat them as a stop sign and verify details.",
  "keywords": "metamask security alert, metamask malicious transaction warning, blockaid metamask, metamask flagged transaction, metamask threat warning, metamask scam detection",
  "lede": "MetaMask added automatic security alerts in partnership with Blockaid and other security providers. Before you confirm a transaction or a signature, the wallet sends the request details to a scanner and compares them with lists of known malicious contracts, drainer infrastructure and phishing sites. When something matches, a red or yellow alert appears in the confirmation screen. It is a signal, not an oracle, and knowing how it is produced helps you decide whether to trust it.",
  "short": [
    { "b": "It scans the request, not your intent.", "t": "The alert is based on the transaction data and the site against threat lists, so it can flag a legitimate new contract or miss a custom attack." },
    { "b": "Red alerts should stop you.", "t": "A 'malicious' or 'deceptive' result means the scanner matched known drainer or phishing patterns; reject and check the site you came from." },
    { "b": "Yellow warnings need reading.", "t": "A softer alert may mean a new contract or an unusual approval; open the details and verify the contract address before approving." }
  ],
  "blocks": [
    {
      "h": "How the alert is produced",
      "p": [
        "When a dApp asks MetaMask to sign or send, the wallet forwards a description of the request — the target contract, the function, the accounts and the value — to its security backend. The backend simulates the request and matches the result and the contract against threat intelligence. If it sees a known drainer, a phishing domain or a transaction that would transfer assets to an attacker, MetaMask shows an alert in the confirmation window.",
        "The feature sits in MetaMask's Settings under Security & privacy. It can be turned off, and in some versions the user is asked whether to share the data. With it off, MetaMask shows no proactive warning about malicious transactions."
      ],
      "table": {
        "head": ["Alert you see", "What it usually means", "Best response"],
        "rows": [
          ["Malicious / Deceptive", "Scanner matched a known drainer or phishing pattern", "Reject; close the tab; verify the domain you used"],
          ["Warning / Review", "Unusual approval, new contract or risky function", "Open details and verify the contract before approving"],
          ["Benign / No alert", "Nothing matched — not a guarantee", "Still read the transaction details yourself"],
          ["Alert on a request you did not start", "Session or site is sending prompts", "Reject and disconnect the site"]
        ]
      }
    },
    {
      "h": "Why false positives happen",
      "p": [
        "A brand-new contract has no reputation yet, and a scanner may mark it as unknown or risky until it is seen in the wild. Swap routers that batch several calls, multichain bridges that use unverified new addresses, and games or airdrops with unusual claim contracts can all look suspicious by structure. That is a yellow warning, not proof of theft.",
        "False negatives happen too: a new drainer with no history can slip past the lists, and a sophisticated scam can show a clean transaction now and send a second prompt later. The alert reduces the chance of a mistake; it does not replace reading the signature screen."
      ],
      "ul": [
        "<b>Check the domain yourself.</b> Type the official website address instead of relying on the link that opened the prompt.",
        "<b>Compare the contract address.</b> Look it up on an explorer and check whether the official docs publish the same address.",
        "<b>Treat repeated prompts as hostile.</b> A site that keeps asking after you reject is trying to wear you down.",
        "<b>Never bypass an alert to get a reward.</b> Airdrop pages that ask you to ignore MetaMask's warning are bait."
      ]
    },
    {
      "h": "What to do after a real alert",
      "p": [
        "Reject the request, close the tab, and if you already signed something, revoke the approvals you granted and move remaining funds to a fresh account. Check your transaction history for transfers you did not make and look for new signed permits or allowances. Do not re-open the site from the same link; open the official site by typing its address."
      ],
      "note": "A security alert is not a reason to send your seed phrase to 'MetaMask support' to unlock the account. MetaMask support will never ask for the seed phrase or the private key."
    }
  ],
  "faq": [
    {
      "q": "What does it mean when MetaMask says a transaction is malicious?",
      "a": "MetaMask's scanner matched the request against threat intelligence for drainer contracts, phishing domains or suspicious asset transfers. Treat it as a strong signal to reject and verify the site, not as a guarantee that the site is always bad."
    },
    {
      "q": "Are MetaMask security alerts always right?",
      "a": "No. New or complex legitimate contracts can trigger warnings because they have no reputation yet, and a new drainer with no history can occasionally pass. Use the alert as a reason to slow down and read the details."
    },
    {
      "q": "How do I turn MetaMask security alerts on or off?",
      "a": "The alert feature is a toggle in MetaMask's Settings under Security & privacy, and some versions ask whether to share request data with the security provider. Leaving it on is recommended."
    },
    {
      "q": "I approved a transaction that had a warning — what should I do?",
      "a": "Revoke token approvals you granted, check your address on an explorer for unexpected transfers, and move remaining assets to a fresh wallet. If you signed a permit or typed data, treat the wallet as compromised."
    }
  ],
  "links": [
    { "h": "/qa/crypto-google-search-ad-fake-wallet-site.html", "t": "Fake wallet site from a search ad", "d": "How to spot a lookalike MetaMask or Ledger page from an ad." },
    { "h": "/qa/crypto-malicious-browser-extension-drain.html", "t": "Malicious browser extension drain", "d": "How an extension can drain a wallet and what to do after it happens." },
    { "h": "/qa/crypto-wallet-phantom-transaction-risky-warning.html", "t": "Phantom risky transaction warning", "d": "What Phantom's risk banner means and how to read the instructions." }
  ]
},
{
  "slug": "crypto-wallet-verified-token-badge-safe",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Token Safety",
  "question": "Does a verified badge or blue check on a token in my wallet mean it is safe?",
  "shortQ": "No. A verified badge usually means the token's mint or contract address appears on a list the wallet's data provider trusts — an official token list or registry — not that the token has value or that its contract is safe; anyone can create a token with the same name and ticker, and a lookalike can sit next to the real one in your wallet, so match the full contract or mint address",
  "title": "Verified Token Badge: Does a Blue Check Mean Safe? | AutoCat",
  "desc": "A verified badge links a token to a recognised list by its contract address; a copycat token can share the name and ticker, so check the full address.",
  "keywords": "verified token badge, blue check token wallet, phantom verified token, metamask verified token, fake token same ticker, check token contract address, token registry badge",
  "lede": "Wallets and explorers put small badges next to tokens — a check mark, a 'verified' label or an official logo. People read those as 'safe'. In practice a badge is an identity check: it says this contract address matches an entry on an allowlist such as a token list, a token registry or the wallet's own curated assets. It says nothing about price, liquidity or whether the contract can freeze your balance or take a fee.",
  "short": [
    { "b": "A badge ties an address to a list.", "t": "It means the contract or mint address is on a recognised allowlist, not that the project is honest or the token is valuable." },
    { "b": "Copycats reuse name and ticker.", "t": "Anyone can deploy a token called USDC or PEPE; only the contract or mint address separates the real one from a copy." },
    { "b": "Badges can appear on the wrong chain.", "t": "A token verified on one network says nothing about a token with the same name on another; check the chain as well." }
  ],
  "blocks": [
    {
      "h": "What verification actually covers",
      "p": [
        "On EVM chains, token lists such as the Uniswap or community lists map a chain ID and contract address to a name, symbol, decimals and logo. Wallets that subscribe to a list show a badge or logo for those addresses. On Solana, registries and wallet asset lists do the same for mint addresses. The check is about identity — is this the contract the list believes is the well-known token — not about contract behaviour.",
        "That matters because 'verified' tokens can still have freeze authority, mint authority, transfer taxes, or simply zero liquidity. A verified name gives a scammer a target to imitate, and wallets may show both the real and the fake token side by side."
      ],
      "table": {
        "head": ["What you see", "What it proves", "What it does not prove"],
        "rows": [
          ["Logo and name", "The metadata matches — anyone can set it", "Nothing"],
          ["Verified / blue check", "Address matches a recognised token list", "Liquidity, value or contract safety"],
          ["Token has a price", "A market or indexer quotes it", "That you can sell at that price"],
          ["Token appears in your wallet", "Someone sent it to your address", "That it is an airdrop worth claiming"]
        ]
      }
    },
    {
      "h": "How to check the address yourself",
      "p": [
        "Open the token in your wallet and copy its contract address or mint, then look it up on a block explorer and in the project's official documentation. The official site or docs should list the same address — copy it from the docs and compare character by character, not by name. For Solana, check the mint on Solscan and confirm decimals, supply and authorities. For EVM tokens, check the contract's verified source if available and the holder distribution.",
        "If a social media post or a chat gave you the address, do not trust it. Addresses circulate in fake posts; go to the official channel linked from the project's website."
      ],
      "ul": [
        "<b>Match the full address.</b> Ignore names, tickers and logos; they are metadata anyone can set.",
        "<b>Confirm the chain.</b> The same name on another network is a different token.",
        "<b>Check authorities.</b> On Solana, a live mint or freeze authority lets the team mint or freeze your tokens.",
        "<b>Look at liquidity.</b> A verified token with a thin pool can still collapse when you sell."
      ]
    },
    {
      "h": "Unsolicited tokens with badges",
      "p": [
        "Scammers sometimes send a token to thousands of wallets to get it in front of people. If a token you never bought appears in your wallet, an attractive balance or a badge does not make it real or safe to interact with. Do not swap, approve or visit a site named after it. Hide or ignore the token; if you want to clear the display, use the wallet's hide or spam feature rather than interacting with the contract."
      ],
      "warn": "A 'verified' badge on a token you received without asking, or on a token whose website asks you to connect and claim, is a scam signal. Never sign a transaction to claim a token you did not expect."
    }
  ],
  "faq": [
    {
      "q": "Is a verified token always legitimate?",
      "a": "No. The badge shows the contract address matches a curated list, which only protects identity. A verified token can still have freeze authority, low liquidity or a bad team."
    },
    {
      "q": "Why does the same token name show twice in my wallet?",
      "a": "Someone deployed a copycat contract with the same name and ticker. Compare the contract or mint address with the official one from the project's documentation and ignore the other."
    },
    {
      "q": "Can I trust the token list in my wallet?",
      "a": "Use it as a shortcut to identify well-known addresses, not as a safety rating. Anything involving money should be checked against the official address on an explorer."
    },
    {
      "q": "What should I do with an unknown token that appeared in my wallet?",
      "a": "Do not interact with it, swap it or visit a site named after it. Hide it in the wallet's token list and treat any 'claim' link as a scam."
    }
  ],
  "links": [
    { "h": "/qa/solana-token-metadata-missing-phantom-metaplex.html", "t": "Token shows Unknown in Phantom", "d": "Why metadata and logos go missing and how a token's identity is stored." },
    { "h": "/qa/crypto-dusting-attack-unknown-token-wallet.html", "t": "Dusting attack and unknown tokens", "d": "Whether an unexpected token in a wallet is dangerous." },
    { "h": "/qa/solana-usdc-usdt-official-mint-address.html", "t": "Official USDC and USDT mints on Solana", "d": "How to confirm the real mint address of a stablecoin." }
  ]
},
{
  "slug": "crypto-wallet-solana-revoke-approval-delegate",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Solana Wallet · Approvals",
  "question": "How do I revoke a token approval or delegate in a Solana wallet?",
  "shortQ": "Solana approvals are stored on the SPL token account as a delegate and a delegated amount: the Approve instruction names a delegate that may transfer up to that amount from the account, and you revoke it by approving an amount of 0 (spl-token revoke) or by closing the token account; wallets such as Solflare and Phantom show token approvals in their security settings where you can revoke each one",
  "title": "Revoke a Solana Token Approval or Delegate: How-To | AutoCat",
  "desc": "A Solana SPL approval is a delegate stored on the token account; revoke it by setting the delegated amount to zero or with spl-token revoke.",
  "keywords": "revoke solana token approval, solana delegate revoke, spl-token revoke, phantom revoke approval, solflare token approvals, solana approve instruction, revoke delegate solana",
  "lede": "Solana's token program has no ERC-20 allowance mapping keyed by owner and spender. Instead, an SPL token account has an optional delegate field and a delegated amount, set by the Approve instruction. Anyone who holds a delegation can move that amount out of the account until the owner revokes it. Revoking is a small transaction that sets the delegated amount back to zero.",
  "short": [
    { "b": "A delegate lives on the token account.", "t": "Approve sets a delegate address and an amount on one token account; the delegate can transfer up to that amount." },
    { "b": "Revoke by approving zero.", "t": "Approving an amount of 0, or running spl-token revoke on the account, clears the delegate." },
    { "b": "Check both wallets and dApps.", "t": "Old dApp approvals can survive; review the approvals screen in Solflare or Phantom and revoke what you do not recognise." }
  ],
  "blocks": [
    {
      "h": "How a Solana token approval is stored",
      "p": [
        "Each token you hold sits in its own token account. The account records an owner, a delegate (optional) and a delegated amount. When a dApp asks you to approve a token, the transaction sets the delegate to the dApp's vault or program and the amount to what you approved. The delegate can then move that amount of that token from your account until you change the delegation or close the account.",
        "There is no single 'approve all' contract as on EVM, so a revoke is per token account. A wallet's approval screen lists the accounts that have a delegate and offers a revoke button for each."
      ],
      "table": {
        "head": ["EVM concept", "Solana equivalent", "How to undo"],
        "rows": [
          ["ERC-20 approve / allowance", "Approve sets delegate and amount on a token account", "Approve amount 0 or spl-token revoke"],
          ["Revoke approval", "Clear the delegate on that token account", "Same transaction with 0 amount"],
          ["Transfer tokens", "Token program transfer from owner or delegate", "Reduce balance; no revoke needed for plain transfers"],
          ["Close token account", "CloseAccount returns the rent to the owner", "Cannot close while balance is non-zero; closes delegation too"]
        ]
      }
    },
    {
      "h": "Revoking from a wallet or the CLI",
      "p": [
        "In Solflare or Phantom open the approvals or connected-apps section of security settings. Each entry shows the token, the delegate and the amount; press revoke and confirm the small fee transaction. If the wallet's screen does not show the delegation, you can use the Solana CLI with your own keypair file to run the revoke on the token account, or an explorer that supports token-account delegation.",
        "Collect the token account address from your wallet's token list or an explorer first, and double-check that the account belongs to your wallet before signing. A revoke transaction is small and cheap, but it still needs a small SOL balance for the fee."
      ],
      "code": {
        "lines": [
          "# list token accounts for your wallet (owner = your address)",
          "spl-token accounts --owner <YOUR_WALLET_ADDRESS>",
          "",
          "# revoke the delegate on one token account",
          "spl-token revoke <TOKEN_ACCOUNT_ADDRESS>",
          "",
          "# or approve 0 explicitly (same effect)",
          "spl-token approve <TOKEN_ACCOUNT_ADDRESS> 0",
          "",
          "# check the result: delegate should be none, delegated amount 0",
          "spl-token account-info <TOKEN_ACCOUNT_ADDRESS>"
        ]
      }
    },
    {
      "h": "When a revoke does not seem to work",
      "p": [
        "If the approval still appears after a revoke, the transaction may not have confirmed or the wallet may be showing a cache. Check the token account on Solscan under the delegation field. A new transaction to the same dApp can set a fresh delegate, so revoking once does not block the dApp from asking again; it only removes the current permission.",
        "Closing an empty token account also removes its delegation and returns the rent SOL. If the account still holds tokens, you need to move or burn them first or leave the account open and revoke the delegate only."
      ],
      "warn": "A wallet drainer may ask you to approve a token to a program that looks like a DEX router. Revoke any delegation you do not recognise, and remember that a delegated amount applies to that one token account only."
    }
  ],
  "faq": [
    {
      "q": "Does revoking an approval cost SOL?",
      "a": "Yes, a small network fee and a tiny priority fee if the network is busy. The revoke transaction is one instruction, so it is one of the cheapest transactions you can send."
    },
    {
      "q": "Can a dApp still move my tokens after I revoke?",
      "a": "No, not under the revoked delegation. The delegate is cleared on the token account, so any further transfer from that account needs a new approval from you."
    },
    {
      "q": "Is a Solana token approval the same as an EVM allowance?",
      "a": "Conceptually yes, technically no. Solana stores the delegate on the token account and there is no shared allowance contract, so you revoke per token account rather than through a central approval manager."
    },
    {
      "q": "Why does my wallet show an approval I do not remember giving?",
      "a": "A past swap, stake or claim may have set a delegate, or a drainer site could have. Check the delegate address on an explorer; if you do not recognise it, revoke it immediately."
    }
  ],
  "links": [
    { "h": "/qa/solana-setauthority-drainer-signature-check.html", "t": "SetAuthority drainer signature", "d": "How a SetAuthority signature can empty a Solana wallet." },
    { "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html", "t": "Revoke unlimited token approvals", "d": "How EVM token approvals differ and how to revoke them." },
    { "h": "/qa/solana-spl-token-burn-close-account-rent.html", "t": "Burn a token and close the account", "d": "How closing a token account returns rent and removes its delegation." }
  ]
},
{
  "slug": "crypto-wallet-phantom-simulate-instructions-read",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Phantom · Simulation",
  "question": "How do I read the instructions in a Solana transaction before signing in Phantom?",
  "shortQ": "Phantom's confirmation sheet summarises a Solana transaction as expected balance changes and a list of instructions; open the details to see each program involved (System, SPL Token, Jupiter, an unknown program), the accounts it touches and the amounts, then compare that with what the site promised — if a 'claim' asks to approve a token account to an unknown program or close accounts, stop",
  "title": "Read Solana Transaction Instructions in Phantom Before Signing | AutoCat",
  "desc": "Phantom summarises a Solana transaction as balance changes and instructions; check the programs, accounts and amounts against what the site promised.",
  "keywords": "phantom transaction instructions, read solana transaction before signing, phantom simulation, phantom transaction preview, phantom details instruction, solana wallet simulate",
  "lede": "A Solana transaction is a list of instructions executed in order, possibly across several programs. Phantom turns that into a human summary with balance changes and, behind a details button, the individual instructions. Most drainer losses happen because the summary was skimmed or the details were never opened. Learning to read the instruction list takes a minute and makes the difference visible.",
  "short": [
    { "b": "The summary is a preview, not a contract.", "t": "Phantom estimates the balance change the transaction should cause; it is a simulation, so read the instructions too." },
    { "b": "Each instruction names a program.", "t": "System, SPL Token, Token-2022, Jupiter and others each have a fixed ID; an unknown program doing the work deserves a closer look." },
    { "b": "Watch for approvals and closes.", "t": "An instruction that sets a delegate on a token account or closes an account is not a plain swap, even if the site calls it a claim." }
  ],
  "blocks": [
    {
      "h": "The parts of the details view",
      "p": [
        "When Phantom asks you to confirm, the top section shows what the transaction is expected to do to your balances: 'You send' and 'You receive' or 'Your balance will decrease by'. Press Details or the arrow to see the instruction list. Each row names a program and a short description such as Transfer, Approve, CloseAccount or an unknown instruction with raw data.",
        "The instruction list is the ground truth. The summary is computed from a simulation the wallet runs; the program list is what will actually execute on chain. If the two tell different stories — a harmless-looking summary next to an Approve or SetAuthority instruction — believe the instruction list."
      ],
      "table": {
        "head": ["Instruction you see", "What it does", "When to worry"],
        "rows": [
          ["System Transfer", "Sends SOL from your account to another", "Check amount and destination match what you intended"],
          ["SPL Token Transfer", "Moves tokens from your token account", "Check the mint, amount and recipient"],
          ["Approve", "Sets a delegate and amount on your token account", "Worry if you did not expect a delegate"],
          ["CloseAccount", "Closes an empty token account and sends rent SOL", "Worry if accounts you still use would be closed"],
          ["SetAuthority", "Changes mint, freeze, owner or close authority", "Worry unless you are deliberately handing over control"],
          ["Unknown program instruction", "Runs whatever that program's code allows", "Verify the program ID before approving"]
        ]
      }
    },
    {
      "h": "A quick checklist while the sheet is open",
      "p": [
        "First, does the action match the site? If the site said 'claim airdrop' and the transaction contains an Approve to a program you do not recognise, reject. Second, who receives value? In a legitimate swap you trade one token for another with a known router; a transaction that sends your tokens to an account that is not the pool or the router is a red flag. Third, is there a signature that authorises spending? An Approve or a typed-data signature is the part that outlives the transaction."
      ],
      "ul": [
        "<b>Open Details before Confirm.</b> The default summary can omit details.",
        "<b>Match the program to the dApp.</b> A known DEX's program ID should appear; an unrelated program should not.",
        "<b>Read the amount and the destination.</b> Check the mint and the destination account, not just the token symbol.",
        "<b>Reject surprises.</b> If something appears that you did not ask for, close the tab and start from the official site."
      ]
    },
    {
      "h": "Why simulations can still mislead",
      "p": [
        "A simulation runs the transaction against the current chain state and is only an estimate. A pool's price can move before your transaction lands, a program can branch on inputs, and a malicious contract can behave differently when it sees a real transaction instead of a simulation. That is why the instruction list matters more than the 'expected' numbers: it tells you which programs and accounts your signature authorises, regardless of the price."
      ],
      "warn": "A transaction that shows 'You receive 0.00' or leaves the receive side blank while asking for an approval is not a swap. Reject it and check whether the site you are on is the one you meant to visit."
    }
  ],
  "faq": [
    {
      "q": "What does the 'balance change' preview in Phantom mean?",
      "a": "It is Phantom's simulation of what your token and SOL balances should be after the transaction. It is an estimate based on current state, so compare it with the instructions and with the deal the site promised."
    },
    {
      "q": "Why does Phantom show an instruction from an unknown program?",
      "a": "Phantom only names programs it recognises. A new protocol may use a program not in its list; look up the program ID on an explorer and compare it with the official documentation before trusting it."
    },
    {
      "q": "Is it safe to sign a transaction that has an Approve instruction?",
      "a": "Only when you expect it, such as a DEX swapper setting a delegate for a swap. Check the delegate address and the amount, and revoke any approval you do not recognise afterwards."
    },
    {
      "q": "Can a drainer hide its instructions in Phantom?",
      "a": "The wallet decodes the transaction it is asked to sign; a malicious site can lie in its own page but not change what Phantom shows. Losses often happen when users approve without opening the details."
    }
  ],
  "links": [
    { "h": "/qa/solana-setauthority-drainer-signature-check.html", "t": "SetAuthority drainer signature", "d": "How a single SetAuthority signature can empty a Solana wallet." },
    { "h": "/qa/crypto-wallet-phantom-transaction-risky-warning.html", "t": "Phantom risky transaction warning", "d": "What Phantom's risk banner means and when to stop." },
    { "h": "/qa/crypto-wallet-solana-revoke-approval-delegate.html", "t": "Revoke a Solana token delegate", "d": "How to clear a token approval you did not intend to give." }
  ]
},
{
  "slug": "crypto-wallet-solflare-import-derivation-option",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Solflare · Import",
  "question": "When importing a seed phrase into Solflare, which derivation option should I choose?",
  "shortQ": "Choose the derivation option that matches the wallet which created the seed, not the default out of habit: Solflare offers several schemes, including the Solflare derivation and the Phantom derivation (m/44'/501'/0'/0'), and the same 12 words produce a different Solana address under each — pick the one that reproduces the address you already use before moving any funds",
  "title": "Solflare Seed Import: Which Derivation Option to Pick | AutoCat",
  "desc": "Solflare asks which derivation scheme to use on import; pick the one matching the original wallet so the address you expect appears.",
  "keywords": "solflare import seed derivation path, solflare phantom derivation, solflare import wallet different address, solana derivation path solflare, m/44'/501'/0'/0', solflare restore seed phrase",
  "lede": "Solana's BIP-44 style path is not as standardized across wallets as Ethereum's. Phantom popularised m/44'/501'/0'/0' and other wallets adopted related schemes, so when you import a 12-word Solana phrase, the wallet has to guess which path to use. Solflare asks you to choose. Pick the wrong option and you get a valid but empty address rather than an error.",
  "short": [
    { "b": "The same words can give different Solana addresses.", "t": "Phantom's m/44'/501'/0'/0' and other wallets' paths are different branches, so the first address differs between them." },
    { "b": "Solflare lets you pick the path.", "t": "Its import dialog offers derivation options such as the Solflare and Phantom layouts; choose the one that produces the address you already hold." },
    { "b": "Check the address before moving funds.", "t": "After import, compare the first address letter by letter with the old wallet; only send funds when it matches." }
  ],
  "blocks": [
    {
      "h": "Why the derivation option matters",
      "p": [
        "A Solana wallet derives its keys from the BIP-39 seed with a hardened path. Phantom's default is m/44'/501'/0'/0'. Solflare supports that layout and its own, and other wallets use variants such as m/44'/501'/0'. All of them are valid: each produces a private key and an address, they are just different addresses. If your funds live on the Phantom layout and you import into Solflare with the Solflare layout selected, Solflare shows a new empty account.",
        "For a wallet that was created in Solflare originally, the same Solflare option restores it. For a wallet that came from Phantom, choose the Phantom derivation."
      ],
      "table": {
        "head": ["Where the wallet came from", "Derivation to choose", "Result"],
        "rows": [
          ["Phantom (normal seed wallet)", "Phantom / m/44'/501'/0'/0'", "Same address as Phantom account 1"],
          ["Solflare (original seed wallet)", "Solflare option", "Same address as the original Solflare wallet"],
          ["A hardware wallet on Ledger Live", "Ledger Live's Solana path", "Addresses in the Ledger Live account list"],
          ["Unknown origin", "Try options until the known address appears", "Match against the old wallet before sending"]
        ]
      }
    },
    {
      "h": "What to do after choosing",
      "p": [
        "After the import completes, look at the first account address. Compare it with the address shown in your old wallet, which you should have written down before removing or closing it. If the balance is missing, switch the import option or add another account in Solflare rather than sending anything.",
        "If you do not remember which layout the old wallet used, test each option in Solflare and watch for the address that already has your token balances. You can also import the same seed into Phantom to see its first address and compare that way."
      ],
      "ul": [
        "<b>Write the address down first.</b> Record the first address of the old wallet before wiping or uninstalling it.",
        "<b>Switch the option, not the seed.</b> A wrong address is a derivation choice, not a damaged phrase.",
        "<b>Do not add a seed phrase to a website.</b> Import only inside a wallet app you installed from its official source.",
        "<b>Check the first transaction.</b> After any restore, verify the address on an explorer before you send a large amount."
      ]
    },
    {
      "h": "A note on account 2 and beyond",
      "p": [
        "Derivation options decide the first address; additional accounts in Solflare reuse the same scheme at the next index. If account 1 appears but account 2 looks unfamiliar, check whether the original wallet used the same path for extra accounts, or whether it derived them with a different index layout. Solana wallets usually keep the path and increment the final hardened index."
      ],
      "note": "An empty account after import is not proof that the seed is wrong. Check the derivation choice and, if the wallet was a hardware wallet, the passphrase entered on the device."
    }
  ],
  "faq": [
    {
      "q": "Why does my Phantom seed show an empty wallet in Solflare?",
      "a": "You probably selected the Solflare derivation instead of the Phantom one. Re-import and pick the Phantom layout m/44'/501'/0'/0', then confirm the address matches Phantom's account 1."
    },
    {
      "q": "Which derivation should I pick for a wallet created in Solflare?",
      "a": "The Solflare option, because that is the layout the wallet used when the account was created. Confirm the first address matches the one you had before restoring."
    },
    {
      "q": "Can I import a Ledger Solana account into Solflare?",
      "a": "Yes, connect the Ledger rather than typing a seed phrase. Ledger Live uses its own Solana derivation, and Solflare can connect the device and show the same accounts."
    },
    {
      "q": "Does Solflare change my address if I pick another derivation later?",
      "a": "Your old address stays on chain and still holds its funds. Picking another option simply shows a different account; you can switch back to the original option or add both accounts."
    }
  ],
  "links": [
    { "h": "/qa/solana-seed-phrase-restores-different-address.html", "t": "Seed phrase restores a different address", "d": "Why the same words give another Solana address in another wallet." },
    { "h": "/qa/solana-solflare-burner-wallet-create.html", "t": "Solflare burner wallet", "d": "How to create and delete a Solflare burner wallet." },
    { "h": "/qa/solana-solflare-failed-to-fetch-rpc.html", "t": "Solflare zero balance or failed to fetch", "d": "When the RPC rather than the seed is why a Solflare balance is missing." }
  ]
},
{
  "slug": "crypto-wallet-backpack-multichain-accounts",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Backpack · Accounts",
  "question": "Why does Backpack show separate Ethereum and Solana accounts from one wallet?",
  "shortQ": "Backpack is multichain: one Secret Recovery Phrase derives an Ed25519 key for Solana at m/44'/501'/0'/0' and a secp256k1 key for Ethereum at m/44'/60'/0'/0/0, and it presents them as separate accounts — the two addresses are unrelated to each other and each chain's funds can only be reached with that chain's key, so restoring the phrase brings both back",
  "title": "Backpack Ethereum vs Solana Accounts From One Seed | AutoCat",
  "desc": "Backpack derives a separate Solana and Ethereum key pair from one recovery phrase and shows them as two accounts; the addresses are unrelated.",
  "keywords": "backpack wallet ethereum solana account, backpack multichain seed, backpack one wallet two addresses, backpack solana address different, backpack recovery phrase chains, m/44'/501' backpack",
  "lede": "Backpack manages Solana and Ethereum accounts in one app, derived from a single Secret Recovery Phrase. Opening it for the first time can be confusing because it shows two different addresses, one 0x address and one Solana address, and switching networks changes what you see. They share the same backup, but they are different keys on different curves.",
  "short": [
    { "b": "One phrase, two keys, two curves.", "t": "Backpack derives an Ed25519 key on Solana and a secp256k1 key on Ethereum from the same phrase along two different paths." },
    { "b": "The two addresses are unrelated.", "t": "Nothing links the 0x address to the Solana address except the backup they came from; a transaction on one chain cannot touch the other." },
    { "b": "Restoring the phrase restores both.", "t": "Because both keys come from the same seed, entering the phrase in a compatible wallet brings back both addresses at their standard paths." }
  ],
  "blocks": [
    {
      "h": "How one seed becomes two accounts",
      "p": [
        "The recovery phrase produces a 512-bit root seed. Backpack follows the usual chain paths for that seed: on Solana the path is hardened, m/44'/501'/0'/0', which yields an Ed25519 key and a Base58 address; on Ethereum the BIP-44 path is m/44'/60'/0'/0/0, yielding a secp256k1 key and a 0x address. Both are shown under the same wallet because the wallet controls both keys from one backup.",
        "The chains never mix keys. Signing a Solana transaction uses the Ed25519 key; signing an Ethereum transaction uses the secp256k1 key. A compromise of one chain's tooling does not expose the other's private key unless the seed phrase itself is exposed."
      ],
      "table": {
        "head": ["Backpack account", "Curve", "Path", "Address looks like"],
        "rows": [
          ["Solana account", "Ed25519", "m/44'/501'/0'/0'", "Base58, no 0x prefix"],
          ["Ethereum account", "secp256k1", "m/44'/60'/0'/0/0", "0x followed by 40 hex characters"],
          ["Additional accounts", "Same curves", "Next index or hardened index", "Each extra account has its own address"]
        ]
      }
    },
    {
      "h": "Common sources of confusion",
      "p": [
        "If you send ETH or an ERC-20 token to your Solana address, or SOL to your 0x address, the funds are not credited where you expect. Exchange withdrawals also ask which network you are using: choose Solana for the Solana account and Ethereum or an EVM network for the 0x account. The two addresses in Backpack are not interchangeable and look completely different.",
        "Some apps show only the account for the network you are on. If a back-up tool asks for one address, check which chain you are exporting for, and never paste a private key from one chain into a wallet expecting the other chain's key."
      ],
      "ul": [
        "<b>Match the address format to the chain.</b> 0x addresses are EVM; Base58 addresses are Solana.",
        "<b>Use the same network on both sides.</b> A deposit must arrive on the chain whose address you gave.",
        "<b>Check before exporting a private key.</b> A Solana key does not work as an Ethereum key, and a seed import elsewhere may use different paths.",
        "<b>Write the phrase once for the whole wallet.</b> The same phrase restores both accounts in a compatible wallet."
      ]
    },
    {
      "h": "Backing up and restoring a multichain wallet",
      "p": [
        "One Secret Recovery Phrase is the backup for both chains. Restoring it in Backpack, or in separate Solana and EVM wallets that follow the same standard paths, reproduces the accounts at index 0. If another wallet derives a different Solana path, the Solana address may differ; check which derivation the app uses before you conclude the funds are gone."
      ],
      "note": "A backup that lists only one chain's address still covers both keys as long as the words themselves are stored. Keep the phrase offline; anyone who reads it controls the Solana and Ethereum accounts at once."
    }
  ],
  "faq": [
    {
      "q": "Does Backpack use one seed phrase for Ethereum and Solana?",
      "a": "Yes. Backpack derives both accounts from the single Secret Recovery Phrase along their respective chain paths: Ed25519 on Solana and secp256k1 on Ethereum."
    },
    {
      "q": "Can I send SOL to my Backpack Ethereum address?",
      "a": "No. The Solana network does not use 0x addresses, and sending SOL to a different chain's format risks losing it. Use the Solana address shown when the Solana network is selected."
    },
    {
      "q": "If I import my Backpack seed into Phantom, will my ETH appear?",
      "a": "No. Phantom uses the phrase to derive Solana accounts. Ethereum funds need an EVM wallet importing the same phrase on the Ethereum path."
    },
    {
      "q": "Why is my Backpack Solana address different from another wallet's?",
      "a": "Another Solana wallet may use a different derivation scheme. The seed is the same; the path used to derive the key differs."
    }
  ],
  "links": [
    { "h": "/qa/solana-backpack-xft-session-error.html", "t": "Backpack XFT session error", "d": "Why Backpack shows a session error and how to reconnect." },
    { "h": "/qa/solana-backpack-mad-lads-staking.html", "t": "Backpack Mad Lads staking", "d": "Why staking or unstaking in Backpack may fail or rewards go missing." },
    { "h": "/qa/crypto-wallet-same-seed-solana-ethereum-wallet.html", "t": "Same seed for Solana and Ethereum", "d": "Whether one recovery phrase should back both chains." }
  ]
}
,
{
  "slug": "crypto-wallet-keplr-seed-multiple-cosmos-addresses",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Keplr · Derivation",
  "question": "Why does one seed phrase create several Cosmos addresses in Keplr?",
  "shortQ": "Keplr derives keys per Cosmos chain from one BIP-39 phrase: most Cosmos SDK chains use coin type 118 and share the same public key, differing only in the bech32 prefix (cosmos1, osmo1, juno1 …), while chains that use their own coin type or curve — Terra's 330 or Injective's Ethereum-style 60 — produce a genuinely different address from the same words",
  "title": "Keplr: Why One Seed Gives Several Cosmos Addresses | AutoCat",
  "desc": "Most Cosmos chains share coin type 118 and differ only in prefix, but chains with their own coin type or curve get a different address from one seed.",
  "keywords": "keplr multiple addresses one seed, cosmos address different per chain, bech32 prefix cosmos1 osmo1, terra coin type 330, injective coin type 60, keplr derivation path, cosmos 118",
  "lede": "The Cosmos ecosystem is a set of chains that use the same account model but different address prefixes. Keplr shows a separate address for each chain, which makes it look as if one seed phrase has created many unrelated wallets. In most cases the public key is the same and only the human-readable prefix changes; in a few chains the coin type or signing curve differs, and then the address really is a different key.",
  "short": [
    { "b": "Often the same key, different prefix.", "t": "Chains that use coin type 118 derive the same public key; bech32 prints it with cosmos1, osmo1 or juno1 depending on the chain." },
    { "b": "Some chains use another coin type.", "t": "Terra uses coin type 330 and Injective uses Ethereum-style coin type 60 with ethsecp256k1, so the same seed gives a different address there." },
    { "b": "One seed backs them all.", "t": "The same recovery phrase reconstructs every chain's account in Keplr; an address difference is a path or prefix difference, not a new wallet." }
  ],
  "blocks": [
    {
      "h": "Prefixes versus derivation",
      "p": [
        "A Cosmos SDK address is a bech32 encoding of a hash of a public key, and the prefix is the part before the '1'. Cosmos Hub uses 'cosmos', Osmosis 'osmo', Juno 'juno' and so on. When two chains share the derivation path m/44'/118'/0'/0/0 and the secp256k1 curve, the public key is identical and only the prefix changes, so the characters after the '1' look the same in both addresses.",
        "When a chain changes the coin type or uses a different curve, the derived key changes and the address body changes with it. Terra's historical coin type 330 is the common example, and Injective's Ethereum-compatible keys use coin type 60 with ethsecp256k1, so an Injective address (inj1…) does not share the same key as the cosmos1 address from the same seed."
      ],
      "table": {
        "head": ["Chain", "Coin type / curve", "Address prefix", "Same key as Cosmos Hub?"],
        "rows": [
          ["Cosmos Hub", "118 / secp256k1", "cosmos1", "Yes"],
          ["Osmosis", "118 / secp256k1", "osmo1", "Yes, prefix only"],
          ["Juno", "118 / secp256k1", "juno1", "Yes, prefix only"],
          ["Terra", "330 / secp256k1", "terra1", "No, different coin type"],
          ["Injective", "60 / ethsecp256k1", "inj1", "No, different path and curve"]
        ]
      }
    },
    {
      "h": "What this means when restoring a wallet",
      "p": [
        "If you import your 12 or 24 words into Keplr, each chain's account is derived automatically on the chain's own path. If a balance is missing on one chain, check that you are on the right network and that Keplr has added that chain, rather than assuming the seed changed. Some chains were added to Keplr with a legacy derivation; if an address differs from an old wallet, the app may offer an alternate path to switch to.",
        "Keep a note of which chains hold funds; the same phrase restores them, but on a new device the list of enabled chains may start small, so a missing chain is a settings question."
      ],
      "ul": [
        "<b>Switch the network in Keplr.</b> Each network shows its own prefixed address in the same wallet.",
        "<b>Do not use a cosmos1 address on Osmosis.</b> Exchanges and apps expect the chain's own prefix and will reject or fail to credit the wrong one.",
        "<b>Check the coin type before moving large amounts.</b> Terra and Injective addresses are different keys, so a wrong prefix is not a cosmetic issue.",
        "<b>Restore on a test device first.</b> If you are unsure which path a chain used, compare the address with your old wallet before sending."
      ]
    },
    {
      "h": "Sending between Cosmos chains",
      "p": [
        "An IBC transfer uses the recipient address in the destination chain's prefix. Keplr helps by converting the address when you pick the destination chain, but a manual copy must use the right prefix. Sending OSMO to a cosmos1 address instead of osmo1 is a common mistake; the token is usually recoverable through IBC or the chain's support, but it is avoidable by copying the address from the destination chain directly."
      ],
      "note": "An address that shares the characters after the prefix with another Cosmos chain is the same key and can be converted between prefixes by apps; an address with a different body is a different key from a different coin type or curve."
    }
  ],
  "faq": [
    {
      "q": "Why is my Osmosis address different from my Cosmos Hub address?",
      "a": "Both chains use coin type 118 and the same key, but bech32 prints the address with a different prefix: cosmos1 for Cosmos Hub and osmo1 for Osmosis. The key is the same."
    },
    {
      "q": "Does my Keplr seed phrase create a new wallet for each chain?",
      "a": "No. Keplr derives each chain's account from the same recovery phrase. Most chains share a key with a different prefix; a few use another coin type or curve and therefore a different key."
    },
    {
      "q": "Why is my Injective address so different?",
      "a": "Injective uses Ethereum-compatible keys (coin type 60 with ethsecp256k1) rather than the Cosmos default of coin type 118 with secp256k1, so the same seed derives a different key and a different address there."
    },
    {
      "q": "Can I use my cosmos1 address to receive OSMO?",
      "a": "Use the osmo1 address that Keplr shows on Osmosis. The cosmos1 form is the same key but the wrong prefix for Osmosis and may be rejected or need manual recovery."
    }
  ],
  "links": [
    { "h": "/qa/crypto-cosmos-ibc-timeout-refund.html", "t": "Cosmos IBC transfer stuck", "d": "What happens to a timed-out IBC transfer and whether it is refunded." },
    { "h": "/qa/crypto-cosmos-staking-unbonding-21-days.html", "t": "Cosmos 21-day unbonding", "d": "Why staked ATOM cannot be withdrawn for 21 days after unbonding." },
    { "h": "/qa/crypto-wallet-okx-import-derivation-path-choice.html", "t": "OKX Wallet derivation choice", "d": "How a different derivation path changes the address after import." }
  ]
},
{
  "slug": "crypto-wallet-okx-import-derivation-path-choice",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "OKX Wallet · Derivation",
  "question": "Which derivation path should I pick when importing a seed phrase into OKX Wallet?",
  "shortQ": "Pick the path that matches the wallet that first created the seed: OKX Wallet offers options such as the standard ETH path (m/44'/60'/0'/0/0, the MetaMask layout), Ledger Live-style layouts and other chains' paths, and the same words give a different first address under each — switch the option until the address matches your existing wallet before you send anything",
  "title": "OKX Wallet Import: Which Derivation Path to Pick | AutoCat",
  "desc": "OKX Wallet asks for a derivation path on seed import; pick the layout matching the wallet that created the seed so the expected address appears.",
  "keywords": "okx wallet import derivation path, okx wallet different address, okx wallet metamask path, okx wallet seed phrase import, okx wallet ledger live path, m/44'/60'/0'/0/0 okx",
  "lede": "OKX Wallet's seed import includes a derivation path selector, because the same twelve or twenty-four words can produce different Ethereum addresses depending on the path used. If you pick a layout other than the one your original wallet used, OKX opens a valid but empty account. The selector exists precisely so you can reproduce the existing wallet, not to change it.",
  "short": [
    { "b": "Match the original wallet's path.", "t": "MetaMask and most browser wallets use m/44'/60'/0'/0/0 for account 1; Ledger Live uses the account-component layout for later accounts." },
    { "b": "Wrong path means an empty address.", "t": "The phrase imports without error, but the address differs; switching the selector until the old address appears is the fix." },
    { "b": "One option per account index.", "t": "The standard path uses the last index for extra accounts, so selecting it reproduces account 1 and lets you add account 2 in the same way." }
  ],
  "blocks": [
    {
      "h": "The options you will see",
      "p": [
        "OKX Wallet's import dialog usually lists the standard EVM path (m/44'/60'/0'/0/0), sometimes labelled as ETH or MetaMask-style, along with options for Ledger Live and other chains. The wording changes between versions of the app; what stays constant is that each option corresponds to a path and to a different first address.",
        "For a wallet created in MetaMask, Rabby or most browser wallets, the standard m/44'/60'/0'/0/0 layout matches account 1. For a Ledger Live Ethereum account, pick the Ledger Live layout; for Solana, check the Solflare/Phantom derivation option instead."
      ],
      "table": {
        "head": ["Option (label varies)", "Path", "Matches"],
        "rows": [
          ["ETH / Standard / MetaMask style", "m/44'/60'/0'/0/0", "MetaMask, Rabby, most browser wallets, account 1"],
          ["Ledger Live ETH", "m/44'/60'/0'/0/0 for account 1, m/44'/60'/i'/0/0 for later", "Ledger Live Ethereum accounts"],
          ["Other coin paths", "m/44'/0'/…, m/44'/501'/… etc.", "Bitcoin, Solana and other chains"],
          ["Custom path", "Entered manually", "A wallet whose layout you know exactly"]
        ]
      }
    },
    {
      "h": "Checking the address after import",
      "p": [
        "Before you send anything, compare the first address in OKX Wallet with the address in your original wallet. If they differ, do not add funds or import private keys. Go back to the import screen and choose another derivation option; the same seed is valid for all of them, and only one will match the address that holds your assets.",
        "If you do not have the old wallet any more, check the addresses on a public explorer to see which one holds the balance. A path that shows an empty account on chain holds no funds, so the address with history is the right layout."
      ],
      "ul": [
        "<b>Write down the original address</b> before you uninstall or wipe the old wallet.",
        "<b>Try options one at a time</b> and compare the full address, not the first six characters.",
        "<b>Do not create a new wallet</b> to 'start fresh'; choose Import wallet.",
        "<b>Keep the phrase offline.</b> A seed import is a local operation inside the app; never use a website."
      ]
    },
    {
      "h": "When you want both addresses",
      "p": [
        "If you have funds on two different path layouts from the same seed, such as MetaMask accounts and unused Ledger Live accounts, you can import the seed twice under two different labels in some wallets, or manage one in OKX and the other in the wallet that owns that layout. Either way the seed is the same and your note should say which path goes with which address."
      ],
      "warn": "A site that tells you to 'import your phrase into OKX Wallet and select path X to claim' may be walking you into a drainer. Install the wallet from the official app store and type the seed only inside it."
    }
  ],
  "faq": [
    {
      "q": "Why does OKX Wallet show a different address from MetaMask with the same seed?",
      "a": "The derivation path selected during import was not MetaMask's m/44'/60'/0'/0/0 layout. Re-import and choose the standard ETH path so account 1 matches MetaMask."
    },
    {
      "q": "Is the derivation path the same for Solana in OKX Wallet?",
      "a": "No. Solana uses its own hardened path, usually m/44'/501'/0'/0' for Phantom-style wallets. Pick the Solana derivation option that reproduces your existing address."
    },
    {
      "q": "Which path reproduces a Ledger Live Ethereum account?",
      "a": "Ledger Live uses the account component for later accounts: account 1 is m/44'/60'/0'/0/0 and account 2 is m/44'/60'/1'/0/0. Choose the Ledger Live option or enter that path if OKX offers a custom field."
    },
    {
      "q": "Does picking another path lose my funds?",
      "a": "No. The funds remain at their original address on chain; you are only viewing a different derived address. Switch back to the right path or import the original wallet to spend them."
    }
  ],
  "links": [
    { "h": "/qa/crypto-okx-web3-wallet-swap-slippage.html", "t": "OKX Web3 wallet swap slippage", "d": "Why an OKX Wallet swap fails with slippage or a reverted error." },
    { "h": "/qa/crypto-wallet-bip44-account-index-path-different-address.html", "t": "Same seed, different account 2 address", "d": "How EVM wallets place the account number differently in the path." },
    { "h": "/qa/crypto-wallet-solflare-import-derivation-option.html", "t": "Solflare derivation option on import", "d": "How to pick the Solana path that matches your original wallet." }
  ]
},
{
  "slug": "crypto-wallet-xpub-watch-only-share-privacy",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Watch-Only",
  "question": "Can I share my Bitcoin xpub to watch a wallet without giving spending access?",
  "shortQ": "Yes. An extended public key (xpub, and its ypub/zpub variants for other script types) lets a watch-only wallet generate every receive and change address and see balances without holding any private key, so it cannot spend — but it exposes your whole account's address history to whoever holds it, so share it only with software you trust and never confuse it with a seed",
  "title": "Sharing a Bitcoin xpub for Watch-Only: Safety and Privacy | AutoCat",
  "desc": "An xpub lets a watch-only wallet follow every address without spending power, but anyone holding it can see your whole account history.",
  "keywords": "bitcoin xpub watch only, share xpub safe, xpub vs private key, ypub zpub difference, bitcoin descriptor watch-only, extended public key privacy, seed vs xpub",
  "lede": "In a hierarchical deterministic Bitcoin wallet, an extended public key is a parent public key that can derive every child public key and address in an account without any private key. That makes it ideal for a watch-only copy on a phone or a bookkeeping tool: the software sees balances and history, but it cannot sign. The trade-off is privacy, because the xpub reveals the entire set of addresses under it.",
  "short": [
    { "b": "An xpub cannot spend.", "t": "It derives public keys and addresses only. To move coins you need the private key or seed phrase held by the signing device." },
    { "b": "An xpub reveals every address.", "t": "Anyone holding it can generate all receive and change addresses and link them together, so your whole account history becomes visible." },
    { "b": "Match the script type.", "t": "xpub, ypub and zpub are the same kind of key encoded for legacy, wrapped or native SegWit addresses; the watch-only wallet must use the same script type." }
  ],
  "blocks": [
    {
      "h": "What an extended public key contains",
      "p": [
        "An xpub is a public key plus a chain code. With those two values a wallet can compute child public keys at any index along the path, and from each child key compute the address. That is how a watch-only wallet stays in sync: you hand it the xpub once and it generates the next unused receive address for you without asking the hardware wallet every time.",
        "Nothing in an xpub allows signing. A transaction needs a private key, and that key never travels with the xpub. When you want to spend, you build the transaction in the watch-only wallet, export a PSBT to the signing device that holds the seed, and broadcast the signed result."
      ],
      "table": {
        "head": ["Key / code", "What it is for", "Can spend?", "Privacy impact if shared"],
        "rows": [
          ["xpub", "Legacy P2PKH addresses (1…)", "No", "Full account address set"],
          ["ypub", "P2SH-wrapped SegWit addresses (3…)", "No", "Full account address set"],
          ["zpub", "Native SegWit bech32 addresses (bc1q…)", "No", "Full account address set"],
          ["Public address only", "A single receive address", "No", "Only that one address"],
          ["Seed phrase / private key", "Spending and full wallet recovery", "Yes", "Complete control of funds"]
        ]
      }
    },
    {
      "h": "Keeping the privacy exposure small",
      "p": [
        "Use an xpub from the account level you actually want to watch, not from the master key. A master xpub covers every account and every change chain, while an account-level xpub only exposes that account. If you give a watch-only tool an xpub, prefer one generated for a small spending account rather than the vault.",
        "Treat the xpub like a bank statement that you cannot close: once someone stores it, they can keep deriving addresses. Do not post it in a public forum or a public analytics tool. For a single payment, share one address, not the xpub."
      ],
      "ul": [
        "<b>Share an account-level xpub, not the master.</b> It limits what the recipient can see.",
        "<b>Never confuse xpub with a seed.</b> The seed phrase signs transactions; the xpub only watches.",
        "<b>Match the script type.</b> Importing a zpub into a legacy watch-only setup produces the wrong addresses.",
        "<b>Revoke by moving to a new account.</b> If an xpub leaks, a fresh seed or account with new addresses ends the exposure."
      ]
    },
    {
      "h": "Watch-only setup with a hardware wallet",
      "p": [
        "In the hardware wallet's companion app, export the account's xpub, zpub or descriptor. Import that into an open-source watch-only wallet such as Sparrow or Electrum on a computer or phone that has never held the seed. The watch-only wallet shows balances and can compose transactions; each spend produces a PSBT that you move to the hardware wallet to sign. This lets you monitor and spend from cold storage without exposing the seed to an online machine."
      ],
      "note": "A descriptor bundles the xpub with the derivation path and script type, so it is less error-prone than a bare xpub when restoring a watch-only wallet or a multisig."
    }
  ],
  "faq": [
    {
      "q": "Can someone steal my Bitcoin with my xpub?",
      "a": "No. An xpub contains only public keys and the chain code, which cannot sign transactions. It does reveal all addresses under it, which is a privacy risk if your balance and history matter."
    },
    {
      "q": "What is the difference between an xpub and a seed phrase?",
      "a": "A seed phrase generates all private keys and can spend and recover the wallet. An xpub is derived from the public part of the wallet and can only generate addresses and watch balances."
    },
    {
      "q": "Why does my watch-only wallet show the wrong addresses after import?",
      "a": "Most often the script type or path does not match: a zpub for native SegWit was imported where a legacy or wrapped SegWit layout was expected, or the derivation path differs. Compare the first address with the original wallet."
    },
    {
      "q": "Can I share my xpub with a portfolio tracker?",
      "a": "Yes, if you accept that the tracker can see every address and every balance under that xpub. Use an account-level xpub and prefer a local or self-hosted tracker over an online service."
    }
  ],
  "links": [
    { "h": "/qa/crypto-electrum-wallet-server-not-connected.html", "t": "Electrum not connected to a server", "d": "How a watch-only or normal Electrum wallet syncs with a server." },
    { "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html", "t": "Bitcoin insufficient funds despite balance", "d": "Why unconfirmed UTXOs can make a balance look smaller than it is." },
    { "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html", "t": "Bitcoin Core wallet not loaded", "d": "How to rescan or reindex when a Bitcoin Core wallet is missing." }
  ]
},
{
  "slug": "crypto-wallet-separate-browser-profile-isolation",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Security",
  "question": "Is a separate browser profile enough to isolate my hot wallet from risky sites?",
  "shortQ": "It helps but is not a real boundary: a separate Chrome or Brave profile has its own extensions, cookies and sessions, so a wallet extension installed only in the crypto profile is partly isolated from sites in another profile — but malware on the same computer, a keylogger, an extension installed in both profiles or a phishing popup can still reach it, so keep only small funds in a hot wallet and use a hardware wallet for savings",
  "title": "Separate Browser Profile for a Hot Wallet: Is It Enough? | AutoCat",
  "desc": "A separate browser profile separates extensions and sessions, but same-machine malware and phishing still reach a hot wallet; use hardware for savings.",
  "keywords": "separate browser profile crypto wallet, chrome profile wallet isolation, brave profile metamask, browser profile security, hot wallet isolation, malicious extension wallet",
  "lede": "It is common advice to keep one browser profile for everyday browsing and another for a crypto wallet extension, on the theory that a rogue site or extension in the first profile cannot touch the second. Profiles do separate extensions, cookies, storage and sessions, which removes one class of attack. They do not separate the operating system, the keyboard or the screen, and that is where the rest of the risk lives.",
  "short": [
    { "b": "Profiles separate extensions and sessions.", "t": "A wallet extension installed only in the crypto profile is not active in the everyday profile, so a random site there cannot call it." },
    { "b": "They do not separate the machine.", "t": "Malware, a keylogger or a clipboard stealer running as your user can reach every profile and the extension files themselves." },
    { "b": "Keep hot wallets small.", "t": "A browser wallet is a hot wallet whatever profile it sits in; use a hardware wallet for the balance you cannot afford to lose." }
  ],
  "blocks": [
    {
      "h": "What a separate profile actually isolates",
      "p": [
        "Each browser profile has its own extension set, cookies, local storage and open sessions. If you install a wallet extension only in the crypto profile and never browse unknown sites there, a malicious page in the everyday profile cannot see the wallet or ask it for signatures. A malicious extension in the everyday profile also cannot reach a wallet extension that is not installed there, because extensions live per profile.",
        "The isolation stops at the browser's edge. A program running on the same operating system can read files in both profiles, log keystrokes in both, and capture the screen in both. A phishing email that sends you to a fake site opened in the crypto profile is still a phishing page."
      ],
      "table": {
        "head": ["Risk", "Stopped by a separate profile?", "What actually helps"],
        "rows": [
          ["A random site calling your wallet", "Yes, if the wallet extension is not in that profile", "Keep the crypto profile for known sites only"],
          ["Malicious extension in the everyday profile", "Mostly, if not installed in the crypto profile", "Review extensions; install few"],
          ["Malware or keylogger on the PC", "No", "Hardware wallet; clean OS; do not type seeds on the PC"],
          ["Phishing page opened in crypto profile", "No", "Check the URL; never type a seed phrase"],
          ["Clipboard hijacker", "No", "Verify the full destination address on the device"]
        ]
      }
    },
    {
      "h": "How to make the most of it",
      "p": [
        "Create a dedicated profile with no other extensions, sign in only to sites you type yourself, and close it when you are done. Do not use password sync that carries the seed into the everyday profile. Keep the everyday profile free of crypto wallet extensions entirely, so an unknown site cannot even look for one. Update the browser so profile separation fixes stay in place.",
        "Even with this setup, treat the wallet as a hot wallet. The amount in it should be what you would accept losing if the computer were compromised today; move savings to a hardware wallet and leave only spending money in the browser."
      ],
      "ul": [
        "<b>One extension, one purpose.</b> The crypto profile should hold the wallet and nothing else.",
        "<b>Type URLs, do not click links.</b> Bookmarks to official dApps beat search results and chat links.",
        "<b>Lock the wallet when idle.</b> A locked extension still has files on disk; a passphrase and lock limit casual access.",
        "<b>Move savings to hardware.</b> A profile is convenience; a signer on another device is a boundary."
      ]
    },
    {
      "h": "When it is not enough",
      "p": [
        "If you install cracked software, browser extensions from outside the store, or share the computer with untrusted accounts, the profile boundary is weak. Malware that can read memory can wait for the wallet to unlock and take the key. That is the scenario in which only a hardware wallet — where the key never enters the computer — keeps the funds safe."
      ],
      "warn": "Do not import your hardware wallet seed or a large cold-wallet seed into a browser extension 'just to check the balance'. That moves the whole balance behind the browser's security model."
    }
  ],
  "faq": [
    {
      "q": "Does a separate Chrome profile stop a malicious browser extension?",
      "a": "Partly. Extensions are installed per profile, so an extension in the everyday profile cannot call a wallet extension that is only in the crypto profile. An extension installed in the crypto profile, or malware outside the browser, still reaches it."
    },
    {
      "q": "Is a separate browser profile as safe as a hardware wallet?",
      "a": "No. It is a convenience layer inside the same machine. A hardware wallet keeps the private key off the computer entirely, which protects against malware and keyloggers that a profile cannot."
    },
    {
      "q": "Should I use a separate computer for crypto?",
      "a": "A dedicated clean computer is stronger than a separate profile, because it removes shared downloads and everyday browsing. For savings, a hardware wallet is cheaper and usually stronger."
    },
    {
      "q": "Can a site in the everyday profile see my wallet extension?",
      "a": "A normal website cannot enumerate extensions installed in another profile, and if the wallet extension is not installed in that profile there is nothing to call. Keep wallet extensions out of the everyday profile."
    }
  ],
  "links": [
    { "h": "/qa/crypto-malicious-browser-extension-drain.html", "t": "Malicious browser extension drain", "d": "How an extension can drain a wallet and what to do after it happens." },
    { "h": "/qa/crypto-google-search-ad-fake-wallet-site.html", "t": "Fake wallet site from a search ad", "d": "How a lookalike site can catch you even in a clean profile." },
    { "h": "/qa/crypto-wallet-verified-token-badge-safe.html", "t": "Verified token badge", "d": "Why a token badge in the wallet is not proof that a site is safe." }
  ]
},
{
  "slug": "crypto-wallet-evm-address-same-all-chains",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Addresses",
  "question": "Is it safe to receive crypto on the same 0x address on Ethereum, BNB Chain and Base?",
  "shortQ": "Yes: an EVM address comes from one secp256k1 key and is valid on every EVM chain, so the same 0x address works on Ethereum, BNB Chain, Base, Arbitrum and the rest — what changes per chain is the balance, the nonce and the token contracts, and a token sent on the wrong chain will not appear where you expect even though the address looks identical",
  "title": "Same 0x Address on Every EVM Chain: Safe to Reuse? | AutoCat",
  "desc": "One EVM key gives the same 0x address on every EVM chain; balances, nonces and token contracts are per chain, so cross-chain mistakes still happen.",
  "keywords": "same address ethereum bnb base, evm same address all chains, 0x address multiple networks, evm address reuse, token on wrong chain, evm nonce per chain",
  "lede": "If you have ever moved ETH to Base or BNB Chain, you have noticed the address does not change: the same 0x string appears on every EVM network. That is by design. Ethereum addresses are derived from a secp256k1 public key with no chain component, so every chain that uses the EVM account model accepts the same address. The chain-specific parts are the balances, the nonce and the token contracts.",
  "short": [
    { "b": "One key, one address, every EVM chain.", "t": "The address is a hash of the public key and has no chain ID in it, so Ethereum, BNB Chain, Base and Arbitrum all use the same 0x address." },
    { "b": "Balances and nonces are per chain.", "t": "ETH on Ethereum and ETH on Base are recorded in different networks; a transaction nonce on one chain does not advance the nonce on another." },
    { "b": "Token contracts differ per chain.", "t": "USDC on Ethereum is a different contract from USDC on Base or BNB Chain, so sending the wrong network means the token is on a chain you did not intend." }
  ],
  "blocks": [
    {
      "h": "What is shared and what is not",
      "p": [
        "Across EVM chains, the address, the private key and the account's public key are the same. Everything stored in state — balance, nonce, token balances, approvals and contract storage — lives per chain. That is why an approval on Ethereum does not exist on Base, and why a nonce that is correct on one network can be 'too high' on another if the account has never transacted there.",
        "Token addresses are deployed separately on each chain, including stablecoins. Circle's USDC is one contract on Ethereum and another on Base; a bridge or native issuance keeps them pegged, but the contract addresses are different."
      ],
      "table": {
        "head": ["Item", "Same across EVM chains?", "Where it is stored"],
        "rows": [
          ["0x address", "Yes", "Derived from the same key"],
          ["Private key", "Yes", "In your wallet or hardware device"],
          ["Native balance", "No", "Each chain's own state"],
          ["Nonce", "No", "Each chain tracks its own transaction count"],
          ["Token contract address", "No", "Deployed separately on each chain"],
          ["Token approvals", "No", "Storage of each token contract on each chain"]
        ]
      }
    },
    {
      "h": "Where the identical address causes mistakes",
      "p": [
        "The address looks the same everywhere, so it is easy to send a token on the wrong network. An exchange withdrawal asks for a network even when the address is identical; choosing ERC-20 when you meant Base sends the token on Ethereum, where your Base wallet will not show it. Similarly, a token only issued on BNB Chain will never appear on Ethereum at that address because the contract does not exist there.",
        "The same address also means a token approval you gave on one chain can't be revoked by a tool connected to another. Check the network before you copy an address, and keep a note of which chains hold which assets."
      ],
      "ul": [
        "<b>Match the network on both sides.</b> The exchange network must match the wallet network, even though the address text is the same.",
        "<b>Add the chain to the wallet</b> to see balances that are already there; a missing network is not a missing deposit.",
        "<b>Check token contracts per chain.</b> A token name is not a contract address; confirm the contract on the explorer for that chain.",
        "<b>Revoke approvals on each chain.</b> A revoke on Ethereum does nothing for the same spender on Base."
      ]
    },
    {
      "h": "A note on account abstraction and smart accounts",
      "p": [
        "Smart-account wallets deploy a contract at a counterfactual address that is often also the same across chains when the factory and salt match. That address still has separate per-chain state. If you use a smart wallet on several chains, treat each chain's deployment and balance as its own."
      ],
      "note": "Reusing one 0x address across EVM chains is normal and safe; the mistake to avoid is assuming the network follows the address. Pick the network explicitly for every deposit."
    }
  ],
  "faq": [
    {
      "q": "Is my Ethereum address the same as my Base address?",
      "a": "Yes. Both use the same EVM key, so the address is identical. Your balances and transaction history are separate on each chain."
    },
    {
      "q": "Can I send a BNB Chain token to my Ethereum address?",
      "a": "The address exists on Ethereum, but the token's contract lives on BNB Chain. The token will appear only on BNB Chain; sending it on Ethereum to that address would need an Ethereum version of the token."
    },
    {
      "q": "Why is my nonce different on two EVM chains?",
      "a": "Each chain tracks the number of transactions the account has sent on that chain. An account that is active on Ethereum and new on Base has a high nonce on one and zero on the other."
    },
    {
      "q": "Do I need a different seed phrase for each EVM chain?",
      "a": "No. One EVM key gives the same address and works on every EVM chain. The chain choice happens at the transaction or withdrawal step."
    }
  ],
  "links": [
    { "h": "/qa/crypto-base-network-eth-not-showing.html", "t": "ETH on Base not showing", "d": "Why ETH sent on Base does not show up in a wallet set to Ethereum." },
    { "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html", "t": "Native USDC vs bridged USDC.e", "d": "Why the USDC address differs between native and bridged versions." },
    { "h": "/qa/crypto-wallet-approvals-across-multiple-chains.html", "t": "Approvals across EVM chains", "d": "How to find and revoke approvals separately on each network." }
  ]
},
{
  "slug": "crypto-wallet-walletconnect-v2-pairing-exposure",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · WalletConnect",
  "question": "What does a WalletConnect v2 pairing request expose to the dApp?",
  "shortQ": "A WalletConnect v2 pairing is a relay topic plus a session proposal in which the dApp names the chains, accounts and methods it wants; if you approve, the session shares your selected accounts and lets the site send signature and transaction requests to your wallet until it expires or you disconnect — it never shares your keys, and you can reject any proposal or revoke a session from the wallet",
  "title": "WalletConnect v2 Pairing: What a dApp Can See | AutoCat",
  "desc": "A WalletConnect pairing is a relay topic and a proposal listing chains, accounts and methods; approving shares accounts for requests, never keys.",
  "keywords": "walletconnect v2 pairing, walletconnect what does dapp see, walletconnect session proposal, walletconnect reject request, walletconnect revoke session, walletconnect relay topic",
  "lede": "WalletConnect links a desktop dApp to a wallet on a phone or another device through a relay server. Version 2 replaced the old single socket session with a pairing and a session proposal. People often ask what the site can see once the QR code is scanned. The answer is the accounts you choose to share and the methods the session allows — not your seed phrase or private key.",
  "short": [
    { "b": "The pairing is just a relay topic.", "t": "Scanning the QR code shares an encrypted pairing topic; no account or key is sent at that step." },
    { "b": "The proposal lists what the dApp wants.", "t": "The wallet shows the chains, accounts and methods requested; approving shares the accounts you choose for that session." },
    { "b": "You can revoke at any time.", "t": "Sessions live in the wallet's session list; deleting one ends the dApp's ability to send new requests." }
  ],
  "blocks": [
    {
      "h": "The steps of a connection",
      "p": [
        "The dApp creates a pairing URI and shows it as a QR code or deep link. Scanning it with the wallet establishes an encrypted channel through the WalletConnect relay using that pairing topic. The dApp then sends a session proposal: a list of namespaces by chain, each with the accounts and the JSON-RPC methods and events it wants. In WalletConnect v2 each namespace is called by CAIP chain IDs such as eip155:1 and solana:…, and the proposal can request several chains at once.",
        "The wallet shows you that proposal. You approve or reject; if you approve, the wallet sends its public accounts and the agreed method list back, and the session begins. From then on the dApp can send personal_sign, eth_signTypedData, eth_sendTransaction or Solana sign requests to the wallet, and each still produces a wallet prompt you must approve."
      ],
      "table": {
        "head": ["Stage", "What the dApp has", "What you should check"],
        "rows": [
          ["QR / pairing URI", "An encrypted relay topic only", "Open it from the official dApp; a link from chat can be a phishing dApp"],
          ["Session proposal", "Requested chains, accounts and methods", "Read the domain and the accounts; reject unexpected chains"],
          ["Approved session", "Your selected addresses and permission to request", "Disconnect when finished"],
          ["Session request (sign / tx)", "A prompt waiting for your approval", "Read the wallet prompt every time"],
          ["Session revoked", "No further requests accepted", "Confirm it left the session list"]
        ]
      }
    },
    {
      "h": "What the dApp does not get",
      "p": [
        "The dApp never receives the private key or seed phrase, and the relay cannot read the session content because it is encrypted end to end between the wallet and the dApp. The dApp can see your public addresses, read public balances and could correlate the accounts you connected with other activity on chain. That is a privacy exposure similar to connecting in a browser, not a key exposure.",
        "A proposal that asks for methods you do not need, or for chains you do not use, is a reason to reject or to deselect accounts in the wallet's approval screen. The wallet should show the dApp's name and domain; if the page asking to pair is not the site you intended, close it."
      ],
      "ul": [
        "<b>Reject unknown proposals.</b> If you did not start a connection, reject it; an unwanted prompt can come from a site you visited earlier.",
        "<b>Select accounts carefully.</b> In a multichain wallet, share only the account you want the dApp to see.",
        "<b>Check the domain.</b> WalletConnect's verification shows the dApp domain when it is verified; an unverified name is a warning sign.",
        "<b>Disconnect after use.</b> Remove the session in the wallet app; the dApp loses the ability to prompt you."
      ]
    },
    {
      "h": "WalletConnect and Solana",
      "p": [
        "Solana wallets support WalletConnect v2 as well, including the Solana namespace with signMessage, signTransaction and signAndSendTransaction methods. The session shares the Solana public key; a Solana sign request still needs approval in the wallet, and a dApp that asks for a signTransaction of something you did not intend is the moment to reject."
      ],
      "warn": "A QR code or link that says 'WalletConnect verification' on a page that is not the official wallet or dApp is a common phishing pattern. Pair only from the dApp you chose to use, and never enter a seed phrase to 'complete' a WalletConnect session."
    }
  ],
  "faq": [
    {
      "q": "Does WalletConnect give a website access to my funds?",
      "a": "No. A session lets the dApp request signatures and transactions for the accounts you share. Every request still needs your approval in the wallet, and the dApp never sees the private key."
    },
    {
      "q": "Can I use WalletConnect with several chains at once?",
      "a": "Yes. A v2 proposal can request several chains, and the wallet shows each one. Approve only the chains and accounts you actually want to use with that dApp."
    },
    {
      "q": "How do I disconnect a WalletConnect session?",
      "a": "Open the wallet's session or connected-apps list, find the dApp and delete the session. From then on the dApp's requests are rejected and it has to pair again."
    },
    {
      "q": "What happens if the relay server is down?",
      "a": "Requests stop arriving while the relay is unreachable; the session itself is stored in the wallet and the dApp. You can reconnect later or pair again if the session expired."
    }
  ],
  "links": [
    { "h": "/qa/solana-walletconnect-session-expired-qr.html", "t": "WalletConnect session expired QR", "d": "Why a WalletConnect session expires or a QR code fails to pair." },
    { "h": "/qa/crypto-wallet-connect-site-access-what-it-grants.html", "t": "What connecting a wallet shares", "d": "Why connecting a site does not give it access to your funds." },
    { "h": "/qa/crypto-wallet-phantom-transaction-risky-warning.html", "t": "Phantom risky transaction warning", "d": "What a wallet risk warning means when a dApp sends a request." }
  ]
},
{
  "slug": "crypto-wallet-smart-account-vs-eoa-recovery",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Smart Wallets",
  "question": "What is a smart account wallet, and what happens if I lose its signer?",
  "shortQ": "A smart account is a contract on chain — an ERC-4337 account or a factory-deployed proxy — that holds assets and defines its own rules such as passkeys, session keys, guardians and social recovery, instead of one private key like an EOA; if its signer is lost, recovery depends on those rules, so a smart wallet with a single device signer and no guardian can be as unrecoverable as a plain seed",
  "title": "Smart Account Wallet vs EOA: What If You Lose the Signer? | AutoCat",
  "desc": "Smart accounts hold funds in a contract with programmable signers and recovery; lose a single signer with no guardians and it may be unrecoverable.",
  "keywords": "smart account wallet vs eoa, erc 4337 smart wallet, lose smart wallet signer, smart account recovery, passkey wallet recover, account abstraction signer lost",
  "lede": "Most crypto wallets today are EOAs — an address controlled by one private key that signs every transaction. A smart account is the opposite arrangement: the address is a contract, and the contract has logic for who can sign, what they can do and how to recover. That flexibility is powerful, but it moves the recovery question from 'do I have the seed words' to 'what does this contract allow'.",
  "short": [
    { "b": "An EOA is one key; a smart account is code.", "t": "An EOA's address comes from a private key. A smart account is a contract that checks signatures or passkeys against rules stored in it." },
    { "b": "Recovery is a contract feature.", "t": "Guardians, passkeys or multiple signers only help if the account was set up with them; a single-signer smart account has no extra way back in." },
    { "b": "Upgrading a smart account is a transaction.", "t": "Changing its signer or logic requires a transaction approved under the current rules, so keep a backup signer set up from day one." }
  ],
  "blocks": [
    {
      "h": "How the two differ",
      "p": [
        "An externally owned account (EOA) is a public key hash with no code. Whoever holds the matching private key can sign anything from it. A smart account is a contract address with code such as a factory-deployed proxy; entry points, passkey verifiers or owner checks decide whether a requested transaction is valid. On Base, Coinbase's smart wallet and ERC-4337 accounts work this way, and on Solana a program-owned wallet or a Squads vault is a similar idea.",
        "That means the account can offer features an EOA cannot: gas sponsorship, batched transactions, session keys for a game, a passkey in the phone's secure enclave as the signer, or a recovery module that lets guardians replace a lost signer. It also means the rules are only as good as their setup."
      ],
      "table": {
        "head": ["Feature", "EOA (normal wallet)", "Smart account (contract wallet)"],
        "rows": [
          ["What controls it", "One private key", "Contract rules: owners, passkeys, modules"],
          ["Recovery if signer lost", "Seed phrase only", "Only if recovery or guardians were configured"],
          ["Gas", "Account pays with ETH/native token", "Can be sponsored or paid in another token"],
          ["Batching", "One transaction at a time", "Multiple actions in one user operation"],
          ["Third-party modules", "None", "Possible — and a new attack surface"]
        ]
      }
    },
    {
      "h": "What happens when you lose the signer",
      "p": [
        "If a smart account has one passkey or one owner key and that device is lost, the contract has no reason to accept another signature. Your recovery is whatever was configured: a second passkey, a recovery address added when the account was created, or a guardian module that can propose and confirm a new signer after a delay. Without those, the address is effectively locked.",
        "When a smart wallet is created with a social login, the provider often holds a second factor that can help recover the account. That is convenient, but it makes the provider part of the trust model: check what recovery is active and whether you can add your own guardian or backup signer."
      ],
      "ul": [
        "<b>Add a second signer early.</b> A backup passkey or hardware key on a different device means one loss is survivable.",
        "<b>Test recovery.</b> A recovery flow you have never tried might be broken when you need it.",
        "<b>Review modules.</b> Any installed module can move funds or change signers; remove ones you do not recognise.",
        "<b>Keep the recovery details offline.</b> A recovery address needs its own key backed up."
      ]
    },
    {
      "h": "Upgrading and switching signers",
      "p": [
        "Because the smart account is a contract, changing its owner, adding a passkey or upgrading its implementation is an on-chain transaction that the current signers must authorise. Do that while your main signer works, not after it is lost. If you plan to migrate from a smart wallet to a new one, move the assets to the new address deliberately rather than assuming an upgrade will move them for you."
      ],
      "note": "A smart account is only as decentralised as its signer set. The address seen on chain may be the same before and after a recovery, but who can sign changes are recorded in its events."
    }
  ],
  "faq": [
    {
      "q": "Is a smart account wallet safer than a normal wallet?",
      "a": "It can be, if you set up multiple signers, passkeys and a recovery module. In its default single-signer setup it has the same single point of failure as an EOA, plus any risk from its contract code and modules."
    },
    {
      "q": "Can I recover a smart wallet if I lose my phone?",
      "a": "Only through the recovery setup inside the account. If you added a backup passkey, hardware signer or guardian, you can replace the lost signer; without one, the contract will not accept a new signature."
    },
    {
      "q": "What is the difference between an EOA and a smart account for gas?",
      "a": "An EOA pays gas in the chain's native token. A smart account can be sponsored by a paymaster or pay in another token, depending on the implementation and the network."
    },
    {
      "q": "Are smart wallet addresses the same as my normal address?",
      "a": "No. The smart account address is a contract address created by a factory, even though it is a 0x address. It does not derive from a private key the way an EOA does."
    }
  ],
  "links": [
    { "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html", "t": "Coinbase smart wallet passkey", "d": "How a passkey-based smart wallet signs and why sign-in can fail." },
    { "h": "/qa/crypto-base-smart-wallet-gas-sponsorship.html", "t": "Base smart wallet gas sponsorship", "d": "Why gas sponsorship fails on a Base smart wallet." },
    { "h": "/qa/crypto-erc4337-aa21-didnt-pay-prefund.html", "t": "ERC-4337 AA21 didn't pay prefund", "d": "Why a smart-account user operation fails for missing prefund." }
  ]
},
{
  "slug": "crypto-wallet-approvals-across-multiple-chains",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Approvals",
  "question": "How do I find and revoke token approvals my address has on other EVM chains?",
  "shortQ": "Check each chain separately: approvals are stored inside each chain's token contracts, so an approval granted on Ethereum is invisible on BNB Chain or Base even though the 0x address is the same; a multichain revoke tool that scans many chains, an explorer's token-approval page, or calling approve(spender, 0) on that chain finds and clears them, and each revoke costs gas on its own chain",
  "title": "Find and Revoke Token Approvals Across EVM Chains | AutoCat",
  "desc": "Approvals live per chain, so an approval on Ethereum does not exist on Base; scan each chain and revoke with gas on that network.",
  "keywords": "revoke approvals multiple chains, token approvals bnb base arbitrum, multichain token approval checker, revoke allowance each network, approve zero per chain, same address different chains approvals",
  "lede": "Because an EVM address is identical on every EVM chain, it is easy to assume an approval also exists everywhere. It does not. An allowance is a number stored in one token contract on one network. The same 0x address on Base has its own set of contracts and its own allowances, and cleaning up Ethereum does not touch them.",
  "short": [
    { "b": "Approvals are per chain.", "t": "Each token contract keeps its allowance table in its own network's state; revoking on Ethereum has no effect on Base or BNB Chain." },
    { "b": "Scan every chain you used.", "t": "A multichain revoke tool connects the same address and queries many chains; add chains you actually used, and check the tool's list of supported networks." },
    { "b": "Each revoke is a transaction.", "t": "Clearing an approval needs gas in the native token of that chain, so you need a small balance on every chain you clean." }
  ],
  "blocks": [
    {
      "h": "Where approvals hide on each chain",
      "p": [
        "Every ERC-20 contract has an allowance mapping keyed by owner and spender. A DEX, bridge, staking contract or scam site can hold an allowance from your address on each chain separately. An explorer's token-approvals page or a revoke service reads the chain you select, lists the token contracts where your address has a non-zero allowance and lets you set it to zero.",
        "Some tools scan many chains at once by querying several RPCs for the same address, which is the convenient way to get an overview. The revoke itself is still one transaction per token on the chain where the approval exists."
      ],
      "table": {
        "head": ["Network", "What you need", "What to check"],
        "rows": [
          ["Ethereum", "ETH for gas", "USDC, USDT, staked tokens, old DEX routers"],
          ["BNB Chain", "BNB for gas", "PancakeSwap-era approvals"],
          ["Base / Arbitrum / Optimism", "ETH on that chain", "Bridge and new DEX approvals"],
          ["Polygon", "POL for gas", "Old unlimited approvals are common"],
          ["Solana", "SOL for fees", "SPL token delegates (a different mechanism)"]
        ]
      }
    },
    {
      "h": "A practical cleanup routine",
      "p": [
        "Start with the chains that hold the most funds. Use a revoke tool or explorer approvals page that you trust, connect the address, and review each non-zero allowance. Revoke unlimited or unknown spenders first and keep allowances that are part of a protocol you still use. If you do not have gas on a chain, you can revoke later when you next bridge a little native token there; an unapproved spender cannot use the allowance until then.",
        "Do not confuse disconnecting a dApp session with revoking an approval. They are separate actions; both are worth doing after you finish with a site."
      ],
      "ul": [
        "<b>Check the spender address.</b> A contract name can be spoofed; compare the address with the protocol's docs.",
        "<b>Revoke unlimited approvals first.</b> An exact-amount approval expires when spent; unlimited lasts until revoked.",
        "<b>Use a hardware wallet on mainnet.</b> Signing a revoke on Ethereum with a hardware device is safer than a hot key.",
        "<b>Watch out for copycat revoke sites.</b> Type the official URL of the tool you choose; fake revoke pages are a known phishing pattern."
      ]
    },
    {
      "h": "If you do not recognise an approval",
      "p": [
        "An unknown spender with a large allowance may be a leftover from a DEX that upgraded its router, or it may be from a drainer you approved. Check the token and the spender on the explorer; if the spender is not a contract you recognise from a protocol you used, revoke it and move the remaining balance to a fresh address as a precaution."
      ],
      "warn": "A revoke transaction still needs your signature. A site that offers to 'scan and automatically revoke every chain' by asking for your seed phrase or private key is a drainer; a legitimate revoke tool only connects the wallet and asks you to approve a transaction."
    }
  ],
  "faq": [
    {
      "q": "If I revoke an approval on Ethereum, is my address safe on Base?",
      "a": "Not automatically. Allowances on Base are stored in Base contracts, so you need to check and revoke them on Base separately. The address being the same does not share the state."
    },
    {
      "q": "Why do revoke tools show a cost for each approval?",
      "a": "Each revoke is an on-chain transaction that sets an allowance to zero, which costs gas on that network. A tool estimating high gas may simply reflect the current base fee."
    },
    {
      "q": "Do I need to revoke approvals on every chain if the spender looks legitimate?",
      "a": "You do not have to, but review them. Any spender with an unlimited allowance is a risk if the protocol or its frontend is later compromised. Revoke what you do not need."
    },
    {
      "q": "Can a single transaction revoke approvals on several chains?",
      "a": "No. Each chain has its own execution; some tools bundle the prompts, but you still sign one transaction per chain, and each pays that chain's gas."
    }
  ],
  "links": [
    { "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html", "t": "Revoke unlimited token approvals", "d": "How to find and revoke ERC-20 allowances on one chain." },
    { "h": "/qa/crypto-revoke-cash-gas-estimation-high.html", "t": "Revoke.cash high gas estimate", "d": "Why a revoke transaction may show a high gas estimate or fail." },
    { "h": "/qa/crypto-ethereum-usdt-approve-zero-first.html", "t": "USDT approve zero first", "d": "Why USDT on Ethereum needs resetting the allowance to zero first." }
  ]
},
{
  "slug": "crypto-wallet-seed-phrase-steel-plate-split-backup",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Backup",
  "question": "Is a steel plate or split seed backup safer than paper, and how does a split work?",
  "shortQ": "A steel plate survives fire, water and wear that paper does not, though it still fails if someone finds and photographs it; a split backup — writing shares with Shamir's Secret Sharing or SLIP-39, or storing pieces in separate places — limits loss from one fire or one theft, but any scheme that needs two of three shares is also a new way to lock yourself out if a share is lost or mistyped",
  "title": "Steel Plate and Split Seed Backups: Are They Safer? | AutoCat",
  "desc": "Steel resists fire and water but not discovery; splitting a seed across shares resists one loss but adds a new risk of losing a share or the whole scheme.",
  "keywords": "steel seed phrase backup, seed phrase metal plate, split seed backup, shamir secret sharing seed, slip39 seed backup, seed phrase fireproof, 2 of 3 seed backup",
  "lede": "Paper burns, water ruins it and ink fades. People who worry about fire or flooding move their seed phrase to stamped steel, and people who worry about one location being found or lost split it into shares. Both upgrade a failure mode while adding another. The right question is which risks you actually face and whether you can restore your own backup afterwards.",
  "short": [
    { "b": "Steel covers fire and flood, not theft.", "t": "A stamped metal plate survives temperatures and water that destroy paper, but it does not hide the words from anyone who finds it." },
    { "b": "Splitting covers losing one location.", "t": "With Shamir or SLIP-39 shares, any threshold of shares reconstructs the seed, so one lost or stolen share does not matter." },
    { "b": "A split adds a new failure mode.", "t": "If you lose too many shares, forget the scheme or mistype a share, the funds are as lost as if the paper burned." }
  ],
  "blocks": [
    {
      "h": "Paper, steel and split shares compared",
      "p": [
        "Paper is cheap, easy to write exactly and easy to hide, but it fails in fire, flood and over time. A steel plate is stamped or carved and survives those disasters, which is why long-term holders like it; it is heavy, harder to fix a mistake on, and must still be hidden. A split backup turns the seed into shares, typically with Shamir's Secret Sharing; each share is useless alone and the threshold set (for example 2 of 3) reconstructs the seed.",
        "Split backups can be a manual scheme where you write 12 words on one card and the other 12 on another, but that only gives a two-of-two at best and is easier to get wrong. The standard tools implement Shamir over the entropy of the seed and produce a set of share words or SLIP-39 mnemonics."
      ],
      "table": {
        "head": ["Backup method", "Survives fire / flood", "Survives losing one copy", "New risk"],
        "rows": [
          ["Paper, one copy", "No", "No", "Lost or damaged paper"],
          ["Steel plate, one copy", "Yes", "No", "Found and read by someone"],
          ["Two paper copies in two places", "Partly (one survives)", "Yes", "Lowest effort, but either copy serves alone"],
          ["Shamir / SLIP-39 2-of-3", "Yes, if stored well", "Yes", "Need two shares and the right scheme to restore"],
          ["Passphrase plus seed stored apart", "Depends on storage", "Depends", "Need both seed and passphrase"]
        ]
      }
    },
    {
      "h": "How a split works and what can go wrong",
      "p": [
        "With Shamir's Secret Sharing, the seed entropy is split into a mathematical set of shares and you choose a threshold. Any threshold number of valid shares reconstructs the seed; fewer reveal nothing. The shares are meaningless on their own, so you can give one to a trusted relative, keep one at home and put one in a bank box without any single holder having access.",
        "The risks are real. If you lose more shares than the threshold allows, the seed is gone. If the scheme is not recorded, whoever inherits the shares may not know which shares belong together or whether they were SLIP-39 or raw Shamir. A mistyped share word cannot be detected until you try to restore. Test a reconstruction on a spare device before you rely on a split for real funds."
      ],
      "ul": [
        "<b>Label the scheme, not the words.</b> Record the threshold, the share index and the tool used, without writing the seed.",
        "<b>Store shares in separate places.</b> One fire or theft should not reach the threshold.",
        "<b>Do a trial restore.</b> Reconstruct the seed once on an offline device to prove the scheme and your notes work.",
        "<b>Never trust a premade split kit.</b> A vendor that sells a pre-stamped backup could know the words; generate the shares yourself."
      ]
    },
    {
      "h": "What is still the simplest upgrade",
      "p": [
        "For most people, a seed phrase on a steel plate stored out of sight, plus a passphrase kept in a different location, already covers fire, flood and casual discovery. A split backup is worth the complexity when there are several places or several people to protect the backup from, not because splitting is inherently safer. Whatever you choose, the backup is only as good as your memory of where it is and how to use it."
      ],
      "warn": "A metal plate does not encrypt the words. Anyone who photographs or reads it has the seed. Hide it like cash, and never post a photo of your backup online or sell a spare plate that was ever stamped with your words."
    }
  ],
  "faq": [
    {
      "q": "Is a steel plate really better than paper?",
      "a": "For fire, flood and time, yes. For theft or discovery, no: steel is still readable. Most long-term setups use steel with a passphrase stored separately."
    },
    {
      "q": "Is splitting my seed phrase into two halves safe?",
      "a": "Simply writing half the words on each of two cards is not Shamir sharing — either half is easier to brute-force and you need both intact. Use a proper Shamir or SLIP-39 tool if you want a threshold scheme."
    },
    {
      "q": "How many shares should a split backup have?",
      "a": "A common choice is 2-of-3 or 3-of-5, balancing single-loss resistance against the chance of losing too many. Choose based on how many separate secure locations you actually have."
    },
    {
      "q": "Can I restore a Shamir split into a normal hardware wallet?",
      "a": "Not directly. SLIP-39 and Shamir share sets are restored by a tool or a hardware wallet that supports that format, then the recovered seed words can be used. Check compatibility before you commit to a scheme."
    }
  ],
  "links": [
    { "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", "t": "Why a recovery phrase is invalid", "d": "The checksum and the mistypes that stop a phrase importing." },
    { "h": "/qa/crypto-wallet-verify-seed-backup-second-device.html", "t": "Verify a seed backup safely", "d": "How to test a backup by restoring it on a second device." },
    { "h": "/qa/crypto-wallet-12-vs-24-word-seed-restore.html", "t": "12 vs 24-word seed phrases", "d": "How word count changes entropy and checksum." }
  ]
},
{
  "slug": "crypto-wallet-imported-wallet-zero-balance-right-address",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Troubleshooting",
  "question": "My imported wallet has the right address but shows zero balance — what should I check?",
  "shortQ": "If the address matches the explorer but the wallet shows zero, the wallet's view is the problem rather than the import: check that the right network is selected, that tokens are added or visible, that the RPC endpoint is healthy and synced, and whether the balance is a token the wallet hides — then look up the address on a public explorer, which is the ground truth",
  "title": "Imported Wallet Shows Zero Balance With the Right Address | AutoCat",
  "desc": "When the address is right and the balance is zero, check network selection, token visibility, RPC health and explorer data before re-importing.",
  "keywords": "imported wallet zero balance right address, wallet shows 0 balance but explorer shows, metamask wrong network balance, phantom balance not updating, wallet rpc not synced, hidden token balance",
  "lede": "You restored a wallet, the address is exactly the one you used before, and the balance reads zero. That is a strange type of relief and panic at once. If the address is really the same, the funds have not moved because the address is the same key. What differs is which network, node and token list the wallet is using to show you the balance.",
  "short": [
    { "b": "Check the selected network first.", "t": "A wallet set to Ethereum or Ethereum mainnet shows nothing for tokens that live on Base, BNB Chain or Solana; switch to the network that holds the asset." },
    { "b": "Check the node (RPC).", "t": "A slow, wrong or rate-limited RPC returns an empty or stale balance while the explorer still shows the funds; switch the endpoint and refresh." },
    { "b": "Check token visibility.", "t": "Native balances may show while ERC-20 or SPL tokens need to be added or unhidden; a hidden token still exists on chain." }
  ],
  "blocks": [
    {
      "h": "A checklist in order",
      "p": [
        "Open the address on a public explorer first. If the explorer shows the balance, the chain has the funds and the wallet display is wrong. If the explorer also shows zero, check that you have the right address (compare every character) and that you are looking at the right chain. Then go through the wallet itself from the network downward.",
        "Setting mistakes account for most cases: the wallet is on the wrong network, the token is an ERC-20 or SPL token that is hidden, the RPC endpoint is failing, or the imported wallet is a different account index than the one that held the funds."
      ],
      "table": {
        "head": ["Check", "Where to look", "What fixes it"],
        "rows": [
          ["Network selected", "Wallet network switcher", "Switch to the chain that holds the token"],
          ["Address characters", "Wallet address vs explorer", "Re-import the right seed or use the right account index"],
          ["RPC endpoint", "Wallet networks / settings", "Switch back to the default RPC or a known good endpoint"],
          ["Token visibility", "Wallet token list / manage tokens", "Add the token contract or unhide the token"],
          ["Cached view", "Refresh / restart the app", "Pull to refresh or clear the app cache"],
          ["Funds moved", "Explorer transaction history", "Check outgoing transactions you did not make"]
        ]
      }
    },
    {
      "h": "Network and token specifics",
      "p": [
        "The same 0x address exists on every EVM chain but the balances are per chain: ETH sent on Base does not show when the wallet is on Ethereum. On Solana, all SPL tokens sit in token accounts owned by the wallet, and a token the wallet does not know about is not displayed until it is added or the asset list refreshes. On EVM, tokens that are not on the wallet's list are hidden by default; you add them by contract address.",
        "Browser extension wallets sometimes fail to fetch balances from a public RPC after sleep or a rate limit. Switching to another RPC or toggling the network refreshes the view. On mobile, pull to refresh and make sure the app has network access."
      ],
      "ul": [
        "<b>Trust the explorer.</b> If it shows the balance at your address on that chain, the funds are there.",
        "<b>Switch the network.</b> A correct address on the wrong chain looks exactly like an empty wallet.",
        "<b>Add the token contract</b> from the project's official documentation, not from a search result.",
        "<b>Check for outgoing transactions.</b> If the explorer shows a transfer you did not make, the issue is not the import."
      ]
    },
    {
      "h": "If the explorer also shows zero",
      "p": [
        "Then either the address is not the one that held the funds, or the funds are on another network. Compare the address you restored with the old wallet's address note. If you only have a seed phrase and no address note, check other BIP-44 account indexes or a different derivation path — the wallet that held the funds may have used another index. On Solana, check another derivation scheme if the first address is empty."
      ],
      "note": "Before re-importing anything, write down the address the wallet shows now and compare it with the explorer. Re-importing the same phrase with the same path will only show the same empty address."
    }
  ],
  "faq": [
    {
      "q": "Why does MetaMask show zero when the explorer shows a balance?",
      "a": "MetaMask is probably on a different network than the asset, using an unhealthy RPC endpoint, or hiding the token. Check the network, switch the RPC to the default and add the token by contract address."
    },
    {
      "q": "Why does Phantom show zero balance for an imported Solana wallet?",
      "a": "Check the derivation path or account index, the Solana network and the RPC. Balances are read from the RPC, so a failing endpoint or a wrong derivation shows an empty wallet."
    },
    {
      "q": "I imported the right seed but the address is different — what then?",
      "a": "A different address on the same valid phrase is a derivation path or account index difference. Switch the path or add the account that matches the address you used before."
    },
    {
      "q": "Should I keep re-importing the seed until the balance shows?",
      "a": "No. Each re-import gives the same result if the path and network are the same. Check the explorer and the network setting first; repeated imports only risk a typo or exposing the phrase."
    }
  ],
  "links": [
    { "h": "/qa/solana-phantom-balance-not-updating.html", "t": "Phantom balance wrong or stale", "d": "Why Phantom can show a stale or zero balance and what to check." },
    { "h": "/qa/crypto-metamask-token-not-showing-import.html", "t": "Token not showing in MetaMask", "d": "How to add an ERC-20 token by contract address." },
    { "h": "/qa/crypto-base-network-eth-not-showing.html", "t": "ETH on Base not showing", "d": "Why a balance on Base is invisible while the wallet is on Ethereum." }
  ]
}
,
{
  "slug": "crypto-wallet-two-wallets-different-balance-same-address",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Troubleshooting",
  "question": "Why do two wallet apps show different balances for the same address?",
  "shortQ": "Both apps read the same on-chain balance through different RPC endpoints and token indexers, so they can disagree when one node is behind, one wallet hides a token, an indexer lags, a pending transaction is counted on one side only, or a staked or bridged balance is shown as the underlying token in one app and not the other — a block explorer is the tie-breaker",
  "title": "Two Wallets, Same Address, Different Balance: Why | AutoCat",
  "desc": "Different RPCs, token lists, indexers and pending-transaction handling make two wallets show different numbers for one address; an explorer settles it.",
  "keywords": "two wallets different balance same address, metamask phantom balance different, wallet balance wrong explorer right, rpc out of sync balance, stale balance wallet, token indexer lag",
  "lede": "If you import the same address into two wallets and the balances do not match, neither app is inventing numbers. Each one asks a different RPC server or indexer what the chain says and then formats the answer with its own token list. A lagging node, a hidden token or a pending transaction can make one wallet show less or more than the other, and the explorer is the record that neither can argue with.",
  "short": [
    { "b": "They read different nodes.", "t": "Each wallet uses its own RPC endpoint or indexer; a node that is behind or rate-limited can report an older balance." },
    { "b": "Token lists and hiding differ.", "t": "One wallet may show a staked, bridged or obscure token while the other hides it or has not added its contract yet." },
    { "b": "Pending transactions count on one side.", "t": "A wallet may subtract an outgoing pending transaction immediately while the other still shows the old balance until the block confirms." }
  ],
  "blocks": [
    {
      "h": "Common reasons the numbers differ",
      "p": [
        "A wallet's balance view has three parts: the network it queries, the block height behind it and the list of assets it displays. Differences between two apps usually come from one of those. A public RPC can lag a few blocks, a third-party indexer can take seconds to minutes to pick up a token transfer, and a wallet's own list decides whether a non-native token appears at all.",
        "Some wallets display staked or locked assets as part of the total, count only spendable balance, or show the value of an LP token instead of its underlying tokens. That is a display choice, not a discrepancy in the chain state."
      ],
      "table": {
        "head": ["Cause", "What you see", "How to settle it"],
        "rows": [
          ["RPC node behind", "One wallet is short on the last deposit", "Refresh after a block or switch RPC"],
          ["Indexer lag", "New token transfer missing in one app", "Check the explorer token transfers list"],
          ["Hidden token", "Same total for native coin, difference in tokens", "Add the token contract in the wallet"],
          ["Pending outgoing transaction", "One wallet already subtracted, other has not", "Wait for confirmation or check the explorer"],
          ["Display choice", "Staked or LP value shown differently", "Compare the underlying balances, not the headline number"]
        ]
      }
    },
    {
      "h": "How to compare without guessing",
      "p": [
        "Open the address on a public explorer and read the native balance and the token list there. That is what the chain holds. Compare it with each wallet's list token by token; the difference is usually one token or one pending transaction rather than the whole balance.",
        "If the explorer agrees with one wallet and not the other, the disagreeing wallet needs a refresh, an RPC switch or the missing token added. If the explorer agrees with neither, check that both wallets are on the same network — an address has a separate balance on every chain."
      ],
      "ul": [
        "<b>Use the explorer as ground truth.</b> A chain explorer reads the chain directly and is independent of your wallet's RPC.",
        "<b>Add missing tokens manually.</b> Get the contract or mint from the project's official documentation.",
        "<b>Wait for confirmations.</b> A pending transaction explains most temporary gaps.",
        "<b>Do not move funds until the two sources agree.</b> A mismatch is a reason to pause, not to send a test transaction."
      ]
    },
    {
      "h": "When the difference looks like theft",
      "p": [
        "If the explorer shows an outgoing transaction you did not make, the problem is not a stale balance: the wallet may be compromised or a token approval was used. Revoke approvals and move the remaining assets to a fresh wallet. If the explorer shows no unexpected transactions and the balance matches the chain, the discrepancy is only a display issue."
      ],
      "note": "A wallet that reads from a custom RPC can show arbitrary numbers. If the two wallets disagree and one uses a custom endpoint, switch it back to the default before you conclude anything."
    }
  ],
  "faq": [
    {
      "q": "Which wallet shows my real balance?",
      "a": "The block explorer is the reference. Any wallet that disagrees with it is showing a stale, hidden or differently formatted view; refresh or add the missing token."
    },
    {
      "q": "Why does the same Solana seed give different balances in two apps?",
      "a": "The apps may be using different RPC endpoints, different derivation paths or different token lists. Check the address on Solscan and compare the token list with each wallet."
    },
    {
      "q": "Can a pending transaction explain a lower balance?",
      "a": "Yes. A wallet may subtract a pending outgoing transaction immediately while the chain still shows the old balance. Wait for a confirmation and the numbers should agree."
    },
    {
      "q": "Why does one wallet show a bigger total for staking?",
      "a": "One app may include staked or locked assets in the headline total and the other only shows spendable balance. Compare the individual balances on the explorer."
    }
  ],
  "links": [
    { "h": "/qa/solana-phantom-balance-not-updating.html", "t": "Phantom balance wrong or stale", "d": "Why Phantom can show a stale or zero balance and what to check." },
    { "h": "/qa/crypto-metamask-token-not-showing-import.html", "t": "Token not showing in MetaMask", "d": "How to add an ERC-20 token by contract address." },
    { "h": "/qa/crypto-base-network-eth-not-showing.html", "t": "ETH on Base not showing", "d": "Why a balance on Base is invisible while the wallet is on Ethereum." }
  ]
},
{
  "slug": "crypto-wallet-hot-cold-split-how-much",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Practice",
  "question": "How much should I keep in a hot wallet versus a hardware wallet?",
  "shortQ": "There is no fixed formula, but the usual rule is to keep only what you would spend or be willing to lose in a browser or phone wallet and move the rest to a hardware wallet: hot wallets carry the always-online risks of browser extensions, malware and phishing, while a hardware wallet keeps the key off the computer, so the split should follow how much you use daily and how much you could not afford to lose",
  "title": "Hot Wallet vs Hardware Wallet: How Much to Keep Each | AutoCat",
  "desc": "Keep only spending money in a hot wallet and savings in a hardware wallet; the split follows daily use and how much you could not afford to lose.",
  "keywords": "hot wallet vs cold wallet how much, crypto hot wallet amount, hardware wallet savings split, how much to keep in metamask, cold storage percentage crypto, hot wallet spending limit",
  "lede": "A hot wallet is a wallet whose key sits on an internet-connected device: a browser extension, a phone app, a trading bot key. A cold or hardware wallet keeps the key on a separate device that only signs when you connect it. The first is convenient; the second is safer. Deciding how much goes where is a risk question, not a market question, and it has a simple practical answer.",
  "short": [
    { "b": "Hot wallet equals spending money.", "t": "Keep only an amount you would use in the coming days or weeks and could afford to lose if the browser or phone were compromised." },
    { "b": "Hardware wallet equals savings.", "t": "Anything you would not want to lose, or hold for months or years, belongs behind a hardware wallet and a backed-up seed phrase." },
    { "b": "Separate keys separate the risk.", "t": "A hot wallet should have its own seed phrase, not a branch of the hardware wallet's seed; one leak then stops at the hot balance." }
  ],
  "blocks": [
    {
      "h": "A simple tiered setup",
      "p": [
        "Treat your holdings in three tiers. A hot spending wallet on a phone or browser holds the equivalent of a few days of activity and no more. A hardware wallet holds the savings and long-term positions and is used only when you need to move something. A third tier — a separate hardware wallet or a passphrase-protected branch stored somewhere else — can hold the part you would never touch without extra planning.",
        "The exact amounts depend on your situation. The test is not a percentage: if this wallet were drained tomorrow, would the loss change your life? If yes, the money is in the wrong wallet."
      ],
      "table": {
        "head": ["Tier", "Where the key is", "Reasonable use", "What breaks it"],
        "rows": [
          ["Hot spending wallet", "Browser extension or phone", "Small daily balance, frequent swaps and claims", "Malicious extension, malware, phishing signature"],
          ["Main hardware wallet", "Hardware device with PIN", "Savings, long-term holdings, larger trades", "Lost seed backup, phishing seed entry"],
          ["Deep cold reserve", "Second hardware wallet or passphrase branch", "Money you will not touch for years", "Forgotten passphrase, lost backup"],
          ["Exchange account", "Exchange custody", "Trading balance you plan to withdraw", "Exchange failure, account takeover"]
        ]
      }
    },
    {
      "h": "Why the hot wallet should be a separate wallet",
      "p": [
        "It is tempting to import the hardware wallet's seed into a browser extension for convenience. That defeats the purpose: the seed is now on an internet-connected device and the whole balance is at the hot wallet's risk. Give the hot wallet its own fresh seed phrase and keep only what you need there. When the hot balance grows, sweep the excess to the hardware wallet.",
        "Exchanges are a middle case: they are convenient for trading, but they are custody, not storage. Keep only the balance you are actively trading and withdraw long-term holdings to a wallet you control."
      ],
      "ul": [
        "<b>Fresh seed for the hot wallet.</b> Never type the hardware seed into a browser or phone app.",
        "<b>Sweep regularly.</b> Move profits or unused balances to the hardware wallet before they build up.",
        "<b>Big transactions go through hardware.</b> Large swaps or transfers are worth the extra minute of connecting the device.",
        "<b>Back up the hardware seed properly.</b> A hardware wallet is only as safe as its recovery phrase."
      ]
    },
    {
      "h": "If you only have a hot wallet now",
      "p": [
        "Start by moving the amount that would hurt to lose into a hardware wallet. You do not have to move everything at once: a test transaction first, confirm the address on the device screen, then move the rest. If a hardware wallet is not possible yet, at least split spendable and savings into two separate seed phrases and keep the savings wallet's extension disabled or in a separate browser profile until you need it."
      ],
      "note": "There is no regulatory or technical threshold for 'hot' and 'cold'. The split is about what you can afford to lose and how much convenience you need that day."
    }
  ],
  "faq": [
    {
      "q": "What percentage of my crypto should be in cold storage?",
      "a": "A common rule of thumb is to keep nothing long term in a hot wallet: 100% of savings in a hardware wallet and only a small spending balance hot. Any fixed percentage is less useful than asking whether you could afford to lose the hot balance."
    },
    {
      "q": "How much can I safely keep in MetaMask?",
      "a": "Only what you would be comfortable losing the same day. MetaMask is a browser wallet whose key sits on an internet-connected device, so its risks are browser extensions, malware and phishing signatures."
    },
    {
      "q": "Do I need a separate seed phrase for my hot wallet?",
      "a": "Yes. Importing the hardware wallet's seed into a browser app puts the same key on an online device. A separate phrase means a hot-wallet compromise stops at the hot balance."
    },
    {
      "q": "Is a phone wallet safer than a browser extension?",
      "a": "A phone often has fewer extensions and a more locked-down OS, which can make it safer against web attacks, but it is still a hot wallet. Treat it as spending money and back it up with its own seed phrase."
    }
  ],
  "links": [
    { "h": "/qa/crypto-malicious-browser-extension-drain.html", "t": "Malicious browser extension drain", "d": "How an extension can drain a hot wallet and what to do after." },
    { "h": "/qa/crypto-wallet-separate-browser-profile-isolation.html", "t": "Separate browser profile for a hot wallet", "d": "What a separate profile isolates and what it does not." },
    { "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html", "t": "Coinbase smart wallet passkey", "d": "How a passkey-based smart wallet fits into the wallet landscape." }
  ]
},
{
  "slug": "crypto-wallet-uninstalled-app-recover-funds",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Recovery",
  "question": "I uninstalled my wallet app — can I still recover my crypto?",
  "shortQ": "Yes, if you have the recovery phrase or the private key: the funds live on the blockchain, not in the app, so installing a compatible wallet and restoring the phrase or key brings the address back; without the phrase a standard non-custodial wallet has no server-side recovery, while an exchange account or a social-login embedded wallet may be recoverable through its own account recovery",
  "title": "Uninstalled Your Wallet App? How Recovery Works | AutoCat",
  "desc": "Coins live on chain, not in the app; a deleted app is recoverable with the seed phrase or key, but a non-custodial wallet has no other way back.",
  "keywords": "uninstalled wallet app recover, deleted metamask can I get funds back, uninstalled phantom wallet, deleted wallet app recovery phrase, can I recover crypto without seed phrase, reinstall wallet app funds",
  "lede": "Uninstalling a wallet app feels final, but a non-custodial wallet is just a key viewer. The assets are entries on a public blockchain tied to an address, and the app held a copy of the key that controls that address. Deleting the app removes your copy; the chain copy is untouched. What you can do next depends entirely on whether you still have the backup.",
  "short": [
    { "b": "The app was not holding the coins.", "t": "Funds sit at your address on the blockchain. Reinstalling the app with the same seed phrase or private key shows the same address and funds." },
    { "b": "No seed phrase, no recovery.", "t": "A standard wallet has no server that can reset your access. Without the phrase or key, the address cannot be recovered by the vendor or by support." },
    { "b": "Exchange and social wallets differ.", "t": "An exchange account restores by login and identity checks; a wallet made with Google or Apple sign-in restores by the same sign-in." }
  ],
  "blocks": [
    {
      "h": "Recovering a non-custodial wallet",
      "p": [
        "Install the same wallet app or another compatible wallet from the official store. Choose Import or Restore wallet rather than Create new wallet. Enter your 12 or 24-word Secret Recovery Phrase in order (or import a private key for a single account). If the phrase is valid, the wallet derives the original addresses and the balances appear once it syncs with the network.",
        "If the address appears but the balance is zero, check the network and the derivation path before assuming the funds are gone. If you only remember the address and not the phrase, you can watch the address on an explorer but you cannot spend from it."
      ],
      "table": {
        "head": ["Wallet type", "Can you recover after uninstall?", "With what"],
        "rows": [
          ["Standard seed-phrase wallet", "Yes, if you have the phrase", "Secret Recovery Phrase or private key"],
          ["Hardware wallet companion app", "Yes, the device still holds the key", "The hardware device, no uninstall issue"],
          ["Exchange account app", "Yes", "Account login, passwords, 2FA, ID verification"],
          ["Social-login embedded wallet", "Usually", "Sign in with the same Google or Apple account"],
          ["Non-custodial wallet with no backup", "No", "No vendor recovery exists"]
        ]
      }
    },
    {
      "h": "Where the backup might be",
      "p": [
        "Check the places you actually wrote it down: a notebook, a safe, a metal plate, a password manager note, or the setup screen you photographed (if you did, treat that photo as leaked and move the funds to a fresh wallet). Browser extension wallets sometimes keep an encrypted vault in the browser profile; if you only removed the extension and still have the same browser profile, reinstalling with the same password may still work, but do not rely on it as a backup.",
        "If the seed phrase was stored only on the phone that lost the app, and you have wiped or replaced the phone, there is no hidden copy in the app store or on a server. The only route is the words themselves."
      ],
      "ul": [
        "<b>Search your notes for the backup.</b> Look for 12 or 24 words, not a password.",
        "<b>Do not type the phrase into a 'recovery' website.</b> Only inside a wallet app installed from its official source.",
        "<b>Treat a photographed backup as compromised.</b> Move funds to a fresh seed once you have access.",
        "<b>If the phrase is lost, watch the address.</b> You cannot spend from it, but you can see whether it still holds funds."
      ]
    },
    {
      "h": "If you never made a backup",
      "p": [
        "Be careful of anyone who offers to recover a wallet for a fee by 'brute-forcing' it. Unless you remember part of the phrase or the private key, a non-custodial wallet has no recovery mechanism, and most such offers are scams that ask for an upfront payment. If you remember part of the seed phrase you can check the checksum with an offline tool you trust, but never enter it on a website."
      ],
      "warn": "The wallet vendor will not ask for your seed phrase and cannot reset it. Any support chat that offers to restore an uninstalled wallet after you send the seed phrase is taking the funds."
    }
  ],
  "faq": [
    {
      "q": "I deleted MetaMask — is my crypto gone?",
      "a": "Not if you have the Secret Recovery Phrase. Reinstall MetaMask, choose Import, enter the phrase, and the same accounts return. Without the phrase, a non-custodial wallet cannot be recovered by anyone."
    },
    {
      "q": "Can I recover a wallet without the seed phrase?",
      "a": "Only if you have the private key of that account, or the wallet is an exchange or embedded wallet with its own account recovery. A standard non-custodial wallet with no backup is unrecoverable."
    },
    {
      "q": "Does uninstalling a wallet change my balances on chain?",
      "a": "No. The blockchain state does not change. The address still holds whatever it held; you simply need the key or phrase to spend it."
    },
    {
      "q": "My app kept the seed in the browser profile — is reinstalling enough?",
      "a": "Sometimes an extension keeps its encrypted vault in the browser profile, so reinstalling in the same profile with the same password can work. That is not a backup; keep the written phrase for anything you care about."
    }
  ],
  "links": [
    { "h": "/qa/solana-phantom-forgot-password-reset.html", "t": "Forgot Phantom password", "d": "How to reset the app password and restore with the seed phrase." },
    { "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html", "t": "Typed a seed phrase on a site", "d": "What to do right now if a phishing page saw your words." },
    { "h": "/qa/crypto-wallet-social-login-google-apple-recovery-phrase.html", "t": "Google or Apple login wallet recovery", "d": "Where the recovery phrase lives for embedded social-login wallets." }
  ]
},
{
  "slug": "crypto-wallet-address-book-whitelist-best-practice",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Practice",
  "question": "Should I use my wallet's address book to whitelist withdrawal addresses?",
  "shortQ": "Yes, as a defence against clipboard hijackers and address poisoning: saving and labelling the addresses you actually use means you pick the destination from a list of full addresses instead of pasting a string that malware can swap or a lookalike that someone inserted into your history; the address book itself must be backed up and protected, because a tampered saved address is worse than copying fresh",
  "title": "Wallet Address Book and Withdrawal Whitelists: Worth It? | AutoCat",
  "desc": "A saved address list prevents clipboard swaps and lookalike poisoning; verify what you save and back up the list, since a tampered entry is worse.",
  "keywords": "wallet address book whitelist, crypto withdrawal whitelist, saved address clipboard hijacker, address poisoning saved address, metamask address book, exchange address whitelist delay",
  "lede": "Two of the most common crypto mistakes involve addresses: copying one into a wallet that malware has changed, and sending to a lookalike address planted in your history. Both exploit the moment you copy or pick from recent transfers. An address book or whitelist does not remove the need to check, but it replaces a raw string with a saved, labelled entry you chose once while paying attention.",
  "short": [
    { "b": "Saved addresses beat copying every time.", "t": "A clipboard hijacker swaps a pasted address; picking a saved entry from the wallet's list never touches the clipboard." },
    { "b": "Lookalikes lose their power.", "t": "Address poisoning adds a similar address to your history; a labelled address book shows the real recipient with a name you chose." },
    { "b": "Protect the list like the keys.", "t": "A tampered saved address redirects every later payment, so verify each entry when you save it and back up the list." }
  ],
  "blocks": [
    {
      "h": "How the attacks work and what stops them",
      "p": [
        "A clipboard hijacker is malware that watches the clipboard for a crypto address and replaces it with the attacker's address, often after matching the first and last few characters. Address poisoning is a transaction from a lookalike address, often of zero value, designed to land in your transfer history so you pick it later from the recent list. Both target the same habit — copying or picking an address without checking the whole string.",
        "Saving your known addresses in the wallet's address book, or using exchange withdrawal whitelists, lets you select from a list you set up deliberately. Exchange whitelists add a delay after each new address is added, which gives an attacker time to be noticed before funds can leave."
      ],
      "table": {
        "head": ["Attack", "What it targets", "Address book helps?", "Extra precaution"],
        "rows": [
          ["Clipboard hijacker", "The copy-paste step", "Yes, saves the clipboard entirely", "Verify the address on a hardware screen"],
          ["Address poisoning", "Recent-transfers history", "Yes, saved entry is labelled", "Use a whitelist with delay"],
          ["Fake support link", "You pasting an attacker's address", "Partly, if you never use a new address from chat", "Never accept an address from support"],
          ["Trojan on the computer", "Saved bookmarks or files", "Not if it can edit the list", "Hardware wallet address screen is the final check"]
        ]
      }
    },
    {
      "h": "Setting it up safely",
      "p": [
        "When you save an address, take it from a source you trust — the recipient's own message read over a verified channel, or a prior on-chain transaction you initiated — and compare the full string including the middle characters. Give it a clear label with the chain, for example 'Mom ETH mainnet' or 'Treasury Solana'. Some wallets keep address books per chain; check that the saved address is on the right network.",
        "Back up the list: export it if the wallet allows, or write the important addresses on the same offline document as your recovery plan. An address book that exists only in one browser profile is lost with that profile."
      ],
      "ul": [
        "<b>Verify the middle characters.</b> Lookalikes match the ends; the middle is where they differ.",
        "<b>Label by chain and owner.</b> A saved address on the wrong chain is a different asset.",
        "<b>Add exchange whitelists with the delay.</b> The waiting period is a feature.",
        "<b>Review saved entries after any sync.</b> Cloud-synced address books can be changed by an attacker who gets into the account."
      ]
    },
    {
      "h": "When the address book can hurt",
      "p": [
        "If you save an address from a poisoned history entry or an unverified message, the list now repeats the mistake faster. If malware or a compromised browser sync edits a saved entry, every future payment goes there. The last line of defence is the hardware wallet screen or the full-address preview on the signing device: before a large transfer, read the destination on the device, not only on the computer."
      ],
      "note": "An address book is a habit, not a guarantee. It removes routine copy-paste risk; it does not remove the need to verify a new address before its first use."
    }
  ],
  "faq": [
    {
      "q": "Is an exchange withdrawal whitelist worth the delay?",
      "a": "For accounts holding more than spending money, yes. The delay after adding a new address gives you time to notice an unauthorised addition before an attacker can withdraw."
    },
    {
      "q": "Can address poisoning affect a saved address?",
      "a": "It targets your transaction history, not the saved entry. If you pick from the address book instead of the recent list, the plant is bypassed; the risk is if you edited the saved entry from a poisoned source."
    },
    {
      "q": "Why do I still need to check the address on the hardware wallet?",
      "a": "Malware on the computer can change what the wallet software shows and even edit a saved address. The hardware wallet screen displays the destination from the transaction itself, which the malware cannot change."
    },
    {
      "q": "Should I save addresses in a browser wallet that syncs across devices?",
      "a": "Syncing is convenient, but it also copies the list to the cloud and to every signed-in device. If you use sync, protect the account with strong authentication and review the saved list periodically."
    }
  ],
  "links": [
    { "h": "/qa/crypto-clipboard-hijacker-malware-address.html", "t": "Clipboard hijacker changed my address", "d": "Why a copied address can turn into an attacker's address." },
    { "h": "/qa/crypto-multisig-address-poisoning-zero-transfer.html", "t": "Address poisoning and multisig", "d": "How zero-value transfers plant lookalike addresses in history." },
    { "h": "/qa/crypto-bithumb-external-wallet-whitelist.html", "t": "Exchange external wallet whitelist", "d": "Why an exchange may hold withdrawals until a wallet is whitelisted." }
  ]
},
{
  "slug": "crypto-wallet-ens-name-expired-resolves-new-address",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Wallet · Names",
  "question": "What happens if I send crypto to an ENS name that has expired?",
  "shortQ": "After its registration lapses — ENS gives a grace period of about 90 days, then anyone can register the name — an expired name may resolve to a new owner's address, so a payment to that name can go to a stranger; always confirm the resolved address matches the one you know, and for a name you rely on, enable an expiry reminder or renew it",
  "title": "Expired ENS Name: Where a Payment Could Actually Go | AutoCat",
  "desc": "An expired ENS name can be re-registered by anyone and resolve to their address, so confirm the resolved address before sending, not just the name.",
  "keywords": "expired ens name send crypto, ens name grace period, ens name expired someone else registered, ens resolution wrong address, renew ens domain, ens expiry 90 days",
  "lede": "An ENS name is a human-readable handle that points at an address. The pointer is not permanent: the name is a registration that expires, after a grace period of about 90 days anyone can buy it and point it at a different address. A wallet that resolves the name at send time will then send your funds to whoever holds the name now, not to the person you meant.",
  "short": [
    { "b": "Expiry frees the name for anyone.", "t": "After the registration expires and the roughly 90-day grace period ends, the name enters the open market and any address can register and set its resolver." },
    { "b": "Resolution happens at send time.", "t": "The wallet looks up whoever currently owns the name. Your memory of 'that name is Alice' does not matter if Alice let it lapse." },
    { "b": "Check the resolved address, not the name.", "t": "Before confirming, compare the 0x address the wallet resolves against the one you already have for that person." }
  ],
  "blocks": [
    {
      "h": "The life cycle of an ENS name",
      "p": [
        "An ENS registration runs for a set number of years and must be renewed. When it lapses, the name enters a grace period of about 90 days, during which the previous owner can still renew it but no one else can register it. After the grace period ends, the name becomes available; anyone can register it, and the new owner controls its resolver and therefore the address behind the name.",
        "A name can also change hands voluntarily, or its resolver can be changed by the owner. In every case, what your wallet resolves is the current state of the registry, not the state when you first learned the name."
      ],
      "table": {
        "head": ["Stage", "Who can register or use the name", "What a sender should do"],
        "rows": [
          ["Active registration", "Current owner controls resolver", "Still verify the resolved address against a known one"],
          ["Expired, in grace period", "Only previous owner can renew", "Treat as risky; contact the owner another way"],
          ["Grace period ended", "Anyone can register it", "Do not send by name; check the resolved address first"],
          ["Re-registered by a new owner", "New owner points it at any address", "A transfer by name goes to the new owner"]
        ]
      }
    },
    {
      "h": "How to protect a payment by name",
      "p": [
        "Type the ENS name into the wallet and let it resolve, then read the 0x address that appears next to it before you confirm. Compare that address with the one you have on a trusted record for the recipient. If you only know the name, ask the recipient for the address through another channel, or send a small test amount first if you trust the name is still theirs.",
        "For your own name, turn on renewal reminders or enable auto-renew for the term you need. Remember that ENS also distinguishes the registrar (the ERC-721 token that records ownership) from the resolver; losing ownership of the name is what matters for payments."
      ],
      "ul": [
        "<b>Resolve, then verify.</b> The name is a lookup key; the address is the destination.",
        "<b>Keep an address note.</b> Save the verified address in your wallet's address book with the name as a label.",
        "<b>Renew early.</b> Set a calendar reminder months before expiry so guests or payers are not caught out.",
        "<b>Do not accept a name change by DM.</b> If someone says 'I changed my ENS name', verify the address on chain."
      ]
    },
    {
      "h": "Related name systems",
      "p": [
        "Similar name systems exist on other chains: Unstoppable Domains on many EVM chains and Solana Name Service on Solana. They all resolve a name to an address at the time of the lookup, and domains expire or change hands. The same rule applies: verify the address, not the name, before a transfer."
      ],
      "note": "A wallet that cannot resolve a name now may show an error or fall back to no destination. A name that resolves successfully to a new address gives no warning at all — the lookup succeeded."
    }
  ],
  "faq": [
    {
      "q": "Can someone else take my ENS name after it expires?",
      "a": "Yes. After the registration ends and the approximately 90-day grace period passes, the name becomes available and anyone can register it. The previous owner cannot renew once the grace period has ended."
    },
    {
      "q": "Does sending to an ENS name use the address at the time of sending?",
      "a": "Yes. The wallet resolves the name when the transaction is built and puts the current resolved address in the transaction. If the name has changed hands, the transaction goes to the new owner's address."
    },
    {
      "q": "What if the ENS name resolves to nothing?",
      "a": "If no resolver is set or no address record exists, the wallet cannot build the transfer and shows an error. A successful resolution is the case where you must check which address it returned."
    },
    {
      "q": "What about a subname under someone else's ENS domain?",
      "a": "The domain owner can create and revoke subnames, so the address behind a subname can change at the owner's discretion. Verify the resolved address before relying on it."
    }
  ],
  "links": [
    { "h": "/qa/crypto-ens-domain-resolver-not-set.html", "t": "ENS resolver not set", "d": "Why an ENS name resolves to nothing when no resolver is set." },
    { "h": "/qa/crypto-ethereum-ens-reverse-record-missing.html", "t": "ENS reverse record missing", "d": "Why an ENS name does not display for an address that owns it." },
    { "h": "/qa/crypto-ethereum-address-bad-checksum-invalid.html", "t": "Invalid address or bad checksum", "d": "Why a mistyped or wrong-case address is rejected by a wallet." }
  ]
},
{
  "slug": "crypto-hardware-blind-signing-enable-risk",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Blind Signing",
  "question": "What is blind signing, and how risky is it to leave it enabled on my hardware wallet?",
  "shortQ": "Blind signing lets a hardware wallet sign a transaction whose details it cannot decode and show you, so you approve something you cannot read on the device screen; it is needed on Solana for many SPL token and DeFi transactions and on EVM when contract data is disabled, but leaving it on means a malicious transaction looks the same as a legitimate one — switch it on for the task and off again",
  "title": "Blind Signing on Hardware Wallets: Risk of Leaving It On | AutoCat",
  "desc": "Blind signing lets a hardware wallet sign data it cannot show you; enable it only for the transaction you need and turn it off afterwards.",
  "keywords": "blind signing hardware wallet, is blind signing safe, ledger blind signing risk, trezor blind signing, solana blind signing, contract data hardware wallet, enable blind signing",
  "lede": "A hardware wallet is useful because its own screen and buttons let you verify what you are signing, away from a computer that might be compromised. Blind signing breaks that link: the device takes a transaction it cannot parse into a readable form and asks you to approve a hash or a warning. Sometimes there is no alternative for a complex program call; the question is whether it stays on all the time.",
  "short": [
    { "b": "Blind signing means the device cannot explain the transaction.", "t": "The hardware wallet shows a hash or a generic 'sign' prompt instead of the contract, function and amount, so its screen adds no verification." },
    { "b": "Some chains need it for everyday actions.", "t": "On Solana the Ledger app requires blind signing for most SPL token and DeFi transactions because the app cannot decode every program." },
    { "b": "Turn it on per transaction, then off.", "t": "Leaving it enabled makes a drainer's request look exactly like a normal one; switching it off after the task restores the device's protection." }
  ],
  "blocks": [
    {
      "h": "Why blind signing exists",
      "p": [
        "Hardware wallets decode only the transactions they have parsers for. A simple native token transfer is easy: the device shows the recipient, amount and fee. A call to a new DeFi contract or an arbitrary program is much harder to display safely. Rather than block every such transaction, some firmware offers a blind signing toggle: when on, the device signs data it cannot parse after showing a warning and, at best, a hash.",
        "On Solana, the Ledger Solana app historically required 'Blind signing' to be enabled for almost any transaction involving SPL tokens or DeFi programs. On EVM, the equivalent switch is 'Contract data' on the device, which must be enabled for smart contract interactions the device cannot clearly decode."
      ],
      "table": {
        "head": ["Chain / action", "Blind signing needed?", "What the device shows", "Risk if left on"],
        "rows": [
          ["Bitcoin simple send", "No", "Address and amount", "Low"],
          ["EVM token transfer", "No, if clear signing decodes it", "Token, recipient, amount", "Low"],
          ["EVM new contract call", "Often", "Contract address or raw data", "High — device cannot show what the call does"],
          ["Solana SPL token / DeFi", "Usually on Ledger", "Program ID and accounts or hash", "High — delegate and authority changes look the same"],
          ["Unknown program", "Yes", "Hash or warning only", "Highest"]
        ]
      }
    },
    {
      "h": "The downside of leaving it on",
      "p": [
        "With blind signing on, the hardware wallet's main protection — its own display — is gone. A drainer can send a transaction that looks identical to a swap or a claim; the device only shows a generic warning and you press approve, which is no better than signing in a hot wallet. Malware on the computer can also swap the transaction details in the prompt while the device has no way to show the difference.",
        "Leaving it off forces you to enable it deliberately, which makes you pause and check the dApp and the simulator before you do. That pause is the point. Some people keep it on because they use Solana DeFi daily; even then, enable it only for the session and confirm the wallet's instruction preview before turning it on."
      ],
      "ul": [
        "<b>Enable for the task.</b> Turn the setting on in the device's app or settings, approve the transaction, then turn it off.",
        "<b>Simulate first.</b> Use a wallet that shows a human-readable simulation (Rabby, Phantom's details, a block explorer) before touching the device.",
        "<b>Check the program IDs.</b> Even with blind signing on, the device shows the program ID; if it is not the dApp's, reject.",
        "<b>Never keep it on for Ethereum mainnet savings.</b> If you do not interact with contracts daily, leave it off."
      ]
    },
    {
      "h": "When you must use it",
      "p": [
        "If a transaction cannot be completed without blind signing, do the verification off-device and treat the device prompt as a final consent rather than a check. Open the same transaction in a simulator or explorer, confirm the target contract and the expected balance change, and reject anything with an unexpected approval, authority change or token account close. Afterwards, turn blind signing off so an accidental approval cannot slip through."
      ],
      "warn": "A site that tells you to 'enable blind signing in your wallet to claim' is a common drainer instruction. Legitimate dApps do not need you to disable your device's protections; if they ask, verify every detail elsewhere first."
    }
  ],
  "faq": [
    {
      "q": "Is blind signing the same as contract data?",
      "a": "They are the same idea on different firmware: contract data on Ledger's Ethereum app and blind signing on the Solana app both allow the device to sign transactions it cannot fully decode and show."
    },
    {
      "q": "Should I leave blind signing on for Solana?",
      "a": "It is safer to enable it only when you are doing a transaction that needs it and turn it off afterwards. Many Solana transactions need it, so check the instruction preview in the wallet before each approval."
    },
    {
      "q": "What does the device show with blind signing on?",
      "a": "Often a warning plus a hash or the program ID rather than a readable contract and amount. That means the device screen no longer verifies what the transaction will do."
    },
    {
      "q": "Can a drainer use blind signing even if I turned it off?",
      "a": "No. With blind signing off the device refuses transactions it cannot parse, so a drainer has to get you to turn it on or use a transaction the device can read and show you."
    }
  ],
  "links": [
    { "h": "/qa/solana-ledger-blind-signing-required.html", "t": "Ledger blind signing required on Solana", "d": "Why the Ledger Solana app asks for blind signing and how to enable it." },
    { "h": "/qa/crypto-hardware-wallet-contract-data-disabled.html", "t": "Contract data or blind signing disabled", "d": "Why a hardware wallet says contract data is disabled." },
    { "h": "/qa/crypto-hardware-clear-signing-ledger-screen-decode.html", "t": "Clear signing on a hardware wallet", "d": "How a device decodes contract details instead of showing raw data." }
  ]
},
{
  "slug": "crypto-hardware-clear-signing-ledger-screen-decode",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Clear Signing",
  "question": "How do I know my hardware wallet is showing the real contract details instead of raw data?",
  "shortQ": "Clear signing is when the hardware wallet and its companion app decode the transaction — contract name, function, amount, recipient — using a registry of verified contract data and show those fields on the device's screen; if the screen shows only a hash, a bare contract address or 'blind signing', the device is not verifying what the contract will do, so stop and check the transaction in a simulator or the dApp before approving",
  "title": "Clear Signing: How Hardware Wallets Decode Transactions | AutoCat",
  "desc": "Clear signing decodes a transaction into readable contract, function and amount on the device screen; a hash or blind prompt means no real verification.",
  "keywords": "clear signing ledger, clear signing trezor, hardware wallet shows raw data, clear signing registry, ledger screen contract name, trezor safe 5 clear signing, hardware wallet decode transaction",
  "lede": "A hardware wallet is only as good as what it can show you. For years, anything more complex than a native transfer appeared on the device as a contract address or raw hex. Clear signing is the industry effort to change that: a registry maps verified contract addresses and function selectors to names and parameter formats, and the device renders the transaction in words you can check.",
  "short": [
    { "b": "Clear signing means readable fields.", "t": "The device shows the contract's name, the function such as Swap or Approve, the amount and the recipient, drawn from a verified registry and the transaction data." },
    { "b": "Hash-only means no verification.", "t": "If the device only shows a transaction hash, a bare address or a blind-signing warning, it cannot tell you what the contract will do." },
    { "b": "Registries do not cover everything.", "t": "New or unregistered contracts fall back to raw data, so the device's readable view is a strong signal only for contracts that are in the registry." }
  ],
  "blocks": [
    {
      "h": "What the device screen tells you",
      "p": [
        "With clear signing, the transaction is broken into a header and parameters. The header identifies the target contract and the function using the selector — the first four bytes of the hashed function signature — matched against a registry. The parameters are decoded by type and shown on the small screen one by one: the token and amount for an approval, the minimum received and recipient for a swap, the destination and value for a transfer.",
        "Without clear signing, the same transaction is signed blind: the screen shows a warning and maybe the contract address and hash. The computer's wallet interface may show a readable preview, but that preview comes from the same computer the hardware wallet exists to distrust."
      ],
      "table": {
        "head": ["What the device shows", "What it means", "What to do"],
        "rows": [
          ["Contract name + function + amount", "Clear signing matched a registry entry", "Verify the amount and recipient match what you intended"],
          ["Contract address + function data", "Partly decoded, contract not in the registry", "Check the address on an explorer and the dApp you used"],
          ["Hash only or blind warning", "Device cannot show what the transaction does", "Stop; simulate or decode it elsewhere before approving"],
          ["Unknown selector", "Function not in the local database", "Treat as blind signing and verify separately"]
        ]
      }
    },
    {
      "h": "Where clear signing comes from",
      "p": [
        "Ledger introduced a clear signing registry and the Clear Signing initiative, where token issuers, DEXs and other protocols publish their contract addresses and function definitions so that devices can describe transactions to users. Trezor and other vendors have similar decoding and 'trusted display' work. The registry is a shared public database: if a protocol is not in it, or its contract changed, the device falls back to raw data.",
        "That also means the registry itself is a thing to trust. A malicious contract cannot register under a false name if the registry is curated, but a protocol can update an entry. Treat the device screen as the best available human-readable view, not as proof that the contract is safe."
      ],
      "ul": [
        "<b>Look for a name and a function.</b> A readable Approve, Transfer or Swap on the device is clear signing working.",
        "<b>Read every parameter.</b> Especially the spender, amount, deadline and recipient.",
        "<b>Check the registry status in the companion app.</b> Ledger Live and the device settings show the clear signing database version.",
        "<b>Fall back to simulation.</b> If the device cannot decode, simulate in a browser wallet and check the explorer before approving."
      ]
    },
    {
      "h": "A simple rule",
      "p": [
        "If the device shows a human-readable action that matches what the dApp promised, approve. If it shows only a hash or a contract address you do not recognise, do not approve on the trust of the website. Slowing down for one minute to look up the contract is far cheaper than a drain."
      ],
      "note": "Clear signing protects you from a compromised computer changing the preview. A compromised website can still send you a transaction that truly says 'Approve unlimited', so read the decoded fields rather than assuming the action is safe because the screen decoded it."
    }
  ],
  "faq": [
    {
      "q": "What does clear signing on Ledger actually mean?",
      "a": "It means the device and Ledger Live decode a transaction using a shared registry of contract addresses and function signatures, and show the contract, function and parameters on the device screen so you can verify them away from the computer."
    },
    {
      "q": "Why does my hardware wallet still show a hash for some transactions?",
      "a": "The contract or function is not in the clear signing registry, or the firmware cannot decode it. The device then falls back to blind signing, so you have to verify the transaction with a simulator or the dApp before approving."
    },
    {
      "q": "Is clear signing available for Solana too?",
      "a": "Partially. On Solana many DeFi instructions still need blind signing on Ledger, and the wallet's instruction preview is the main readable view. Clear signing coverage is improving with newer app versions and Solana-specific display efforts."
    },
    {
      "q": "Does clear signing mean the transaction is safe?",
      "a": "No. It means the device shows what the transaction will do. A decoded transaction can still be a malicious approval or an unlimited allowance if the site tricked you, so read the decoded fields."
    }
  ],
  "links": [
    { "h": "/qa/crypto-hardware-wallet-contract-data-disabled.html", "t": "Contract data or blind signing disabled", "d": "Why a hardware wallet says contract data is disabled and what enabling it does." },
    { "h": "/qa/solana-ledger-blind-signing-required.html", "t": "Ledger blind signing required", "d": "Why Solana DeFi transactions ask for blind signing on a Ledger." },
    { "h": "/qa/crypto-hardware-blind-signing-enable-risk.html", "t": "Risk of leaving blind signing on", "d": "Why blind signing should be enabled only for the task at hand." }
  ]
},
{
  "slug": "crypto-hardware-passphrase-attached-to-pin",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Passphrase",
  "question": "How does a hardware wallet attach the passphrase to a PIN, and what happens if I forget both?",
  "shortQ": "Ledger lets you attach a BIP-39 passphrase to a device PIN: entering that PIN opens the passphrase-protected wallet and the device does not ask for the passphrase again; the passphrase itself is never stored, so if you forget the PIN or the exact passphrase, resetting the device still does not recover the hidden wallet — only the seed phrase and the exact passphrase do",
  "title": "Hardware Wallet Passphrase Attached to PIN: Risks | AutoCat",
  "desc": "Attaching a passphrase to a PIN makes the hidden wallet open with that PIN, but the passphrase is not stored; forget either and the funds stay unreachable.",
  "keywords": "ledger passphrase attach to pin, ledger temporary passphrase, passphrase attached to PIN forgot, ledger hidden wallet pin, bip39 passphrase pin, ledger reset passphrase",
  "lede": "Ledger's passphrase feature has two modes: a temporary passphrase that you re-enter each session, and a passphrase attached to a PIN, which opens the hidden wallet as soon as you unlock the device with that PIN. The second is convenient but easy to misunderstand: the PIN is not the passphrase, and the passphrase is not saved in any recoverable form on the device.",
  "short": [
    { "b": "Attach means the PIN selects the passphrase.", "t": "After you enter a passphrase once and choose 'Attach to PIN', future unlocks with that PIN go straight into the passphrase-protected wallet." },
    { "b": "The passphrase is not stored.", "t": "The device keeps only a reference for that PIN; the passphrase words never sit on the chip, so it cannot show them back to you." },
    { "b": "Forget either and the hidden wallet is gone.", "t": "A PIN reset does not recover the passphrase, and without the exact passphrase the seed phrase alone only opens the plain wallet." }
  ],
  "blocks": [
    {
      "h": "How the two modes differ",
      "p": [
        "When you enter a passphrase in Ledger Live or on the device, Ledger asks whether to use it temporarily or attach it to the current PIN. The temporary mode applies to that session only; the next unlock returns to the plain wallet. Attached mode records that 'this PIN means seed plus this passphrase', so unlocking with that PIN shows the hidden wallet without asking again.",
        "Ledger recommends attaching only after you have written the passphrase down and tested a restore. The device has a limited number of PIN slots, so using a second PIN for a passphrase wallet means giving up another PIN slot."
      ],
      "table": {
        "head": ["Mode", "When asked for passphrase", "Stored on device?", "Recovery without device"],
        "rows": [
          ["Temporary passphrase", "Every session", "No", "Seed words + passphrase in any supporting wallet"],
          ["Attached to PIN", "Only when created", "Reference only; passphrase not stored", "Seed words + exact passphrase"],
          ["Plain wallet PIN", "Never", "No passphrase", "Seed words only"],
          ["Forgotten passphrase", "Cannot be entered", "Nothing to recover", "Not recoverable"]
        ]
      }
    },
    {
      "h": "What happens if you forget the PIN or passphrase",
      "p": [
        "After three wrong PIN entries the device wipes itself, which clears the PIN and all attached passphrase references, but not the seed inside your backup. Restoring the seed phrase gives you the plain wallet and a prompt for a new PIN. The passphrase-protected wallet only appears if you enter the exact passphrase again — the same characters, including capitals and spaces.",
        "If you forget the passphrase itself, there is no reset and Ledger support cannot recover it. A passphrase is not checked for errors, so a wrong one opens a different valid empty wallet, not an error message. The funds on the hidden wallet remain on chain but are unreachable without the exact string."
      ],
      "ul": [
        "<b>Write the passphrase on a separate backup.</b> Store it separately from the seed words so one find does not give both.",
        "<b>Test a restore first.</b> Recover the hidden wallet on a spare device or a software wallet before putting real funds in it.",
        "<b>Do not rely on memory.</b> A passphrase typed by memory is one forgotten capital letter away from loss.",
        "<b>Choose a distinctive PIN.</b> Do not use the same PIN as the plain wallet; the device will not let two slots share a PIN."
      ]
    },
    {
      "h": "Resetting a device with an attached passphrase",
      "p": [
        "If you want to clear an attached passphrase, either remove it in the device settings while you know the PIN or reset the device and restore from the seed phrase. Resetting the device is safe for the plain wallet as long as the seed is backed up; the hidden wallet still depends on the passphrase you wrote down. If you find an old Ledger with an unknown PIN, treat it as needing a full restore rather than try PIN guesses that could wipe it unexpectedly."
      ],
      "warn": "An attached-passphrase PIN is not extra encryption for the hidden wallet; it only selects the branch. Anyone who knows the seed phrase and the passphrase words can open the wallet on any device."
    }
  ],
  "faq": [
    {
      "q": "What does 'attach to PIN' do on Ledger?",
      "a": "It ties a passphrase to a chosen PIN so that entering that PIN unlocks the passphrase-protected hidden wallet directly. The passphrase is not stored on the device; only the PIN selects it."
    },
    {
      "q": "I forgot the passphrase but have the seed words — can I recover?",
      "a": "Only the plain wallet. The hidden wallet needs the exact passphrase, including capitalisation and spaces. There is no reset or support recovery for a forgotten passphrase."
    },
    {
      "q": "If my Ledger resets after wrong PINs, is my hidden wallet lost?",
      "a": "The device memory is wiped, but the wallet exists on chain. Restore the seed phrase and enter the same passphrase when asked; if you did not back up the passphrase, the hidden wallet is unreachable."
    },
    {
      "q": "Should I attach a passphrase to a PIN or type it each time?",
      "a": "Typing it each time is slower but keeps the passphrase fresh in your mind and avoids relying on a single PIN slot. Attaching is convenient for daily use only if the passphrase is backed up on paper."
    }
  ],
  "links": [
    { "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html", "t": "Trezor passphrase hidden wallet", "d": "Why a Trezor shows an empty wallet after a passphrase entry." },
    { "h": "/qa/crypto-ledger-forgot-pin-three-attempts.html", "t": "Forgot Ledger PIN", "d": "What happens after three wrong Ledger PIN attempts." },
    { "h": "/qa/crypto-wallet-bip39-passphrase-wallet-support.html", "t": "BIP-39 passphrase across wallets", "d": "Which wallets expose a passphrase field and which ignore it." }
  ]
},
{
  "slug": "crypto-hardware-ledger-nano-s-app-storage-limit",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Storage",
  "question": "Why won't my Ledger Nano S install a new coin app, and what can I do?",
  "shortQ": "The original Ledger Nano S has far less secure-element storage than the Nano S Plus, Nano X, Flex and Stax, so only a few apps fit at once — often Bitcoin, Ethereum and one more; Ledger Live refuses a new app until you uninstall one, and uninstalling an app does not delete coins or keys, which stay on the blockchain and in your seed phrase",
  "title": "Ledger Nano S App Storage Full: Why and What to Do | AutoCat",
  "desc": "The original Nano S fits only a few coin apps at once; uninstall an app to make room, since removing an app never deletes coins or your keys.",
  "keywords": "ledger nano s storage full, ledger nano s app limit, ledger nano s can't install app, ledger uninstall app funds safe, ledger nano s plus vs nano s apps, ledger live not enough space",
  "lede": "The original Ledger Nano S has a small amount of memory for coin applications. Each coin app — Bitcoin, Ethereum, Solana and so on — lives on the device and has to fit alongside the firmware. Over time the apps have grown and the Nano S fills up quickly, which is why Ledger's newer models carry much more storage. The message that there is not enough space is normal and does not put your funds at risk.",
  "short": [
    { "b": "The Nano S is the small one.", "t": "The original Nano S has the least storage; the Nano S Plus, Nano X, Flex and Stax hold many more apps at the same time." },
    { "b": "Uninstalling an app loses nothing.", "t": "The coins are recorded on the blockchain and the keys come from your seed phrase; the app is only the software that signs for that chain." },
    { "b": "Install what you need that day.", "t": "Keep Bitcoin and Ethereum installed if you need them and swap in another app only when you use that chain." }
  ],
  "blocks": [
    {
      "h": "What takes up the space",
      "p": [
        "The Nano S limits how many coin apps (and their versions) fit at once. In practice a Nano S can hold roughly three or four apps depending on their size, and newer app versions are larger than the ones shipped years ago. Ledger Live will report that the device does not have enough space to install another app. The exact number changes with app size and firmware, so two people with the same device may hold different combinations.",
        "Larger models have much more room: the Nano S Plus, Nano X, Stax and Flex handle dozens of apps without swapping. If you use several chains regularly, that is the practical reason to move up rather than a change in security."
      ],
      "table": {
        "head": ["Device", "App capacity", "Notes"],
        "rows": [
          ["Ledger Nano S (original)", "About 3–6 small apps, fewer if large", "Swap apps by uninstalling one you do not need now"],
          ["Ledger Nano S Plus", "Many apps at once", "USB-C, more storage"],
          ["Ledger Nano X / Stax / Flex", "Many apps at once", "Bluetooth on Nano X, Flex and Stax; larger screens on Stax and Flex"]
        ]
      }
    },
    {
      "h": "Safe steps when the device is full",
      "p": [
        "Open Ledger Live and go to the device's app list. Uninstall a coin app you are not using at the moment — for example an NFT or a testnet app — then install the one you need. Uninstalling an app removes its code from the device; it does not touch your accounts, balances or seed phrase. When you reinstall it later, the account appears again with the same address.",
        "After installing, check that the app opens on the device and shows the address you expect before you send anything. Keep the firmware up to date as well, since Ledger Live often requires a firmware version before it will install the newest apps."
      ],
      "ul": [
        "<b>Uninstall an app, not an account.</b> Account data lives in Ledger Live, not on the device.",
        "<b>Reinstall when needed.</b> The same seed produces the same address for that coin.",
        "<b>Do not delete accounts from Ledger Live to make space.</b> That does not free device memory and makes the account harder to see.",
        "<b>Keep the seed phrase offline.</b> The device can be lost or wiped; the phrase is the real backup."
      ]
    },
    {
      "h": "If the device still refuses the app",
      "p": [
        "If space is free and Ledger Live still refuses, check for a pending firmware update and make sure the app is supported on your firmware version. On a very old Nano S, some of the newest app versions may need a firmware update first. If Ledger Live reports the device is not genuine or another error, follow that message before installing anything."
      ],
      "note": "App storage limits are a convenience issue. The security of a Nano S and a Nano X is the same model: a secure element with a PIN and a seed phrase that never leaves the device."
    }
  ],
  "faq": [
    {
      "q": "Is it safe to uninstall a coin app from my Ledger Nano S?",
      "a": "Yes. Uninstalling removes the app code from the device. Your coins remain on the blockchain and the keys come from your seed phrase; reinstalling the app shows the same accounts again."
    },
    {
      "q": "How many apps can a Ledger Nano S hold?",
      "a": "Roughly three to six depending on how large the apps are. Bigger apps like Solana or Ethereum take more space, and updated versions are larger than the ones shipped originally."
    },
    {
      "q": "Will uninstalling the Ethereum app delete my ETH?",
      "a": "No. The ETH balance is on the Ethereum blockchain, and the private keys are derived from your seed phrase. The app is only the software the Ledger uses to sign Ethereum transactions."
    },
    {
      "q": "Why does Ledger Live say there is not enough space when I deleted an app?",
      "a": "The device may need a firmware update, or a leftover app or testnet app still occupies space. Refresh the device in Ledger Live and check the installed app list on the device itself."
    }
  ],
  "links": [
    { "h": "/qa/crypto-ledger-live-synchronization-error.html", "t": "Ledger Live synchronization error", "d": "How to fix a Ledger Live sync error and resync the account list." },
    { "h": "/qa/crypto-ledger-forgot-pin-three-attempts.html", "t": "Forgot Ledger PIN", "d": "What happens after three wrong PIN attempts and how to restore." },
    { "h": "/qa/solana-ledger-solana-app-update-required.html", "t": "Ledger Solana app update required", "d": "Why Phantom or Solflare asks for a Ledger Solana app update." }
  ]
},
{
  "slug": "crypto-hardware-trezor-safe-3-pin-failed-attempts",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · PIN",
  "question": "What happens after wrong PIN attempts on a Trezor Safe 3 or Safe 5?",
  "shortQ": "Trezor devices limit how many wrong PIN entries they accept and then wipe the device: the PIN cannot be recovered and the device erases its stored seed, so the only way back is to restore your recovery phrase (or Shamir shares); the funds stay on the blockchain, but without your backup they are unreachable, so correct a mistyped PIN carefully instead of retrying in a hurry",
  "title": "Trezor Safe 3/5 Wrong PIN Attempts: Wipe and Restore | AutoCat",
  "desc": "Repeated wrong PIN entries on a Trezor trigger a wipe of the device; funds stay on chain but you need the recovery phrase to restore access.",
  "keywords": "trezor wrong pin attempts, trezor safe 3 pin wipe, trezor safe 5 forgot pin, trezor wiped after wrong pin, trezor restore after wipe, trezor pin limit",
  "lede": "The Trezor Safe 3 and Safe 5 enter the PIN on the device itself and allow a limited number of attempts. After the limit is reached the device wipes its stored wallet rather than accepting more guesses. That is a theft protection for a lost or stolen device. For the owner, it means a forgotten PIN is a restore-from-backup event, not a reset.",
  "short": [
    { "b": "Enough wrong PINs wipe the device.", "t": "Trezor firmware counts failed attempts and erases the stored seed once the limit is reached; it does not reveal or reset the PIN." },
    { "b": "The wipe does not touch the blockchain.", "t": "Your coins remain at your addresses. The device simply no longer has the seed needed to sign for them." },
    { "b": "Only your backup brings it back.", "t": "Restore the recovery phrase (or Shamir shares) on the device or a replacement; without it the wallet cannot be recovered by anyone." }
  ],
  "blocks": [
    {
      "h": "What the limit does",
      "p": [
        "A PIN on a Trezor protects the seed stored on the device. Someone who finds the device could otherwise try PINs one by one; the attempt limit forces a wipe, so a stolen device gives the thief nothing to guess against. Current Trezor models wipe after their configured number of wrong attempts (the firmware limit has long been 16). Each wrong entry is counted and shown on the device screen.",
        "After the wipe the device behaves like new: it asks you to set up a wallet or restore one. The seed it held is gone from the device memory, and the PIN is gone with it."
      ],
      "table": {
        "head": ["Situation", "What happens", "What you need"],
        "rows": [
          ["One wrong PIN", "Device shows a retry and the remaining attempts", "Correct PIN"],
          ["Limit reached", "Device wipes the stored seed", "Recovery phrase (or Shamir shares) to restore"],
          ["Forgot PIN, device not wiped", "You can still wipe via the device menu", "Recovery phrase"],
          ["Wiped device, backup missing", "Device is empty; funds remain on chain", "Nothing can recover it — contact no one"]
        ]
      }
    },
    {
      "h": "Restoring after a wipe",
      "p": [
        "Choose Restore wallet on the device and enter your recovery phrase using the on-device entry method. The Trezor Safe 3 and Safe 5 support entering the seed word by word on the device with its buttons or touchscreen and autocompletion, which reduces mistyping. If you used a Shamir backup, choose the Shamir restore and enter the threshold number of shares.",
        "When the restore finishes, check the first receive address for each account against your old records before you send or receive anything. If the wallet was passphrase-protected, enter the passphrase again after restore to reach the hidden wallet — the passphrase is a separate secret and is not part of the seed words."
      ],
      "ul": [
        "<b>Use on-device recovery entry.</b> It keeps the words off the computer keyboard.",
        "<b>Take your time.</b> A second wipe from mistyped PINs is only an inconvenience if the backup exists.",
        "<b>Check the address after restore.</b> Match the first receive address to the old wallet.",
        "<b>Restore the passphrase branch too.</b> The seed alone opens only the plain wallet if a passphrase was used."
      ]
    },
    {
      "h": "Avoiding the situation",
      "p": [
        "Store the recovery phrase offline and somewhere you can reach it in an emergency, and consider a second location separate from the device. If you lose the PIN, prefer using the device menu to wipe deliberately instead of exhausting attempts by guesswork. And never let a 'support agent' or a website ask you to enter the recovery phrase to 'unlock' a wiped Trezor."
      ],
      "warn": "A message claiming to be Trezor support asking for your recovery phrase or offering to reset the PIN is a scam. Trezor support never asks for the seed phrase and cannot reset a device PIN."
    }
  ],
  "faq": [
    {
      "q": "How many wrong PIN attempts wipe a Trezor?",
      "a": "Trezor firmware wipes the device after repeated wrong attempts — historically 16. The device shows the remaining count, and once the limit is reached it erases the stored seed."
    },
    {
      "q": "I forgot my Trezor PIN — are my coins lost?",
      "a": "No. The coins stay on chain. Wipe the device and restore it with your recovery phrase, or use a replacement Trezor and restore the same phrase there; if you have the backup, the PIN is not needed."
    },
    {
      "q": "Does a Trezor wipe delete my crypto?",
      "a": "No. It deletes the seed stored on the device. The funds remain at the addresses on the blockchain, and the same phrase restores access to them."
    },
    {
      "q": "Can Trezor support reset my PIN?",
      "a": "No. There is no master reset. Support cannot recover or reset a PIN; the only path is a device wipe followed by a restore from your recovery phrase."
    }
  ],
  "links": [
    { "h": "/qa/crypto-ledger-forgot-pin-three-attempts.html", "t": "Forgot Ledger PIN", "d": "What happens after three wrong Ledger PIN attempts." },
    { "h": "/qa/crypto-trezor-bridge-device-not-recognized.html", "t": "Trezor device not recognized", "d": "Why Trezor Suite may not see the device on Windows or Linux." },
    { "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html", "t": "Fake or tampered hardware seed", "d": "How to spot a hardware wallet that arrived with a pre-set seed phrase." }
  ]
}
,
{
  "slug": "crypto-hardware-ledger-firmware-update-how",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Firmware",
  "question": "How do I safely update my Ledger firmware, and what must I check before starting?",
  "shortQ": "Update only through Ledger Live downloaded from ledger.com, confirm Ledger Live shows the device as genuine before applying an update, keep the device on a direct USB port and do not interrupt it, and make sure your recovery phrase is backed up first — a firmware update should not erase the seed, but the device restarts and its apps are reinstalled, and an interrupted flash is the moment that can go wrong",
  "title": "Ledger Firmware Update: Safe Steps Before You Start | AutoCat",
  "desc": "Update Ledger firmware only through official Ledger Live, verify the device first, keep a direct connection and back up the seed before starting.",
  "keywords": "ledger firmware update safe, ledger live update firmware, ledger firmware interrupted, ledger genuine check update, ledger update stuck, how to update ledger firmware",
  "lede": "Ledger Live occasionally offers a firmware update for the device. It adds support for new coins and fixes, and it reinstalls the apps on the secure element. The process is routine, but the device restarts and the update must not be interrupted. A few checks before you click update reduce the risk to almost nothing, and they all begin with where Ledger Live came from.",
  "short": [
    { "b": "Get Ledger Live from the official site only.", "t": "Download from ledger.com or the official app store; a copy from a search ad or a chat link is the setup for a fake update or a seed phishing page." },
    { "b": "Confirm the device and back up the seed first.", "t": "Check your recovery phrase is written down and tested before updating; the firmware should keep the seed, but the device is unavailable during the flash." },
    { "b": "Keep the connection stable.", "t": "Use a direct USB port with the original cable, keep the device awake and do not unplug or close Ledger Live while the update is running." }
  ],
  "blocks": [
    {
      "h": "Before you click update",
      "p": [
        "Make sure Ledger Live is the official application and up to date. Ledger Live performs a genuine check on the device; if it reports that the device is not genuine or cannot be verified, stop and do not install anything until that is resolved. Confirm that your recovery phrase is still in your offline backup and that the device's PIN unlocks correctly.",
        "Read the update notes. If the firmware version requires you to reinstall apps afterward, you will need to reinstall them in Ledger Live. If you have a passphrase attached to a PIN, note that the update does not remove it, but you should still know the passphrase."
      ],
      "table": {
        "head": ["Step", "What to do", "Why"],
        "rows": [
          ["1", "Open Ledger Live downloaded from ledger.com", "Avoid fake update prompts and seed phishing"],
          ["2", "Run the genuine check on the device", "A tampered device should not be updated further"],
          ["3", "Confirm the seed phrase backup exists", "The device is unavailable during the update"],
          ["4", "Connect directly with the original USB cable", "A hub or loose cable can drop the connection mid-flash"],
          ["5", "Update firmware, then reinstall coin apps", "Apps are often reset by a firmware change"]
        ]
      }
    },
    {
      "h": "During the update",
      "p": [
        "Ledger Live downloads the firmware and sends it to the device. The device screen shows progress and may ask you to confirm; follow the prompts on the device itself. Battery-powered models should be charged or plugged in. Do not open other apps that might claim the USB device, do not put the computer to sleep and do not unplug the cable.",
        "If the update finishes, the device restarts and Ledger Live offers to reinstall your coin apps. Open each app and confirm it launches, then check that the accounts in Ledger Live still show the same addresses."
      ],
      "ul": [
        "<b>Follow the device screen.</b> Confirmations that appear on the Ledger, not only on the computer, are the ones to act on.",
        "<b>Do not interrupt a flash.</b> Even a long wait is better than pulling the cable mid-write.",
        "<b>Reinstall apps after the update.</b> The apps live on the device and are often cleared by a firmware update.",
        "<b>Check addresses after.</b> The seed and addresses should be unchanged; confirm before sending."
      ]
    },
    {
      "h": "If the update fails or is interrupted",
      "p": [
        "An interrupted update usually leaves the device in recovery mode or with the update not applied. Ledger Live can normally retry the update. If the device asks to restore a recovery phrase, use your offline backup on the device; a genuine firmware update should never ask for the seed phrase on the computer, only on the device if a restore is needed.",
        "A device that will not turn on, will not be recognised or shows an error after an interrupted update is not proof that funds are lost. The crypto remains on chain; a replacement device and the same recovery phrase restore access."
      ],
      "warn": "A popup, email or website claiming to help 'fix' a failed Ledger update by asking for your 24 words is a scam. There is no legitimate update flow that needs the recovery phrase typed into a computer or website."
    }
  ],
  "faq": [
    {
      "q": "Does a Ledger firmware update erase my crypto?",
      "a": "No. The crypto is on the blockchain and the firmware update is designed to keep your seed. In the rare case a device resets, the recovery phrase restores the same accounts."
    },
    {
      "q": "How do I know my Ledger is genuine before updating?",
      "a": "Ledger Live runs a genuine check with the device's secure element and attestation. If Ledger Live says the device is not genuine or cannot be verified, do not update and contact Ledger only through its official channel."
    },
    {
      "q": "The update stopped halfway — is my Ledger broken?",
      "a": "Usually not. Reconnect with a direct cable and retry the update from Ledger Live. If the device asks for a restore, use your recovery phrase on the device. Your funds are on chain regardless."
    },
    {
      "q": "Will I need to reinstall my coin apps after a firmware update?",
      "a": "Often yes. Ledger Live will offer to reinstall the apps after the firmware restarts. Uninstalling or reinstalling an app does not affect your balances or keys."
    }
  ],
  "links": [
    { "h": "/qa/crypto-ledger-live-synchronization-error.html", "t": "Ledger Live synchronization error", "d": "How to fix a Ledger Live sync error after connecting the device." },
    { "h": "/qa/crypto-fake-ledger-live-popup-seed.html", "t": "Fake Ledger Live popup asking for seed", "d": "Why a popup or email asking to verify Ledger Live is a scam." },
    { "h": "/qa/solana-ledger-solana-app-update-required.html", "t": "Ledger Solana app update required", "d": "Why Phantom or Solflare asks for a Ledger Solana app update." }
  ]
},
{
  "slug": "crypto-hardware-wallet-reset-wipe-crypto-safe",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Recovery",
  "question": "If I reset or wipe my hardware wallet, do I lose my crypto?",
  "shortQ": "No. A reset erases the device's copy of the seed and PIN, not the blockchain balances: as long as you have the recovery phrase (and any passphrase) you can restore the same accounts on the same or a replacement device; without the backup the funds remain on chain but become unreachable, so confirm a tested backup exists before wiping",
  "title": "Does Resetting a Hardware Wallet Lose Your Crypto? | AutoCat",
  "desc": "A reset wipes the device's seed and PIN, not the chain; restore the same accounts with your recovery phrase, or lose access without a backup.",
  "keywords": "reset hardware wallet lose crypto, wipe ledger funds safe, reset trezor recover, factory reset hardware wallet, hardware wallet wipe restore, reset device without seed",
  "lede": "A hardware wallet stores a copy of your seed and a PIN to unlock it. Resetting the device to factory settings deletes that copy — the device goes back to its out-of-the-box state. The wallet itself exists on the blockchain as addresses holding your assets. Whether the reset is harmless or final depends entirely on whether your recovery phrase was backed up.",
  "short": [
    { "b": "Reset deletes the device copy, not the chain.", "t": "The addresses and balances remain on the blockchain; only the seed stored in the device is erased." },
    { "b": "The recovery phrase brings everything back.", "t": "Restoring the phrase on the same or a new device derives the same addresses, accounts and funds." },
    { "b": "No backup means no recovery.", "t": "A reset wallet without its seed phrase cannot be recovered by Ledger, Trezor or anyone else; the passphrase for a hidden wallet is also required." }
  ],
  "blocks": [
    {
      "h": "What a reset does and does not delete",
      "p": [
        "A factory reset clears the secure element: the seed, the PIN, any attached passphrase reference and the installed apps. It does not send anything to the blockchain and does not move coins. It is the same procedure support recommends before selling a device or when someone has forgotten the PIN.",
        "The accounts you see in the companion app, such as Ledger Live or Trezor Suite, are a cache of addresses derived from the seed. After restoring the same seed, those accounts come back with the same addresses. If a passphrase was used, the hidden wallet only comes back if the passphrase is entered again."
      ],
      "table": {
        "head": ["What the reset removes", "What stays", "What you need to restore"],
        "rows": [
          ["Seed and PIN on the device", "All blockchain balances", "Written recovery phrase"],
          ["Attached passphrase reference", "Hidden wallet funds on chain", "The exact passphrase as well"],
          ["Installed coin apps", "Accounts in the companion app", "Reinstall apps after restore"],
          ["Device settings", "Transaction history", "Set a new PIN"]
        ]
      }
    },
    {
      "h": "Before you reset",
      "p": [
        "Find your written recovery phrase and check that it is complete and legible. If you have never restored from it, test it on a spare device first if possible. For a passphrase-protected wallet, confirm you have the passphrase written separately. Then perform the reset from the device settings (or three wrong PIN attempts on Ledger, the device menu on Trezor) and choose Restore wallet when the device restarts.",
        "After the restore, check the first receive address of each account against a note you took before the reset. If it matches, the backup was correct. If it differs, the phrase may be for another wallet or your passphrase or derivation path is different."
      ],
      "ul": [
        "<b>Confirm the backup first.</b> Do not reset a device whose seed only exists in your memory.",
        "<b>Restore with on-device entry.</b> Type the words into the hardware wallet, not the computer.",
        "<b>Check addresses after restore.</b> Compare at least the first account's address.",
        "<b>Re-enter a passphrase if you used one.</b> The seed alone opens only the plain wallet."
      ]
    },
    {
      "h": "When reset is not safe",
      "p": [
        "If the seed phrase is lost, do not reset yet: the device still holds the seed and may be unlocked with the PIN, so you can open the wallet, see the addresses and move funds to a new wallet with a new seed if you can still sign. A reset would destroy the last copy. If the PIN is also lost and the phrase is lost, the funds are unrecoverable."
      ],
      "warn": "Never reset a hardware wallet because someone in a chat told you to, or to 'clear an update error' before checking your backup. Support will not ask you to wipe without telling you to confirm your seed phrase first."
    }
  ],
  "faq": [
    {
      "q": "Does resetting my Ledger lose my crypto?",
      "a": "No, if you have your recovery phrase. The coins are on the blockchain; restoring the phrase on any compatible Ledger gives you the same accounts and funds. Without the phrase, the balance stays on chain but you cannot spend it."
    },
    {
      "q": "Can I reset my hardware wallet without the seed phrase?",
      "a": "The device can be wiped, but the wallet cannot be restored without the phrase. Only do that if you no longer need the funds, because the last copy of the seed is erased."
    },
    {
      "q": "I reset my wallet and my balance is zero — what happened?",
      "a": "You may have restored a different seed, used a different passphrase, or be looking at the wrong account or network. Check the address against your old record and confirm the phrase words and order."
    },
    {
      "q": "Is a factory reset enough to sell a hardware wallet?",
      "a": "Yes, after the reset the device holds no seed or PIN. Never sell or give away a device without resetting it, and never buy a used device that already shows a seed phrase."
    }
  ],
  "links": [
    { "h": "/qa/crypto-ledger-forgot-pin-three-attempts.html", "t": "Forgot Ledger PIN", "d": "What happens after three wrong PIN attempts and how to restore." },
    { "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html", "t": "Fake or tampered hardware seed", "d": "How to spot a device that arrived with a pre-set seed phrase." },
    { "h": "/qa/crypto-hardware-trezor-safe-3-pin-failed-attempts.html", "t": "Trezor wrong PIN attempts", "d": "What happens after wrong PIN attempts on a Trezor Safe 3 or Safe 5." }
  ]
},
{
  "slug": "crypto-hardware-wallet-sell-buy-used-risks",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Buying Used",
  "question": "Is it safe to buy a used hardware wallet and restore your own seed on it?",
  "shortQ": "Only after a full factory reset and setting it up with a seed you generate yourself: a used device may still carry the seller's seed — if you restore their words they can take your funds — or a tampered firmware, so never accept a pre-set phrase, reset the device, update firmware only through the official app and check that it is genuine; for the small price difference, most people should not risk a second-hand signer",
  "title": "Used Hardware Wallet: Safe to Buy and Set Up Yourself? | AutoCat",
  "desc": "A used hardware wallet is only safe after a full reset and generating your own seed on it; never trust a pre-set phrase or third-party firmware.",
  "keywords": "used ledger safe, buy used hardware wallet, second hand trezor, used hardware wallet reset, tampered hardware wallet seed, hardware wallet pre set phrase, cheap hardware wallet",
  "lede": "A hardware wallet is a small computer that holds a secret. A new one costs a fraction of what people store on it, and a second-hand one saves very little. The danger of used hardware is not the tamper-evident seal alone but the possibility that the seller still knows the seed or has modified the firmware to leak it. Buying used is only reasonable if you treat the device as untrusted until you have wiped and re-keyed it.",
  "short": [
    { "b": "A pre-set seed is a red flag.", "t": "A device that arrives with a recovery phrase card or an already-initialised wallet may be the seller's seed; they can drain anything you send to it." },
    { "b": "Reset and generate your own seed.", "t": "Wipe the device, create a new wallet with a fresh phrase generated on the device, and restore from your new words only." },
    { "b": "Update and verify through the official app.", "t": "Firmware from a third party or an unofficial app store can leak the seed; use Ledger Live or Trezor Suite from the official source and run the genuine check." }
  ],
  "blocks": [
    {
      "h": "The risks of a second-hand device",
      "p": [
        "The main scam is simple: a seller sends a device pre-loaded with a seed phrase and a printed card, tells the buyer to just use it, and later sweeps any funds that are sent to it. A second risk is a modified device or a fake device sold through an online marketplace. A third is that the device was used and the seller knows its PIN or recovery phrase and did not really reset it.",
        "The hardware wallet's genuine check catches some tampering, but you should not rely on a used device being clean just because its app opens. The reliable route is to wipe everything and treat the device as if you just built it yourself."
      ],
      "table": {
        "head": ["Risk", "Sign", "What to do"],
        "rows": [
          ["Pre-set seed phrase", "Card in box with words, wallet already initialised", "Never use the words; reset and generate a fresh seed"],
          ["Tampered firmware", "App from an unofficial site, suspicious update prompt", "Use only official app and firmware; run genuine check"],
          ["Seller still has the seed", "Device was never reset", "Wipe the device before use"],
          ["Counterfeit device", "Cheap price, no seal, unexpected packaging", "Buy from the official vendor instead"]
        ]
      }
    },
    {
      "h": "If you decide to use a used wallet",
      "p": [
        "Reset the device to factory settings first. Then generate a brand-new recovery phrase on the device and write it down offline. Restore from your own written backup on a second device or after another reset to make sure the backup is valid. Update firmware through the official app, then send a small test transaction to the address the device shows on its own screen.",
        "Never type the seller's seed phrase, never accept a device that already shows an account with history, and never install a 'companions' app linked from the seller's message or a QR code in the box."
      ],
      "ul": [
        "<b>Wipe first.</b> A factory reset removes the seller's seed and PIN.",
        "<b>Generate your own seed on the device.</b> Do not restore a phrase the seller supplied.",
        "<b>Official app only.</b> Check the download address; run the genuine check before updating.",
        "<b>Test small first.</b> Confirm the address on the device screen before moving savings."
      ]
    },
    {
      "h": "Why the saving is rarely worth it",
      "p": [
        "A new entry-level hardware wallet costs about the same as a dinner or two, while a used one saves little and carries the risk of a drained balance if any step is missed. If budget is the reason, a new entry-level model is a better choice than a discounted second-hand flagship. If you already own a used device, wipe and re-key it before trusting it."
      ],
      "warn": "A hardware wallet sold with a printed recovery phrase, or a 'approved' package that tells you not to reset it, is a scam. No legitimate seller ever gives you the seed phrase — you create it on the device."
    }
  ],
  "faq": [
    {
      "q": "Can a used Ledger be trusted after a factory reset?",
      "a": "After a factory reset and a genuine check through official Ledger Live, the device can be used with a seed you generate yourself. Never restore a phrase the seller supplied and never use unofficial firmware or apps."
    },
    {
      "q": "Is it safe to buy a hardware wallet on a marketplace?",
      "a": "It is risky. Marketplace sellers can send a pre-set seed device, a counterfeit or a tampered one. Buy from the official vendor or an authorised reseller; the saving on a second-hand device is rarely worth it."
    },
    {
      "q": "The device came with a seed phrase card — is that normal?",
      "a": "No. A genuine hardware wallet never arrives with a recovery phrase. If a card has words on it, the device is a scam and any funds sent to it can be taken by whoever wrote the card."
    },
    {
      "q": "How do I check that a used hardware wallet is genuine?",
      "a": "Use the official companion app's genuine check and update firmware only through that app. If it fails or the device arrived pre-initialised, return it rather than using it."
    }
  ],
  "links": [
    { "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html", "t": "Fake or tampered hardware seed", "d": "How to spot a hardware wallet that arrived with a pre-set seed phrase." },
    { "h": "/qa/crypto-google-search-ad-fake-wallet-site.html", "t": "Fake wallet site from a search ad", "d": "How a lookalike site can sell or guide you to a fake device." },
    { "h": "/qa/crypto-hardware-ledger-firmware-update-how.html", "t": "Ledger firmware update steps", "d": "How to update firmware safely through the official app." }
  ]
},
{
  "slug": "crypto-hardware-trezor-passphrase-on-device-entry",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Passphrase",
  "question": "Should I enter my Trezor passphrase on the device or in the computer app?",
  "shortQ": "On the device whenever your model allows it: entering the passphrase on the Trezor screen (as on the Model T, Safe 3 and Safe 5) keeps it away from a possibly compromised computer, while the host-side option in Trezor Suite is exposed to a keylogger on the PC — use the host only if your model lacks on-device entry and you accept the risk, and back the passphrase up offline either way",
  "title": "Trezor Passphrase: On-Device vs Computer Entry | AutoCat",
  "desc": "Entering a Trezor passphrase on the device keeps it off a potentially compromised PC; the computer-app option is exposed to keyloggers.",
  "keywords": "trezor passphrase on device, trezor suite passphrase host, trezor passphrase keylogger, trezor model t passphrase, trezor safe 3 passphrase, trezor hidden wallet passphrase",
  "lede": "Trezor's passphrase feature creates a hidden wallet from the same seed plus your passphrase. The seed never leaves the device, and on models with a touchscreen or buttons that support it the passphrase can also be entered on the device itself. Trezor Suite, depending on the model, may also let you type the passphrase on the computer. That convenience is the weak point: the computer is the machine the hardware wallet exists to distrust.",
  "short": [
    { "b": "On-device entry is the safer option.", "t": "Typing the passphrase on the Trezor screen keeps it entirely out of the computer's memory and keyboard." },
    { "b": "Host entry can be keylogged.", "t": "If Trezor Suite asks for the passphrase on the computer, malware or a keylogger can capture it and open the hidden wallet." },
    { "b": "Back up the passphrase separately.", "t": "Neither the seed nor the device stores the passphrase; losing it loses the hidden wallet, so write it offline apart from the seed." }
  ],
  "blocks": [
    {
      "h": "Which models and flows offer what",
      "p": [
        "Trezor Model T, Safe 3 and Safe 5 have on-device input and can enter the passphrase on the Trezor screen. Older Trezor Model One relies on the computer for passphrase entry in Trezor Suite because it has no screen input for arbitrary text. The Suite version and firmware matter, so check the settings screen when you attach the device.",
        "When you enter a passphrase, the device derives a completely different wallet from the same seed. The passphrase is not stored on the device or in the Suite; it is applied for the session, and the hidden wallet disappears again when you disconnect or lock the device."
      ],
      "table": {
        "head": ["Model", "On-device passphrase entry", "Alternative"],
        "rows": [
          ["Trezor Model T", "Yes, on touchscreen", "Host entry in Suite (not recommended)"],
          ["Trezor Safe 3", "Yes, on device buttons", "Host entry depending on Suite settings"],
          ["Trezor Safe 5", "Yes, touchscreen", "Host entry depending on Suite settings"],
          ["Trezor Model One", "No screen keyboard", "Host entry in Suite only; be aware of keyloggers"]
        ]
      }
    },
    {
      "h": "Setting it up safely",
      "p": [
        "Before moving funds into a passphrase wallet, write the passphrase down and test a restore. With the device connected, choose the passphrase option in Trezor Suite and pick on-device entry. Enter the passphrase on the Trezor, confirm the address shown for the hidden wallet, and send a small test amount first.",
        "Keep the passphrase backup separate from the seed phrase backup. If both sit on the same paper, anyone who finds it has the hidden wallet as well. Remember that a single capital letter or an accented character changes the hidden wallet entirely."
      ],
      "ul": [
        "<b>Use on-device entry where offered.</b> It avoids keyboard and clipboard exposure on the computer.",
        "<b>Test a restore before funding.</b> Enter the same passphrase after reconnecting and confirm the address returns.",
        "<b>Do not reuse a simple passphrase.</b> An attacker with your seed can try common passphrases; use a random one.",
        "<b>Write it down separately.</b> A passphrase lost is a hidden wallet lost."
      ]
    },
    {
      "h": "When you have no choice but host entry",
      "p": [
        "If your model requires typing the passphrase in Trezor Suite on the computer, make sure the computer is clean and does not have untrusted extensions. Do not paste the passphrase from a clipboard where malware can read it. Even then, a hardware wallet that asks for the passphrase on the host is weaker than one that asks on the device, so consider upgrading to a model with on-device entry if you rely on a passphrase for real savings."
      ],
      "warn": "A passphrase is not the same as the seed phrase. Enter the passphrase only in the Trezor or its official Suite, and never on a website that offers to unlock a hidden wallet."
    }
  ],
  "faq": [
    {
      "q": "Why does my Trezor show an empty wallet after I enter a passphrase?",
      "a": "A wrong passphrase, even by one character, derives a different empty wallet. Reconnect, enter the passphrase again carefully and check the address against your record of the hidden wallet."
    },
    {
      "q": "Is entering the passphrase in Trezor Suite dangerous?",
      "a": "It exposes the passphrase to the computer's keyboard and memory, where a keylogger or malware could read it. Prefer on-device entry on a model that supports it."
    },
    {
      "q": "Does the Trezor store my passphrase?",
      "a": "No. The passphrase is applied to derive the hidden wallet and is gone when the session ends. You must enter it again each time you want to open the hidden wallet."
    },
    {
      "q": "What happens if I forget my Trezor passphrase?",
      "a": "The hidden wallet cannot be derived without the exact passphrase, including capitals and spaces. The seed phrase alone opens only the plain wallet, so the hidden wallet's funds are unreachable."
    }
  ],
  "links": [
    { "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html", "t": "Trezor passphrase hidden wallet empty", "d": "Why a Trezor shows an empty wallet after entering a passphrase." },
    { "h": "/qa/crypto-wallet-bip39-passphrase-wallet-support.html", "t": "BIP-39 passphrase across wallets", "d": "Which apps expose the 25th-word field and which ignore it." },
    { "h": "/qa/crypto-hardware-passphrase-attached-to-pin.html", "t": "Passphrase attached to a PIN", "d": "How Ledger's attach-to-PIN passphrase mode works and its risks." }
  ]
},
{
  "slug": "crypto-hardware-bluetooth-wallet-vs-usb-security",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Connectivity",
  "question": "Is a Bluetooth hardware wallet like Ledger Nano X or Flex as safe as a USB-only one?",
  "shortQ": "The key stays in the secure element either way, and a Bluetooth pairing is encrypted and still requires you to confirm on the device screen; the extra exposure is the radio link and the phone or computer at the other end — pairing only with devices you trust, turning Bluetooth off when unused and checking every amount on the hardware screen keeps it close to USB security, though a USB-only setup removes one attack surface",
  "title": "Ledger Bluetooth vs USB Hardware Wallet: Is It as Safe? | AutoCat",
  "desc": "Bluetooth uses the same on-device signing over an encrypted link; the extra risk is the paired phone or computer, so pair carefully and verify on screen.",
  "keywords": "ledger bluetooth security, ledger nano x bluetooth safe, ledger flex bluetooth, hardware wallet bluetooth vs usb, ledger bluetooth pairing risk, ledger stax bluetooth",
  "lede": "Ledger Nano X, Flex and Stax can connect over Bluetooth to a phone running Ledger Live, while older models and a USB cable work with a desktop. The obvious question is whether the wireless link weakens the security model. The short answer is no in terms of key exposure: signing still happens in the secure element, and the transaction content must be confirmed on the device. The difference is in the surrounding devices and habits.",
  "short": [
    { "b": "The key never travels over Bluetooth.", "t": "The phone sends the transaction to the device; the device signs inside its secure element and returns only the signature." },
    { "b": "You still confirm on the device screen.", "t": "Every transaction must be checked and approved on the Ledger itself, so a compromised phone cannot silently sign." },
    { "b": "The paired phone is the new weak link.", "t": "Malware or a malicious app on the phone can show you a fake preview, so read the device screen and pair only with devices you control." }
  ],
  "blocks": [
    {
      "h": "What is the same and what differs",
      "p": [
        "In both cases the private key lives in the secure element and never leaves it. The connection, USB or Bluetooth, carries the transaction to sign and the resulting signature back. The device screen is the trusted display; a cable or radio link cannot change what the device shows for the amount and the recipient if the device's clear signing understands the transaction.",
        "Bluetooth adds a pairing relationship. A paired phone is remembered by the device and can reconnect, and the phone itself is an internet-connected device with apps and notifications. A malicious app on a compromised phone, or a phishing link opened on it, can prompt the user to sign something harmful; the device screen remains the check."
      ],
      "table": {
        "head": ["Aspect", "USB", "Bluetooth"],
        "rows": [
          ["Private key location", "Secure element", "Secure element"],
          ["Link encryption", "Physical cable", "Encrypted Bluetooth pairing"],
          ["Requires device screen confirm", "Yes", "Yes"],
          ["Extra weak point", "Compromised computer", "Compromised phone or an unwanted paired device"],
          ["Best practice", "Direct cable, original port", "Pair only your own phone; turn Bluetooth off when idle"]
        ]
      }
    },
    {
      "h": "Keeping a Bluetooth wallet safe",
      "p": [
        "Pair the device with your own phone and, if the firmware supports it, choose a pairing code or confirm on the device screen. Keep the phone's OS and Ledger Live updated. When you are not using the device, you can turn Bluetooth off in the device settings; the device still works over USB.",
        "The usual phishing and approval risks are unchanged: a drainer site will still ask you to approve a transaction, and the device will still show what it decodes. The one new thing to watch is a prompt arriving when you are not expecting one, for example from a paired phone that has been compromised."
      ],
      "ul": [
        "<b>Check the device screen, not the phone preview.</b> The phone can be wrong or malicious; the device is the signer.",
        "<b>Pair only your own devices.</b> Remove old pairings you do not recognise in the device settings.",
        "<b>Update both sides.</b> Phone OS and Ledger Live updates fix pairing and display bugs.",
        "<b>Use USB for large transactions.</b> Fewer moving parts when the amount matters."
      ]
    },
    {
      "h": "Should you avoid Bluetooth entirely?",
      "p": [
        "If you only ever use a desktop, a USB-only model is simpler and has one less attack surface. If you need to use Ledger Live on a phone, or want to sign without a cable, Bluetooth is a normal feature of the newer models and not a reason to distrust the device. The security model is the same; the habits around the paired phone need to be as careful as those around the computer."
      ],
      "note": "A Bluetooth hardware wallet is still a hardware wallet: a paired phone alone cannot sign without the device and your confirmation on it."
    }
  ],
  "faq": [
    {
      "q": "Is Ledger Bluetooth less secure than USB?",
      "a": "The key handling is the same: the private key stays in the secure element and every transaction needs confirmation on the device. Bluetooth adds the paired phone as a device to keep secure and an unwanted pairing risk if you lose control of it."
    },
    {
      "q": "Can someone nearby hack my Ledger over Bluetooth?",
      "a": "The pairing is encrypted, and signing requires physical confirmation on the device. Still, keep the device firmware updated, use a pairing code if offered and turn Bluetooth off when you are not using it."
    },
    {
      "q": "Does turning off Bluetooth affect my wallet?",
      "a": "No. The device keeps the same seed and accounts. You can turn Bluetooth off in the device settings and connect with USB when you need to sign."
    },
    {
      "q": "Do I need to re-pair after an update?",
      "a": "Sometimes. If Ledger Live or the device firmware changes the pairing, remove the old pairing on the phone and pair again while the device is unlocked and the app is open."
    }
  ],
  "links": [
    { "h": "/qa/solana-phantom-hardware-ledger-usb-hid.html", "t": "Phantom LEDGER USB HID not detected", "d": "Why Phantom may not detect a Ledger over USB and how to fix it." },
    { "h": "/qa/solana-ledger-transport-error-device-not-found.html", "t": "Ledger TransportError device not found", "d": "How to fix a Ledger connection error on a computer." },
    { "h": "/qa/crypto-hardware-wallet-linux-udev-not-detected.html", "t": "Hardware wallet not detected on Linux", "d": "Why Linux needs udev rules before a browser can see a hardware wallet." }
  ]
},
{
  "slug": "crypto-hardware-wallet-address-verify-screen-match",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Address Check",
  "question": "How do I verify a receiving address on the hardware wallet screen before sending?",
  "shortQ": "Do not trust the address shown only on the computer or phone: connect the hardware wallet and use its Verify address or Display address function, then read the full address on the device's own screen and compare it with the address you copied from the recipient — malware on the computer can change what the app displays, but it cannot change the address the device derives and shows",
  "title": "Verify a Receive Address on the Hardware Wallet Screen | AutoCat",
  "desc": "Read the address from the hardware wallet's own screen and match it with the recipient's address, because a compromised computer can rewrite what it shows.",
  "keywords": "verify address hardware wallet, ledger verify address screen, trezor display address, hardware wallet address check, clipboard malware ledger, metamask verify address ledger",
  "lede": "A hardware wallet protects you from a compromised computer only if you use the one part of the system the computer cannot rewrite: the device's own screen. Before a large transfer, or the first time you send to an address, ask the hardware wallet to display the receive address and compare it with the address you got from the recipient. A clipboard hijacker can swap the address in the computer's clipboard, but not on the device.",
  "short": [
    { "b": "Use the device's display address feature.", "t": "Ledger Live, Trezor Suite and the wallet adapter can send the address to the device to be shown on its screen." },
    { "b": "Compare the whole string on the device.", "t": "Read the address on the hardware screen against your recipient's record; do not trust the computer's copy." },
    { "b": "Do it for new or large recipients.", "t": "For the first payment to an address or any large amount, the extra minute of reading the device screen catches a swapped clipboard or a poisoned history." }
  ],
  "blocks": [
    {
      "h": "How the verification works",
      "p": [
        "In Ledger Live or Trezor Suite, choose the account and press Verify or Display address. The companion app asks the device to derive the address from the seed and show it on the device screen. Because the device derives the address itself and displays it without trusting the computer's copy, the reading on the device is the ground truth for your keys.",
        "Compare it with the destination address the recipient gave you, character by character. If they match, the address is safe to put in your address book. If they differ, stop and find out whether the computer is showing a different address than the device, which is the signature of clipboard malware or a software mismatch."
      ],
      "table": {
        "head": ["Where the address is shown", "Can malware change it?", "What to trust"],
        "rows": [
          ["Computer wallet screen", "Yes", "Not as the final check"],
          ["Clipboard and pasted address", "Yes, clipboard hijackers target it", "Never"],
          ["Hardware wallet screen", "No — derived and displayed on device", "Yes"],
          ["Recipient's signed message or verified record", "Depends on the channel", "Compare with the device address"]
        ]
      }
    },
    {
      "h": "Checking an outgoing transaction the same way",
      "p": [
        "The same logic applies when you send: the hardware wallet's confirmation screen shows the destination and the amount it is asked to sign. If the computer's transaction preview shows one address and the device screen shows another, reject the transaction. For clear-signed contracts the device may show the token and spender instead of a raw address; check those fields too."
      ],
      "ul": [
        "<b>Verify before the first send.</b> Also verify again if the recipient says their address changed.",
        "<b>Use the device for approvals.</b> Read the spender and amount on the hardware screen.",
        "<b>Bookmark or save the verified address.</b> A saved address book entry beats future copy-paste.",
        "<b>If the app has no Verify button,</b> receive a tiny test amount first and check it arrives at the address you expected."
      ]
    },
    {
      "h": "What to do if the addresses do not match",
      "p": [
        "If the computer shows a different address from the hardware wallet, treat the computer as compromised. Do not copy any address from it. Cancel the transaction, disconnect and scan the machine; use another clean device or the hardware wallet with a fresh computer to move funds if the difference is in the receive address. If the device shows an address you did not expect at all, check the derivation path and account before assuming tampering."
      ],
      "warn": "Never type a receiving address from a chat message without verifying it on the hardware wallet screen. Clipboard hijackers and fake support agents both rely on the user skipping this step."
    }
  ],
  "faq": [
    {
      "q": "Why should I verify an address on the Ledger screen if I copied it from the exchange?",
      "a": "Because malware on the computer can change the copied address while the device screen cannot be changed. Comparing the device screen with the exchange's withdrawal page on a separate trusted view catches a clipboard swap."
    },
    {
      "q": "How does Ledger know the receive address?",
      "a": "The hardware wallet derives it from your seed on the device and displays it. The companion app asks the device to show it, so the result does not depend on the computer's copy."
    },
    {
      "q": "The hardware wallet shows a different address from my app — what now?",
      "a": "Trust the device. A mismatch suggests the computer is compromised or the app is using a different account or derivation path. Reject the transaction and check the account and machine before proceeding."
    },
    {
      "q": "Do I need to verify on the device every time?",
      "a": "For a saved address you trust, the main risk is a tampered wallet software; for a new address or a large amount, always verify on the device. For everyday small transfers it is optional but cheap."
    }
  ],
  "links": [
    { "h": "/qa/crypto-clipboard-hijacker-malware-address.html", "t": "Clipboard hijacker changed my address", "d": "Why a copied address can turn into an attacker's address." },
    { "h": "/qa/solana-phantom-hardware-ledger-usb-hid.html", "t": "Phantom Ledger USB HID not detected", "d": "Why Phantom may not detect a Ledger over USB and how to fix it." },
    { "h": "/qa/crypto-wallet-address-book-whitelist-best-practice.html", "t": "Wallet address book and whitelists", "d": "How saved, labelled addresses prevent clipboard and poisoning mistakes." }
  ]
},
{
  "slug": "crypto-hardware-wallet-erc20-approval-screen",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Approvals",
  "question": "When I approve an ERC-20 token with a hardware wallet, does the screen show the contract and amount?",
  "shortQ": "It depends on clear signing: for a token and spender in the wallet's verified registry, the device shows the token, spender and amount (and warns about an unlimited allowance), while an unknown token or contract falls back to raw data or a blind-signing prompt; with blind signing disabled the device refuses an approval it cannot display, so read the decoded fields and the spender on the screen before confirming",
  "title": "Hardware Wallet ERC-20 Approval Screen: What It Shows | AutoCat",
  "desc": "A hardware wallet shows ERC-20 approvals only when clear signing decodes them; unknown contracts fall back to blind prompts, which are dangerous.",
  "keywords": "ledger erc20 approval screen, hardware wallet approve token, ledger unlimited approval warning, trezor approve contract data, hardware wallet token approval, blind signing erc20 approval",
  "lede": "Approving a token is one of the riskiest transactions in crypto, because it gives another contract permission to move your balance. On a computer screen the approval popup shows the token and spender, but the computer might be compromised. A hardware wallet can show the same fields on its own screen only if it can decode the contract — the difference between clear signing and blind signing.",
  "short": [
    { "b": "Clear signing shows token, spender, amount.", "t": "If the token and contract are in the verified registry, the device decodes the approve call and displays the fields on its screen." },
    { "b": "Unknown contracts fall back to raw data.", "t": "A new or unregistered token or spender may show only a contract address and calldata or a blind-signing warning." },
    { "b": "An unlimited allowance should stand out.", "t": "Check the amount on the device; if it shows the maximum or 'unlimited', that is a much bigger permission than an exact amount." }
  ],
  "blocks": [
    {
      "h": "What the device can show for an approve call",
      "p": [
        "An ERC-20 approve call has a simple structure: the spender address and the amount. When the token contract is in the hardware wallet's registry, the device knows its name, symbol and decimals, and the contract or token list describes the spender, so the screen can show 'Approve 100 USDT to Uniswap Router' rather than hex. Ledger and Trezor both maintain lists and display rules for common tokens and protocols.",
        "When the contract is not recognized, the device cannot decode the name and shows the raw contract address and data, or asks you to enable blind signing. A new token or an unverified spender is exactly the case where you should verify the address elsewhere before approving."
      ],
      "table": {
        "head": ["What the device screen shows", "Meaning", "What to check"],
        "rows": [
          ["Token name, spender name, exact amount", "Clear signing matched both contract and token", "Confirm the amount and spender name"],
          ["Token name, unknown spender contract", "Token known, spender not described", "Check the spender address on an explorer"],
          ["Raw contract address and hex", "Blind signing / contract data", "Verify in a simulator before approving"],
          ["Unlimited / max uint warning", "Allowance has no practical cap", "Approve an exact amount or a limited allowance instead"]
        ]
      }
    },
    {
      "h": "How to check an approval you are about to sign",
      "p": [
        "Before you start, open the dApp from its official address and check which contract is asking. When the hardware wallet shows the approval, compare the spender address or name with that contract. For the amount, prefer an exact figure for the current trade; an unlimited approval stays until revoked and is the one a drainer wants most.",
        "If the device only shows raw data, do not approve on the strength of the website. Simulate the transaction in a wallet or explorer that decodes calldata, confirm the spender is the contract you expect and only then enable blind signing if the device requires it for that transaction."
      ],
      "ul": [
        "<b>Read the spender on the device.</b> That is the address allowed to move your tokens.",
        "<b>Prefer exact amounts.</b> You can always approve again for the next trade.",
        "<b>Revoke old approvals.</b> An approval made today can be used later until you revoke it.",
        "<b>Turn blind signing off after.</b> If you had to enable it for an unknown contract, disable it afterwards."
      ]
    },
    {
      "h": "Permit and Permit2 signatures are not approvals on the device",
      "p": [
        "A permit or Permit2 signature is an off-chain signature, so the hardware wallet screen shows a message-signing prompt rather than an approve transaction. Clear signing coverage for typed data is improving but still limited; if the device shows only a hash, the signature could grant an allowance just like an approval. Verify the typed data in a simulator or the dApp's display before signing."
      ],
      "warn": "A site that says 'approve to verify you are human' or asks for an unlimited approval to a contract you do not recognise is a drainer. The hardware wallet only protects you if you actually read what it shows."
    }
  ],
  "faq": [
    {
      "q": "Why does my Ledger show a contract address instead of a token name when I approve?",
      "a": "The token or spender is not in the clear signing registry, or the device could not decode the data. Check the addresses on an explorer before approving, or use a wallet with a readable simulation."
    },
    {
      "q": "Does a hardware wallet warn me about an unlimited approval?",
      "a": "Current Ledger and Trezor firmware usually decode the amount and can show a warning when the allowance is the maximum value. If the device falls back to raw data, it cannot show the warning, so verify elsewhere."
    },
    {
      "q": "Should I enable blind signing to approve an unknown token?",
      "a": "Only after you have verified the contract and spender another way. With blind signing off, the device refuses approvals it cannot display; turning it on removes that protection for the transaction."
    },
    {
      "q": "Is approving a token with a hardware wallet safe from clipboard malware?",
      "a": "The spender and amount are shown on the device from the transaction data, so malware cannot silently change them if the device decodes the call. If the device shows raw data, the protection is weaker."
    }
  ],
  "links": [
    { "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html", "t": "Revoke unlimited token approvals", "d": "Should you revoke unlimited approvals, and how to do it." },
    { "h": "/qa/crypto-hardware-wallet-contract-data-disabled.html", "t": "Contract data or blind signing disabled", "d": "Why the hardware wallet asks to enable contract data for approvals." },
    { "h": "/qa/crypto-hardware-blind-signing-enable-risk.html", "t": "Risk of leaving blind signing on", "d": "Why blind signing should be enabled only for the task at hand." }
  ]
},
{
  "slug": "crypto-hardware-wallet-sd-card-backup-encryption",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Backup",
  "question": "Is a hardware wallet's SD card backup or encrypted file backup safe to keep?",
  "shortQ": "It is a second copy, not a replacement for the written seed: a Trezor Model T can store an encrypted backup on a microSD card, and the card is protected by the device's PIN and key, so a lost card alone should not open the wallet — but it is still a representation of your seed, so store it offline, never upload it, and keep your written recovery phrase in a separate place",
  "title": "Hardware Wallet SD Card or File Backups: Safe to Keep? | AutoCat",
  "desc": "An encrypted SD backup adds a second copy protected by the device PIN, but it still represents your seed; keep it offline and keep the written phrase too.",
  "keywords": "trezor sd card backup safe, hardware wallet encrypted backup, trezor model t sd backup, hardware wallet file backup, seed backup on sd card, encrypted seed backup risk",
  "lede": "Some hardware wallets let you save an encrypted backup of the seed to a microSD card or a file instead of, or in addition to, writing words on paper. The encryption is tied to the device's PIN and key, which makes the file look harmless if someone finds it. It is still a backup of the same secret, and losing control of both the card and the device, or wiping the device before you use it, changes what the file can do for you.",
  "short": [
    { "b": "An encrypted SD backup is a second copy.", "t": "Trezor Model T's SD backup stores the seed encrypted using the device PIN and hardware key; it restores the wallet but is not readable on its own." },
    { "b": "It still represents your seed.", "t": "Anyone who obtains the card together with the device and PIN, or a weakness in the encryption, is holding your seed; store it as carefully as paper." },
    { "b": "Keep a written phrase too.", "t": "If the device is lost or wiped, restoring from the encrypted card may need the original device; the written recovery phrase restores on any compatible device." }
  ],
  "blocks": [
    {
      "h": "How the encrypted backup works",
      "p": [
        "On a Trezor Model T, the SD card backup option creates an encrypted copy of the seed on a microSD card inserted into the device. The backup is encrypted with keys derived from the device's secrets and the PIN, so the card does not contain readable words and cannot be used by itself on another computer. To restore, the same device (or a compatible one) is used with the card and the PIN.",
        "Some wallets and tools also offer an encrypted keystore file (for a single account) or a password-protected archive. Those protect one account or a file, not a BIP-39 seed phrase. Do not treat an export file as a substitute for a recovery phrase."
      ],
      "table": {
        "head": ["Backup type", "Encrypted", "What it restores", "If found by an attacker"],
        "rows": [
          ["Paper or steel seed phrase", "No", "Whole wallet on any compatible device", "Full control immediately"],
          ["Trezor SD card backup", "Yes, tied to device and PIN", "Wallet with the device/PIN", "Needs the device and PIN; risky if both are taken"],
          ["Encrypted keystore JSON", "Yes, with password", "One account", "Password guessing offline"],
          ["Cloud note or photo", "Sometimes", "Whatever is in it", "Likely compromised — never store seeds there"]
        ]
      }
    },
    {
      "h": "Storing an SD or file backup safely",
      "p": [
        "Keep the card or file offline in a different place from the device, just as you would keep a second copy of a paper backup. Do not upload it to cloud storage or email it to yourself. The PIN for the device must be remembered separately; a card without the PIN or a PIN without the card is not enough, which is a benefit for theft but also a risk if you forget one.",
        "Check the backup is usable while everything still works: note the first address, wipe and restore once using the SD card backup, and confirm the address comes back. A backup that has never been restored is a hope, not a backup."
      ],
      "ul": [
        "<b>Never rely on the card alone.</b> Keep a written or steel seed phrase somewhere separate.",
        "<b>Do not store the PIN with the card.</b> The PIN is the lock; keep it in your head or a separate place.",
        "<b>Test the restore.</b> Recover on a spare device or after a reset before trusting it.",
        "<b>Never upload the file.</b> Cloud sync spreads a backup to every device you own."
      ]
    },
    {
      "h": "When to prefer the written phrase",
      "p": [
        "A plain BIP-39 phrase written on paper or stamped on steel can be restored on any compatible wallet, while an encrypted SD backup may depend on the vendor's device and firmware. For long-term portability, the written phrase plus a passphrase, stored separately, remains the standard. Use an encrypted file backup as an extra copy kept under a different lock, not as your only plan."
      ],
      "note": "If you own a hardware wallet that supports storage of encrypted backups, check whether the backup includes the passphrase. Usually it does not, so a passphrase-protected wallet still needs the passphrase separately."
    }
  ],
  "faq": [
    {
      "q": "Is a Trezor SD card backup safe if someone steals the card?",
      "a": "The backup is encrypted with the device's PIN and key, so the card alone should not reveal the seed. Turn on the PIN, keep the card separate from the device, and consider the card compromised if both go missing together."
    },
    {
      "q": "Can I restore a Trezor SD backup onto another brand of hardware wallet?",
      "a": "No. It is a Trezor-specific encrypted format. For cross-vendor restoration you need the written recovery phrase (and passphrase), which is why a seed phrase backup remains essential."
    },
    {
      "q": "What is a keystore JSON file?",
      "a": "It is an encrypted file holding one account's private key, used by tools such as geth. It restores only that account and requires its password; it is not a BIP-39 seed phrase."
    },
    {
      "q": "Should I keep both the written phrase and the SD backup?",
      "a": "Yes, in separate secure places. The written phrase gives portability and recovery if the device fails; the encrypted SD backup is a convenient second copy protected by the device PIN."
    }
  ],
  "links": [
    { "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html", "t": "Fake or tampered hardware seed", "d": "How to spot a device that arrived with a pre-set seed phrase." },
    { "h": "/qa/crypto-ledger-live-synchronization-error.html", "t": "Ledger Live synchronization error", "d": "How to fix a sync error and resync the account list." },
    { "h": "/qa/crypto-wallet-seed-phrase-steel-plate-split-backup.html", "t": "Steel plate and split backups", "d": "How steel plates and split backups compare with a plain written phrase." }
  ]
},
{
  "slug": "crypto-hardware-wallet-linux-udev-not-detected",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Linux",
  "question": "Why can't my browser or Ledger Live find my hardware wallet on Linux?",
  "shortQ": "On Linux, USB devices are owned by root unless a udev rule grants access to your user, so browser extensions and Ledger Live or Trezor Suite often cannot open the device even when the cable is fine; installing the vendor's udev rules (or the suite's own rule file), adding your user to the plugdev group, reloading udev and replugging the device usually fixes detection without changing anything on the wallet",
  "title": "Hardware Wallet Not Detected on Linux: udev Rules Fix | AutoCat",
  "desc": "Linux needs udev rules and the right group membership before apps can access a Ledger or Trezor over USB; the wallet itself is fine.",
  "keywords": "ledger not detected linux, trezor linux udev, udev rules ledger, plugdev group hardware wallet, phantom ledger linux, chrome hid ledger linux, linux hardware wallet permission",
  "lede": "A hardware wallet that works on Windows or macOS can appear completely dead on Linux. The device enumerates on USB, but the operating system gives ordinary users no permission to open it unless a udev rule says otherwise. WebHID in Chrome and the vendor's desktop app both hit that permission wall, and the error message is vague: device not found or TransportError.",
  "short": [
    { "b": "Linux blocks USB access by default.", "t": "Without a udev rule the device node belongs to root, so browser extensions and desktop apps cannot open it as a normal user." },
    { "b": "Install the vendor's udev rules.", "t": "Ledger Live and Trezor Suite ship udev rules; installing them and reloading the rules grants the right permissions." },
    { "b": "Then replug the device.", "t": "After the rule is loaded and your user is in the right group, unplug and reconnect the hardware wallet and restart the browser." }
  ],
  "blocks": [
    {
      "h": "Steps to fix detection",
      "p": [
        "First confirm the cable and port work with another device, and make sure the device screen is unlocked and on the dashboard. Then install the vendor's udev rules. Ledger Live provides a script to install them; Trezor Suite ships its own rule file. After installing, add your user to the group the rules use (often plugdev) and reload udev.",
        "Log out and back in for the group change to take effect, replug the hardware wallet, restart the browser, and check again. If the browser still cannot see it, close other apps that might hold the USB device, such as Ledger Live while you use a browser wallet."
      ],
      "code": {
        "lines": [
          "# add your user to the group used by the udev rules (usually plugdev)",
          "sudo usermod -aG plugdev $USER",
          "",
          "# reload udev rules after installing the vendor's rule file",
          "sudo udevadm control --reload-rules",
          "sudo udevadm trigger",
          "",
          "# then log out and back in, replug the device, restart the browser",
          "# check that the device is listed:",
          "lsusb",
          "",
          "# Ledger Live on Linux also ships a udev install script:",
          "#   scripts/install_udev_rules.sh (run with sudo)"
        ]
      }
    },
    {
      "h": "What the symptoms look like",
      "p": [
        "The most common symptom is Ledger Live saying the device is disconnected while the device screen is on and shows the dashboard. In Phantom or another browser wallet, the Ledger option greys out or returns TransportError, and the Chrome WebHID chooser lists nothing. The same device works immediately on another computer, which confirms the wallet itself is fine."
      ],
      "table": {
        "head": ["Symptom", "Likely cause", "Fix"],
        "rows": [
          ["Ledger Live disconnected, device is on", "udev permissions", "Install udev rules, add plugdev, reload"],
          ["Browser wallet cannot see Ledger", "WebHID permission or browser running behind the rules", "Restart browser after reloading rules"],
          ["Trezor Suite says bridge not running", "Trezor Bridge or udev not installed", "Install Trezor Suite bridge and its rule file"],
          ["Device appears in lsusb but not in apps", "Another app has the USB device", "Close Ledger Live or other wallet apps, then retry"]
        ]
      }
    },
    {
      "h": "If the rules do not fix it",
      "p": [
        "Check for a Chromium snap or Flatpak sandbox that does not have USB permission; running Chrome from a distribution package often works where the sandboxed build cannot reach the device. On a headless server or a remote desktop, forward the USB device intentionally rather than expecting it to appear. If the device shows a PIN prompt but never reaches the computer, the problem is the cable or port, not udev."
      ],
      "note": "Changing udev rules changes permissions on your computer only. It does not modify the hardware wallet, its firmware or its seed."
    }
  ],
  "faq": [
    {
      "q": "Why does my Ledger work on Windows but not on Linux?",
      "a": "Windows grants the user access to the USB device by default. Linux requires a udev rule and group membership to let a normal user open it; without that rule Ledger Live sees nothing even though lsusb lists the device."
    },
    {
      "q": "How do I install Ledger udev rules on Linux?",
      "a": "Use the install script that ships with Ledger Live, run with sudo, then add your user to the plugdev group, reload udev and log out and back in. Replug the device and restart Ledger Live."
    },
    {
      "q": "Is it the cable or the driver?",
      "a": "If the device turns on and charges but apps do not see it, it is usually udev or another app holding the USB device. If nothing appears in lsusb, swap the cable or port first."
    },
    {
      "q": "Do I need to reinstall my wallet after fixing udev?",
      "a": "No. The wallet and firmware are unchanged. The udev rule only lets Linux programs talk to the device; your accounts and seed remain the same."
    }
  ],
  "links": [
    { "h": "/qa/crypto-trezor-bridge-device-not-recognized.html", "t": "Trezor device not recognized", "d": "Why Trezor Suite may not recognize the device on Windows or Linux." },
    { "h": "/qa/solana-ledger-transport-error-device-not-found.html", "t": "Ledger TransportError device not found", "d": "How to fix a Ledger connection error on a computer." },
    { "h": "/qa/solana-phantom-hardware-ledger-usb-hid.html", "t": "Phantom Ledger USB HID not detected", "d": "Why Phantom may not detect a Ledger over USB and how to fix it." }
  ]
},
{
  "slug": "crypto-hardware-wallet-usb-disconnect-mid-transaction",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Connection",
  "question": "Why does my Ledger or Trezor disconnect in the middle of a transaction over USB?",
  "shortQ": "A USB drop mid-signature is usually power or connection rather than the wallet: a loose cable or hub, a USB port that sleeps to save power, a phone adapter that cannot supply enough current, or a browser releasing WebHID after the tab loses focus; use a direct port with the original cable, disable USB selective suspend, and re-open the transaction — an interrupted signature either does not happen or is discarded, so check the explorer before retrying",
  "title": "Hardware Wallet Disconnects in the Middle of a Transaction | AutoCat",
  "desc": "USB drops during signing usually come from hubs, cables, power saving or WebHID focus; use a direct port and check whether the transaction was signed.",
  "keywords": "ledger disconnects during transaction, trezor usb disconnect, hardware wallet connection lost, ledger usb power saving, webhid disconnect chrome, hardware wallet mid transaction",
  "lede": "The hardware wallet screen is showing the transaction, you press confirm, and the computer says the device was disconnected. It is alarming, but in almost every case the transaction never reached the network: a signature that was interrupted is not broadcast. The cause is normally the physical or power path between the device and the computer, not the seed or the firmware.",
  "short": [
    { "b": "The cable, hub or port is the usual culprit.", "t": "Thin cables, unpowered hubs and front-panel ports drop voltage when the device draws current during signing." },
    { "b": "Power saving can suspend the USB port.", "t": "Operating-system USB selective suspend can power down the port mid-transaction after a short idle or when a laptop is on battery." },
    { "b": "An interrupted signature is not a transaction.", "t": "If the signature did not finish, nothing was sent. Check the explorer or the wallet's activity before you retry." }
  ],
  "blocks": [
    {
      "h": "Common causes",
      "p": [
        "The hardware wallet draws power from the USB port, and the brief spike when it wakes the screen or processes a signature can be enough to drop a weak connection. Unpowered hubs, long or thin cables, worn connectors and USB ports that sleep are the usual causes. On a phone, a USB-C adapter that does not deliver enough power shows the same symptom.",
        "On a computer, the browser can also drop the device: Chrome's WebHID releases access when the tab is in the background on some systems, or after the display sleeps. The wallet asks you to reconnect, and the transaction prompt in the browser may be stale."
      ],
      "table": {
        "head": ["Cause", "Symptom", "Fix"],
        "rows": [
          ["Unpowered hub or extension cable", "Drops when the screen wakes or at confirm", "Plug directly into the computer with the original cable"],
          ["USB selective suspend", "Drops after a short pause on battery", "Disable USB power saving for that port or stay on mains"],
          ["Browser tab backgrounded", "WebHID loses the device when you switch tabs", "Keep the wallet tab in front while confirming"],
          ["Phone adapter underpowered", "Disconnects on long transactions", "Use a powered adapter or a computer"],
          ["Another app grabs the device", "Ledger Live and the browser compete", "Close one app before using the other"]
        ]
      }
    },
    {
      "h": "What to do when it happens",
      "p": [
        "Do not press confirm again immediately on the device without looking. First read the device screen: if it says the transaction was cancelled or returned to the dashboard, the signature did not complete. Check the wallet's activity list or the block explorer for the transaction hash; if nothing is there, nothing was broadcast and you can reconnect and start again.",
        "Reconnect with a direct port and the original cable, keep the tab in front, and try again. If the transaction reappears, confirm it on the device as usual. If the device shows a different nonce or a replacement prompt, the earlier attempt may have been partially accepted by the dApp, so check pending transactions before signing."
      ],
      "ul": [
        "<b>Check the explorer first.</b> An interrupted signature leaves no transaction on chain.",
        "<b>Use the original cable directly.</b> Hubs and extension cables are the most common cause.",
        "<b>Keep the tab in front.</b> WebHID can lose the device when the tab is backgrounded.",
        "<b>Cancel stale prompts.</b> Close the old dApp popup and start the transaction again cleanly."
      ]
    },
    {
      "h": "Preventing it",
      "p": [
        "Charge the hardware wallet before a long session and connect it directly to a rear port on a desktop or the main port on a laptop. On Windows, turn off 'Allow the computer to turn off this device to save power' for the USB root hubs; on Linux, disable autosuspend for the device. On a phone, avoid cheap adapters. A stable connection is a small step that removes a whole class of confusing errors."
      ],
      "note": "A USB disconnect cannot leak the seed or sign an unwanted transaction. It can, however, leave the dApp in a confused state — so check what the wallet and the explorer show before retrying."
    }
  ],
  "faq": [
    {
      "q": "Did my transaction go through if the Ledger disconnected?",
      "a": "Usually no. If the signature did not finish, nothing was broadcast. Check the explorer or your wallet's activity; if no transaction hash exists, you can safely reconnect and try again."
    },
    {
      "q": "Why does my Ledger keep disconnecting on a USB hub?",
      "a": "Unpowered hubs and long cables cannot supply steady power. Connect the wallet directly to a port on the computer with the original cable and turn off USB power saving."
    },
    {
      "q": "Is my crypto at risk after a disconnect during signing?",
      "a": "No. An interrupted signing session does not expose the key or move funds. The wallet returns to its normal state once reconnected."
    },
    {
      "q": "Why does Chrome lose the Ledger when I switch tabs?",
      "a": "Chrome's WebHID access can be released or the page suspended when a tab is backgrounded. Keep the wallet tab in front while you confirm, and reconnect if it asks."
    }
  ],
  "links": [
    { "h": "/qa/solana-ledger-transport-error-device-not-found.html", "t": "Ledger TransportError device not found", "d": "How to fix a Ledger connection error on a computer." },
    { "h": "/qa/crypto-ledger-live-synchronization-error.html", "t": "Ledger Live synchronization error", "d": "How to fix a sync error after reconnecting the device." },
    { "h": "/qa/crypto-trezor-bridge-device-not-recognized.html", "t": "Trezor device not recognized", "d": "Why Trezor Suite may not recognize the device on Windows or Linux." }
  ]
}
,
{
  "slug": "crypto-hardware-wallet-open-source-attestation-proof",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Trust",
  "question": "What does open-source firmware or attestation actually prove on a hardware wallet?",
  "shortQ": "The two prove different things: open-source firmware lets anyone read, rebuild and compare the code meant to run on the device, while attestation is a cryptographic proof from the secure element that the device runs genuine, unmodified firmware signed by the vendor; neither alone proves the seed never leaves the chip — that depends on the hardware design and on the firmware actually matching the published source",
  "title": "Hardware Wallet Open Source and Attestation: What It Proves | AutoCat",
  "desc": "Open-source firmware lets you audit the code, while attestation proves the device runs genuine firmware; neither by itself guarantees the seed never leaves the chip.",
  "keywords": "hardware wallet open source firmware, hardware wallet attestation, trezor open source, ledger attestation, secure element genuine check, verifiable hardware wallet, firmware attestation meaning",
  "lede": "Buyers of hardware wallets are told two things: the firmware is open source, and the device attests that it is genuine. Both are meaningful, and people often blur them into 'the wallet is verified'. In practice one is about whether the code can be inspected and rebuilt, and the other is about whether the specific device in your hand is running the vendor's signed firmware. Neither is a mathematical proof about the rest of the hardware.",
  "short": [
    { "b": "Open source lets the code be checked.", "t": "Anyone can read the firmware source, look for backdoors and rebuild it, and the community can compare a build against the vendor's release." },
    { "b": "Attestation proves what runs on the device.", "t": "The secure element signs a statement that the firmware it booted is genuine and unmodified, which the companion app verifies against the vendor's keys." },
    { "b": "Neither proves the whole physical device.", "t": "Attestation cannot see inside the display, buttons or wiring, and open source is only as good as whether the shipped binary matches the published source." }
  ],
  "blocks": [
    {
      "h": "What each guarantee covers",
      "p": [
        "Open-source firmware means the code is published under a licence anyone can inspect. Trezor's firmware is open source; Ledger publishes the operating system and some apps as open source while its secure element firmware has closed components. A reviewer can check whether the code includes an obvious way to send the seed out, and the community can ask for reproducible builds so that the binary on the device can be rebuilt from the source.",
        "Attestation is the vendor's own cryptographic check that the device is genuine and its firmware has not been tampered with. Ledger Live's genuine check and Trezor's firmware signature verification fall into this category. It is verified with the vendor's signing key, so it proves the device runs what the vendor signed — not that the vendor's code is bug-free or benevolent."
      ],
      "table": {
        "head": ["Guarantee", "What it proves", "What it cannot prove"],
        "rows": [
          ["Open-source code", "The published code can be audited and rebuilt", "That the binary on the device matches the published code"],
          ["Attestation / genuine check", "The device runs signed, unmodified vendor firmware", "That the firmware is bug-free or that hardware has no backdoor"],
          ["Reproducible build", "The binary matches a build from the public source", "That the display or buttons are honest"],
          ["Secure element", "Keys are stored and used inside a hardened chip", "That the chip has no vulnerability"]
        ]
      }
    },
    {
      "h": "Where the trust still sits",
      "p": [
        "A hardware wallet is a chain of trust: the chip's secure storage, the firmware that drives it, the display you read, and the companion app you check on. Each guarantee covers one link. A closed secure element is trusted because it is hard to extract keys from, while the open-source firmware is trusted because people can read it. The display is usually much harder to verify, which is why a tampered device sold through an unofficial channel is a real risk even when the app says the firmware is genuine.",
        "None of this makes hardware wallets unsafe; they are still the strongest common way to store keys. It just means 'open source' and 'attested' are not synonyms for 'audited everything'."
      ],
      "ul": [
        "<b>Buy from the official source.</b> A genuine device from a fake store is the classic way around every guarantee.",
        "<b>Run the genuine check.</b> Let the companion app verify the device before you put real funds on it.",
        "<b>Prefer reproducible builds where offered.</b> They close the gap between source and binary.",
        "<b>Check the firmware version.</b> An out-of-date device should be updated through the official app."
      ]
    },
    {
      "h": "The practical takeaway",
      "p": [
        "For a user, the useful test is not whether the firmware is open source in principle but whether the device you bought passes the genuine check, came from the vendor and runs the latest official firmware. Those are things you can verify in a minute. The deeper guarantees are why you choose a brand; they are not something you can check yourself on every transaction."
      ],
      "note": "The strongest protection you control is still keeping the seed offline and reading the device screen. Open-source code and attestation back that up; they do not replace it."
    }
  ],
  "faq": [
    {
      "q": "Is open-source firmware safer than closed-source firmware?",
      "a": "It gives independent reviewers a way to look for backdoors and, with reproducible builds, to check the shipped binary. Closed components can still be well designed, but you trust the vendor's word rather than inspectable code."
    },
    {
      "q": "What does a hardware wallet attestation prove?",
      "a": "It proves the device is running firmware signed by the vendor and has not been modified. It does not prove the firmware has no bugs or that the display cannot be tampered with."
    },
    {
      "q": "Does attestation stop a scammer from shipping a tampered device?",
      "a": "It makes a tampered or counterfeit device fail the genuine check in the official app, which is why running that check before use matters. A device that arrives with a pre-set seed is still a scam regardless of the check."
    },
    {
      "q": "Can I verify the firmware myself?",
      "a": "If the project offers reproducible builds and signing, you can rebuild the source and compare the hash with the firmware on the device. Most users rely on the official app's genuine check instead."
    }
  ],
  "links": [
    { "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html", "t": "Fake or tampered hardware seed", "d": "How to spot a device that arrived with a pre-set seed phrase." },
    { "h": "/qa/crypto-fake-ledger-live-popup-seed.html", "t": "Fake Ledger Live popup asking for seed", "d": "Why a popup or email asking to verify Ledger Live is a scam." },
    { "h": "/qa/crypto-hardware-wallet-fake-online-store-avoid.html", "t": "Avoiding fake hardware wallet stores", "d": "How to buy a hardware wallet from an official source." }
  ]
},
{
  "slug": "crypto-hardware-wallet-fake-online-store-avoid",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Buying Safely",
  "question": "How do I avoid buying a hardware wallet from a fake online store?",
  "shortQ": "Buy only from the manufacturer's own website or a reseller listed on it, type the address yourself and check the certificate, and remember that search ads, marketplace listings and 'discount' sites are the usual fakes — a genuine seller never supplies a pre-written seed phrase, and a device from an unknown source should be passed through the official companion app's genuine check before you trust it",
  "title": "Buying a Hardware Wallet: How to Avoid Fake Stores | AutoCat",
  "desc": "Buy hardware wallets only from the official site or an authorised reseller, type the URL yourself, and never trust a seller who supplies a seed phrase.",
  "keywords": "fake ledger store, fake trezor website, buy hardware wallet safe, hardware wallet search ad scam, counterfeit hardware wallet, ledger official reseller, trezor official store",
  "lede": "Hardware wallets are small and expensive enough that counterfeit and lookalike stores exist for them. The scam can be a fake website that takes your card details and ships nothing, or a lookalike domain that ships a tampered device with a seed phrase already inside. Both are avoidable with a little care about where the device comes from.",
  "short": [
    { "b": "Go to the vendor's site by typing it.", "t": "Search ads and marketplace results can point to lookalike domains; type ledger.com or trezor.io directly and check the padlock and certificate." },
    { "b": "A pre-set seed phrase is always a scam.", "t": "A real device asks you to create your own recovery phrase during setup. A card with words in the box means someone else knows the seed." },
    { "b": "Run the genuine check.", "t": "Even from a good shop, connect the device to the official app and run its genuine verification before you generate a wallet." }
  ],
  "blocks": [
    {
      "h": "How fake stores get your money or your seed",
      "p": [
        "A fake store copies the official design and buys search ads or uses confusing domains — a hyphen, an extra word, a different top-level domain. If it only wants payment, you lose the money. If it ships a device, the device may be a counterfeit or a genuine one that the seller pre-initialised with a seed they wrote down; when you fund it, they sweep the balance.",
        "Marketplaces add another layer: a third-party seller may be legitimate or may send a returned or tampered device. The box may look sealed. The only reliable checks are the source and the genuine check in the official app."
      ],
      "table": {
        "head": ["Where you buy", "Risk", "What to do"],
        "rows": [
          ["Official vendor website", "Lowest", "Type the URL yourself; check the certificate"],
          ["Authorised reseller from the vendor's list", "Low", "Confirm the reseller is listed on the official site"],
          ["Marketplace third-party seller", "Medium to high", "Reset and genuine-check the device; return if pre-initialised"],
          ["Search ad or social link", "High", "Do not use; go to the official site directly"],
          ["Second-hand deal", "High", "Wipe and re-key the device, or prefer a new one"]
        ]
      }
    },
    {
      "h": "Checking the device when it arrives",
      "p": [
        "Open the box and look for anything missing: no manual with a seed phrase, no card with words, and the device should not come already initialised with an account. Connect it to a computer and open the official companion app from the vendor's site, then run the genuine check. On a Ledger, Ledger Live's genuine check reports whether the device is genuine; on a Trezor, Trezor Suite verifies the firmware signature.",
        "Then reset the device to factory settings if it was not newly sealed, generate a new wallet on the device, write down the phrase yourself, and send a small test amount first. Store the device away from the written backup."
      ],
      "ul": [
        "<b>No seed phrase in the box.</b> If words are included, return the device; never use them.",
        "<b>Genuine check first.</b> Do it before setting a PIN or funding the wallet.",
        "<b>Update firmware via the official app only.</b> Never from a link in a chat or an unknown site.",
        "<b>Keep the receipt.</b> If the genuine check fails, return it through the seller you bought from."
      ]
    },
    {
      "h": "If you already bought from a suspicious site",
      "p": [
        "If the device has been funded and you have any doubt about its source, treat the seed as exposed and move the funds to a new wallet generated on a device you trust, without trusting the old wallet again. Check the card or device was not pre-initialised. If it was, assume the seller has the seed and sweep the balance to a new address you control."
      ],
      "warn": "A shop that sells a hardware wallet already set up 'for convenience' or sends a recovery phrase with it is a scam. Genuine vendors never know or supply your seed phrase."
    }
  ],
  "faq": [
    {
      "q": "Is it safe to buy a Ledger or Trezor on Amazon?",
      "a": "Marketplace stock can come from third-party sellers, and tampered or used devices have appeared there. If you do buy from a marketplace, make sure it is the official brand store, and always reset and run the genuine check before use."
    },
    {
      "q": "How do I know a hardware wallet store is official?",
      "a": "Type the vendor's known domain yourself rather than clicking an ad. Confirm the reseller appears on the vendor's official reseller list, look at the URL and certificate, and check the payment page is on the same domain."
    },
    {
      "q": "The device came with a seed phrase card — what does that mean?",
      "a": "It is a scam. A genuine device never comes with a recovery phrase; the owner creates it on the device during setup. If funds were sent to that device, move them to a new wallet immediately."
    },
    {
      "q": "What is the genuine check in Ledger Live?",
      "a": "It is a cryptographic verification that the connected device is a genuine Ledger running unmodified firmware. Run it before you set up a wallet or transfer funds."
    }
  ],
  "links": [
    { "h": "/qa/crypto-google-search-ad-fake-wallet-site.html", "t": "Fake wallet site from a search ad", "d": "How a lookalike MetaMask or Ledger page from a search ad is spotted." },
    { "h": "/qa/crypto-android-apk-fake-wallet-clone.html", "t": "Fake wallet APK clone", "d": "How to spot a side-loaded or cloned wallet app." },
    { "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html", "t": "Fake or tampered hardware seed", "d": "How to spot a hardware wallet that arrived with a pre-set seed phrase." }
  ]
},
{
  "slug": "crypto-hardware-wallet-seed-never-typed-computer",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Seed Handling",
  "question": "Should a hardware wallet seed phrase ever be typed on a computer keyboard?",
  "shortQ": "No. The point of a hardware wallet is that the seed never touches a general-purpose computer, where malware, a keylogger, a clipboard watcher or a screen capture can read it; enter the words on the device's own buttons or screen during a restore, write the backup by hand, and if a vendor tool or website asks you to type the phrase on your computer or phone, treat it as a phishing attempt",
  "title": "Should a Hardware Wallet Seed Ever Touch a Keyboard? | AutoCat",
  "desc": "A hardware wallet seed should only be entered on the device itself; typing it on a computer exposes it to keyloggers, malware and screen capture.",
  "keywords": "type seed phrase on computer, ledger seed phrase keyboard, trezor recover on device, hardware wallet restore entry, seed phrase keylogger, enter seed phrase safely",
  "lede": "A hardware wallet's promise is simple: the secret stays inside the device. Every time the words are typed on a computer or a phone, that promise is broken for the duration of the typing. Keyloggers, clipboard tools, browser extensions and even a screen recording app can capture the phrase as it is entered, and once a phrase is seen once, the wallet is effectively open.",
  "short": [
    { "b": "The device has its own entry method.", "t": "Ledger and Trezor let you enter recovery words with the device buttons or touchscreen, so the phrase never reaches the computer's keyboard." },
    { "b": "A computer or phone keyboard is untrusted.", "t": "Malware, a keylogger or a malicious extension can record keystrokes; a screen or clipboard capture can copy a pasted phrase." },
    { "b": "Any prompt to type the seed elsewhere is phishing.", "t": "Support agents, websites and popups that ask for the recovery phrase are trying to take the wallet; no genuine update or fix needs it." }
  ],
  "blocks": [
    {
      "h": "Where the phrase should and should not go",
      "p": [
        "When you set up a hardware wallet, the device generates the words and shows them on its own screen. You write them down by hand on paper or a steel plate. When you restore, you enter the words on the device itself — letter by letter or by picking each word from the list on the screen. The computer or phone only relays the unlocked device's output; it never needs the words.",
        "The one common exception is a hardware model without on-device seed input, where a companion app may ask for words on the computer. Even then the words are exposed to that computer, so do it only on a clean machine, and prefer a model that supports on-device entry."
      ],
      "table": {
        "head": ["Action", "Safe?", "Why"],
        "rows": [
          ["Writing the words by hand from the device screen", "Yes", "The words stay off any keyboard"],
          ["Entering the words on the device during restore", "Yes", "The phrase stays inside the hardware wallet"],
          ["Typing words into a website 'seed checker'", "No", "Harvesting attempt"],
          ["Typing words into a computer wallet app", "Risky", "Keylogger or malware can read them"],
          ["Photographing the device screen", "No", "Cloud sync copies the photo everywhere"]
        ]
      }
    },
    {
      "h": "If you must type the words somewhere",
      "p": [
        "If your only option is entering a seed in software — for example importing a wallet into an app to move funds — do it on a machine you trust and are about to retire, or better, on an offline device. After the funds have moved to a new wallet, treat the old phrase as exposed and never use it again. A phrase that ever passed through a keyboard should be considered compromised at the first opportunity.",
        "Never type the phrase into a support chat, an email, a Google Doc, a note app that syncs, or a 'wallet recovery' service. The only place a seed phrase belongs is the hardware wallet screen or a hand-written backup."
      ],
      "ul": [
        "<b>Restore on the device.</b> Use on-device word entry even if it takes longer.",
        "<b>Do not paste the seed.</b> A clipboard watcher can read it.",
        "<b>Check for a webcam or screen recorder.</b> A clean room and a clean computer beat a helpful app.",
        "<b>Retire an exposed phrase.</b> Once typed, move funds to a new seed."
      ]
    },
    {
      "h": "Scams that start with 'type your phrase to verify'",
      "p": [
        "Fake wallet updates, fake Ledger Live popups and fake Trezor support messages all want the same thing: the recovery phrase typed on a computer or phone. No genuine vendor update, refund or verification asks for it. If a device or app seems to demand the phrase for a fix, stop and contact the vendor through the address on its official website."
      ],
      "warn": "A seed phrase typed on a keyboard is a seed phrase that may already be copied. If you have ever typed it on a computer, create a new wallet and move your funds."
    }
  ],
  "faq": [
    {
      "q": "Can I restore a Ledger by typing the words on the computer?",
      "a": "Ledger supports recovery on the device itself, and that is the safe route. Typing the words into a computer app exposes them to keyloggers; avoid it even if some tool offers the option."
    },
    {
      "q": "Is it safe to type a seed phrase in Trezor Suite?",
      "a": "Trezor lets you enter the seed on the device for many models. Typing it into Suite on the computer exposes the words to that machine, so use the device's own entry method whenever it is offered."
    },
    {
      "q": "What if my hardware wallet has no on-device seed entry?",
      "a": "Older models may rely on the host for entering recovery words. Do it only on a clean computer you trust, and consider moving to a model with on-device entry for long-term use."
    },
    {
      "q": "Does writing the words down on paper count as exposing them?",
      "a": "No, as long as the paper stays offline and hidden. Writing by hand from the device screen does not involve a keyboard or a camera; just never photograph the paper or store it online."
    }
  ],
  "links": [
    { "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html", "t": "Typed a seed phrase on a site", "d": "What to do right now if a phishing page saw your words." },
    { "h": "/qa/crypto-fake-ledger-live-popup-seed.html", "t": "Fake Ledger Live popup asking for seed", "d": "Why a popup or email asking to verify Ledger Live is a scam." },
    { "h": "/qa/crypto-wallet-verify-seed-backup-second-device.html", "t": "Verify a seed backup safely", "d": "How to test a backup on a second device without exposing it." }
  ]
},
{
  "slug": "crypto-hardware-wallet-contract-call-zero-value-unknown",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Contract Data",
  "question": "Why does my hardware wallet show a contract call with 0 value and no recipient I recognize?",
  "shortQ": "A zero-value call still runs contract code, and if it is to an unknown contract the hardware wallet may show only the contract address and calldata, or a blind-signing warning; a 0-value transaction is the normal shape of an ERC-20 approve, a Permit2 or NFT delegation or a proxy sweep, so do not read 0 value as harmless — decode the function selector and check the contract before approving",
  "title": "Hardware Wallet Contract Call: 0 Value, Unknown Target | AutoCat",
  "desc": "A 0-value contract call can still approve tokens or change permissions; an unknown target on the device screen is a reason to decode it before signing.",
  "keywords": "hardware wallet zero value contract call, ledger contract call 0 eth, unknown contract hardware wallet, ledger approve contract data, 0 value transaction dangerous, decode calldata hardware wallet",
  "lede": "A transaction that sends 0 ETH looks harmless next to one that sends a large amount. But most of the dangerous permissions in crypto are granted by calls that send no native token at all: an ERC-20 approve, a setApprovalForAll, a Permit2 witness or a call into a malicious contract that will later pull your tokens. If the hardware wallet cannot decode the target, its screen gives you a contract address and little else.",
  "short": [
    { "b": "Zero value does not mean zero effect.", "t": "A call can change an allowance, an operator approval or another contract's state while sending no ETH." },
    { "b": "An unknown target removes the device's help.", "t": "If the contract is not in the clear-signing registry, the device can show only the address and raw data or a blind-signing prompt." },
    { "b": "Decode the selector before signing.", "t": "The first four bytes of calldata identify the function; look them up and check the target address on an explorer." }
  ],
  "blocks": [
    {
      "h": "What a 0-value call can be",
      "p": [
        "Contract calls carry a function selector and arguments. Approve, setApprovalForAll, permit, increaseAllowance and many proxy or multicall functions do not need to send ETH or SOL; the effect is in the contract state. A drainer can therefore ask for a 0-value transaction that looks tiny in a wallet that only highlights the value field.",
        "On a hardware wallet with clear signing, the device decodes the known function and shows it as an approval or transfer with the amount. Without clear signing it shows the contract address and a blind-signing warning — a 0-value call to an address you do not recognise is a strong signal to stop."
      ],
      "table": {
        "head": ["Selector / function", "What the call does", "Why 0 value is risky"],
        "rows": [
          ["approve(address,uint256)", "Sets an ERC-20 allowance for a spender", "No ETH moves; the spender can later pull tokens"],
          ["setApprovalForAll(address,bool)", "Gives an operator control of all NFTs in a collection", "No ETH moves; the operator can transfer them"],
          ["permit / Permit2", "Signs or relays an allowance off-chain", "Look like a harmless message or call"],
          ["multicall / execute", "Runs several calls in one transaction", "Hides an approval among plain transfers"],
          ["unknown selector", "Whatever the contract implements", "Could be anything, including a sweep"]
        ]
      }
    },
    {
      "h": "How to check it before approving",
      "p": [
        "Look at the contract address on a block explorer — not one your wallet links to, but a search you type yourself. If it is verified, read the contract name and the function at the selector. Decode the calldata with an explorer or a simulation tool; the decoded call tells you the spender and amount for an approval, or the calls bundled in a multicall.",
        "Check the dApp you came from. If the site asked for a 'claim' or 'verify' and the transaction is a setApprovalForAll or an unlimited approve to a contract you have never seen, reject it. Known protocols have published contract addresses you can compare."
      ],
      "ul": [
        "<b>Match the contract to the dApp.</b> The official documentation lists the router or contract address.",
        "<b>Read the decoded function.</b> A 0-value approve is still an approval; treat it like one.",
        "<b>Use a simulator.</b> A wallet that shows balance changes and function names makes the effect of a 0-value call visible.",
        "<b>If the device cannot decode it,</b> do not enable blind signing on trust of the website."
      ]
    },
    {
      "h": "When the target is genuinely unknown",
      "p": [
        "Sometimes a legitimate new protocol uses a fresh contract that the device cannot decode yet. In that case the safe path is to simulate the transaction in a browser wallet that shows the decoded call and the balance diff, verify the address against the protocol's official docs, and only then approve — accepting that the device screen alone cannot confirm it. If you cannot verify it at all, wait."
      ],
      "warn": "Malware can replace the recipient or calldata in the computer's interface while the hardware wallet shows a 0-value call to an unfamiliar contract. Read the device screen for the contract address and compare it, not the website."
    }
  ],
  "faq": [
    {
      "q": "Is a 0 ETH transaction always harmless?",
      "a": "No. Most token approvals and many permission changes send no ETH. The effect is in the contract state, so read the decoded function and the contract address."
    },
    {
      "q": "Why does my hardware wallet show a contract address instead of a name?",
      "a": "The contract is not in the device's clear-signing registry or the firmware cannot decode the function. Check the address on an explorer and simulate before approving."
    },
    {
      "q": "What is a setApprovalForAll call?",
      "a": "It lets an operator transfer all NFTs of a collection you own. Draining sites use it because it needs no ETH and gives the attacker broad control of your NFTs until revoked."
    },
    {
      "q": "How do I decode a function selector?",
      "a": "Look up the first four bytes of the calldata in a selector database such as 4byte.directory or an explorer's decoded input view. That tells you the function name and arguments."
    }
  ],
  "links": [
    { "h": "/qa/solana-setauthority-drainer-signature-check.html", "t": "SetAuthority drainer signature", "d": "How one SetAuthority signature can empty a Solana wallet." },
    { "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", "t": "setApprovalForAll NFT drainer", "d": "How setApprovalForAll drains a wallet and how to revoke it." },
    { "h": "/qa/crypto-signing-contract-function-selector-check.html", "t": "Decode a function selector", "d": "How to check which contract function a selector invokes." }
  ]
},
{
  "slug": "crypto-hardware-wallet-vendor-seed-card-backup",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Hardware · Backup",
  "question": "I wrote my 24-word seed on the card that came with the wallet — is that enough?",
  "shortQ": "The card is just paper in a wallet-shaped box: one handwritten copy can burn, get wet, fade, be photographed or be found together with the device, and if it sits in the same drawer as the hardware wallet then whoever finds one gets both; write the seed on a durable medium, store it away from the device, keep a second copy in a separate place and never photograph it",
  "title": "Using the Vendor Seed Card for Backup: Is It Enough? | AutoCat",
  "desc": "A single vendor-provided card is ordinary paper; one copy is fragile, leaks if found with the device, and vanishes in a fire — use a durable backup away from it.",
  "keywords": "hardware wallet seed card, ledger recovery card, trezor seed card, seed phrase card safe, hardware wallet backup paper card, seed phrase stored with device",
  "lede": "Hardware wallets usually come with a small card or sheet for writing down the recovery phrase. It is handy because it is in the box at the moment the device shows the words. It is still a single piece of paper. If it is the only copy and it lives next to the device, the setup has one fire, one flood and one burglar away from losing everything.",
  "short": [
    { "b": "One paper copy is fragile.", "t": "Fire, water, fading ink and simple misplacement destroy a single card; a seed phrase cannot be re-issued by the vendor." },
    { "b": "Storing it with the device is risky.", "t": "A thief who finds the hardware wallet and the written phrase together has the wallet and its PIN or can restore it elsewhere." },
    { "b": "Make a durable, separated backup.", "t": "Write or stamp the words on a durable medium, keep a second copy in another location, and never store a photo of the card." }
  ],
  "blocks": [
    {
      "h": "What to check about the card setup",
      "p": [
        "The vendor card is fine as a worksheet while you copy the words from the device screen. What matters is where it goes afterwards. If it stays in the box next to the hardware wallet, a single theft takes both. If it is the only copy, a fire or a spilled drink removes your only recovery route. If you photographed it 'to be safe', the photo is now in your cloud gallery.",
        "A solid setup is two copies in two different places on a medium that survives water and heat — a written paper copy in a sealed bag or a stamped steel plate — with the device stored somewhere else. A passphrase, if used, should be stored separately from both."
      ],
      "table": {
        "head": ["Where the backup is", "Problem", "Fix"],
        "rows": [
          ["The vendor card, one copy, next to the device", "Fire, loss, or theft of both together", "Make a second copy and store the two apart from the device"],
          ["A photo on your phone", "Cloud sync exposes it", "Delete it and rewrite the phrase offline"],
          ["A note in a password manager", "Account compromise or sync leak", "Keep the seed offline; a password manager is not a vault for seeds"],
          ["Paper only, single location", "Fire or flood", "Add a durable copy (steel plate) in a second location"]
        ]
      }
    },
    {
      "h": "Making a proper backup",
      "p": [
        "Write the words by hand from the device screen at setup time, clearly and in order. Check them back against the device's confirmation step. Then make a second copy in a different format or place. If you use a steel plate, stamp or engrave deliberately — never order a pre-stamped plate with your words, because the vendor would know them.",
        "Test the backup by restoring on a second device or after a wipe while everything still works. After testing, wipe the test device. Keep the hardware wallet and the backup in separate places so one search does not find both."
      ],
      "ul": [
        "<b>Never photograph the seed.</b> A cloud-synced photo is a copy you cannot delete reliably.",
        "<b>Do not store the seed in a password manager.</b> It is convenient but online and synced.",
        "<b>Separate the copies.</b> One at home and one elsewhere; neither next to the device.",
        "<b>Store a passphrase apart from the seed.</b> If you use one, it is a second secret, not part of the words."
      ]
    },
    {
      "h": "If the card is the only copy for now",
      "p": [
        "Before you fund the wallet further, make a second backup. If you cannot restore the phrase from another copy, the next step is to write it on a durable medium and store it away from the device. If the card has already been photographed or shared, create a fresh wallet and move the funds to a new seed."
      ],
      "warn": "A vendor card is not tamper-proof evidence of anything. What matters is that the words on it exist in a second safe place and that nobody else has seen them."
    }
  ],
  "faq": [
    {
      "q": "Is the card that comes with a Ledger or Trezor safe to use?",
      "a": "It is ordinary paper. It works as a first copy if you make a second durable copy stored elsewhere and keep both away from the hardware wallet. On its own it is fragile and easy to lose."
    },
    {
      "q": "Should I store the seed phrase with the hardware wallet?",
      "a": "No. Keeping them together means one theft gets both. Store the backup in a separate place; the device alone is useless without the PIN and the seed."
    },
    {
      "q": "Can I keep a photo of the seed phrase on my phone?",
      "a": "No. Photos sync to cloud galleries and backups, where malware and account takeovers can reach them. Delete any seed photo and rewrite the phrase offline."
    },
    {
      "q": "Is a password manager safe for a seed phrase?",
      "a": "It is better than a screenshot but still online and synced. A recovery phrase should stay offline on paper or metal, separate from the device and from any passphrase."
    }
  ],
  "links": [
    { "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html", "t": "Typed a seed phrase on a site", "d": "What to do right now if a phishing page saw your words." },
    { "h": "/qa/solana-mobile-saga-seeker-seed-vault.html", "t": "Seeker Seed Vault storage", "d": "How a phone's secure seed vault stores a Solana recovery phrase." },
    { "h": "/qa/crypto-wallet-seed-phrase-steel-plate-split-backup.html", "t": "Steel plate and split backups", "d": "How steel plates and split backups compare with a plain written phrase." }
  ]
},
{
  "slug": "crypto-multisig-squads-v3-to-v4-migration",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Squads",
  "question": "How do I move my Squads V3 multisig to Squads V4 (SquadsX)?",
  "shortQ": "Squads V4 is a separate on-chain program with its own multisig and vault addresses, so there is no button that converts a V3 account: create a V4 multisig with the same owners and threshold, then move each asset or program authority from the V3 vault to the V4 vault by approving V3 proposals and signing with the V4 vault; test with a small transfer first and keep the old V3 members' keys until everything is moved",
  "title": "Migrating Squads V3 to V4 (SquadsX): Steps and Risks | AutoCat",
  "desc": "Squads V4 is a new program with new addresses; create the V4 multisig, then move assets and authorities through proposals and verify each vault.",
  "keywords": "squads v3 to v4 migration, squads v4 squadsx, move squads multisig, squads multisig upgrade, squads v3 shutdown, squads vault migration",
  "lede": "Squads V3 and Squads V4 (the app often called SquadsX) are different programs with different accounts. A V3 multisig and its vault are V3 accounts, and creating a V4 multisig gives you a new address. Moving is a treasury change, not a software upgrade: you build a V4 multisig with the same team and then transfer ownership of each asset, token and program authority from the old vault to the new one through proposals.",
  "short": [
    { "b": "There is no in-place conversion.", "t": "V3 and V4 multisig accounts are owned by different programs and have different addresses; you create a V4 multisig rather than converting the V3 one." },
    { "b": "Create V4 first with the same owners.", "t": "Set up the V4 multisig with the same threshold and members, test a small transfer, and keep the V3 members' keys active." },
    { "b": "Move each asset and authority by proposal.", "t": "Every token account, SOL balance and program authority is moved by a V3 proposal sending to the V4 vault, then you verify the new vault holds it." }
  ],
  "blocks": [
    {
      "h": "A migration sequence that works",
      "p": [
        "Create the V4 multisig in Squads and add the same owners and threshold. Write down the V4 vault address. Make a small test transfer from the V3 vault to the V4 vault and confirm it arrives. Then go through the V3 vault's assets: native SOL, SPL tokens in token accounts, NFTs, staked positions, and any program upgrade authority or on-chain owner role.",
        "Each move is a V3 proposal that needs the V3 threshold to approve and execute. The destination is the V4 vault. After the test transfer, batch the remaining moves where you can, and keep a checklist of token accounts and authorities so nothing is left behind."
      ],
      "table": {
        "head": ["Step", "What you do", "What to verify"],
        "rows": [
          ["1", "Create V4 multisig with the same owners and threshold", "Members, threshold and V4 vault address written down"],
          ["2", "Send a small test transfer from V3 vault to V4 vault", "Tokens arrive in the V4 vault, not a wrong address"],
          ["3", "Move SOL and SPL token accounts", "V3 vault balance reaches zero for each mint"],
          ["4", "Move NFTs and staked positions", "Each item exists in the V4 vault"],
          ["5", "Move program upgrade authorities to the V4 vault", "Program authority shows the V4 vault address on an explorer"],
          ["6", "Close unused V3 token accounts", "Rent returns to the V3 vault, then move the last SOL"]
        ]
      }
    },
    {
      "h": "What is easy to forget",
      "p": [
        "Small token accounts and rent are easy to leave behind; closing them returns SOL to the vault so it can be moved too. Program upgrade authorities and other on-chain owner roles live on the program or contract account rather than in your token list — check the programs you deployed and any accounts you own. A mint or freeze authority set to the V3 vault must be changed through a proposal too.",
        "Do not remove signers from V3 before the last move is complete. If a threshold can no longer be reached because members left, the V3 vault is stuck. Members should keep their keys available until the old vault is empty and has no remaining authority."
      ],
      "ul": [
        "<b>Keep a checklist.</b> SOL, each mint, NFTs, stake accounts, program authorities and owner roles.",
        "<b>Test small first.</b> Confirm the V4 vault receives the right asset before moving the rest.",
        "<b>Do not delete V3 members early.</b> You still need the old threshold to move funds.",
        "<b>Check authorities on chain.</b> Use an explorer or CLI to confirm the vault address is the current authority."
      ]
    },
    {
      "h": "If you do not need to migrate",
      "p": [
        "A V3 multisig that still works does not have to be moved immediately. Migration matters when you want V4 features — spending limits, multiple vaults, the current app, time locks — or when the old app is being retired. If you do move, do it calmly in separate sessions rather than in one long sitting where a mistake is hard to spot."
      ],
      "note": "Squads V4 and V3 are different programs; an address that looks like a vault on a block explorer is tied to the multisig program that created it. Confirm which program owns an account before you send to it."
    }
  ],
  "faq": [
    {
      "q": "Can I upgrade a Squads V3 multisig to V4 in place?",
      "a": "No. The two versions use separate on-chain programs and accounts. You create a new V4 multisig with the same members and threshold and move the assets from the V3 vault to the V4 vault through proposals."
    },
    {
      "q": "What happens to my tokens during a Squads migration?",
      "a": "They stay in the V3 vault until a V3 proposal moves them to the V4 vault. Until each move executes, the tokens remain controlled by the old multisig, so keep the old keys available."
    },
    {
      "q": "Do I need to move program upgrade authority too?",
      "a": "Yes if the current upgrade authority is the V3 vault. Build a proposal that sets the new authority to the V4 vault and verify the change on the program account on an explorer."
    },
    {
      "q": "What if I leave some SOL or a token account behind in V3?",
      "a": "It stays in the V3 vault and can still be moved later with a V3 proposal as long as the old multisig still has enough active members to reach the threshold."
    }
  ],
  "links": [
    { "h": "/qa/solana-squads-multisig-threshold-execute.html", "t": "Squads multisig transaction not executing", "d": "Why a Squads proposal will not execute after enough approvals." },
    { "h": "/qa/solana-squads-multisig-cancel-proposal-expired.html", "t": "Cancel or close an expired Squads proposal", "d": "How to cancel or close a proposal and why it may not disappear." },
    { "h": "/qa/crypto-multisig-squads-spending-limit-policy.html", "t": "Squads spending limits", "d": "How a V4 spending limit lets a member spend within a cap." }
  ]
},
{
  "slug": "crypto-multisig-squads-spending-limit-policy",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Squads",
  "question": "How do Squads spending limits work, and what can a member do under one?",
  "shortQ": "A Squads V4 spending limit gives a chosen member an allowance to send up to a set amount of an asset to whitelisted destinations in a period (one time, day, week or month) without waiting for the full threshold of co-signers; a leak of that member's key lets an attacker use the allowance, so set the destination list, amount and period carefully and revoke limits you no longer need",
  "title": "Squads Spending Limits: Allowance Rules and Risk | AutoCat",
  "desc": "A Squads spending limit lets one member spend a capped amount to whitelisted destinations without full approval; a stolen member key can use it.",
  "keywords": "squads spending limit, squads v4 spending limit, squads allowance period, squads member spending limit risk, squadsX spending limit, solana multisig spending limit",
  "lede": "A multisig is safe but slow: every transfer needs a threshold of members. Squads V4 adds spending limits so a single trusted member can pay routine expenses from a vault without a full vote. The member gets an allowance for a specific asset, destination and period. It is a bit like giving a colleague a company card with a limit — useful, and a liability if their key is stolen.",
  "short": [
    { "b": "A spending limit is a per-member allowance.", "t": "It names a member, an asset, an amount, a period (one time, day, week or month) and the destinations that can receive the funds." },
    { "b": "It skips the threshold within the cap.", "t": "The member can send up to the allowed amount to the allowed destinations without other signers; anything else still needs a proposal." },
    { "b": "The member's key becomes a hot key for that amount.", "t": "Whoever steals that member's key can spend the full allowance to the whitelisted destinations until you remove or reduce the limit." }
  ],
  "blocks": [
    {
      "h": "The fields of a spending limit",
      "p": [
        "In Squads V4, a spending limit is created on a vault and attached to a member. It selects the asset (SOL or an SPL token mint), an amount, a reset period and a list of destination accounts allowed to receive the funds. When the member creates a transaction that fits the limit and destination list, it can execute without collecting the other signers.",
        "The allowance resets each period. Amounts spent reduce the current period's remaining allowance, and the transaction still pays the usual network fee from the vault or the member depending on how it is built."
      ],
      "table": {
        "head": ["Setting", "What it controls", "Safer choice"],
        "rows": [
          ["Member", "Who can use the limit", "A dedicated low-value key, not a main owner"],
          ["Asset and amount", "What and how much can leave per period", "The smallest amount that covers routine spending"],
          ["Period", "How often the allowance resets", "Monthly for payroll, weekly only if needed"],
          ["Destinations", "Accounts allowed to receive the funds", "Whitelist only known vendors or payroll addresses"],
          ["Revoke / edit", "Removing or reducing the limit", "Reviewed regularly; remove when the task ends"]
        ]
      }
    },
    {
      "h": "Setting one up without creating a hole",
      "p": [
        "Use a dedicated member key for the limit, preferably on a separate device from the main treasury signers, and keep its balance and permissions small. Whitelist exact destinations — a wrong or broad destination list turns the allowance into an open door. Do not attach the limit to a signer who also holds authority over the whole treasury.",
        "Write down what the limit is for and when to review it. Routine payments that fit the cap can go through the limit; anything unusual goes through a full proposal. If a member leaves the team, revoke their spending limit in the same session as removing their membership."
      ],
      "ul": [
        "<b>Separate the spending key.</b> Do not give a spending limit to the same key that can change the multisig config.",
        "<b>Whitelist carefully.</b> Only exact destination accounts you trust and can verify.",
        "<b>Cap it low.</b> The limit is for routine amounts; larger payments should wait for the threshold.",
        "<b>Review monthly.</b> Check unused limits and remove the ones you do not need."
      ]
    },
    {
      "h": "If a member key is compromised",
      "p": [
        "An attacker with the member's key can spend the remaining allowance to the whitelisted destinations each period until the limit is removed. If a whitelisted destination is controlled by a third party, the attacker can route funds there; if it is your own account, the loss is smaller. As soon as a member key is suspected compromised, have another owner remove the spending limit and the member via a config proposal, then check the transaction history for the period."
      ],
      "warn": "A spending limit is a deliberate reduction of the multisig's threshold security for the capped amount. If you would not be comfortable losing that amount to a stolen phone, the limit is too high."
    }
  ],
  "faq": [
    {
      "q": "What can a member with a spending limit do?",
      "a": "They can send up to the allowance amount of the specified asset to the whitelisted destinations in each period without collecting the multisig threshold. Anything outside the limit still needs a full proposal."
    },
    {
      "q": "Does a spending limit bypass the multisig threshold?",
      "a": "For transactions that match the limit's asset, amount and destination list, yes. That is the point of the feature, and it is why the limit should be small and tied to a dedicated key."
    },
    {
      "q": "How do I remove a Squads spending limit?",
      "a": "A config change through the multisig can change or delete the spending limit. Do it as soon as a member leaves or a key is suspected compromised, and confirm on the Squads interface that it is gone."
    },
    {
      "q": "What happens to unused allowance at the end of a period?",
      "a": "The allowance resets for the next period according to the period setting; unused amount from the previous period does not accumulate beyond the configured limit."
    }
  ],
  "links": [
    { "h": "/qa/solana-squads-multisig-threshold-execute.html", "t": "Squads multisig transaction not executing", "d": "Why a Squads proposal will not execute after enough approvals." },
    { "h": "/qa/crypto-multisig-address-poisoning-zero-transfer.html", "t": "Address poisoning and multisig", "d": "How zero-value transfers plant lookalike addresses in history." },
    { "h": "/qa/crypto-multisig-squads-time-lock-delay.html", "t": "Squads time lock delay", "d": "What a time lock blocks and what it does not." }
  ]
},
{
  "slug": "crypto-multisig-squads-time-lock-delay",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Squads",
  "question": "What does a time lock on a Squads multisig proposal actually block?",
  "shortQ": "A Squads V4 time lock is a delay between the moment a proposal gathers enough approvals and the moment it can be executed: during that window the transaction cannot run and members can still cancel it if they notice something wrong; it does not stop proposals from being created or delay approvals themselves, and spending-limit transactions bypass it unless configured otherwise",
  "title": "Squads Time Lock: What the Delay Blocks and Does Not | AutoCat",
  "desc": "A Squads time lock delays execution after the threshold is reached, giving members a window to cancel; it does not delay proposing or approving.",
  "keywords": "squads time lock, squads v4 time lock, squads multisig delay, squads proposal cooldown, squads execute after time lock, multisig time lock meaning",
  "lede": "A time lock is a speed bump built into a multisig. In Squads V4 you can set a time lock on the multisig configuration so that after a proposal reaches its approval threshold it still has to wait before it can be executed. The idea is to give every other member a window in which a bad or mistaken transaction is visible and can be cancelled.",
  "short": [
    { "b": "It delays execution, not approval.", "t": "The timer starts once the threshold is met; approving and creating proposals still happen as usual, but the execute button is unavailable until the delay passes." },
    { "b": "Members can cancel during the window.", "t": "While the proposal waits, other members can still vote to cancel and stop it before it runs." },
    { "b": "It is not a full defence.", "t": "If a majority of signers is compromised, a time lock only gives the remaining honest members a chance to act within the window." }
  ],
  "blocks": [
    {
      "h": "How the delay fits the proposal lifecycle",
      "p": [
        "A Squads V4 proposal is created, approved by members until the threshold is reached, and then executed. A time lock on the multisig adds a waiting period between the threshold being reached and the moment execution becomes allowed. The countdown is recorded on the proposal, so anyone can see when it becomes executable.",
        "During the wait, members who did not approve can still review the transaction and vote to cancel it. After the delay passes, any member with execute permission can send the execution transaction."
      ],
      "table": {
        "head": ["Stage", "Time lock in effect?", "What members can do"],
        "rows": [
          ["Proposal created", "No", "Review, approve or reject"],
          ["Approvals reach threshold", "Delay starts", "Review again; cancel if suspicious"],
          ["Waiting period", "Yes — execution blocked", "Cancel or wait"],
          ["After the delay", "No", "Execute or cancel"],
          ["Spending-limit transaction", "Usually no", "Check whether the limit's destination and cap are appropriate"]
        ]
      }
    },
    {
      "h": "Setting it up and living with it",
      "p": [
        "The time lock is a multisig-level setting in Squads V4, changed through a config proposal that the current owners must approve. Because it applies to every proposal, choose a delay that gives members enough time to notice without making routine treasury work impossible — hours or days, depending on how often the team operates. A time lock of zero means no wait.",
        "Make sure members know the delay exists and get notifications for new proposals. A delay nobody watches is not protection. If a member will be offline for the period, others should cover reviewing proposals."
      ],
      "ul": [
        "<b>Pick a realistic delay.</b> Long enough to notice and cancel, short enough not to block operations.",
        "<b>Notify all members.</b> Use the Squads notifications or a shared channel for new proposals.",
        "<b>Check before executing.</b> After the delay, confirm the proposal is the same one you reviewed.",
        "<b>Do not rely on it alone.</b> Use separate hardware keys for signers so a threshold needs more than one compromise."
      ]
    },
    {
      "h": "What a time lock does not protect against",
      "p": [
        "If enough signers' keys are compromised at once, they can approve and wait out the time lock before the honest members notice. A time lock is not a substitute for keeping signer keys separate and secure. Spending-limit transactions, by design, can skip the full proposal flow, so check whether the time lock applies to them in your configuration."
      ],
      "warn": "Do not use a time lock as an excuse to keep all signer keys on one computer. Its protection depends on someone else noticing and cancelling during the delay."
    }
  ],
  "faq": [
    {
      "q": "Does a Squads time lock delay approval or execution?",
      "a": "Execution. Proposals can be created and approved normally; once the threshold is met the proposal has to wait for the time lock before it can be executed, and members can still cancel it in the meantime."
    },
    {
      "q": "Can a Squads time lock be changed later?",
      "a": "Yes, through a config proposal that the current multisig owners approve. The new delay applies to proposals after the change."
    },
    {
      "q": "Can members cancel a proposal during the time lock?",
      "a": "Yes. While the proposal is waiting, other members can still vote to cancel it, which stops it from being executed."
    },
    {
      "q": "Do spending-limit transactions wait for the time lock?",
      "a": "A spending-limit transaction is designed to skip the full proposal flow, so it is not subject to the same wait. That is why the destination list and amount need careful review."
    }
  ],
  "links": [
    { "h": "/qa/solana-squads-multisig-threshold-execute.html", "t": "Squads multisig transaction not executing", "d": "Why a Squads proposal will not execute after enough approvals." },
    { "h": "/qa/solana-squads-multisig-cancel-proposal-expired.html", "t": "Cancel or close an expired Squads proposal", "d": "How to cancel a proposal and why an expired one may still appear." },
    { "h": "/qa/crypto-multisig-squads-spending-limit-policy.html", "t": "Squads spending limits", "d": "How a V4 spending limit lets a member spend within a cap." }
  ]
},
{
  "slug": "crypto-multisig-squads-remove-last-owner-threshold",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Squads",
  "question": "Why can't I remove the last owner or lower the threshold in Squads?",
  "shortQ": "Squads requires every configuration change to be a proposal approved by the current threshold, and it refuses a configuration with no members or with a threshold larger than the number of members, while a threshold of zero would let anyone execute; so removing the last owner or dropping the threshold below what still works is blocked — add a new owner first, then remove the old one in a separate approved change",
  "title": "Squads: Removing the Last Owner or Changing Threshold | AutoCat",
  "desc": "Squads makes every config change a proposal approved by the existing owners and refuses an empty owner set or an impossible threshold; add before you remove.",
  "keywords": "squads remove owner, squads change threshold, squads can't remove last member, squads multisig config change, squads threshold too high, squads add remove member proposal",
  "lede": "A multisig's owners and threshold are stored in its configuration account. In Squads, changing that configuration is itself an on-chain transaction: a proposal that must be approved by the current threshold. The program also validates the new configuration. Trying to remove the last remaining owner or set an impossible threshold fails because the resulting multisig could never approve anything again.",
  "short": [
    { "b": "Config changes go through a proposal.", "t": "Adding or removing owners and setting the threshold are instructions in a config proposal, approved by the current members at the current threshold." },
    { "b": "The program validates the result.", "t": "A configuration with no owners, or with a threshold greater than the number of owners, is rejected; a threshold of zero would make the vault open to anyone." },
    { "b": "Change one thing at a time.", "t": "To replace an owner, first add the new owner and approve, then remove the old owner in a second proposal." }
  ],
  "blocks": [
    {
      "h": "The validation Squads applies",
      "p": [
        "When a config proposal executes, the Squads program checks that the new owners list is not empty and that the threshold is at least 1 and no larger than the number of owners. It also ensures the change itself was approved by enough of the current owners. These rules stop a multisig from being locked out by accident or opened to arbitrary execution.",
        "If you remove an owner and keep the threshold, the number of owners must still be at least the threshold. If you raise the threshold above the owners count, the proposal is rejected. If you remove the last owner, the owners list would be empty and the transaction fails."
      ],
      "table": {
        "head": ["Attempted change", "Result", "Correct approach"],
        "rows": [
          ["Remove the last owner", "Rejected — owners list cannot be empty", "Add the new owner first, then remove the old one"],
          ["Threshold higher than owner count", "Rejected", "Lower the threshold or add owners in the same or an earlier change"],
          ["Threshold of zero", "Not allowed by the validation", "Keep at least one signer required"],
          ["Remove an owner while threshold equals owner count", "Only if another owner remains and threshold still fits", "Add a replacement before removing"],
          ["Remove yourself", "Allowed only if the remaining owners still reach threshold", "Have another owner propose the change"]
        ]
      }
    },
    {
      "h": "How to replace a signer safely",
      "p": [
        "The safe order is add first, remove second. Create a config proposal that adds the new owner. Collect the current threshold of approvals and execute it. Now the multisig has one extra owner. Then create a second proposal to remove the old owner and, if you are changing the threshold, adjust it so the remaining owners can still pass proposals.",
        "If the old owner has lost their key and cannot sign, you may need enough other owners to still reach the current threshold for both proposals. Discuss the change in a separate channel so every owner knows why a config proposal is pending."
      ],
      "ul": [
        "<b>Add before removing.</b> Never let the owner count fall below the threshold.",
        "<b>Check the threshold after.</b> An owner count equal to the threshold means every owner must sign every proposal.",
        "<b>Do not lower the threshold to 1 unless you mean it.</b> A single signer is no longer a multisig.",
        "<b>Verify on an explorer.</b> Check the multisig account's owner list and threshold after execution."
      ]
    },
    {
      "h": "If you are already locked out",
      "p": [
        "If the configuration is such that the remaining owners cannot reach the threshold, the multisig cannot approve anything else, including config changes. Recovery is not possible through normal proposals; the only options are the members you still have if the threshold can be met, or an off-chain agreement to rebuild a new multisig and move assets if any funds are in vaults that still have an authority you control outside this multisig."
      ],
      "warn": "Do not try to fix a threshold problem by creating the same proposal repeatedly or by sending extra approvals. Check the owner list and threshold first; the program will keep rejecting a configuration that violates its validation."
    }
  ],
  "faq": [
    {
      "q": "Why does Squads reject removing the last owner?",
      "a": "A multisig with no owners could never approve another transaction, including a config change. The program validates the new configuration and rejects an empty owner list."
    },
    {
      "q": "How do I change the threshold on a Squads multisig?",
      "a": "Create a config proposal with the new threshold, collect approvals from the current owners at the current threshold, and execute. The new threshold can be at most the number of owners."
    },
    {
      "q": "Can I add and remove an owner in the same proposal?",
      "a": "Config changes are safer one at a time. Adding the new owner first and then removing the old one in a second proposal avoids temporarily dropping below the threshold."
    },
    {
      "q": "Why can't I approve a proposal to remove myself?",
      "a": "If removing yourself would leave fewer owners than the threshold or you are the last owner, the resulting configuration is invalid. Another owner should propose it after a replacement is added."
    }
  ],
  "links": [
    { "h": "/qa/solana-squads-multisig-threshold-execute.html", "t": "Squads multisig transaction not executing", "d": "Why a Squads proposal will not execute after enough approvals." },
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-multisig-squads-change-threshold-owners.html", "t": "Change Squads threshold and owners", "d": "How to change the owners and threshold of a Squads multisig." }
  ]
},
{
  "slug": "crypto-multisig-squads-program-upgrade-authority",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Squads",
  "question": "How do I set or hand over program upgrade authority to a Squads multisig?",
  "shortQ": "The upgrade authority is a single account on the Solana program account, so set it to a Squads vault: build the authority-change operation inside a Squads proposal, approve it on chain, and execute so the program's upgrade authority becomes the vault address; from then on every upgrade or authority change must pass a Squads proposal — verify the new authority on Solscan or with solana program show before you discard the old key",
  "title": "Setting a Squads Multisig as Program Upgrade Authority | AutoCat",
  "desc": "Point the program's upgrade authority at a Squads vault through a proposal so every upgrade needs multisig approval; verify the change before discarding the key.",
  "keywords": "squads program upgrade authority, solana program set upgrade authority multisig, squads vault upgrade authority, setauthority program squads, solana program show upgrade authority, squads program deploy",
  "lede": "A Solana program account has a single upgrade authority: the keypair allowed to deploy a new version of the program or change its authority. Leaving it on a hot wallet is one of the classic centralisation risks. Handing it to a Squads vault means upgrades go through the multisig's proposal and approval flow, and no single key can replace the program code alone.",
  "short": [
    { "b": "One authority account controls upgrades.", "t": "The program account stores one upgrade authority; whoever holds it can deploy new program code or hand the authority to someone else." },
    { "b": "Set it to a Squads vault via a proposal.", "t": "Create a Squads proposal whose instruction is the upgrade authority change, approve it to threshold and execute it from the old authority." },
    { "b": "Verify before discarding the old key.", "t": "Check the program account shows the vault address, then retire the old authority key; keep the vault's signers secured." }
  ],
  "blocks": [
    {
      "h": "The steps",
      "p": [
        "First write down the Squads vault address that will hold the authority. If you still use the original authority key, you can either sign a proposal from it or have the old authority call the change directly to the vault — but the cleaner path is to make the program authority change a Squads proposal itself once the vault is the authority. To make the vault the authority initially, the current authority runs SetAuthority to the vault address (for example with the Solana CLI or Squads interface).",
        "After the vault holds the authority, every program upgrade is a Squads proposal containing the deploy or write-buffer instructions; the threshold must approve and execute it. Changing the authority again, to another wallet or program, also has to be proposed and approved by the multisig."
      ],
      "table": {
        "head": ["Step", "Who signs", "What to check"],
        "rows": [
          ["Create Squads multisig and note its vault address", "Owners", "Threshold and owners are correct"],
          ["Set program upgrade authority to the vault", "Current authority key", "Explorer shows vault as upgrade authority"],
          ["Create a test upgrade or authority proposal", "Owners", "Proposal reaches threshold and executes"],
          ["Retire the old authority key", "You", "Old key no longer holds authority"],
          ["Document recovery", "Owners", "New owners know the program account and vault"]
        ]
      },
      "code": {
        "lines": [
          "# check the current authority of a Solana program",
          "solana program show <PROGRAM_ID>",
          "",
          "# but the simplest safe path: set the authority to the Squads vault",
          "# with the current authority key, then do all later changes as Squads proposals.",
          "",
          "# the relevant field in `solana program show` output:",
          "#   Authority: <Squads vault address>",
          "# if it shows a wallet address, the multisig does not control upgrades yet"
        ]
      }
    },
    {
      "h": "What goes wrong",
      "p": [
        "The common mistakes are setting the authority to the multisig address instead of its vault PDA, or setting it to the wrong vault when a Squads multisig has several. The vault is a program-derived address owned by the multisig; the multisig account address itself cannot sign program instructions. Check the vault list in Squads, pick the vault you intend, and copy its address exactly.",
        "Another mistake is losing the old authority key before verifying the new one. Do not delete or destroy the old key until the explorer shows the vault as the authority and you have successfully executed at least one proposal."
      ],
      "ul": [
        "<b>Use the vault, not the multisig address.</b> A vault PDA is what signs through Squads proposals.",
        "<b>Verify on an explorer.</b> The program account's authority field should show the vault address.",
        "<b>Test with a harmless proposal.</b> Execute a small non-destructive instruction from the vault first.",
        "<b>Keep the old key until verified.</b> If the vault address is wrong, the old authority is your only way back."
      ]
    },
    {
      "h": "After the handover",
      "p": [
        "Document which program IDs are controlled by which Squads vault, who the owners are and what the threshold is. If a program upgrade is a routine task, members should know the buffer accounts and the deploy flow. If the program is immutable — its authority is revoked — no one can upgrade it, which is a deliberate choice for finished code but not for a live protocol."
      ],
      "note": "An upgrade authority on a Squads vault protects against a stolen single key. It does not protect against a majority of signers being compromised; the same caution as with any multisig applies."
    }
  ],
  "faq": [
    {
      "q": "Can a Squads multisig itself be the program upgrade authority?",
      "a": "The authority must be an account that can sign the program's upgrade instructions. In Squads that is the vault PDA, which signs through an approved proposal. Set the authority to the vault address, not the multisig account address."
    },
    {
      "q": "How do I hand over program authority to Squads?",
      "a": "With the current authority key, set the program's upgrade authority to the Squads vault address. After that, every upgrade or authority change is a Squads proposal that needs the threshold to approve and execute."
    },
    {
      "q": "How do I check the authority after the change?",
      "a": "Run solana program show <PROGRAM_ID> or view the program on Solscan. The authority field should show the Squads vault address."
    },
    {
      "q": "Can I move the authority out of Squads later?",
      "a": "Yes, by creating a Squads proposal that sets the upgrade authority to another address. It must be approved by the threshold and executed like any other multisig transaction."
    }
  ],
  "links": [
    { "h": "/qa/solana-squads-multisig-threshold-execute.html", "t": "Squads multisig transaction not executing", "d": "Why a Squads proposal will not execute after enough approvals." },
    { "h": "/qa/solana-squads-multisig-cancel-proposal-expired.html", "t": "Cancel or close an expired Squads proposal", "d": "How to cancel a proposal and why an expired one may still appear." },
    { "h": "/qa/crypto-multisig-squads-v3-to-v4-migration.html", "t": "Squads V3 to V4 migration", "d": "How to move a V3 multisig and its authorities to Squads V4." }
  ]
}
,
{
  "slug": "crypto-multisig-squads-proposal-rejected",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Squads",
  "question": "What happens when one signer rejects a Squads proposal, and can it be re-proposed?",
  "shortQ": "A rejection records a no vote on that proposal; it does not cancel the proposal by itself unless the remaining votes cannot reach the threshold, and the same transaction can always be proposed again as a new proposal — rejecting is how a member stops a suspicious proposal from gathering approvals, so vote reject on anything you do not recognise and say why in the team channel",
  "title": "Squads Proposal Rejected: What Happens and Re-proposing | AutoCat",
  "desc": "A reject vote marks a proposal as rejected for that member; the proposal can still be re-proposed as a new one, and a rejection is how a member stops a suspicious proposal.",
  "keywords": "squads proposal rejected, squads vote reject, squads reject transaction, squads proposal cancelled, squads re-propose, squads multisig voting",
  "lede": "Squads V4 proposals collect approvals from members until they reach the threshold. A member can also vote to reject. The result of a rejection depends on how many approvals the proposal already has and how many members remain. In a healthy multisig, a rejection is the signal to stop and talk, and the proposal simply does not execute.",
  "short": [
    { "b": "A rejection is a no vote on that proposal.", "t": "The account records that the member rejected, which prevents that member from later approving it unless the proposal is recreated." },
    { "b": "The proposal only fails if it cannot reach threshold.", "t": "If enough other members still approve and reach the threshold, the proposal can still execute; a rejection does not by itself erase it." },
    { "b": "The same action can be proposed again.", "t": "Rejecting one proposal does not block a new proposal for the same transaction; the team should first find out why a member objected." }
  ],
  "blocks": [
    {
      "h": "What the rejection does on chain",
      "p": [
        "A Squads proposal is a program account with a status, a list of approved members and a list of rejected members. When a member votes reject, the multisig program adds them to the rejected list. If the proposal has already reached the threshold and is waiting for a time lock or execution, other members can still cancel it by vote during that window.",
        "The proposal account itself is not necessarily closed by a reject vote. It remains until it is executed or cancelled, or until someone closes it as expired. A rejected proposal cannot later be executed by the same member's approval."
      ],
      "table": {
        "head": ["Situation", "Effect of a rejection", "Next step"],
        "rows": [
          ["Before threshold is reached", "Fewer approvals available; may become impossible", "Discuss; create a new proposal if the team agrees"],
          ["After threshold reached", "Proposal can be cancelled during time lock by member vote", "Review the concern; cancel if it is a real problem"],
          ["A single member disagrees but threshold can still be met", "Proposal may still pass", "Respect the vote; let the process run and record the objection"],
          ["After execution", "No effect — the transaction is already on chain", "If it was malicious, revoke approvals and rotate keys"]
        ]
      }
    },
    {
      "h": "When to reject rather than approve",
      "p": [
        "Reject when the proposal does something you did not expect: the destination is not the vendor you know, the amount is different from the invoice, the program authority is changing to an address you do not recognise, or the instructions include a contract call you cannot decode. Rejecting early stops the proposal from looking like it has broad support and gives the team a chance to correct a mistake before a threshold is reached.",
        "If a member's key is compromised, the attacker can also vote reject to block the team's recovery proposals. In that case the rest of the members need enough remaining threshold to approve, or they must move assets to a fresh multisig whose member list they control."
      ],
      "ul": [
        "<b>Vote reject on unfamiliar destinations.</b> A transaction to an unknown address deserves a question.",
        "<b>Use the team channel.</b> A rejection is faster to resolve when everyone talks outside the app.",
        "<b>Do not rubber-stamp.</b> Approving a proposal without reading it defeats the multisig's purpose.",
        "<b>Re-propose after fixing.</b> If the concern was a mistake in the transaction, create a corrected proposal rather than reusing a suspicious one."
      ]
    },
    {
      "h": "If you need to stop a proposal that already has approvals",
      "p": [
        "During a time lock, any member can cancel the proposal with a cancel vote. Without a time lock, once the threshold is reached the proposal can be executed quickly, so the safest habit is to review proposals as they arrive rather than after the fact. If a malicious proposal has already executed, treat any approval it granted as revoked immediately and move remaining funds to a vault in a fresh multisig."
      ],
      "warn": "A rejection is not a veto on the team. Other members can still approve a transaction you rejected. Raise the concern clearly so the team knows why; if the rest proceed, the record shows who approved it."
    }
  ],
  "faq": [
    {
      "q": "Does one rejection cancel a Squads proposal?",
      "a": "Not by itself. The rejection removes that member's approval, but the proposal can still execute if enough other members reach the threshold. During a time lock, a cancel vote by members can stop it."
    },
    {
      "q": "Can a rejected proposal be submitted again?",
      "a": "Yes. The same transaction can be created as a new proposal. The team should resolve why it was rejected before re-proposing."
    },
    {
      "q": "Can a member change their vote from reject to approve?",
      "a": "On the same proposal a rejected member cannot approve it; the proposal would need to be recreated as a new one. Some interfaces may show separate states, but the on-chain record keeps the reject."
    },
    {
      "q": "What if a compromised member rejects every proposal?",
      "a": "A single rejecting member cannot stop a proposal if the remaining owners can still reach the threshold. If the threshold can no longer be met, the team should move assets to a fresh multisig using the remaining control it has."
    }
  ],
  "links": [
    { "h": "/qa/solana-squads-multisig-cancel-proposal-expired.html", "t": "Cancel an expired Squads proposal", "d": "How to cancel or close an expired proposal in Squads." },
    { "h": "/qa/solana-squads-multisig-threshold-execute.html", "t": "Squads multisig transaction not executing", "d": "Why a Squads proposal will not execute after enough approvals." },
    { "h": "/qa/crypto-multisig-squads-time-lock-delay.html", "t": "Squads time lock delay", "d": "What a time lock blocks and what it does not." }
  ]
},
{
  "slug": "crypto-multisig-squads-change-threshold-owners",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Squads",
  "question": "How do I change the threshold or owners of a Squads multisig?",
  "shortQ": "Create a configuration proposal in Squads that adds or removes members and sets the new threshold, then collect approvals from the current owners at the current threshold and execute it; the change is validated on chain — the threshold cannot exceed the owner count and the owner list cannot be empty — and the new configuration applies to proposals created after it executes",
  "title": "Change Squads Multisig Threshold and Owners | AutoCat",
  "desc": "Changing a Squads multisig's owners or threshold takes a config proposal approved at the current threshold; add replacements before removing owners.",
  "keywords": "squads change threshold, squads add owner, squads remove member, squads config transaction, squads multisig settings, squads members proposal",
  "lede": "A Squads multisig's members and threshold are part of its on-chain configuration account. There is no admin panel that edits them directly. Any change is an instruction in a configuration proposal, approved by the current members and executed at the current threshold. That design prevents someone from adding themselves as an owner without the existing owners agreeing.",
  "short": [
    { "b": "Config changes are proposals too.", "t": "Adding or removing an owner and setting a new threshold happen through the same proposal and approval flow as a payment." },
    { "b": "The current threshold must approve.", "t": "Approvals needed for the config change come from the members and threshold in force when the proposal is created, not the new ones." },
    { "b": "Add before you remove.", "t": "Change one part at a time so the owner count never drops below the threshold or to zero." }
  ],
  "blocks": [
    {
      "h": "Making the change",
      "p": [
        "In the Squads interface open the multisig settings and create a config transaction. Add or remove members, then set the new threshold. The interface builds a proposal with those instructions. Each current owner connects their wallet, reviews the change and approves until the current threshold is reached; then a member executes it.",
        "After execution, refresh the multisig page and confirm the owner list and threshold are what you intended. The new settings apply to proposals created after the execution; proposals already in flight were created under the old config."
      ],
      "table": {
        "head": ["What you want", "Config change", "Watch out for"],
        "rows": [
          ["Replace an owner", "Proposal 1: add new owner; Proposal 2: remove old owner", "Never leave the owner count below the threshold"],
          ["Raise the threshold", "Set new threshold up to the number of owners", "All owners then need to sign every proposal"],
          ["Lower the threshold", "Set a lower threshold, minimum 1", "A threshold of 1 is a single signer — no longer a multisig"],
          ["Add a member", "Add owner with the permission bits", "Check whether they can propose, vote and execute"],
          ["Remove a member", "Remove owner and adjust threshold if needed", "Make sure remaining owners can still reach threshold"]
        ]
      }
    },
    {
      "h": "Permissions and contracts",
      "p": [
        "When adding a member, Squads V4 lets you choose permissions such as initiate, vote and execute. A member who can propose but not vote is a proposer only, and a member who can vote but not execute still matters for the threshold. Review the permission checkboxes for each new member; giving every new member full permissions may be more than you intended.",
        "If the multisig has other programs or config accounts tied to it (program upgrade authorities, spending limits, other multisig integrations), changing owners does not move those authorities; the vault remains the vault. Check that the new member set can still reach the threshold needed to manage those authorities."
      ],
      "ul": [
        "<b>Use the settings/config screen.</b> Do not try to hand-edit the account data.",
        "<b>One change per proposal.</b> Adding and removing in separate proposals keeps the multisig valid at every step.",
        "<b>Verify on chain.</b> After execution, check the Squads page and, if you want, the multisig account on an explorer.",
        "<b>Record the reason.</b> Keep a note of who was added or removed and why in the team's records."
      ]
    },
    {
      "h": "If the change does not execute",
      "p": [
        "A config proposal can fail because the threshold was not reached, a member is missing, or the resulting configuration is invalid (threshold above owner count, empty owners). If the members changing the config cannot reach the old threshold, they cannot use a config change to lower it; the threshold is a security boundary, not a suggestion."
      ],
      "note": "Proposals already created before a config change still follow the old threshold. Finish or cancel them before removing members who might be needed to execute them."
    }
  ],
  "faq": [
    {
      "q": "How do I add a member to a Squads multisig?",
      "a": "Create a config proposal in the multisig settings that adds the wallet as an owner with the permissions you want. Current owners approve it at the current threshold and execute it."
    },
    {
      "q": "How do I lower the threshold on Squads?",
      "a": "Create a config proposal setting the new threshold. Current owners approve at the existing threshold and execute. The new threshold must be at least 1 and no more than the number of owners."
    },
    {
      "q": "Why does Squads say the threshold is invalid?",
      "a": "The threshold must be at least 1 and cannot exceed the number of owners. An empty owner list is not allowed either. Adjust the owners or the threshold before retrying."
    },
    {
      "q": "Does changing owners affect a program whose upgrade authority is the vault?",
      "a": "No. The program authority is the vault address, which does not change. The new owners simply control how proposals from that vault are approved."
    }
  ],
  "links": [
    { "h": "/qa/solana-squads-multisig-threshold-execute.html", "t": "Squads multisig transaction not executing", "d": "Why a Squads proposal will not execute after enough approvals." },
    { "h": "/qa/crypto-multisig-squads-remove-last-owner-threshold.html", "t": "Squads: removing the last owner", "d": "Why Squads rejects an empty owner set or impossible threshold." },
    { "h": "/qa/crypto-multisig-squads-v3-to-v4-migration.html", "t": "Squads V3 to V4 migration", "d": "How to move a V3 multisig and its authorities to Squads V4." }
  ]
},
{
  "slug": "crypto-multisig-squads-member-signer-permissions",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Squads",
  "question": "What is the difference between a Squads member, a signer and a watch-only member?",
  "shortQ": "In Squads V4 a member is a wallet key added to the multisig with a permission mask — initiate, vote and execute — while the vault is a program address that holds funds and never signs by itself; there is no true watch-only member inside the multisig, so a member who can propose but not vote is a limited role, and anyone given the vault address can watch it without being a member",
  "title": "Squads Member vs Signer vs Watch-Only Roles | AutoCat",
  "desc": "Squads members are keys with propose, vote and execute permissions; vaults hold funds and sign only through proposals, and there is no built-in watch-only member.",
  "keywords": "squads member vs signer, squads permissions, squads watch only, squads vault vs multisig, squads v4 permissions, squads propose vote execute",
  "lede": "Squads separates two things people often call 'the wallet': the multisig configuration, which lists the member keys and their permissions, and the vault, which is a program-derived address that actually holds the SOL and tokens. A member signs proposals or approvals; the vault signs transactions only when a proposal has passed. Anyone can observe the vault without joining the multisig.",
  "short": [
    { "b": "Members are keys with permissions.", "t": "Each member in Squads V4 has a wallet address and a permission mask for initiating proposals, voting on them and executing them." },
    { "b": "The vault holds funds and never signs alone.", "t": "The vault address is a PDA owned by the multisig program; it can only transfer or sign through an approved proposal." },
    { "b": "Watch-only is a viewer, not a role.", "t": "Squads has no built-in watch-only member; share the vault address or a read-only link for observation, not the multisig configuration." }
  ],
  "blocks": [
    {
      "h": "The roles in Squads V4",
      "p": [
        "A member is a member key. Their permission mask controls three actions: initiate a proposal, vote (approve or reject) on an existing proposal, and execute a proposal once it is ready. A member with initiate but not vote can draft transactions for others to approve; a member with vote but not execute can still count toward the threshold. The multisig threshold counts votes from members with vote permission.",
        "A vault is created under the multisig and holds the assets. A single Squads multisig can have multiple vault indexes; each is a separate address. The vox populi of a transaction is the vault address appearing in the destination or as the deployer; the multisig account address is only the configuration address."
      ],
      "table": {
        "head": ["Role", "Holds funds?", "Signs votes?", "Signs transactions?"],
        "rows": [
          ["Member (human key)", "No", "Yes, per permission", "No — only approves proposals"],
          ["Vault address", "Yes", "No", "Programmatically, after a passed proposal"],
          ["Initiate-only member", "No", "No", "No"],
          ["Observer / watch-only", "No", "No", "No — just views public data"]
        ]
      }
    },
    {
      "h": "Why permissions matter",
      "p": [
        "When you add a member, choosing permissions is part of the security model. Giving every member all three permissions is the default and usually right for a small team. A member who only needs to create payroll proposals does not need the ability to execute, and a member who is a hardware key used only for big approvals can be limited to vote. The more permissions a single key has, the more damage its compromise could do.",
        "The vault address, not the multisig address, is what you give to senders and exchanges. Sending to the configuration account by mistake is a common error; check the address against the list of vaults in the Squads interface."
      ],
      "ul": [
        "<b>Give permissions deliberately.</b> Check the initiate, vote and execute boxes for each member.",
        "<b>Share the vault address for deposits.</b> The multisig configuration address is not a wallet.",
        "<b>Use a hardware wallet per member.</b> Each member key should be a separate device, not a shared seed.",
        "<b>Review the member list periodically.</b> Remove people who have left and permissions that are no longer used."
      ]
    },
    {
      "h": "MRI: Monitoring without joining",
      "p": [
        "If someone needs to see the balance but not sign, a read-only Squads view or the vault address on an explorer is enough. There is no need to add them as a member; a member with no vote permission is still a member key in the configuration and should be treated as a signer-capable account if its permissions are misconfigured."
      ],
      "note": "The multisig address and the vault address are different. Confirm which one you are copying before you send funds or set it as a program authority."
    }
  ],
  "faq": [
    {
      "q": "Is the Squads vault address the same as the multisig address?",
      "a": "No. The multisig account stores the owners and threshold; the vault is a separate program-derived account that holds the assets and signs transactions when a proposal passes."
    },
    {
      "q": "Can I add a watch-only member to Squads?",
      "a": "Squads does not have a built-in watch-only member role. To let someone observe, give them the vault address or a read-only view link; they do not need to be a member."
    },
    {
      "q": "What do the Squads member permissions mean?",
      "a": "Initiate lets a member create proposals, vote lets them approve or reject proposals, and execute lets them send the transaction that runs a passed proposal. Threshold counts vote permissions."
    },
    {
      "q": "Should every owner have all permissions?",
      "a": "For small teams it is typical, but limiting permissions for keys with narrow jobs reduces the damage if one key is compromised. Use separate hardware keys for each member."
    }
  ],
  "links": [
    { "h": "/qa/solana-squads-multisig-threshold-execute.html", "t": "Squads multisig transaction not executing", "d": "Why a Squads proposal will not execute after enough approvals." },
    { "h": "/qa/crypto-multisig-squads-spending-limit-policy.html", "t": "Squads spending limits", "d": "How a V4 spending limit lets a member spend within a cap." },
    { "h": "/qa/crypto-multisig-squads-remove-last-owner-threshold.html", "t": "Squads: removing the last owner", "d": "Why Squads rejects an empty owner set or impossible threshold." }
  ]
},
{
  "slug": "crypto-multisig-squads-hardware-wallet-signing",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Workflow",
  "question": "Can Squads signers sign proposals offline or with a hardware wallet?",
  "shortQ": "Squads V4 signers can use a hardware wallet through a Solana wallet adapter, so approving a proposal means connecting the Ledger and confirming the transaction on its screen; the vote itself is an on-chain transaction that pays a fee, so it is not fully offline, but each signer can use a separate device or a different person's hardware wallet to review and confirm the multisig vote",
  "title": "Squads Offline and Hardware Wallet Signing for Proposals | AutoCat",
  "desc": "Squads signers can approve with a hardware wallet through the Solana adapter; approval is an on-chain transaction, so the device checks the multisig vote.",
  "keywords": "squads hardware wallet, squads ledger sign, squads offline sign, squads proposal ledger, squads multisig hardware signer, solana squads ledger",
  "lede": "A Squads member key can be a browser wallet, a mobile wallet or a hardware wallet. Using hardware wallets is the strongest common setup: each member holds their own Ledger, connects it when they approve a proposal and confirms the vote on the device screen. There is no practical fully offline flow because the approval is a transaction on Solana, but the signing device stays separate from the computer.",
  "short": [
    { "b": "Hardware signers work through the adapter.", "t": "Connect the Ledger to the Squads app via the Solana wallet adapter; each approval appears on the hardware screen before it is signed." },
    { "b": "Approvals are on-chain transactions.", "t": "A vote is broadcast to Solana and pays a network fee, so the device needs to sign and the transaction needs a fee-payer account." },
    { "b": "Separate device or separate person.", "t": "The multisig only means something if its member keys live on separate devices, preferably with separate people, not three accounts in one wallet." }
  ],
  "blocks": [
    {
      "h": "Setting up a hardware signer",
      "p": [
        "Add the member's hardware wallet address as a member when creating or editing the multisig. When a proposal needs that member's vote, open the Squads app, choose the hardware wallet as the signer, connect the device, and approve the vote transaction on the device screen. The vote is signed and sent; the device confirms that the member key is voting on that proposal.",
        "If the hardware wallet is a Ledger on Solana, the Solana app may require blind signing enabled for the vote transaction because the instruction data is not simple. That means the device screen shows the program and accounts rather than a friendly description; verify the proposal in the Squads interface before connecting the device."
      ],
      "table": {
        "head": ["Signing method", "How it works", "Considerations"],
        "rows": [
          ["Ledger via Solana adapter", "Connect USB or Bluetooth to Squads", "May need blind signing on the Ledger Solana app"],
          ["Mobile wallet", "Approve on the phone", "Phone is a hot device; keep funds in the vault"],
          ["Browser extension wallet", "Approve in the extension", "Convenient; same device risk as any hot wallet"],
          ["Separate person per key", "Each owner keeps their own device", "Best practice for a treasury multisig"]
        ]
      }
    },
    {
      "h": "Keeping the multisig real",
      "p": [
        "A 2-of-3 multisig where all three keys sit in one wallet or one person's phone is not a 2-of-3 in practice. Hold each member key on a separate device and, for a treasury, have different people control them. Keep a written record of which public address is which member and what device it lives on, without the seed phrases.",
        "The proposal creator can also be a hardware signer. If you need a member to review without voting, they can see the proposal in the Squads interface and vote later from their device; a member can reject as well as approve."
      ],
      "ul": [
        "<b>One key per device.</b> Do not reuse a phone wallet as several members.",
        "<b>Verify the proposal before connecting.</b> Blind-signed votes show little on the device.",
        "<b>Keep a recovery plan.</b> If a hardware wallet is lost, the remaining members should still be able to reach threshold or move assets to a new multisig.",
        "<b>Do not store all member seeds together.</b> A single safe containing every member's phrase defeats the multisig."
      ]
    },
    {
      "h": "What is not possible",
      "p": [
        "There is no built-in air-gapped Squads flow like a PSBT file; a vote must be submitted on-chain. Some teams build multisig operations that combine approvals in an off-chain coordination step, but the Squads program requires each member's vote transaction to be signed and sent. Do not accept a website or a person claiming to offer an 'offline multisig approval file' for Squads without verifying the on-chain vote."
      ],
      "note": "An approval is a transaction and costs a small fee. A member who has no SOL can still vote if a relayer or the proposal creator covers the fee in the transaction or the wallet is funded with a little SOL."
    }
  ],
  "faq": [
    {
      "q": "Can I sign a Squads proposal offline?",
      "a": "Not completely. Approving a proposal is an on-chain vote transaction that must be signed with the member key and broadcast, so the device needs to be connected when you sign. You can review the proposal beforehand and confirm the vote on the hardware screen."
    },
    {
      "q": "Does Squads work with Ledger?",
      "a": "Yes, through the Solana wallet adapter. Connect the Ledger to the Squads app, select it as the signer, and confirm the vote transaction on the device. The transaction may need blind signing enabled on the Ledger Solana app."
    },
    {
      "q": "Why do I need separate devices for each member?",
      "a": "A multisig spreads trust across keys. If all member keys sit on one phone or one seed phrase, compromising that single device recovers the whole threshold and defeats the multisig."
    },
    {
      "q": "What should a hardware signer check when voting?",
      "a": "The proposal itself in the Squads interface, including the destination, amount and any program authority change. The device will show the program and accounts; if the vote requires blind signing, the review before connecting is the check."
    }
  ],
  "links": [
    { "h": "/qa/solana-phantom-hardware-ledger-usb-hid.html", "t": "Phantom Ledger USB HID not detected", "d": "Why Phantom may not detect a Ledger over USB and how to fix it." },
    { "h": "/qa/solana-squads-multisig-threshold-execute.html", "t": "Squads multisig transaction not executing", "d": "Why a Squads proposal will not execute after enough approvals." },
    { "h": "/qa/crypto-multisig-squads-v3-to-v4-migration.html", "t": "Squads V3 to V4 migration", "d": "How to move a V3 multisig and its authorities to Squads V4." }
  ]
},
{
  "slug": "crypto-multisig-safe-modules-without-signatures",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Safe",
  "question": "What are Safe modules, and why was a module transaction allowed without signatures?",
  "shortQ": "Safe modules are smart contracts enabled on a Safe that can execute transactions from the Safe without collecting owner signatures — for example an allowance module or a recovery module; that is why a transaction can appear from your Safe without any owner approving it, and it is also the biggest backdoor: a malicious or compromised module can drain the Safe, so review Settings and remove any module you do not recognise",
  "title": "Safe Modules: Why a Transaction Ran Without Signatures | AutoCat",
  "desc": "Safe modules can execute transactions without owner signatures; a malicious module is a backdoor, so review and remove modules you do not recognise.",
  "keywords": "safe module transaction without signatures, gnosis safe modules, safe allowance module, safe malicious module drain, safe zodiac module, safe settings modules",
  "lede": "A Safe usually requires a threshold of owner signatures before it sends a transaction. Modules are the exception: a contract enabled as a module on a Safe is allowed to call the Safe's execution function directly, without owner signatures. That power is what lets features like recurring allowances and recovery work, and it is also the most direct way to empty a Safe if a malicious module is enabled.",
  "short": [
    { "b": "Modules can move funds without signatures.", "t": "An enabled module calls the Safe's execTransactionFromModule and the Safe executes it; no owner approval is counted." },
    { "b": "Legitimate modules add features.", "t": "Allowance modules, recovery modules and automation tools use this path so a Safe can pay regularly or be recovered." },
    { "b": "Unknown modules are an emergency.", "t": "A malicious module can drain the Safe at any time; check Settings → Modules and disable anything you did not enable deliberately." }
  ],
  "blocks": [
    {
      "h": "How a module executes without signatures",
      "p": [
        "The Safe contract keeps a mapping of enabled modules. When a module is enabled, it can call execTransactionFromModule with a target, value and data, and the Safe executes the call as if it were the Safe itself. Because the Safe trusts the module, it does not ask for owner signatures. That is why a transaction can come out of your Safe that none of the owners approved in the UI.",
        "The Safe UI's transaction list may show it as a 'module transaction'. The owner nonce does not increase for module transactions in the same way, which is another clue that the transaction did not go through the normal owner signature path."
      ],
      "table": {
        "head": ["Module type", "What it does", "Risk if malicious or compromised"],
        "rows": [
          ["Allowance module", "Lets a delegate spend a periodic allowance", "Delegate or module key can drain up to the allowance"],
          ["Recovery module", "Lets guardians replace an owner after a delay", "Guardians collude to take over the Safe"],
          ["Zodiac / automation module", "Runs conditional or role-based actions", "Complex logic can be exploited to move funds"],
          ["Unknown module", "Whatever its code allows", "Full drain of the Safe — treat as compromised"]
        ]
      }
    },
    {
      "h": "Checking and cleaning up modules",
      "p": [
        "In Safe{Wallet} open Settings → Modules. Every enabled module is listed with its address. Compare each one with the modules you or your team deliberately enabled. For any you do not recognise, remove it with an owner transaction (the owners can disable a module), then check whether it moved anything. Disabling a module is a Safe transaction signed by the owners and does not need the module's cooperation.",
        "If a malicious module is enabled and you cannot get enough owners to disable it quickly, move the assets out through whatever owner path you still control. A Safe with an attacker module is no longer protecting its funds."
      ],
      "ul": [
        "<b>Audit modules after every integration.</b> Some apps ask you to enable a module as part of setup.",
        "<b>Prefer fewer modules.</b> Each module is a contract with standing permission on the Safe.",
        "<b>Use a hardware wallet for the disable transaction.</b> Removing a module is an owner transaction.",
        "<b>Check the Safe version.</b> Keep the Safe contracts updated to patched versions."
      ]
    },
    {
      "h": "Monitoring for unexpected module transactions",
      "p": [
        "Set alerts or check the Safe's transaction history regularly for transactions marked as module transactions. If a module spends more than expected or sends to an address you do not know, treat it as a compromise. Deleting the module stops further calls but does not return funds already moved; those need to be chased through the destination address."
      ],
      "warn": "Never enable a module from a link someone sent you without reading what it is. A single malicious module can drain a Safe without any owner signature, and the threshold that protects normal transactions does not protect against it."
    }
  ],
  "faq": [
    {
      "q": "Why did my Safe send a transaction without any owner signatures?",
      "a": "A module enabled on the Safe executed it. Modules can call the Safe's execution function directly, so a transaction marked as a module transaction does not need owner signatures. Review Settings → Modules."
    },
    {
      "q": "How do I remove a module from a Safe?",
      "a": "Open Settings → Modules in Safe{Wallet}, select the module and create the disable-module transaction. The owners sign it as a normal Safe transaction at the current threshold."
    },
    {
      "q": "Can a module be enabled without the owners' approval?",
      "a": "No. Enabling a module is itself a Safe owner transaction, so it needs the threshold to approve. The risk is enabling a module whose code or operator is malicious, or a module key being compromised later."
    },
    {
      "q": "Are allowance modules safe?",
      "a": "They are a deliberate trade: a delegate can spend a capped amount in a period without full owner signatures. If the delegate key or module is compromised, that allowance can be drained, so keep the allowance small and the delegate separate."
    }
  ],
  "links": [
    { "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html", "t": "Safe nonce out of order", "d": "Why a Safe transaction gets stuck behind an out-of-order nonce." },
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-multisig-safe-fallback-handler-malicious.html", "t": "Safe fallback handler risk", "d": "Why a malicious fallback handler can validate fake signatures." }
  ]
},
{
  "slug": "crypto-multisig-safe-guard-transaction-check",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Safe",
  "question": "What is a Safe guard, and how could a malicious guard block or alter transactions?",
  "shortQ": "A Safe transaction guard is a contract called before and after a Safe transaction; it can inspect and block execution (for example a guard that limits destinations or adds a delay), but a malicious guard can also revert every transaction and freeze the Safe or leak information — it cannot change the transaction's destination by itself, so the risk is a blockade or lockout, and you should check Settings → Advanced → Transaction guard and remove unknown guards",
  "title": "Safe Guards: How They Can Block or Alter Transactions | AutoCat",
  "desc": "A Safe guard checks transactions and can block them; a malicious guard can freeze the Safe, so verify and remove guards you do not recognise.",
  "keywords": "safe transaction guard, gnosis safe guard, safe guard malicious block, safe guard settings advanced, safe guard revert transactions, safe guard lockout",
  "lede": "A Safe has another hook besides modules: transaction guards. A guard is a contract that the Safe calls before executing a transaction and again after it. Teams use guards to enforce policies — only pay whitelisted addresses, delay large transfers, or log every transaction. The same hook lets a bad guard stop everything, which is why an unknown guard is a serious finding.",
  "short": [
    { "b": "A guard is called around every transaction.", "t": "Before executing, the Safe calls the guard's checkTransaction; if it reverts, the transaction does not run. After execution it calls checkAfterExecution." },
    { "b": "A malicious guard can freeze a Safe.", "t": "Because the guard can revert, a bad or compromised guard can block all transactions and lock the owners out of changing the guard." },
    { "b": "Check and remove unknown guards.", "t": "Safe{Wallet} shows the guard under Settings → Advanced. Confirm it is one you set, or remove it via a Safe transaction." }
  ],
  "blocks": [
    {
      "h": "What a guard can and cannot do",
      "p": [
        "The transaction guard hook runs before the Safe executes a transaction. The guard receives the transaction data (to, value, data, operation, safeTxGas, gas price, gas token, refund receiver and signatures) and can revert to block it. After execution the Safe calls checkAfterExecution, which can also revert to undo the state changes in the same transaction — effectively blocking it.",
        "A guard cannot rewrite the destination inside the transaction on its own; its power is to allow or reject execution based on the data it sees. A guard could also emit false events or attempt to read private data, but the major risk is a guard that always reverts, freezing the Safe, or one that selectively blocks the honest owners' transactions while allowing an attacker's."
      ],
      "table": {
        "head": ["Guard action", "Effect", "Risk"],
        "rows": [
          ["checkTransaction passes", "Transaction proceeds", "Normal policy enforcement"],
          ["checkTransaction reverts", "Transaction blocked", "A malicious guard can block everything, including removal of itself"],
          ["checkAfterExecution reverts", "Transaction state is rolled back", "Same as blocking but harder to diagnose"],
          ["Selective blocking", "Blocks some owners, allows others", "Helps an attacker while honest owners are stuck"]
        ]
      }
    },
    {
      "h": "Finding and removing a guard",
      "p": [
        "In Safe{Wallet}, open Settings → Advanced to see the Transaction guard address for the Safe. If it is empty, no guard is set. If a guard is present and you or your team did not add it, do not sign anything that assumes the policy is normal. Removing a guard is a Safe transaction signed by the owners at the threshold — provided the guard lets it through.",
        "A guard that blocks all transactions also blocks its own removal. In that situation the owners cannot use that Safe anymore; the only recovery is through other ways to act as the Safe (a module, a fallback handler if configured, or the assets move via a contract that recognises the Safe). That is why adding a guard is a high-trust change."
      ],
      "ul": [
        "<b>Review after every integration.</b> Some tools ask you to set a guard as part of their setup.",
        "<b>Use audited guards.</b> Prefer widely used, open-source guards with a clear purpose.",
        "<b>Test removal before relying.</b> Know how you would remove a guard if it misbehaved.",
        "<b>Do not add a guard from a link.</b> Setting a guard is a Safe transaction; treat it like changing the threshold."
      ]
    },
    {
      "h": "What a guard is good for",
      "p": [
        "Legitimate guards enforce extra policy: allow only transactions to a whitelist, require a delay for large transfers, or record data for compliance. For a team treasury, a well-chosen guard adds a layer on top of the owner threshold. The key is that the guard is a contract you chose and can remove; an unknown guard is a liability, not a feature."
      ],
      "note": "A guard is different from a module: a module executes transactions, while a guard only checks them. Both are high-trust settings; check both under Settings."
    }
  ],
  "faq": [
    {
      "q": "What does a Safe transaction guard do?",
      "a": "It is a contract called before and after a Safe transaction to check and optionally block it. Legitimate guards enforce policies such as destination whitelists or delays; a malicious guard can revert every transaction."
    },
    {
      "q": "Why are all my Safe transactions failing?",
      "a": "A transaction guard may be reverting them, or a module or nonce issue is involved. Check Settings → Advanced for a guard and its policy; if you did not set it, treat it as malicious."
    },
    {
      "q": "Can I remove a guard that is blocking my Safe?",
      "a": "Removing a guard is a Safe transaction, so a guard that blocks everything blocks its own removal. That is why adding a guard should be a deliberate, audited change."
    },
    {
      "q": "Is the fallback handler the same as a guard?",
      "a": "No. The guard checks Safe transactions before and after execution. The fallback handler answers compatibility calls such as ERC-1271 signature validation and token callbacks."
    }
  ],
  "links": [
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html", "t": "Safe nonce out of order", "d": "Why a Safe transaction gets stuck behind an out-of-order nonce." },
    { "h": "/qa/crypto-multisig-safe-fallback-handler-malicious.html", "t": "Safe fallback handler risk", "d": "Why a malicious fallback handler can validate fake signatures." }
  ]
},
{
  "slug": "crypto-multisig-safe-fallback-handler-malicious",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Safe",
  "question": "Why does my Safe have a fallback handler, and can a malicious one drain funds?",
  "shortQ": "A Safe needs a fallback handler contract to answer compatibility calls such as ERC-1271 signature validation, token receiver callbacks and simulation functions; if the handler is malicious or tampered with, it can approve signatures the Safe's owners never gave or otherwise act outside the owner flow, so the handler should be the official compatibility handler for your Safe version — check it in Settings and treat a changed handler as an emergency",
  "title": "Safe Fallback Handler: Purpose and Malicious Risk | AutoCat",
  "desc": "The Safe fallback handler answers signature and token callbacks; a malicious handler can validate fake signatures, so verify it is the official one.",
  "keywords": "safe fallback handler, gnosis safe compatibility fallback handler, safe handler malicious, safe erc1271 signature validation, safe settings fallback handler, safe handler drain",
  "lede": "A Safe is a contract, and contracts that hold tokens have to implement a lot of little callbacks to work with other contracts: ERC-1271 for smart-contract signatures, ERC-721 and ERC-1155 receiver hooks, and helper functions for simulation. The Safe's fallback handler is the contract behind those calls. If it is the official handler, it behaves as expected; if it has been swapped, the Safe may accept approvals its owners never gave.",
  "short": [
    { "b": "The fallback handler answers compatibility calls.", "t": "Calls the Safe does not handle itself — ERC-1271 signature checks, token receiver hooks, token callback data — are delegated to the handler contract." },
    { "b": "A bad handler can forge signature approvals.", "t": "The handler can be written to say a signature is valid for the Safe when it never was, which can let a contract accept an action from the Safe." },
    { "b": "Check it in Settings and use the official handler.", "t": "Safe{Wallet} shows the fallback handler under Settings → Advanced; compare it with the official compatibility handler for your Safe version." }
  ],
  "blocks": [
    {
      "h": "What the handler does",
      "p": [
        "The Safe contract implements its owner logic and execution functions. It also advertises interfaces that other contracts expect: isValidSignature(bytes32,bytes) for ERC-1271 (used by smart-contract signatures), the ERC-721 and ERC-1155 token receiver callbacks, and getMessageHash / simulate helpers. The Safe delegates those unknown calls to its fallback handler using Solidity's fallback function.",
        "The official CompatibilityFallbackHandler implements these correctly. A malicious handler could return a valid signature for any hash, approve arbitrary token transfers through a callback, or respond to a simulation with a false result, depending on which hook it controls. That makes the handler a high-trust setting even though it looks like a technical detail."
      ],
      "table": {
        "head": ["Call", "Handled by", "Risk if handler is malicious"],
        "rows": [
          ["isValidSignature (ERC-1271)", "Fallback handler", "Can validate signatures the owners never gave"],
          ["onERC721Received / onERC1155Received", "Fallback handler", "Can misreport token reception"],
          ["getMessageHash / simulate helpers", "Fallback handler", "Can return misleading simulation data"],
          ["execTransaction (normal)", "Safe itself", "Not affected — still needs owner signatures"]
        ]
      }
    },
    {
      "h": "Checking and changing the handler",
      "p": [
        "In Safe{Wallet}, open Settings → Advanced. The Fallback Handler address is listed with the Safe's other settings. Compare it with the official handler address for your Safe version and chain, which you can find in the Safe documentation or the Safe{Wallet} UI. If it matches, there is nothing to do. If it does not, treat it as a compromise until proven otherwise.",
        "Changing the handler is a Safe owner transaction: owners approve at the threshold and execute it. If the current handler is malicious, it may try to block the change through its other hooks; the Safe's owner execution path is still the Safe itself, so a normal owner transaction to set a new handler should work."
      ],
      "ul": [
        "<b>Verify the handler after any upgrade or integration.</b> Safe versions have different official handlers.",
        "<b>Watch for changed settings.</b> A handler change is an owner transaction; if you did not authorise it, treat the Safe as compromised.",
        "<b>Use a hardware wallet for settings changes.</b> These are rare, high-impact transactions.",
        "<b>Do not copy a handler address from chat.</b> Get it from the Safe docs or the official UI."
      ]
    },
    {
      "h": "What is not at risk from a malicious handler",
      "p": [
        "A malicious handler does not by itself let someone bypass the owner threshold for a normal Safe transaction. It can misrepresent the Safe elsewhere (for example, to a protocol that asks the Safe to validate a signature), which is serious for smart-contract integrations. The Safe's own contract code and owner signatures still control the Safe's funds on chain."
      ],
      "note": "The handler, the guard and the modules are the three settings that change how a Safe behaves beyond the owner threshold. Check all three under Settings before trusting an unfamiliar Safe, especially a multisig you did not initialise."
    }
  ],
  "faq": [
    {
      "q": "What is a Safe's fallback handler?",
      "a": "It is a contract that answers calls the Safe does not implement itself, such as ERC-1271 signature validation and token receiver callbacks. The official CompatibilityFallbackHandler is the standard one."
    },
    {
      "q": "Can a malicious fallback handler steal funds directly from a Safe?",
      "a": "It cannot sign normal Safe transactions. It can validate fake signatures for ERC-1271 integrations the Safe is used with, which may let another protocol act on the Safe's behalf. Treat a changed handler as an emergency."
    },
    {
      "q": "How do I check my Safe's fallback handler?",
      "a": "Open Safe{Wallet} → Settings → Advanced and read the Fallback Handler address. Compare it with the official address for your Safe version and network from the Safe documentation."
    },
    {
      "q": "Can I change the handler if it is malicious?",
      "a": "Yes, through a Safe owner transaction that sets the correct handler. Owners sign it at the threshold and execute it; the handler hook does not override the Safe's own owner execution."
    }
  ],
  "links": [
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html", "t": "Safe nonce out of order", "d": "Why a Safe transaction gets stuck behind an out-of-order nonce." },
    { "h": "/qa/crypto-multisig-safe-modules-without-signatures.html", "t": "Safe modules without signatures", "d": "How a module can execute from a Safe without owner signatures." }
  ]
},
{
  "slug": "crypto-multisig-safe-add-remove-owners-threshold",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Safe",
  "question": "How do I add or remove owners and change the threshold on a Safe?",
  "shortQ": "In Safe{Wallet} open Settings → Owners and create a new transaction: adding an owner sets a new threshold and owner list, removing an owner rewrites the linked owners list and adjusts the threshold; the proposal must be confirmed by the existing owners to reach the current threshold and then executed on chain, and Safe requires the threshold to stay at least 1 and no larger than the number of owners",
  "title": "Safe Multisig: Add/Remove Owners and Change Threshold | AutoCat",
  "desc": "Changing Safe owners or threshold is an on-chain owner transaction that needs the current threshold; use Settings and keep threshold within owner count.",
  "keywords": "safe add owner, safe remove owner, safe change threshold, gnosis safe owners settings, safe multisig management, safe owner transaction",
  "lede": "A Safe's owners and threshold live in the Safe contract. Changing them is not a setting in a database; it is a transaction to the Safe's own contract (addOwnerWithThreshold, removeOwner or changeThreshold) signed by the current owners. Safe{Wallet} turns that into a form under Settings → Owners, but the trust model is the same as any Safe transaction.",
  "short": [
    { "b": "Owner changes are Safe transactions.", "t": "Adding or removing an owner, or changing the threshold, uses the Safe's own contract functions and must be approved by the current owners." },
    { "b": "The current threshold must approve.", "t": "The owners who sign the change are the ones in the Safe before the change, not the new set." },
    { "b": "Safe enforces valid configurations.", "t": "The threshold must be at least 1 and no larger than the owners count; the last owner cannot be removed without a replacement." }
  ],
  "blocks": [
    {
      "h": "Adding and removing owners",
      "p": [
        "To add an owner in Safe{Wallet}: Settings → Owners → Add owner, enter the new address and confirm the required threshold. This builds an addOwnerWithThreshold transaction. The existing owners confirm it until the threshold is reached and someone executes it. After execution, the new owner can approve future Safe transactions.",
        "To remove an owner: Settings → Owners → Remove, select the owner and confirm. Safe builds a removeOwner transaction that rewrites the owner linked list and updates the threshold if needed. Removing an owner usually also lowers the threshold to keep it valid; check the new numbers before you sign. If the removed owner was the last or the threshold would exceed the remaining owners, Safe rejects the transaction."
      ],
      "table": {
        "head": ["Change", "Safe rule", "Recommended order"],
        "rows": [
          ["Add owner", "New owner list includes the address", "Add first, then remove the old owner if replacing"],
          ["Remove owner", "Threshold must stay <= remaining owners", "Adjust the threshold in the same transaction if needed"],
          ["Change threshold", "1 <= threshold <= owner count", "Make sure enough owners can still approve quickly"],
          ["Replace owner", "Add new owner, then remove old owner", "Two separate transactions"],
          ["Remove the last owner", "Not possible without adding another", "Add a replacement first"]
        ]
      }
    },
    {
      "h": "Confirming the configuration afterwards",
      "p": [
        "After the owner change executes, reload the Safe and confirm the owner list and threshold. Each owner address should match the new device you intended to add, character for character. Check that the threshold shown is what you expected; a lower threshold makes future transactions easier for any remaining owner to push through.",
        "Update your team's record of who holds which owner key and which device. If an owner left the team, confirm their address is gone from the owner list; if a hardware wallet was lost, remove it and lower or replace as needed."
      ],
      "ul": [
        "<b>Verify addresses before adding.</b> Add the new owner only after checking the address with the owner directly.",
        "<b>Check the threshold after every change.</b> Removing an owner often reduces it automatically.",
        "<b>Do not sign from the same browser as the proposer.</b> Use separate devices and wallets for the confirmer owners.",
        "<b>Keep a list of owners and devices.</b> Without the seed phrases — just the public addresses."
      ]
    },
    {
      "h": "If an owner change is stuck or suspicious",
      "p": [
        "A confirm from another owner may sit pending if the threshold was changed or a guard blocks transactions. If a Safe transaction to add an owner appears that no one on the team proposed, reject it and find out who signed the first confirmation; if an owner key is compromised, the other owners at threshold must remove that owner immediately and move assets if needed."
      ],
      "note": "The owner transaction still shows the Safe's current nonce. If the Safe nonce is out of order, owner changes queue behind earlier transactions; resolve the nonce issue first."
    }
  ],
  "faq": [
    {
      "q": "How do I add an owner to a Safe?",
      "a": "Use Settings → Owners → Add owner in Safe{Wallet}, enter the new owner's address and the threshold, then collect confirmations from the current owners until the current threshold is reached and execute the transaction."
    },
    {
      "q": "Can a Safe have one owner?",
      "a": "A Safe requires a threshold of at least 1 and at least one owner. A 1-of-1 Safe behaves like a single-signer wallet and does not add multisig security."
    },
    {
      "q": "Why does removing an owner reduce the threshold?",
      "a": "If the threshold would exceed the remaining owner count, Safe must lower it to keep the configuration valid. Check the new threshold before confirming the transaction."
    },
    {
      "q": "Can I replace an owner in one transaction?",
      "a": "No. Add the new owner in one transaction, wait for it to execute, then remove the old owner in a second transaction. This keeps the Safe valid throughout."
    }
  ],
  "links": [
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html", "t": "Safe nonce out of order", "d": "Why a Safe transaction gets stuck behind an out-of-order nonce." },
    { "h": "/qa/crypto-multisig-squads-remove-last-owner-threshold.html", "t": "Squads: removing the last owner", "d": "How Squads handles removing owners and changing the threshold." }
  ]
},
{
  "slug": "crypto-multisig-safe-hardware-wallet-full-transaction",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Safe",
  "question": "Why doesn't my hardware wallet show the full Safe transaction when signing?",
  "shortQ": "Safe signs an EIP-712 hash over the Safe's own domain and the batch of calls, and a hardware wallet that cannot decode Safe's execTransaction sees only the Safe transaction hash; even clear-signing support for Safe is limited, so the device display cannot confirm the recipient or amount — verify the transaction in Safe{Wallet} and match the Safe transaction hash shown on the device before approving",
  "title": "Safe + Hardware Wallet: Why the Full Tx Is Not Shown | AutoCat",
  "desc": "A hardware wallet signing a Safe transaction often sees only the Safe transaction hash; verify the details in Safe{Wallet} and match the hash on the device.",
  "keywords": "safe hardware wallet signing, ledger safe transaction hash, safe execTransaction ledger, gnosis safe hardware wallet blind, safe tx hash verify, safe multisig ledger",
  "lede": "Signing a Safe transaction with a Ledger or Trezor is a common setup, and it has a known limitation. The hardware wallet is asked to sign a hash that Safe{Wallet} computed from the Safe's domain and the transaction's calls. Standard firmware does not decode the full Safe batch into recipients and amounts, so the device shows you a hash, not a human-readable payment. Learning what the device can show and what to verify elsewhere closes that gap.",
  "short": [
    { "b": "The device signs a Safe transaction hash.", "t": "Safe builds an EIP-712 typed-data hash over its domain (chainId, Safe address) and the batch of calls; the hardware wallet sees that hash." },
    { "b": "The device display is not the full story.", "t": "Most hardware wallets do not decode the Safe's execTransaction into individual transfers, so they cannot show the destination or amount on screen." },
    { "b": "Verify in Safe{Wallet} and match the hash.", "t": "Check the details in the Safe interface, then compare the Safe transaction hash shown on the hardware wallet with the one in the interface before approving." }
  ],
  "blocks": [
    {
      "h": "What is actually being signed",
      "p": [
        "A Safe transaction is a struct with the destination, value, data, operation type, gas parameters and nonce, combined with the Safe's EIP-712 domain (chain ID and Safe address). Safe{Wallet} hashes that struct and asks each owner's wallet to sign the hash (as typed data or, for some paths, as an EIP-712 signature). The hardware wallet receives the hash to sign; unless its firmware has a Safe plugin, it shows the hash rather than the underlying payment.",
        "Some setups use the Safe Transaction Service to collect signatures off-chain and execute later. Even then, the owner signs the same Safe transaction hash, and the hardware wallet's display limitation is the same."
      ],
      "table": {
        "head": ["What you check", "Where it is visible", "What to look for"],
        "rows": [
          ["Destination and amount", "Safe{Wallet} transaction details", "Matches the intended payment"],
          ["Safe transaction hash", "Safe{Wallet} and the hardware wallet screen", "The two hashes match character for character"],
          ["Nonce", "Safe{Wallet}", "The next expected nonce for that Safe"],
          ["Signer address", "Hardware wallet account", "Matches the owner you are signing as"],
          ["Signature type", "Safe{Wallet} settings", "The signature the device produces is valid for that owner"]
        ]
      }
    },
    {
      "h": "Making the hardware signing safer",
      "p": [
        "Before connecting the hardware wallet, review the transaction in Safe{Wallet} on a computer you trust, including the to address, amount, data and nonce. When the hardware wallet shows the hash, compare it with the Safe transaction hash in the interface. If the hashes do not match, do not approve: something has been swapped between the interface and the device.",
        "Use the hardware wallet for each owner separately. If one owner is a contract or another Safe, the signature flow differs; keep hardware devices for the EOA owner keys. Update the device firmware and the Safe app; clear-signing support for Safe has been improving but coverage is still partial, so do not assume the device will show the payment details."
      ],
      "ul": [
        "<b>Match the hash.</b> This is the only direct link between the device and the Safe transaction it signs.",
        "<b>Read the Safe details on a clean screen.</b> Use a trusted computer and verify the URL.",
        "<b>Check the nonce.</b> A proposed nonce that is not the next expected one can indicate a queued transaction.",
        "<b>Do not sign batches you cannot read.</b> If the Safe details page decodes the calls, review each one."
      ]
    },
    {
      "h": "Why it is still worth using a hardware wallet with Safe",
      "p": [
        "Even when the device shows only a hash, it keeps the owner key off the computer: a compromised browser cannot exfiltrate the key when the user is asked to confirm. The check moves from the device screen to matching the Safe transaction hash between the interface and the device. For a team treasury, that is a workable trade as long as the hash comparison is done every time."
      ],
      "warn": "Never approve a hardware wallet prompt for a Safe hash you have not compared with the Safe{Wallet} interface. If a website or a person asks you to sign a Safe hash quickly without checking, it is a red flag."
    }
  ],
  "faq": [
    {
      "q": "Why does my Ledger show only a hash for a Safe transaction?",
      "a": "The hardware wallet cannot decode the Safe's execTransaction or the Safe's EIP-712 batch into recipient and amount in standard firmware, so it shows the Safe transaction hash. It is signing the hash Safe{Wallet} prepared."
    },
    {
      "q": "How do I verify a Safe transaction with a hardware wallet?",
      "a": "Review the transaction details in Safe{Wallet} on a trusted computer, then compare the Safe transaction hash shown there with the hash on the hardware wallet screen before approving."
    },
    {
      "q": "Is it safe to sign a Safe transaction with a hardware wallet if the device shows a hash?",
      "a": "It is standard practice as long as the hash in the Safe interface and on the device match. The hardware wallet still protects the owner's private key, which is the main benefit."
    },
    {
      "q": "Can clear signing show Safe transaction details on Ledger?",
      "a": "Support is partial and depends on the firmware, the Safe version and the app. Do not rely on it; verify the details in Safe{Wallet} and match the hash on the device."
    }
  ],
  "links": [
    { "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html", "t": "Safe nonce out of order", "d": "Why a Safe transaction gets stuck behind an out-of-order nonce." },
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-hardware-clear-signing-ledger-screen-decode.html", "t": "Clear signing on hardware wallets", "d": "How a hardware wallet decodes transactions it can display." }
  ]
},
{
  "slug": "crypto-multisig-safe-signature-types-approved-hash",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Safe",
  "question": "What are the different signature types in a Safe transaction (approved hash, contract, prevalidated)?",
  "shortQ": "Safe accepts several signature formats packed into the signatures field: an ECDSA signature from an owner (v 27/28, or 31/32 for eth_sign), an approved-hash or prevalidated signature (v = 1) that relies on an on-chain approval from the owner, and a contract signature (v = 0) validated by calling isValidSignature under ERC-1271; each tells the Safe how to verify that an owner agreed, and a mis-parsed format is a classic Safe integration bug",
  "title": "Safe Signature Types: Approved Hash, Contract, Prevalidated | AutoCat",
  "desc": "Safe verifies signatures as ECDSA, approved-hash or ERC-1271 contract types from the packed signature bytes; each is a different way an owner agrees.",
  "keywords": "safe signature types, gnosis safe approved hash signature, safe v=1 signature, safe contract signature erc1271, safe prevalidated signature, safe signatures field format, safe execTransaction signatures",
  "lede": "A Safe collects several owners' signatures into one byte string before calling execTransaction. The Safe contract does not assume every signature is a normal ECDSA signature from a key; the first byte of the v value tells it which verification method to use. Understanding the types explains why a signature 'from' an owner can be valid without a visible prompt, and why integrations sometimes assemble signatures incorrectly.",
  "short": [
    { "b": "v 27/28 or 31/32: an ECDSA signature.", "t": "A regular owner key signed the Safe transaction hash; 31/32 indicates an eth_sign-style prefix instead of the plain message hash." },
    { "b": "v = 1: approved hash.", "t": "The owner called approveHash for this Safe transaction on chain beforehand; the Safe sees the approval and accepts the signature bytes." },
    { "b": "v = 0: contract signature.", "t": "The signer is a contract (often another Safe); the Safe calls isValidSignature on it under ERC-1271 to decide whether it approves." }
  ],
  "blocks": [
    {
      "h": "The three verification paths",
      "p": [
        "In the packed signatures bytes, the Safe reads owner addresses and the v value. For v 27 or 28 (and the 31/32 variants for eth_sign-prefixed hashes, depending on the Safe version), it recovers an ECDSA address from the Safe transaction hash and the signature and checks that it is an owner. For v = 1, the Safe checks its approvedHashes mapping for that owner, which the owner had set by calling approveHash on the Safe in a previous transaction. For v = 0, the signature is a pointer to a contract: the Safe calls isValidSignature(hash, signature) on that contract and treats a magic return value as approval.",
        "The Safe also supports a prevalidated signature path in some versions where the caller itself is an owner (msg.sender is an owner), which does not need an ECDSA signature at all. That is why a Safe transaction executed by an owner's transaction can carry fewer signatures in the bytes."
      ],
      "table": {
        "head": ["v value / type", "How the Safe verifies", "When it is used"],
        "rows": [
          ["27 / 28", "ECDSA recover from the Safe transaction hash", "Normal hardware or software owner signature"],
          ["31 / 32", "ECDSA with eth_sign prefix handling", "Some older or eth_sign-based integrations"],
          ["1", "On-chain approvedHashes[owner][hash]", "Owner called approveHash before execution"],
          ["0", "ERC-1271 isValidSignature on a contract", "Owner is a contract, often another Safe"],
          ["Prevalidated", "msg.sender is an owner", "The executing owner sends the Safe transaction itself"]
        ]
      }
    },
    {
      "h": "Why this matters in practice",
      "p": [
        "When a Safe transaction seems to have executed with fewer signatures than the threshold, it may have used the prevalidated path because the sender is an owner, or an approved-hash signature was set in an earlier transaction. That is valid behavior, not a bug, but it is also a reason to read the Safe's transaction history carefully: an approveHash call on its own does not move funds but grants approval for a specific Safe transaction hash later.",
        "Integrations that build Safe transactions programmatically must pack signatures in the correct format and order. A wrong v value or a missing contract signature causes the Safe to reject the transaction or, worse in a custom integration, to accept a signature that was not intended. Use the official Safe SDK to assemble signatures rather than writing the packing by hand."
      ],
      "ul": [
        "<b>Watch approveHash calls.</b> An approval on chain can be used later by someone else; check what hash it approves.",
        "<b>Use the Safe SDK.</b> Packing signatures manually is error-prone across versions.",
        "<b>Check contract signers.</b> If an owner is a contract, its own threshold applies through ERC-1271.",
        "<b>Compare signatures with owners.</b> A Safe UI confirmation shows which owner confirmed; match the addresses."
      ]
    },
    {
      "h": "What an attacker could try",
      "p": [
        "If an attacker gets one owner key, they can sign normally and their ECDSA signature counts like any other. If an attacker convinces an owner to call approveHash on a malicious Safe transaction, the owner's approval is recorded on chain and can be used later without any further prompt. That makes approveHash a transaction to read as carefully as a payment, even though it sends no funds by itself."
      ],
      "note": "The threshold counts valid owner approvals regardless of type. Whether the approval came from an ECDSA signature, an on-chain approveHash or a contract signer, it is one owner's consent — verify what the owner consented to."
    }
  ],
  "faq": [
    {
      "q": "What does an approved-hash signature mean in a Safe?",
      "a": "An owner called approveHash on the Safe for that specific Safe transaction hash, recording the approval on chain. The Safe later accepts that owner's approval in the signature bytes without a fresh ECDSA signature."
    },
    {
      "q": "What is a contract signature in a Safe?",
      "a": "When an owner is a contract, such as another Safe, the signature points to it and the Safe verifies it by calling isValidSignature under ERC-1271. The contract decides whether it approves based on its own rules."
    },
    {
      "q": "Why did my Safe execute with fewer signatures than the threshold?",
      "a": "An owner may have approved the hash on chain earlier (v = 1), or the executor is an owner using the prevalidated path. Both are valid Safe mechanisms. Check the Safe's transaction history for approveHash calls."
    },
    {
      "q": "Is calling approveHash dangerous?",
      "a": "It records your approval for that Safe transaction hash so it can be executed later. It does not move funds immediately, but it can be used without another prompt, so read the transaction it approves carefully."
    }
  ],
  "links": [
    { "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html", "t": "Safe nonce out of order", "d": "Why a Safe transaction gets stuck behind an out-of-order nonce." },
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-multisig-safe-transaction-service-offchain.html", "t": "Safe Transaction Service", "d": "Why a pending Safe transaction is off-chain until it is executed." }
  ]
}
,
{
  "slug": "crypto-multisig-safe-transaction-service-offchain",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Safe",
  "question": "What is the Safe Transaction Service, and does a pending transaction exist on-chain yet?",
  "shortQ": "The Safe Transaction Service is an off-chain API that collects proposed Safe transactions and signatures so owners can confirm from different devices before anything is broadcast; a transaction listed as pending in Safe{Wallet} exists only in that service and has not touched the chain, while the Safe nonce is stored on chain and advances only when the transaction is executed — the service can be unavailable without your funds being at risk",
  "title": "Safe Transaction Service: Off-Chain vs On-Chain Status | AutoCat",
  "desc": "The Safe Transaction Service gathers proposed transactions and signatures off-chain; a pending transaction is not on chain until an owner executes it.",
  "keywords": "safe transaction service, safe pending transaction, gnosis safe off chain signatures, safe transaction service api, safe tx not executed, safe multisig signature collection",
  "lede": "When a Safe owner proposes a payment in Safe{Wallet}, nothing is sent to the blockchain at that moment. The proposal and the signatures collected so far are stored in the Safe Transaction Service, an off-chain API that lets owners on different computers or phones see the same proposal and confirm it one by one. Only when the threshold is reached and someone executes does the transaction go on chain.",
  "short": [
    { "b": "Proposals live off-chain first.", "t": "Safe{Wallet} sends the proposed transaction to the Safe Transaction Service, which stores it with the owner signatures collected so far." },
    { "b": "Execution is the on-chain step.", "t": "An owner sends execTransaction with the collected signatures; only then does the Safe nonce advance and the funds move." },
    { "b": "The service is a convenience, not custody.", "t": "It holds no keys and no funds. If it is down or a proposal is deleted, your Safe and its nonce are unaffected on chain." }
  ],
  "blocks": [
    {
      "h": "What lives where",
      "p": [
        "A Safe transaction has two lives. In the interface it is proposed and confirmed: the Safe Transaction Service records the proposal, its safeTxHash and each owner's signature as it arrives. On chain, the Safe contract has no idea about that proposal until an owner calls execTransaction with the assembled signatures. The nonce is part of the Safe's on-chain state and increments only when the transaction executes.",
        "That is why a pending transaction in Safe{Wallet} can sit for days with enough signatures while nothing has happened to the balance. It also means a transaction can be executed by anyone who has the collected signatures, not only the owner who proposed it — execution is a separate transaction that submits the signatures."
      ],
      "table": {
        "head": ["Stage", "Where it exists", "On-chain effect"],
        "rows": [
          ["Proposed in Safe{Wallet}", "Safe Transaction Service (off-chain)", "None"],
          ["Confirmed by an owner", "Signature stored in the service", "None"],
          ["Threshold reached", "Proposal ready to execute", "None until executed"],
          ["Executed", "Safe contract on chain", "Nonce increments, funds or calls happen"],
          ["Service offline or proposal deleted", "Only the off-chain record is affected", "None — Safe state unchanged"]
        ]
      }
    },
    {
      "h": "Checking whether a transaction really ran",
      "p": [
        "Do not judge by the 'pending' status alone. Open the Safe on an explorer or look at the Safe's transaction history on chain: an executed transaction has a transaction hash, updates the nonce and emits Safe events. If the service says pending but the explorer shows no execution, nothing has happened yet.",
        "When all owners have confirmed, any owner with execute permission can submit the execution transaction. If execution fails, check the nonce, the guard and the gas parameters — a queued earlier nonce can block a later transaction on the Safe."
      ],
      "ul": [
        "<b>Read the safeTxHash.</b> It is the hash of the proposed Safe transaction; signatures are for that exact hash.",
        "<b>Check the Safe nonce on chain.</b> The nonce is how you tell how many Safe transactions have really executed.",
        "<b>Do not trust status alone.</b> The service can lag, be down or have proposals removed.",
        "<b>Verify the destination before confirming.</b> Signing in the service is still consent to the transaction."
      ]
    },
    {
      "h": "If the service is down or you are worried about it",
      "p": [
        "The Transaction Service is an availability risk only. Your funds stay in the Safe contract; a proposal you cannot see is not a transfer. If the official service is unreachable, wait or check the Safe on chain. Do not switch to an unknown alternative service that asks you to sign with your owner key for a Safe you do not recognise."
      ],
      "note": "The service can be run by anyone; the Safe{Wallet} default one is the official API. A malicious service could show you a different proposal than the safeTxHash you are signing, which is why you compare hashes and check the transaction details."
    }
  ],
  "faq": [
    {
      "q": "Is a pending Safe transaction already on the blockchain?",
      "a": "No. A pending transaction exists only in the Safe Transaction Service, off chain. It reaches the blockchain only when an owner executes it with the collected signatures; then the Safe nonce advances."
    },
    {
      "q": "Does the Safe Transaction Service hold my funds or keys?",
      "a": "No. It is an off-chain API that stores proposals and signatures. Funds are in the Safe contract on chain, and keys stay in your wallets."
    },
    {
      "q": "Who can execute a Safe transaction after enough signatures?",
      "a": "The signatures are for the safeTxHash, so anyone who holds the collected signature set can submit the execution transaction and pay its gas. Owners usually do it from Safe{Wallet}."
    },
    {
      "q": "Why does my Safe transaction stay pending after enough confirmations?",
      "a": "Reaching the threshold does not execute automatically; an owner has to send the execution transaction. It can also fail or queue if the Safe nonce is out of order or a guard blocks it."
    }
  ],
  "links": [
    { "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html", "t": "Safe nonce out of order", "d": "Why a Safe transaction gets stuck behind an out-of-order nonce." },
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-multisig-safe-signature-types-approved-hash.html", "t": "Safe signature types", "d": "ECDSA, approved-hash and ERC-1271 signatures in a Safe transaction." }
  ]
},
{
  "slug": "crypto-multisig-safe-same-address-every-network",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Safe",
  "question": "Is my Safe address the same on every network, and where is the balance?",
  "shortQ": "The Safe proxy is deployed with the same deterministic factory and salt, so the same Safe address can exist on many EVM chains — but each network has its own deployment and its own balance: a Safe that was never deployed on a chain has no code or funds there, and funds sent to the address on a chain without the Safe deployment may be stuck unless the Safe is deployed there",
  "title": "Safe Address Same on Every Chain: Where the Funds Are | AutoCat",
  "desc": "Deterministic deployment gives a Safe the same address on many chains, but the contract must be deployed on each chain for funds there to be spendable.",
  "keywords": "safe same address different chains, safe multisig not deployed on network, safe address no code, gnosis safe deployment each chain, safe funds missing base, safe counterfactual address",
  "lede": "It is common to see the same Safe address on Ethereum, Arbitrum, Base and other EVM chains. That happens because the Safe proxy is created by a deterministic factory with the same salt and initial owners, so the address is predictable across chains. But a deterministic address is not a deployed contract. Each chain has to have the Safe deployed to hold and spend funds, and each chain has its own balance.",
  "short": [
    { "b": "Same address, separate deployments.", "t": "The address matches across chains because the factory and salt match; each chain needs its own deployment transaction for the Safe to exist there." },
    { "b": "Balances are per chain.", "t": "ETH on Ethereum, ETH on Base and tokens on Arbitrum sit in different networks; a Safe only shows the chain you are connected to." },
    { "b": "Undeployed Safe addresses are risky.", "t": "Sending funds to a Safe address on a chain where the Safe has no code may need a deployment to that address before the funds can be spent." }
  ],
  "blocks": [
    {
      "h": "Why the address is the same",
      "p": [
        "A Safe is deployed through a proxy factory (the deterministic deployment proxy or Safe's own proxy factory) using a singleton, initial owners, threshold and a salt nonce. When the inputs match, the resulting proxy address is the same on every EVM chain where the factory exists. That makes UX better: the same Safe address can be copied across chains.",
        "However, the Safe contract code and its owner storage exist only on chains where a deployment transaction ran. A chain that has never seen the deployment has an empty address even though the address is predictable."
      ],
      "table": {
        "head": ["Chain", "Deployment", "Where the funds are"],
        "rows": [
          ["Ethereum mainnet", "Deployed", "ETH and tokens on Ethereum at the Safe address"],
          ["Base", "Deployed separately", "Base ETH and tokens at the same address on Base"],
          ["A new chain with no deployment", "No code yet", "If funds were sent there, the Safe must be deployed to spend them"],
          ["Connected wallet on another chain", "Interface shows that chain", "Switch network to see its balance"]
        ]
      }
    },
    {
      "h": "What to check before sending",
      "p": [
        "In Safe{Wallet}, connect to the network you are sending on and check whether the Safe is already deployed there. If you are creating a new Safe, the same address on a chain where the factory exists is fine. If you are sending to an existing Safe address on a chain where it is not deployed, first confirm with the team or deploy the Safe on that chain (the same owners and threshold) so it has code.",
        "After a cross-chain transfer, look up the Safe address on the destination chain's explorer. If the contract code exists and the balance is there, you are set. If the address has no code and the funds arrived, the Safe can often be deployed to that address by the same deterministic factory if the salt and inputs are known."
      ],
      "ul": [
        "<b>Switch the network in Safe{Wallet}.</b> Each chain shows its own balance.",
        "<b>Check for contract code on an explorer.</b> An address with no code and no deployment cannot spend.",
        "<b>Keep the deployment details.</b> Record the factory, singleton and salt used for your Safe so it can be redeployed on new chains.",
        "<b>Do not assume a chain is supported.</b> Some L2s need a fresh deployment even if the address looks the same."
      ]
    },
    {
      "h": "Recovering funds sent to an undeployed Safe",
      "p": [
        "If the Safe was created with the official factory and the deployment details are known, the Safe can be deployed on that chain to the same address, after which the funds are spendable under the multisig. This requires a deployment transaction and gas on that chain. If the Safe was never created through a deterministic factory, the address may not be deployable, and recovery depends on the specific setup."
      ],
      "note": "The Safe address is not an EOA: it cannot produce a plain ECDSA signature, and only the Safe contract can move its funds. That is why the deployment state matters."
    }
  ],
  "faq": [
    {
      "q": "Why is my Safe address the same on Ethereum and Base?",
      "a": "Safe uses a deterministic proxy factory: the same singleton, owners, threshold and salt produce the same address on every EVM chain. The deployments are separate, but the address is identical."
    },
    {
      "q": "I sent funds to my Safe address on a chain where it is not deployed — can I recover them?",
      "a": "Often yes. If the Safe address was derived from the official factory with known inputs, deploy the Safe to that address on that chain using the same parameters, then the funds become spendable by the multisig."
    },
    {
      "q": "Does the Safe balance show on every chain automatically?",
      "a": "No. You have to connect to the right network in Safe{Wallet} or look the address up on that chain's explorer. Each chain has its own state and balance."
    },
    {
      "q": "Is the Safe address the same as my owner wallet address?",
      "a": "No. The Safe address is a contract address created by the factory; the owner wallets are the EOA addresses that sign transactions for the Safe."
    }
  ],
  "links": [
    { "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html", "t": "Safe nonce out of order", "d": "Why a Safe transaction gets stuck behind an out-of-order nonce." },
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-base-network-eth-not-showing.html", "t": "ETH on Base not showing", "d": "Why a balance on Base does not appear while the wallet is on Ethereum." }
  ]
},
{
  "slug": "crypto-multisig-safe-social-recovery-guardians",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Safe",
  "question": "How does Safe social recovery (guardians) work, and what are the risks?",
  "shortQ": "A standard Safe has no built-in guardian recovery; social recovery is added through a recovery module or an ecosystem service that lets a set of guardians, after a delay, replace a lost owner or reset the threshold — the risk is that the guardians or a bug in the module can take over the Safe, so use a trusted audited module, more guardians than a single compromise and a delay that gives the real owners time to cancel",
  "title": "Safe Social Recovery With Guardians: How and Risks | AutoCat",
  "desc": "Social recovery on a Safe comes from a recovery module that lets guardians replace owners after a delay; the guardians or a buggy module can also take over.",
  "keywords": "safe social recovery, safe recovery module, gnosis safe guardians, safe guardian recovery risk, safe account recovery module, safe lost owner key",
  "lede": "If an owner of a Safe loses their key, the remaining owners can usually remove them through a normal Safe transaction while threshold is still met. The harder problem is losing enough owners that the threshold cannot be reached. Social recovery tries to solve that by letting a set of guardians, after a delay, replace a lost owner. On a Safe that feature is a module, not part of the core contract, and it adds exactly the trust that the multisig was designed to reduce.",
  "short": [
    { "b": "Recovery is a module on Safe.", "t": "A standard Safe has no guardians. Social recovery comes from a recovery module or an ecosystem recovery service configured on the Safe." },
    { "b": "Guardians can replace an owner after a delay.", "t": "When a threshold of guardians confirm, and the delay passes without the current owners cancelling, the module executes an owner change on the Safe." },
    { "b": "Guardians are a new trust set.", "t": "If enough guardians collude or are compromised, they can take over the Safe; the delay is what gives honest owners time to react." }
  ],
  "blocks": [
    {
      "h": "How guardian recovery typically works",
      "p": [
        "A recovery module holds a list of guardian addresses and a threshold. A guardian proposes replacing a lost owner (or changing the threshold). Other guardians confirm until the guardian threshold is met. A timelock starts; if the Safe's current owners notice and object, they can cancel the recovery during the delay. If they do not, the module calls the Safe's owner-management function and swaps in the new owner address.",
        "The exact mechanics depend on the module or service: the recovery module from the Safe ecosystem, Zodiac modules, or third-party recovery services each have their own setup and recovery flow. What they share is that a module on the Safe gets the power to change owners, which means a module exploit or a compromised guardian set is a path into the Safe."
      ],
      "table": {
        "head": ["Part of the setup", "What it does", "Risk"],
        "rows": [
          ["Guardian set", "Confirms a recovery request", "Guardians colluding or being phished"],
          ["Guardian threshold", "How many guardians must agree", "Too low: one compromise is enough"],
          ["Delay / timelock", "Waiting period before the owner change", "Too short: owners cannot react"],
          ["Recovery module", "Executes the owner change on the Safe", "Bugs or an unverified module can be exploited"],
          ["Cancellation", "Owners can stop a pending recovery", "Requires owners to monitor the Safe"]
        ]
      }
    },
    {
      "h": "Configuring it with care",
      "p": [
        "Use a well-audited recovery module or a known service; never enable a recovery module from a link you have not verified. Choose guardians who are independent and trustworthy — not all from one team or one platform. Set a delay long enough that at least one owner can see a recovery event and cancel it (days, not minutes). Remember that each guardian also has a key to protect, and a guardian should know what is expected of them.",
        "Test the flow: make sure you know how to cancel a recovery and that the current owners' keys are active. Record who the guardians are and how to reach them. Review the guardian set as people leave or change devices."
      ],
      "ul": [
        "<b>Use an audited module.</b> Recovery modules are high-trust contracts on the Safe.",
        "<b>More guardians than one compromise.</b> A 2-of-3 where two guardians are on one platform is weaker than it looks.",
        "<b>Long enough delay.</b> Enough time for an owner to notice and cancel.",
        "<b>Monitor the Safe.</b> A recovery you never see is a takeover."
      ]
    },
    {
      "h": "What could go wrong",
      "p": [
        "A malicious or compromised guardian set that reaches the threshold can replace all owners after the delay and take the funds. A bug in the recovery module can do the same without any guardians. The Safe's own owner threshold does not protect against a module that has the right to change owners; that is why you should not enable recovery unless you understand and accept that trade."
      ],
      "warn": "A recovery service that asks for your seed phrase or private key is not recovery. Social recovery works through guardians and module transactions on the Safe; it never needs the owner keys themselves."
    }
  ],
  "faq": [
    {
      "q": "Does a Safe have built-in social recovery?",
      "a": "No. The core Safe contract has owner signatures and threshold only. Guardian recovery is added through a recovery module or a third-party recovery service that is enabled on the Safe."
    },
    {
      "q": "Can guardians take over my Safe?",
      "a": "If enough guardians agree and the delay passes without the current owners cancelling, a recovery module can replace an owner. Choose guardians and a delay carefully, and monitor recovery events."
    },
    {
      "q": "What if I lose one owner key?",
      "a": "If enough other owners remain to meet the threshold, they can remove the lost owner with a normal Safe transaction. Social recovery is for when so many owners are lost that the threshold cannot be reached."
    },
    {
      "q": "How do I cancel a recovery attempt?",
      "a": "During the delay, the current owners can use the recovery module's cancel function (as a normal Safe transaction or a module transaction depending on the design). That requires at least one owner key to be available."
    }
  ],
  "links": [
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html", "t": "Safe nonce out of order", "d": "Why a Safe transaction gets stuck behind an out-of-order nonce." },
    { "h": "/qa/crypto-multisig-safe-modules-without-signatures.html", "t": "Safe modules without signatures", "d": "How a module can execute from a Safe without owner signatures." }
  ]
},
{
  "slug": "crypto-multisig-bitcoin-restore-descriptor-xpubs",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Bitcoin",
  "question": "How do I restore a 2-of-3 Bitcoin multisig wallet from a descriptor or xpubs?",
  "shortQ": "A Bitcoin multisig wallet is defined by its descriptor: the script type (native SegWit wsh, wrapped sh(wsh) or legacy sh), the threshold 2-of-3 and the three xpubs with their derivation paths; restore it in a wallet that reads descriptors (Sparrow, Electrum or Bitcoin Core descriptor wallet) by importing the descriptor or all three xpubs and the same policy — you need all the xpubs and enough seeds to meet the threshold to spend, and the first address must match before you trust it",
  "title": "Restore a 2-of-3 Bitcoin Multisig From Descriptor | AutoCat",
  "desc": "A Bitcoin multisig is defined by its descriptor: script type, threshold and the xpubs with paths; import it into a descriptor-capable wallet and verify the first address.",
  "keywords": "bitcoin multisig descriptor restore, 2 of 3 multisig xpub, restore multisig sparrow, bitcoin multisig derivation path, wsh sortedmulti descriptor, electrum multisig restore",
  "lede": "A 2-of-3 Bitcoin multisig is not stored in one seed phrase. It is a script built from three extended public keys, wrapped in a descriptor that records the script type, the threshold and the derivation paths. To restore it in a new wallet you need that same policy and all three xpubs; to spend from it you need at least two of the three private keys. Get the script type or a path wrong and the wallet will show a different, empty set of addresses.",
  "short": [
    { "b": "The descriptor is the wallet definition.", "t": "A descriptor like wsh(sortedmulti(2,xpubA/…,xpubB/…,xpubC/…)) records the script type, threshold and each cosigner's extended public key and path." },
    { "b": "You need all xpubs to restore, not all seeds.", "t": "Watching and receiving needs only the descriptor or the three xpubs; spending needs any two of the three private keys or seed phrases." },
    { "b": "Verify the first address.", "t": "After importing, the first receive address must match the original wallet's first address exactly before you trust the restore." }
  ],
  "blocks": [
    {
      "h": "What a multisig descriptor contains",
      "p": [
        "For a native SegWit 2-of-3 multisig, the descriptor begins with wsh(sortedmulti(2, …)) and lists the three cosigner keys, each an xpub or a master key fingerprint plus a derivation path such as /0/* for external addresses and /1/* for change. Wrapped SegWit uses sh(wsh(sortedmulti(...))) and legacy uses sh(sortedmulti(...)). sortedmulti sorts the keys in a fixed order so all cosigners derive the same addresses.",
        "The descriptor is what makes the wallet portable between Sparrow, Electrum and Bitcoin Core. Without it, an xpub alone does not say which script type or which derivation path was used, and the wallet may derive the wrong addresses."
      ],
      "table": {
        "head": ["Descriptor part", "Meaning", "Common mistake"],
        "rows": [
          ["wsh / sh(wsh) / sh", "Script type: native SegWit, wrapped SegWit or legacy", "Using the wrong wrapper gives different addresses"],
          ["sortedmulti(2, …)", "2-of-3 threshold and key ordering", "Using multi instead of sortedmulti changes ordering"],
          ["xpub / ypub / zpub + path", "Each cosigner's extended public key and derivation", "A missing path or wrong account index"],
          ["/0/* and /1/*", "External and change address chains", "Swapping them shows wrong addresses"]
        ]
      }
    },
    {
      "h": "Restoring in a wallet",
      "p": [
        "In Sparrow choose File → New Wallet (or Import) and provide the descriptor. In Electrum, create a new multisig wallet with the same number of cosigners and threshold, and paste each cosigner's extended public key and derivation path. In Bitcoin Core, use a descriptor wallet and importdescriptors with the descriptor including a timestamp or a range of addresses.",
        "After import, check the first receive address and the first change address against your old wallet record. If they match, the restore is correct. If they do not, the script type, derivation path or key ordering is wrong; try the original wallet's export if you still have it rather than guessing."
      ],
      "ul": [
        "<b>Prefer the original descriptor export.</b> It records the exact policy and paths.",
        "<b>Compare first receive and change addresses.</b> One address match is not enough if change is different.",
        "<b>Keep the descriptor backed up.</b> Store it with your seed backups; it is not secret enough to spend but it is required to restore.",
        "<b>To spend, import two seeds.</b> A 2-of-3 needs any two of the three private keys or seed phrases."
      ]
    },
    {
      "h": "PSBTs and signing a multisig spend",
      "p": [
        "Once restored, a spend is built as a PSBT (Partially Signed Bitcoin Transaction). The watch-only multisig wallet creates the PSBT, then each required signer signs it on their hardware wallet or device and passes the partially signed file back. When two signatures are present, the finalizer combines them and the transaction can be broadcast. Keep the PSBT on a device you trust and check the destination and amount on each signer's screen before signing."
      ],
      "note": "A descriptor lets you watch the multisig and generate addresses without any private keys. That makes it safe to keep a copy on an online watch-only wallet, while the seeds stay on hardware wallets in separate places."
    }
  ],
  "faq": [
    {
      "q": "Can I restore a 2-of-3 Bitcoin multisig with only one seed phrase?",
      "a": "You can restore the wallet's addresses with the descriptor (which only needs the xpubs), but you cannot spend with one seed. A 2-of-3 requires any two of the three private keys to sign a transaction."
    },
    {
      "q": "What is sortedmulti in a Bitcoin descriptor?",
      "a": "sortedmulti is a descriptor function that sorts the cosigner keys into a fixed order so every cosigner derives the same script. Using multi with a different key order can produce different addresses."
    },
    {
      "q": "How do I know the restored multisig is the right wallet?",
      "a": "Compare the first receive address and first change address with your old wallet's records. If they match, the script type, keys and paths are correct."
    },
    {
      "q": "Do I need all three xpubs to watch a multisig?",
      "a": "Yes for a 2-of-3 multisig. The script contains all three keys, so a watch-only wallet needs all three xpubs and the threshold to derive the addresses."
    }
  ],
  "links": [
    { "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html", "t": "Sparrow PSBT multisig error", "d": "Why Sparrow rejects a multisig PSBT or says a signature is missing." },
    { "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html", "t": "Bitcoin Core wallet not loaded", "d": "How to rescan or reindex a Bitcoin Core wallet that is missing." },
    { "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html", "t": "Bitcoin insufficient funds despite balance", "d": "Why unconfirmed UTXOs can make a balance look smaller than it is." }
  ]
},
{
  "slug": "crypto-multisig-signers-different-people-devices",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Multisig · Practice",
  "question": "Do multisig keys need to be held by different people or different devices?",
  "shortQ": "A multisig is only as strong as the separation of its keys: three keys on one laptop or one seed phrase give a false sense of a 2-of-3; for a personal multisig, use separate hardware wallets stored in different places and enter them yourself; for a team or treasury, give each key to a different person on a different device so no single compromise or lost bag reaches the threshold",
  "title": "Multisig Signers: Different People or Different Devices? | AutoCat",
  "desc": "A 2-of-3 on one device or seed is not really multisig; separate hardware wallets and, for teams, separate people keep the threshold meaningful.",
  "keywords": "multisig signers different people, multisig same device, 2 of 3 multisig setup, multisig key separation, multisig one seed multiple keys, multisig best practice",
  "lede": "Multisig means a threshold of keys must sign. If all the keys sit in the same wallet, on the same phone or under the same seed phrase, the threshold is an illusion: one compromise takes all of them. The separation can be devices, locations or people depending on what the multisig is for. The security comes from the fact that no single compromise reaches the threshold.",
  "short": [
    { "b": "Keys on one device are not separated.", "t": "Three accounts in one MetaMask on one laptop share the same machine and often the same seed; an attacker who gets the laptop gets all three." },
    { "b": "For a personal multisig, separate devices and places.", "t": "Use separate hardware wallets kept in different locations, so a single theft, fire or malware infection cannot reach enough keys." },
    { "b": "For a team, separate people.", "t": "Give each signer key to a different person on a different device; a 2-of-3 then needs two people to approve, not one person with three keys." }
  ],
  "blocks": [
    {
      "h": "What separation are you buying",
      "p": [
        "A 2-of-3 multisig protects against losing one key and against one key being stolen. It does not protect against two keys being compromised together. If all three keys come from the same seed phrase or live on the same computer, one malware infection or one seed leak gives the attacker every key and the threshold means nothing.",
        "For a personal setup, the threat is usually device compromise, theft and fire. Separate hardware wallets with distinct seeds, stored in different places and never connected at the same time to the same untrusted computer, make those independent. For a team treasury, the threat also includes one member going rogue or being coerced; separate people with their own devices is the only way the threshold reflects different decision-makers."
      ],
      "table": {
        "head": ["Setup", "Real threshold", "Weakness"],
        "rows": [
          ["3 accounts in one browser wallet", "Effectively 1 key", "One browser profile or seed exposes all"],
          ["3 hardware wallets, same seed", "Effectively 1 key", "Same recovery phrase"],
          ["3 hardware wallets, 3 seeds, kept together", "2 keys against remote attackers only", "One theft or fire gets all three"],
          ["3 hardware wallets, 3 seeds, separate places", "Real 2-of-3 for personal use", "You must be able to retrieve two"],
          ["3 people, 3 devices, 3 locations", "Real 2-of-3 for a team", "Coordination and key loss need a plan"]
        ]
      }
    },
    {
      "h": "Setting up a sensible multisig",
      "p": [
        "Create each signer key separately with its own fresh seed phrase on its own hardware wallet. Record the public address and the hardware device for each signer. For a personal multisig, store the devices and their backups in separate places, and decide in advance how you would retrieve two of three in an emergency. For a team, document the policy: who signs, what threshold, how a payment is requested and how a lost key is replaced.",
        "Do not put the seed phrases of all signers in one safe. A backup plan that stores every key together is the same as one key with extra steps. For a team, each signer keeps their own backup and knows not to share it."
      ],
      "ul": [
        "<b>Separate seeds.</b> Each signer key is a fresh wallet, not an account of one wallet.",
        "<b>Separate devices.</b> Use different hardware wallets; a compromised computer is less likely to reach all of them.",
        "<b>Separate places or people.</b> One fire, theft or rogue member should not reach the threshold.",
        "<b>Document recovery.</b> Know how to replace a lost signer without dropping below the threshold."
      ]
    },
    {
      "h": "Checking that your multisig is real",
      "p": [
        "Review the signer addresses: are they really derived from different seeds and hardware wallets? Have you ever imported one signer's seed into another signer's device or into a browser wallet? If yes, the separation is broken. For a team, check that each signer address is held by the person you think and used on their own device."
      ],
      "note": "A multisig with separated keys still needs a safe way to build and check transactions. On Solana, Squads; on EVM, Safe; on Bitcoin, a descriptor multisig. The interface is secondary to the key separation."
    }
  ],
  "faq": [
    {
      "q": "Can I use multiple accounts from one wallet for a 2-of-3 multisig?",
      "a": "Technically yes, but it is not a real multisig. Accounts in one wallet share the same device and usually the same seed phrase, so one compromise reaches the threshold. Use separate hardware wallets with separate seeds."
    },
    {
      "q": "Does a personal multisig need different people?",
      "a": "No. For personal funds, separate hardware wallets stored in different places give meaningful separation. Different people is for a team or treasury where the point is shared decision-making."
    },
    {
      "q": "What if a team member leaves?",
      "a": "Remove their signer key through the multisig's own owner-change proposal before they leave, and replace it with a new signer if the threshold requires it. Keep the change as a normal approved proposal."
    },
    {
      "q": "How many keys should a multisig have?",
      "a": "2-of-3 is the most common: it tolerates one lost or compromised key. Larger setups use 3-of-5 or more for treasuries, balancing resilience against coordination cost."
    }
  ],
  "links": [
    { "h": "/qa/crypto-multisig-address-poisoning-zero-transfer.html", "t": "Address poisoning and multisig", "d": "How zero-value transfers plant lookalike addresses in history." },
    { "h": "/qa/crypto-safe-multisig-threshold-not-met.html", "t": "Safe multisig threshold not met", "d": "What threshold not met means on a Safe multisig." },
    { "h": "/qa/crypto-multisig-squads-hardware-wallet-signing.html", "t": "Squads hardware wallet signing", "d": "How Squads signers approve proposals with hardware wallets." }
  ]
},
{
  "slug": "crypto-signing-personal-sign-vs-eth-sign-typed-data",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Message Types",
  "question": "What is the difference between eth_sign, personal_sign and eth_signTypedData?",
  "shortQ": "eth_sign signs a raw 32-byte hash and is dangerous because the bytes can be a transaction hash in disguise, so modern wallets block or warn on it; personal_sign signs a human-readable message after prefixing it with the EIP-191 Ethereum Signed Message header, which proves you control the address; eth_signTypedData (EIP-712) signs structured data with a domain and named fields so the wallet can display exactly what is agreed",
  "title": "eth_sign vs personal_sign vs eth_signTypedData | AutoCat",
  "desc": "eth_sign signs a raw hash and is blocked by most wallets, personal_sign signs a prefixed message, and EIP-712 typed data signs structured fields with a domain.",
  "keywords": "eth_sign vs personal_sign, personal_sign difference, eth_signTypedData, eip 191 prefix, eip 712 typed data, sign message metamask, sign raw hash phishing",
  "lede": "Ethereum wallets offer three main ways to sign something off-chain. They look similar in a wallet popup but mean very different things: one signs a bare hash that can be anything, one signs a prefixed message the wallet can display, and one signs structured data with a domain so the signature is bound to a contract and chain. Knowing which request you are looking at is the core of safe signing.",
  "short": [
    { "b": "eth_sign is dangerous and mostly blocked.", "t": "It signs an arbitrary 32-byte hash. A malicious site could ask you to sign a transaction hash, so MetaMask and others refuse or warn on it." },
    { "b": "personal_sign is a prefixed message.", "t": "It prepends the EIP-191 'Ethereum Signed Message' header to the message before hashing, so the signature is for a message, not a transaction." },
    { "b": "eth_signTypedData is structured and domain-bound.", "t": "EIP-712 includes domain (chainId, verifyingContract), the type and named fields, letting the wallet display the exact data being signed." }
  ],
  "blocks": [
    {
      "h": "How each one is hashed",
      "p": [
        "eth_sign takes a 32-byte hash and signs it directly. Because there is no prefix, the same 32 bytes could be a transaction hash, a message hash or anything else; signing it blindly is dangerous and most wallets now reject it or show a scary warning.",
        "personal_sign builds the EIP-191 payload: the message is prefixed with '\\x19Ethereum Signed Message:\\n' plus the length of the message, then hashed. That prefix separates a signed message from a transaction, so a signature over a text message cannot be replayed as a transaction. It is what 'Sign this message to log in' usually uses.",
        "eth_signTypedData follows EIP-712: the data has a domain (name, version, chainId, verifyingContract, salt), a primary type and a structured message. The wallet can decode the fields and render them. Permits, Permit2, NFT marketplace orders and Safe transactions use this format."
      ],
      "table": {
        "head": ["Method", "What is signed", "Wallet can display", "Typical risk"],
        "rows": [
          ["eth_sign", "Raw 32-byte hash", "Only a hex hash", "Could be a transaction hash — most wallets block it"],
          ["personal_sign", "EIP-191 prefixed message", "The readable text", "Login or prove ownership; check domain and wording"],
          ["eth_signTypedData (EIP-712)", "Typed struct with domain", "Fields, domain, primary type", "Permits and orders can move funds — read fields"],
          ["eth_sendTransaction", "An actual transaction", "To, value, gas", "Moves funds directly if approved"]
        ]
      }
    },
    {
      "h": "What a signature can and cannot do",
      "p": [
        "A plain personal_sign signature over a text message cannot itself move funds on chain; a contract would have to accept that signature as authorisation. EIP-712 typed data is where signatures start to grant powers: a Permit signature is accepted by the token contract as an approval, and a Permit2 signature lets a spender pull tokens. The same cryptographic act can therefore be harmless or final depending on what the contract accepts."
      ],
      "ul": [
        "<b>Read the method name.</b> A wallet that shows only a hex hash for eth_sign is asking you to trust blind.",
        "<b>personal_sign for login.</b> Check the message text and the site domain; a malicious site can also ask you to sign a message that is simply a lure.",
        "<b>EIP-712 for permits and orders.</b> Read the fields: verifyingContract, chainId, spender, amount, deadline.",
        "<b>If a wallet blocks eth_sign,</b> do not look for a way to bypass it; the site is probably doing something unsafe."
      ]
    },
    {
      "h": "Checking a signature you already made",
      "p": [
        "If you are unsure what a signature did, the signed message can be recovered from the transaction or the dApp history and checked against the contract it was meant for. For a permit, check the token's nonce and allowance for the spender; for a Permit2 signature, check the Permit2 allowance. If the spender is unknown, revoke it."
      ],
      "note": "A signature is not encrypted and can be shared with anyone; that is fine for a login signature, but a signature that authorises a transfer must be treated like a signed cheque."
    }
  ],
  "faq": [
    {
      "q": "Why do wallets block eth_sign?",
      "a": "eth_sign signs an arbitrary 32-byte hash without context. A phishing site could give you a transaction hash to sign, which would authorise that transaction. Wallets block or warn on it because the user cannot tell what they are signing."
    },
    {
      "q": "Is personal_sign safe if the site is malicious?",
      "a": "personal_sign over a plain text message cannot directly move funds, but signing a message on a malicious site can still be a step in a scam. Read the text and check the domain before signing."
    },
    {
      "q": "When should I expect an EIP-712 typed data request?",
      "a": "Permits, Permit2, NFT orders, login with Ethereum (SIWE) and multisig Safe transactions use EIP-712. The wallet should show the domain and the named fields; read them before approving."
    },
    {
      "q": "Can a signed message be used as a transaction?",
      "a": "Not by itself. A personal_sign message has an EIP-191 prefix that separates it from a transaction. Only if a contract accepts the signature as a permit or an order does it authorise a transfer."
    }
  ],
  "links": [
    { "h": "/qa/crypto-eip-712-typed-data-domain-mismatch.html", "t": "EIP-712 domain mismatch", "d": "What a typed data domain mismatch means when a signature is rejected." },
    { "h": "/qa/crypto-signing-read-eip712-signature-request.html", "t": "Read an EIP-712 request", "d": "How to check the domain and fields of a typed-data signature." },
    { "h": "/qa/crypto-signing-siwe-message-checklist.html", "t": "SIWE message checklist", "d": "What to check in a Sign-In with Ethereum message before signing." }
  ]
},
{
  "slug": "crypto-signing-read-eip712-signature-request",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · EIP-712",
  "question": "How do I read an EIP-712 signature request in my wallet before approving?",
  "shortQ": "Check the domain and the fields: the domain's verifyingContract and chainId must be the contract and network you intend, primaryType names the action, and the message fields should show the spender, token, amount, nonce and deadline in plain values; a wallet that only shows a domain name and 'sign' without readable fields is asking you to sign blind, so reject and use a wallet or dApp that displays the decoded typed data",
  "title": "How to Read an EIP-712 Signature Request in Your Wallet | AutoCat",
  "desc": "Check the EIP-712 domain (verifyingContract, chainId) and the message fields — spender, amount, deadline — before signing typed data; a blind prompt is a stop sign.",
  "keywords": "read eip 712 signature, metamask typed data signature, verifyingContract chainId, eip 712 spender permit fields, typed data sign safe, metamask sign typed data",
  "lede": "EIP-712 was designed so a wallet could show you exactly what you are signing. When a dApp asks for a typed-data signature, the payload includes a domain (which contract and chain the signature belongs to) and a structured message (the fields). If the wallet renders those faithfully, you can decide. If it shows only a name and a 'Sign' button, the design's protection is missing.",
  "short": [
    { "b": "Check the domain first.", "t": "verifyingContract should be the token or protocol contract you are using, and chainId should be the network you are on." },
    { "b": "Read the message fields.", "t": "For an allowance permit the fields are the spender, value, nonce and deadline; for an order they are the maker, asset, amount and expiry." },
    { "b": "Signing blind is a stop sign.", "t": "If the wallet cannot decode the fields into plain text, reject and use another wallet or the dApp's readable view before signing." }
  ],
  "blocks": [
    {
      "h": "The parts of a typed-data request",
      "p": [
        "An EIP-712 payload has three parts: the domain, the types and the message. The domain separates signatures by contract and chain (name, version, chainId, verifyingContract, salt). The types describe the struct fields. The message holds the actual values — usually addresses, amounts and deadlines in hex.",
        "A good wallet decodes the hex into names and token decimals. MetaMask, for example, shows the domain and the message fields under 'Sign typed data'. If a request shows only a hash or an unfamiliar structure, the wallet or site has not decoded it for you."
      ],
      "table": {
        "head": ["Field", "What it means", "Red flag"],
        "rows": [
          ["domain.verifyingContract", "The contract that will check the signature", "A contract you do not recognise for this action"],
          ["domain.chainId", "The network the signature is valid on", "A different chain than the one you use"],
          ["primaryType", "The kind of message (Permit, Permit2, Order…)", "A type the site did not tell you about"],
          ["message.spender / operator", "Who is allowed to act on your tokens", "An address you have never interacted with"],
          ["message.value / amount", "How much is approved or transferred", "Unlimited or larger than expected"],
          ["message.deadline / nonce", "When the signature expires and the replay counter", "A very long or missing deadline"]
        ]
      }
    },
    {
      "h": "A quick method",
      "p": [
        "Before you click the dApp's button, look at what it says it will do. When the wallet popup appears, compare that with the decoded fields: does the verifyingContract match the protocol's address, is the chain right, is the spender the router you know, is the amount what you expect, and does the deadline make sense? If anything is missing or differs, reject.",
        "For repeated everyday actions like a DEX swap, the Permit2 or Permit signature will show the router as spender; an approval for an unknown contract is a reason to stop and check the site. For an order on a marketplace, check the sale price, the collection contract and the expiry."
      ],
      "ul": [
        "<b>Match the contract to the official docs.</b> The protocol's addresses are published; compare them character by character.",
        "<b>Watch for unlimited values.</b> A max-uint amount in a permit is an unlimited approval.",
        "<b>Check the deadline.</b> A permit valid for months is a standing permission.",
        "<b>Reject if only a hash is shown.</b> Use a wallet that displays typed data or the dApp's own decoded view."
      ]
    },
    {
      "h": "After signing",
      "p": [
        "A typed-data signature can be used by anyone who sees it, not just the site that asked. If you signed a permit, the spender can use it to move the tokens up to the deadline. If you suspect a signature was malicious, revoke the corresponding allowance and move funds to a fresh account if needed."
      ],
      "warn": "A signature prompt that arrives without you clicking a button, or that appears while you are on a different tab, is a reason to reject. Malicious sites can queue several prompts in a row hoping you approve one by mistake."
    }
  ],
  "faq": [
    {
      "q": "What is verifyingContract in an EIP-712 signature?",
      "a": "It is the contract address the signature is bound to. The contract checks the signature against its own domain, so a signature for one contract cannot be replayed on another with a different address."
    },
    {
      "q": "Why does chainId matter in typed data?",
      "a": "It binds the signature to one network. A signature made for a testnet or one chain should not be valid on another if the domain includes the chain ID."
    },
    {
      "q": "Is it safe to sign typed data for a DEX swap?",
      "a": "If the verifyingContract is the DEX router you know, the chain is correct and the spender and amount match the trade, yes. Check those fields rather than trusting the site's label."
    },
    {
      "q": "What should I do if my wallet shows only a hash for typed data?",
      "a": "Reject the request. Without the decoded fields you cannot verify what you are signing; try a wallet that renders EIP-712 or the dApp's own readable view."
    }
  ],
  "links": [
    { "h": "/qa/crypto-eip-712-typed-data-domain-mismatch.html", "t": "EIP-712 domain mismatch", "d": "What a typed data domain mismatch means when a signature is rejected." },
    { "h": "/qa/crypto-signing-personal-sign-vs-eth-sign-typed-data.html", "t": "eth_sign vs personal_sign vs typed data", "d": "How the three signing methods differ and what each can authorise." },
    { "h": "/qa/crypto-signing-permit2-what-it-allows.html", "t": "What a Permit2 signature allows", "d": "How Permit2 turns a signature into a token allowance or transfer." }
  ]
},
{
  "slug": "crypto-signing-permit2-what-it-allows",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Permit2",
  "question": "What does signing a Permit2 signature actually allow a contract to do?",
  "shortQ": "Permit2 lets a spender move tokens from your wallet based on an off-chain signature instead of an on-chain approve: an AllowanceTransfer signature grants a token allowance with an amount, expiration and nonce, and a SignatureTransfer signature authorises a one-time transfer with a nonce and deadline; the signature costs no gas, but once signed the spender can pull the tokens up to the permitted amount — so check spender, token, amount and expiry",
  "title": "Permit2 Signature: What It Allows a Contract to Do | AutoCat",
  "desc": "A Permit2 signature authorises a spender to move your tokens within the amount, token and expiry you signed; it needs no gas, which makes phishing it effective.",
  "keywords": "permit2 signature what it allows, permit2 allowance transfer, permit2 signature transfer, uniswap permit2, permit2 approval risk, permit2 spender, permit2 nonce",
  "lede": "Permit2 is a smart contract used by many DEXs and wallets so users can approve and trade tokens with signatures instead of a separate on-chain approve transaction. Two modes exist: an AllowanceTransfer signature that sets a long-lived allowance for a spender, and a SignatureTransfer signature that authorises a single transfer at a chosen time. Both are off-chain signatures, which means no gas is paid at signing time — and no warning appears on chain until the tokens move.",
  "short": [
    { "b": "Permit2 turns a signature into spending permission.", "t": "With a valid Permit2 signature, the spender can call Permit2 to move your tokens within the signed amount and limits." },
    { "b": "Two modes: allowance and one-time transfer.", "t": "AllowanceTransfer sets an allowance with a nonce and expiration; SignatureTransfer authorises a single transfer with its own nonce and deadline." },
    { "b": "Signing is free; spending is not reversible.", "t": "Because the signature needs no gas, phishing sites ask for it readily. Once the spender uses it, the transfer is final." }
  ],
  "blocks": [
    {
      "h": "The Permit2 contract and its modes",
      "p": [
        "Permit2 is deployed at the same address on many EVM chains (0x000000000022D473030F116dDEE9F6B43aC78BA3). Instead of approving each token contract directly, a user approves the Permit2 contract once, then signs typed data to authorise specific spenders. The AllowanceTransfer mode records an allowance for a spender with an amount, an expiration and a nonce; the spender later uses permitTransferFrom or transferFrom to pull tokens. SignatureTransfer lets the spender call permitTransferFrom with the user's signature for a single transfer with a deadline and a nonce.",
        "Because the signature is standard EIP-712 data, a wallet can show the fields: the token, the spender, the amount, the expiry and the nonce. A wallet that shows only 'Sign' with a hash leaves you signing blind."
      ],
      "table": {
        "head": ["Permit2 mode", "Fields that matter", "What the spender can do"],
        "rows": [
          ["AllowanceTransfer", "token, spender, amount, expiration, nonce", "Move up to the amount before expiration"],
          ["SignatureTransfer", "token, to, amount, nonce, deadline", "Take one transfer within amount and deadline"],
          ["Universal approval to Permit2", "Permit contract address", "Enables these signatures; should not be unlimited unless you intend it"]
        ]
      }
    },
    {
      "h": "Reading a Permit2 request",
      "p": [
        "Check the Permit2 contract address in the domain. Then look at the spender: it should be the DEX router or protocol you chose. Check the token is the one you want to sell or approve, and the amount is what you agreed to let move. For an allowance, the expiration should be short and the amount not unlimited unless you are comfortable with it.",
        "A common pattern is approving Permit2 to spend an unlimited amount of a token once, then signing a Permit2 message for each trade. The first is an on-chain approval; the second is a signature. Both are permissions: check both."
      ],
      "ul": [
        "<b>Spender must be the router.</b> A permit where the spender is an address you do not recognise can move your tokens directly.</li>",
        "<b>Amount: exact beats unlimited.</b> If the site lets you set a custom amount, use it.",
        "<b>Expiration and nonce.</b> A short expiration limits the window; the nonce stops the same signature being reused.",
        "<b>Do not sign from a link.</b> Open the official dApp by typing it; phishing copies mimic Permit2 prompts."
      ]
    },
    {
      "h": "Revoking a Permit2 allowance",
      "p": [
        "An allowance given under Permit2 is held in the Permit2 contract rather than in each token contract. Revoking means calling Permit2 to set the allowance to zero for that token and spender, which revoke tools that support Permit2 can do. A SignatureTransfer signature is a single-use authorisation; the nonce prevents reuse once used, and a signature for a transfer not yet used is a pending risk until its deadline."
      ],
      "warn": "A Permit2 signature request that follows a 'claim reward' or 'verify wallet' step on an unknown site is a classic drainer pattern. No legitimate claim needs a Permit2 allowance."
    }
  ],
  "faq": [
    {
      "q": "Does signing Permit2 cost gas?",
      "a": "No, signing is an off-chain signature and costs no gas. The spender pays gas when it later uses the permission to move tokens. That is why sites can ask for the signature without a visible transaction."
    },
    {
      "q": "Is Permit2 safe?",
      "a": "The contract itself is widely used and audited, but the signature you give is only as safe as the spender and the amount. A valid Permit2 signature to a malicious spender can move your tokens."
    },
    {
      "q": "How is Permit2 different from permit?",
      "a": "EIP-2612 permit is built into each token contract. Permit2 is a separate contract that handles approvals for many tokens with its own allowance and signature transfer modes, so it works with tokens that do not support EIP-2612."
    },
    {
      "q": "How do I revoke a Permit2 allowance?",
      "a": "Use a revoke tool that supports Permit2 or call Permit2 to set the allowance to zero for that token and spender. The approval lives in Permit2, not in the token contract."
    }
  ],
  "links": [
    { "h": "/qa/crypto-uniswap-permit2-signature-error.html", "t": "Uniswap Permit2 signature error", "d": "Why Uniswap says a Permit2 signature expired or is invalid." },
    { "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html", "t": "Revoke unlimited token approvals", "d": "Should you revoke unlimited approvals, and how to do it." },
    { "h": "/qa/crypto-signing-infinite-approval-vs-exact-amount.html", "t": "Exact vs unlimited approval", "d": "Why an exact token approval is safer than an unlimited allowance." }
  ]
},
{
  "slug": "crypto-signing-permit-replay-cross-chain-domain",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Replay",
  "question": "Can a signed Permit be replayed on another chain or in a later transaction?",
  "shortQ": "Not if the permit implementation is correct: EIP-2612's DOMAIN_SEPARATOR includes the chain ID and the verifying contract, and Permit2 adds a per-user nonce, so a signature for one chain or one nonce cannot be used on another; but older or non-standard permit tokens that omit the chain ID or reuse a nonce can be replayed, and a signature you gave on a testnet or fork can be spent on mainnet if the domain matches",
  "title": "Permit Signature Replay Across Chains: Why Domain Matters | AutoCat",
  "desc": "A correctly implemented permit binds the chain ID, contract and nonce so it cannot be replayed elsewhere; non-standard tokens that omit them can be replayed.",
  "keywords": "permit replay attack, eip2612 replay chain id, permit signature replay cross chain, nonce permit replay, domain separator chainid, signed permit reuse",
  "lede": "An off-chain signature is just bytes. Whether it can be used twice or on another chain depends on what the verifying contract hashes into the message. Standard permit implementations include the chain ID, the contract address and a nonce, which bound the signature to one chain, one token and one use. Older or custom tokens sometimes skip one of those pieces, and that is when replay becomes possible.",
  "short": [
    { "b": "Standard permits bind chain and contract.", "t": "EIP-2612 DOMAIN_SEPARATOR includes the chain ID and verifying contract, so a permit signed for one chain or token does not verify on another." },
    { "b": "Nonces stop reuse.", "t": "Each permit includes the owner's current nonce, which the contract increments when used; replaying the same signature fails." },
    { "b": "Non-standard tokens can be replayed.", "t": "A token contract that omits chain ID, verifying contract or nonce from its hash may accept the same signature twice or on a fork." }
  ],
  "blocks": [
    {
      "h": "What protects a permit from replay",
      "p": [
        "EIP-2612 builds a domain separator from the token's name, version, chain ID and verifying contract address, then hashes the permit fields (owner, spender, value, nonce, deadline) with that domain. The token's permit function recomputes the hash with its own chain ID and address and the owner's current nonce. A signature made for mainnet fails on a fork with a different chain ID; a second use fails because the nonce moved.",
        "Permit2 adds its own per-user, per-token, per-spender nonces and an expiration for allowances. A SignatureTransfer permit has a nonce and deadline. All of these are designed so a signature is a one-shot coupon, not a reusable key."
      ],
      "table": {
        "head": ["Protection", "Included in standard permit", "What it prevents"],
        "rows": [
          ["chainId", "Yes in EIP-2612 domain and EIP-712 domain", "Replay on another chain or fork"],
          ["verifyingContract", "Yes", "Replay on another token using the same domain name"],
          ["owner nonce", "Yes, incremented on use", "Using the same signature twice"],
          ["deadline", "Yes", "Using an old signature much later"],
          ["Non-standard token missing one", "No", "Replay possible — check the token's implementation"]
        ]
      }
    },
    {
      "h": "Where replay still happens",
      "p": [
        "Some early or custom token contracts implemented permit without a chain ID (before EIP-2612 was finalised or copied carelessly) or with a hard-coded domain separator that does not update across forks. A signature given on a testnet or an anvil fork can be replayed on mainnet if the domain separator matches. Also, a signed message that is not a permit at all — such as a login signature — could be reused by a contract that accepts it as authorisation for something else if you signed a poorly designed format.",
        "For the common tokens and Permit2, replay across chains is not the practical risk. The practical risk is the first use: a malicious spender using the permission you signed."
      ],
      "ul": [
        "<b>Check the domain in the wallet.</b> chainId and verifyingContract should match the network and token you intend.",
        "<b>Watch nonces and deadlines.</b> A permit valid for months or a reused nonce is suspicious.",
        "<b>Be careful on testnets and forks.</b> Signatures there can sometimes match mainnet domains.",
        "<b>Do not sign for an unknown contract.</b> If the verifyingContract is not the token you know, reject."
      ]
    },
    {
      "h": "If you fear a replay",
      "p": [
        "The fix is to use up the nonce or revoke the allowance: submit a permit with the same nonce (which moves it forward) or call the token's approve(spender, 0) to clear the allowance. Moving the funds to a fresh account is the safest step. For a non-standard token, check its contract code or documentation for chain ID handling before relying on it across chains."
      ],
      "note": "A permit signature is like a cheque made out to a spender: with the standard domain it is bound to the chain and token, but it can still be cashed once before the deadline."
    }
  ],
  "faq": [
    {
      "q": "Can someone reuse my permit signature on another chain?",
      "a": "Not if the token includes the chain ID in its domain separator, as EIP-2612 and EIP-712 do. A non-standard token that omits the chain ID may allow replay on a fork or another chain."
    },
    {
      "q": "Why does a permit have a nonce?",
      "a": "The nonce makes each signature single-use. The contract checks the owner's current nonce and increments it when the permit is used, so the same signature cannot be submitted again."
    },
    {
      "q": "What happens if a permit is used twice?",
      "a": "The second attempt fails with an invalid nonce error. The nonce and allowance are updated by the first use."
    },
    {
      "q": "Does Permit2 prevent replay?",
      "a": "Yes. Permit2 tracks per-user nonces for each allowance and signature transfer, and its EIP-712 domain includes the chain ID and the Permit2 contract address."
    }
  ],
  "links": [
    { "h": "/qa/crypto-eip-2612-permit-deadline-expired.html", "t": "EIP-2612 permit deadline expired", "d": "Why a permit signature fails with expired deadline or invalid signature." },
    { "h": "/qa/crypto-eip-712-typed-data-domain-mismatch.html", "t": "EIP-712 domain mismatch", "d": "What a typed data domain mismatch means when a signature is rejected." },
    { "h": "/qa/crypto-signing-permit2-what-it-allows.html", "t": "What a Permit2 signature allows", "d": "How Permit2 turns a signature into a token allowance or transfer." }
  ]
},
{
  "slug": "crypto-signing-simulation-balance-diff-read",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Simulation",
  "question": "How do I read the balance changes and warnings in a wallet transaction simulation?",
  "shortQ": "A simulation shows what the transaction would do to your balances if it executed now: look for what leaves your account (tokens, NFTs, approvals), what you receive, the gas cost and any warnings; a legitimate swap should show a debit and a credit you recognise, while a transfer of an unseen token or a new approve or setApprovalForAll row means the transaction does more than the page claims",
  "title": "How to Read a Wallet Transaction Simulation's Balance Diff | AutoCat",
  "desc": "Read what leaves, what arrives, the approvals and the gas; a simulated debit you did not expect or an approval row is a reason to stop before signing.",
  "keywords": "wallet transaction simulation, read balance change preview, metamask simulation, rabby simulation, phantom transaction preview, simulate transaction before signing, balance diff warning",
  "lede": "Modern wallets simulate a transaction before you sign it and show the expected balance changes. It is the single most useful safety feature in a wallet, and it only helps if you read it. The simulation answers a simple question: if this transaction ran right now, what would leave my account and what would arrive? A drainer's transaction looks very different from a swap when you read the diff.",
  "short": [
    { "b": "Look at what leaves first.", "t": "The outgoing side is where a drain hides: an NFT or token you did not intend to send, or an approval giving a spender access to a balance." },
    { "b": "Then check what arrives.", "t": "A swap should show the token you expect with a sensible amount; a receive side of zero or an unrelated token is a red flag." },
    { "b": "Approvals and warnings count.", "t": "Rows labelled Approve, setApprovalForAll or 'unlimited' mean the transaction changes permissions, not just a trade." }
  ],
  "blocks": [
    {
      "h": "Reading a simulation row by row",
      "p": [
        "A wallet simulation typically lists each balance change: your account minus tokens or NFTs, plus tokens or NFTs, and the gas fee. It may also list permission changes such as an ERC-20 approval or a setApprovalForAll, and warnings from a security scanner. Read the outgoing changes first and make sure every item matches what you clicked.",
        "For a straightforward swap, you should see the token you are selling leave and the token you are buying arrive, plus a small gas fee. If you are claiming an airdrop, you should see tokens arrive and nothing leave except gas. A transaction that shows an NFT leaving your wallet when you thought you were buying something is a drain."
      ],
      "table": {
        "head": ["Simulation row", "What it means", "What to do"],
        "rows": [
          ["You send 100 USDC, you receive 0.05 ETH", "A swap estimate", "Check the amount and the token against the quote"],
          ["Approve USDC to 0x… (unlimited)", "A permission change", "Check the spender is the router you know"],
          ["You send NFT #1234", "An NFT leaves your wallet", "Only approve if you meant to sell or transfer it"],
          ["You receive 0 of token", "Nothing arrives", "Reject — a claim or airdrop should deliver tokens"],
          ["Warning: suspicious contract", "Security scanner flagged target", "Stop and verify the dApp and contract"]
        ]
      }
    },
    {
      "h": "Where simulations can be wrong",
      "p": [
        "A simulation is an estimate against the state at one block. Prices can move before your transaction lands, a contract can behave differently with real gas or when it detects a transaction, and a malicious contract can check whether it is being simulated and appear harmless. The simulation also cannot see off-chain signatures you already gave: a Permit signed earlier can let a spender move tokens later without a new simulation.",
        "That is why the simulation is a check on the transaction in front of you, not a guarantee for the future. Use it together with the instruction list and the security warnings."
      ],
      "ul": [
        "<b>Read the outgoing side carefully.</b> That is where an unexpected token or NFT transfer appears.",
        "<b>Check the spender for approvals.</b> Compare it with the official protocol's contract address.",
        "<b>Watch for 'no change' rows.</b> A transaction that shows no balance change but requests a signature may be granting a permission.",
        "<b>Simulation passed does not mean safe.</b> Malicious contracts can behave differently on chain."
      ]
    },
    {
      "h": "Wallet differences",
      "p": [
        "Rabby emphasises its simulation and shows detailed balance diff and warnings. MetaMask shows simulations in recent versions and security alerts from Blockaid. Phantom shows balance changes plus an instruction list on Solana. Each has its own display language; what matters is the pattern: what leaves, what arrives, what permission changes and whether there are warnings. If your wallet does not simulate, check the transaction on an explorer's simulator or use a wallet that does."
      ],
      "note": "A simulation can be manipulated by a malicious RPC or website; compare it with the explorer and trust the hardware wallet or instruction details for the final check."
    }
  ],
  "faq": [
    {
      "q": "What does a negative balance change in a simulation mean?",
      "a": "It means the simulated transaction would reduce that token or NFT balance. Check every item that leaves your account matches what you intended; an unexpected outgoing item is a reason to reject."
    },
    {
      "q": "Why does the simulation show an approval I did not expect?",
      "a": "Some transactions include an approve or setApprovalForAll as part of a swap or claim. The spender should be a contract you recognise. If it is not, reject the transaction."
    },
    {
      "q": "Is it safe to sign if the simulation shows no problem?",
      "a": "Not automatically. Simulations can be gamed by malicious contracts and do not show off-chain permits or future steps. Use the simulation as one check alongside the instruction list and the site you are on."
    },
    {
      "q": "Why does my wallet simulation show a different result from what happened?",
      "a": "The chain state can change between simulation and execution, or the contract may behave differently on a real transaction. Re-check the transaction details if the result was unexpectedly different."
    }
  ],
  "links": [
    { "h": "/qa/crypto-rabby-wallet-simulation-mismatch.html", "t": "Rabby simulation mismatch", "d": "Why a wallet simulation can differ from what happens on chain." },
    { "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", "t": "setApprovalForAll NFT drainer", "d": "How setApprovalForAll drains a wallet and how to revoke it." },
    { "h": "/qa/crypto-signing-simulation-clean-but-drain.html", "t": "Simulation clean but drained", "d": "Why a transaction can pass simulation and still drain a wallet." }
  ]
}
,
{
  "slug": "crypto-signing-simulation-clean-but-drain",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Simulation",
  "question": "Why can a transaction pass wallet simulation and still drain my funds?",
  "shortQ": "Because a simulation is an estimate run on one node at one block, not a guarantee: a contract can branch on tx.origin or gasleft to behave differently in a real transaction, state can change before yours lands, the drain can happen in a second signature request or an off-chain Permit the simulation never sees, and a malicious RPC can fake the result — the instruction list and what you actually sign matter more than a clean preview",
  "title": "Simulation Passed but Funds Drained: Why Previews Miss It | AutoCat",
  "desc": "Simulations can be gamed by contracts, miss off-chain permits and later prompts, or be faked by an RPC; a clean preview is not proof of safety.",
  "keywords": "simulation passed but drained, wallet simulation fake, simulation bypass drainer, metamask simulation wrong, transaction simulation not safe, contract detects simulation, off chain permit drain",
  "lede": "A wallet simulation is the best default check a user has, and it is not a security proof. The simulation is an eth_call against a node's current state. The actual transaction will run later, on a different block, with real gas and real conditions. A determined attacker can design around that difference, and the attack often does not need a malicious transaction at all — an earlier signature is enough.",
  "short": [
    { "b": "Contracts can detect a simulation.", "t": "A malicious contract can check tx.origin, gasleft or block context and behave harmlessly during a simulation, then take funds on the real transaction." },
    { "b": "Simulations miss off-chain signatures.", "t": "A Permit or Permit2 signature given earlier is not a transaction; the simulation never sees the spender use it later." },
    { "b": "A bad RPC can fake the preview.", "t": "The simulation result comes from the RPC endpoint; a malicious or compromised node can return a clean result for a harmful transaction." }
  ],
  "blocks": [
    {
      "h": "Ways a drainer gets past a clean preview",
      "p": [
        "A contract can read context that differs between a simulation and a real transaction. For example, a simulation from a wallet may use a zero or different sender, an estimate gas or a static call context; a contract can branch on tx.origin or on gas left and only perform the drain when it sees the real transaction. Other drains do not use the transaction at all: the site first asks for a Permit or Permit2 signature, and the actual token transfer happens later in a transaction sent by the attacker.",
        "The site can also split the attack into two prompts. The first looks harmless and passes simulation; the second uses the approval or signature from the first. Users who approved the first prompt assuming it was all often click through the second."
      ],
      "table": {
        "head": ["Bypass method", "How it works", "What to check instead"],
        "rows": [
          ["Context-dependent contract", "Acts harmless in simulation, drains on real tx", "Instruction list, contract verification, dApp reputation"],
          ["Off-chain signature drain", "Permit/Permit2 signature used later by attacker", "Read typed data; revoke approvals; treat signatures as permissions"],
          ["Second prompt", "First prompt sets approval, second transfers", "Reject unexpected follow-up prompts"],
          ["Malicious RPC", "Returns a fake clean simulation", "Use default RPC; compare explorer; hardware device"],
          ["Stale state", "Pool or price changes between simulation and execution", "Check slippage limits and deadline"]
        ]
      }
    },
    {
      "h": "What to rely on instead",
      "p": [
        "For a transaction that is about to be signed, read the instruction list or the decoded calldata: the target contract and the function are not guesses and cannot be rewritten by the contract's runtime behaviour. Compare the target with the protocol's published contract address. If the transaction grants an approval, look at the spender and the amount — a legit swap usually needs the router, not an arbitrary address.",
        "For a signature, read the typed data fields and the domain. If the site is not one you typed in yourself, do not sign. Treat a request you did not initiate as a red flag, even if the wallet's simulation or security scanner stays silent."
      ],
      "ul": [
        "<b>The instruction list is the truth.</b> It is what you sign, not the page's description.",
        "<b>The domain of a signature is the contract.</b> A signature cannot be checked by a simulation.",
        "<b>A second prompt is a new decision.</b> Read it from the start.",
        "<b>Hardware wallets show the same transaction, not the simulation.</b> Use the device screen."
      ]
    },
    {
      "h": "After a drain despite a clean simulation",
      "p": [
        "Revoke approvals and revoke or use up any outstanding permits. Move remaining funds to a new address with a new seed if the wallet key was exposed. Report the site and the contract address to the wallet provider's scam database if they have one. A clean simulation does not mean you did something wrong; it means the attacker designed around the check."
      ],
      "warn": "Do not sign an off-chain Permit or typed data just because the simulation of the approval looks harmless. The simulation of a future transfer that the attacker will send cannot be seen by your wallet today."
    }
  ],
  "faq": [
    {
      "q": "Can a malicious contract tell it is being simulated?",
      "a": "Yes. The contract can inspect transaction context such as tx.origin, gas left or block details that differ between a simulation and a real transaction, and only take funds in the real case."
    },
    {
      "q": "Why did my simulation show no problem before I was drained?",
      "a": "The drain may have used an earlier Permit or Permit2 signature, a second transaction later, or a contract that behaves differently in a real transaction. A simulation only models the single transaction it is given at that moment."
    },
    {
      "q": "Is a clean simulation enough to approve a transaction?",
      "a": "No. Use it as one check alongside the contract address, the decoded function and the site you are on. For approvals and signatures, read the spender and fields."
    },
    {
      "q": "Can a wallet's RPC fake a simulation?",
      "a": "Yes. The simulation is computed by the node the wallet queries. A malicious or compromised RPC can report a harmless result for a harmful transaction, so use default or trusted endpoints."
    }
  ],
  "links": [
    { "h": "/qa/crypto-rabby-wallet-simulation-mismatch.html", "t": "Rabby simulation mismatch", "d": "Why a wallet simulation can differ from what happens on chain." },
    { "h": "/qa/crypto-signing-simulation-balance-diff-read.html", "t": "Read a simulation balance diff", "d": "How to read what leaves, arrives and changes permissions." },
    { "h": "/qa/crypto-signing-permit2-what-it-allows.html", "t": "What a Permit2 signature allows", "d": "How Permit2 turns an off-chain signature into a token permission." }
  ]
},
{
  "slug": "crypto-signing-approve-swap-multicall",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Multicall",
  "question": "Why does a single transaction ask me to approve and swap at the same time?",
  "shortQ": "Routers batch several calls into one transaction with a multicall or execute function so you approve the token and swap in a single signature: the transaction sets an allowance for the router and then calls the swap; it is normal for DEX interfaces, but it hides two actions in one prompt, so check the spender and amount in the decoded calls and treat an approve to any address other than the router as a red flag",
  "title": "Approve + Swap in One Transaction: Is Multicall Safe? | AutoCat",
  "desc": "Routers batch approve and swap into one multicall transaction; it is normal but hides two actions, so check the spender and amount in the decoded calls.",
  "keywords": "approve and swap one transaction, multicall approve swap, uniswap multicall, dex router approve swap, transaction bundles approve, approve spender router",
  "lede": "When you trade on a DEX for the first time with a token, the interface often offers one button that approves the token and swaps it in one go. Behind the scenes the router is calling a multicall function: the first call sets the token allowance for the router, the second executes the swap. It saves a transaction, and it also means one signature covers two different actions.",
  "short": [
    { "b": "One transaction, several calls.", "t": "A multicall or execute function runs an array of calls in order; the first is usually approve, the next is the swap." },
    { "b": "The spender should be the router.", "t": "The approval should name the router contract you are using. An approval to some other address inside the same bundle is a drainer pattern." },
    { "b": "Check the amount and the encoded calls.", "t": "If the router approves an unlimited amount or you did not expect an approval at all, use the site's settings or a separate approve with an exact amount." }
  ],
  "blocks": [
    {
      "h": "What the router is doing",
      "p": [
        "An automated market maker router needs an allowance to move your token. If you have not approved that token to the router yet, the interface can include the approval as the first call in the same transaction: approve(router, amount) followed by the swap call. Because both calls are inside one transaction, you only approve one wallet prompt, and the swap executes right after the approval in the same block.",
        "This is standard on Uniswap, 1inch, PancakeSwap and many others. The decoding shows it as a multicall or as multiple calls to the router, with an approve selector and a swap selector."
      ],
      "table": {
        "head": ["Call in the bundle", "Address it targets", "What it should be"],
        "rows": [
          ["approve(token, spender, amount)", "Token contract", "spender = the DEX router"],
          ["swap / exactInput", "DEX router", "The token and amount match the quote"],
          ["transfer", "Token contract", "A transfer to an unknown address is a red flag"],
          ["permit / permit2", "Token or Permit2", "Only if the site asked for a signature"],
          ["unknown selector", "Any contract", "Stop and decode before approving"]
        ]
      }
    },
    {
      "h": "What to check when the popup appears",
      "p": [
        "Open the decoded details in the wallet or simulate the transaction. You should see the approve call targeting the token with the router as spender, and the swap call targeting the router. The amount should match the trade or be the allowance you chose. If the spender is an address that does not match the router shown on the official site, reject: an approval to an unrelated contract lets that contract take the tokens later.",
        "If you would rather not bundle the approval, most interfaces let you send the approve separately or set an exact allowance. That adds a transaction but makes each step visible."
      ],
      "ul": [
        "<b>Match the router address.</b> The official site publishes it; compare the spender in the decoded call.",
        "<b>Watch for unlimited approval.</b> A bundled approve often defaults to unlimited; choose an exact amount if the UI offers it.",
        "<b>A second swap prompt after an approval is normal;</b> a second prompt you did not expect is not.",
        "<b>Use the hardware wallet screen.</b> With clear signing the device shows the approval call separately."
      ]
    },
    {
      "h": "When multicall is malicious",
      "p": [
        "A drainer can use a multicall to hide an approval or a token transfer among calls that look like a swap. The giveaway is in the decoded calls: a spender that is not the router, a transfer of a token you did not intend to sell, or a call to a contract you have never seen. If the wallet only shows a single line like 'Contract interaction' with no decoded details, treat it as unsafe until you verify the calls elsewhere."
      ],
      "note": "Multicall itself is a neutral tool. The question is always which calls it bundles and which addresses they name."
    }
  ],
  "faq": [
    {
      "q": "Is it safe to approve and swap in one transaction?",
      "a": "It is normal for DEX routers and safe when the approval names the router, the amount is what you expect and the swap is the one you asked for. Check the decoded calls before signing."
    },
    {
      "q": "Why does the interface default to an unlimited approval in the bundle?",
      "a": "An unlimited approval saves an approve transaction on the next trade. It is convenient for the protocol and riskier for you; choose an exact amount if the interface lets you set it."
    },
    {
      "q": "How can I tell if the multicall is malicious?",
      "a": "Decode the calls. An approve to an address that is not the router, a transfer to an unknown address or an unknown selector inside the bundle are red flags. If your wallet cannot decode the calls, simulate or check on an explorer."
    },
    {
      "q": "Can I do the approve and swap as two separate transactions?",
      "a": "Yes, most interfaces allow it. Sending the approve separately and then the swap makes each step visible in your wallet history and in your approvals list."
    }
  ],
  "links": [
    { "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html", "t": "Revoke unlimited token approvals", "d": "Should you revoke unlimited approvals, and how to do it." },
    { "h": "/qa/crypto-signing-simulation-balance-diff-read.html", "t": "Read a simulation balance diff", "d": "How to read what leaves, arrives and changes permissions." },
    { "h": "/qa/crypto-signing-infinite-approval-vs-exact-amount.html", "t": "Exact vs unlimited approval", "d": "Why an exact token approval is safer than an unlimited allowance." }
  ]
},
{
  "slug": "crypto-signing-infinite-approval-vs-exact-amount",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Approvals",
  "question": "Should I approve an exact token amount instead of an unlimited allowance?",
  "shortQ": "Prefer an exact amount for each trade or an allowance you can revoke: an unlimited approval never expires and lets the spender take the whole balance later if the spender or its frontend is compromised, while an exact amount limits the loss to that trade; some token contracts require resetting an existing allowance to zero before changing it, so an exact-amount flow can mean one extra transaction",
  "title": "Exact Approval vs Unlimited Token Allowance: Which Is Safer? | AutoCat",
  "desc": "Prefer an exact token approval that limits loss to one trade; unlimited allowances stay live until revoked and are the drainer's favourite target.",
  "keywords": "unlimited approval vs exact amount, erc20 approve exact amount, unlimited token allowance risk, approve max uint256, safer approval amount, token approval best practice",
  "lede": "An ERC-20 approval has an amount. Most DEX interfaces default to the maximum (2^256-1) because it saves an extra approval transaction next time. The trade-off is that an unlimited allowance stays in effect until you revoke it. If the spender contract, its frontend or a rogue admin ever uses that allowance, they can take everything in that token from your wallet, not just the amount of the trade you were making.",
  "short": [
    { "b": "Unlimited lasts until revoked.", "t": "An approval for the maximum value never expires on its own; every future transfer the spender makes up to your full balance is authorized." },
    { "b": "Exact caps the damage.", "t": "An approval for exactly the trade amount leaves nothing extra to steal after the trade, and a new trade needs a new approval." },
    { "b": "Some tokens need a reset first.", "t": "USDT-style tokens require setting the allowance to zero before changing it, so exact approvals may cost one extra transaction for those tokens." }
  ],
  "blocks": [
    {
      "h": "How the two choices behave",
      "p": [
        "When you approve an unlimited amount, the token contract records an allowance of max uint for that spender. The next time you use the same DEX, no approval prompt is needed. The risk is that the allowance is a standing permission: if the spender contract has a bug, the frontend is replaced by a drainer, or the owner of the contract is malicious, your full balance of that token can be moved without another signature from you.",
        "An exact approval records only the trade amount. The spender can take that much and no more; the remaining balance is safe even if the spender is compromised. If you trade again, you approve again. That is the trade: more prompts in exchange for a smaller blast radius."
      ],
      "table": {
        "head": ["Approval type", "What the spender can move", "When it is a concern"],
        "rows": [
          ["Unlimited (max uint)", "Any amount up to your full balance, any time", "Contract bug, frontend hijack, malicious owner"],
          ["Exact amount", "Only the approved amount", "The approved amount itself can still be taken early"],
          ["Decrease/reset to zero", "Nothing after reset", "Needs a transaction on that token"],
          ["Permit / Permit2", "As specified with expiry and nonce", "Signature phishing; check fields"]
        ]
      }
    },
    {
      "h": "Practical routine",
      "p": [
        "For a new token or a new site, use an exact amount if the interface offers a custom approval field. Many wallets now let you edit the allowance amount before confirming. For a token you trade frequently through a trusted router, an unlimited approval to that one router is a common convenience — as long as you revoke it when you stop using that protocol and do not approve unknown spenders.",
        "Check your approvals periodically on a chain you use. After a drain or a suspicious site, revoke everything to unknown spenders first."
      ],
      "ul": [
        "<b>Edit the amount when possible.</b> Look for an edit or custom option in the approval popup.",
        "<b>Revoke when done.</b> Old unlimited approvals to abandoned protocols are a lingering risk.",
        "<b>Never approve a name you cannot verify.</b> The spender address is what matters.",
        "<b>Use a separate wallet for risky claims.</b> Keep a small hot wallet for interactions and savings in a hardware wallet."
      ]
    },
    {
      "h": "Why unlimited is still the default",
      "p": [
        "DEXs default to unlimited to save users gas and clicks on repeat trades. The user experience is smoother, and for an established audited router many people accept it. The danger is not the concept of an approval; it is the combination of an unlimited live approval with a phishing site that asks you to approve an unknown spender. Adjusting the default when you can costs little."
      ],
      "warn": "A drainer's favourite request is an unlimited approval to a contract you have never seen. If the popup shows 'Max' or leaves the amount blank, treat it as a full permission and check the spender before signing."
    }
  ],
  "faq": [
    {
      "q": "Does an unlimited approval expire?",
      "a": "No. An ERC-20 allowance of the maximum value stays in effect until it is spent or revoked with another transaction. That is why old approvals are worth reviewing."
    },
    {
      "q": "Why do DEXs ask for an unlimited approval?",
      "a": "It saves an approve transaction for each future trade. You can usually edit the amount in the wallet popup or the site settings to approve only the amount you need."
    },
    {
      "q": "Why does USDT require two transactions to change an approval?",
      "a": "USDT's contract on Ethereum reverts if you change a non-zero allowance directly. You must first set it to zero, then set the new amount, which adds a transaction when you use exact approvals."
    },
    {
      "q": "How do I revoke an unlimited approval?",
      "a": "Use a revoke tool or the explorer's token approval page to set the allowance to zero. Each revoke is a transaction on that chain and costs its gas."
    }
  ],
  "links": [
    { "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html", "t": "Revoke unlimited token approvals", "d": "Should you revoke unlimited approvals, and how to do it." },
    { "h": "/qa/crypto-ethereum-usdt-approve-zero-first.html", "t": "USDT approve zero first", "d": "Why USDT on Ethereum requires resetting the allowance to zero first." },
    { "h": "/qa/crypto-signing-permit2-what-it-allows.html", "t": "What a Permit2 signature allows", "d": "How Permit2 turns an off-chain signature into a token permission." }
  ]
},
{
  "slug": "crypto-signing-unknown-spender-approval-check",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Approvals",
  "question": "The approval popup shows a contract name I don't recognize — how do I check the spender address?",
  "shortQ": "Do not trust the name in the popup: the name comes from a token list or the dApp and can be spoofed; copy the spender address and compare it with the protocol's official documentation or explorer page, check what the contract is on Etherscan or the chain's explorer and whether it matches the site you are on, and if you cannot match it, reject — an approval to an unknown spender is how wallets get drained",
  "title": "Unknown Spender in an Approval Popup: How to Check | AutoCat",
  "desc": "The contract name in an approval popup can be spoofed; copy the spender address, verify it against the protocol's official docs and reject if it does not match.",
  "keywords": "unknown spender approval, approval popup contract name fake, check spender address, metamask approve spender, contract name spoofing, token approval unknown contract",
  "lede": "An approval popup shows a spender address and often a friendly name like 'Uniswap V3 Router'. The address is the truth; the name is a label looked up from a token list, a contract registry or the dApp's own metadata. A scam site can put a familiar name next to its own contract address. Before you approve, the question is not what the name says but what that address actually is.",
  "short": [
    { "b": "The address is the permission.", "t": "The allowance is stored for the spender's address, not its name. Copy the address and verify it; the name can be anything." },
    { "b": "Check it on an explorer.", "t": "Look up the address on the chain's explorer: whether it has verified code, whether it is the protocol's router or a copycat, and who deployed it." },
    { "b": "Reject if you cannot match it.", "t": "If the spender is not the contract published by the protocol you are using, do not approve. There is no harm in cancelling and checking." }
  ],
  "blocks": [
    {
      "h": "Where the name comes from and why it lies",
      "p": [
        "Wallets and explorers try to make approvals readable by looking the spender address up in token lists or contract name databases. A scammer can deploy a contract and set a metadata name, or a compromised token list can carry a wrong entry. The popup then shows a friendly name next to an address that has nothing to do with the real protocol.",
        "Even when the name is genuine, the site you are on might be a phishing copy that uses the real protocol's front-end but asks for an approval to a different address. Always compare the spender address with the protocol's official documentation or the address shown in the genuine app's UI."
      ],
      "table": {
        "head": ["Check", "Where to look", "What is acceptable"],
        "rows": [
          ["Spender address", "Wallet popup or decoded details", "Matches the official router or contract exactly"],
          ["Explorer label and verification", "Etherscan, BscScan, BaseScan and so on", "Verified contract, known protocol, expected deployer"],
          ["Function being called", "Decoded calldata or simulation", "approve or permit for a known token, not a transfer"],
          ["Site domain", "Browser address bar", "The official domain you typed, not a search ad link"],
          ["Amount", "Wallet popup", "Exact amount you expect or a limited allowance"]
        ]
      }
    },
    {
      "h": "How to verify a spender",
      "p": [
        "Open the token's approval wherever you can to see the address, or use the explorer's decoded input. Copy the spender address. Go to the protocol's official documentation or GitHub and find the router or contract address they publish for that chain. Compare character by character. If you cannot find the address in the protocol's docs, look it up on the explorer: a brand-new contract with no history that was just deployed is a warning sign for an approval.",
        "On Solana, the equivalent is checking the program ID of an Approve instruction against the dApp's documented program ID. The wallet shows the program; an unknown program asking to be a delegate is a red flag."
      ],
      "ul": [
        "<b>Copy the full address.</b> Do not compare names or first/last characters.",
        "<b>Check the chain.</b> A router address on Ethereum is not the same as on Base or BNB Chain.",
        "<b>Be suspicious of brand-new contracts.</b> A newly deployed contract asking for an approval of a valuable token is a drain pattern.",
        "<b>Reject and start over from the official site.</b> If the address is wrong, close the tab and retype the domain."
      ]
    },
    {
      "h": "If you already approved an unknown spender",
      "p": [
        "Set the allowance to zero immediately with the token's approve function or a revoke tool, then check whether the spender has moved anything. If the balance is gone, the wallet is compromised; move any remaining assets to a fresh account with a new seed and revoke any other approvals from the old address."
      ],
      "warn": "A contract name in a popup is not a security guarantee. Treat an approval popup as a request from an unknown address until you have matched that address against the protocol's documentation."
    }
  ],
  "faq": [
    {
      "q": "Can a scammer fake the spender name in my wallet's approval popup?",
      "a": "Yes. The name is looked up from token lists or metadata, and a contract can carry a misleading name. The spender's address is what the token contract actually allows, so verify the address."
    },
    {
      "q": "How do I find the official spender address of a DEX?",
      "a": "Check the protocol's official documentation or the contract addresses listed on its site or GitHub for that chain. Compare the full address with the one in the wallet popup."
    },
    {
      "q": "What does an unverified contract asking for approval mean?",
      "a": "Its source code is not published on the explorer, or it is brand new. That is a strong warning sign for a drainer, especially if the token is valuable. Do not approve it."
    },
    {
      "q": "I approved an unknown spender by mistake — what now?",
      "a": "Revoke the allowance to zero on that chain immediately and check your wallet for any transfer. If funds moved, move the remaining assets to a new wallet with a new seed."
    }
  ],
  "links": [
    { "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html", "t": "Revoke unlimited token approvals", "d": "Should you revoke unlimited approvals, and how to do it." },
    { "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", "t": "setApprovalForAll NFT drainer", "d": "How a malicious operator approval drains a wallet." },
    { "h": "/qa/crypto-signing-contract-function-selector-check.html", "t": "Decode a function selector", "d": "How to check which contract function a selector invokes." }
  ]
},
{
  "slug": "crypto-signing-solana-spl-approve-delegate",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Solana",
  "question": "What does the Approve instruction on an SPL token let a delegate do?",
  "shortQ": "SPL Approve names a delegate and an amount on one token account: the delegate can transfer or burn up to that amount from that account until the owner revokes it or the balance changes, and the delegate can be a wallet or a program such as a DEX's temporary delegation; a drainer that gets an Approve signed can move the approved tokens, so check the delegate address and amount in the transaction preview",
  "title": "Solana SPL Token Approve Instruction: Delegate Powers | AutoCat",
  "desc": "An SPL Approve sets a delegate and amount on one token account, letting the delegate transfer or burn up to that amount until revoked.",
  "keywords": "solana spl approve instruction, solana token delegate, spl token delegate amount, solana approve delegate risk, phantom approve instruction, solana revoke delegate",
  "lede": "On Solana, granting another address permission to spend your tokens is a single instruction on the token account: Approve. It sets a delegate and a delegated amount. The delegate can then transfer or burn up to that amount from that specific token account. Many Solana programs use temporary delegations for swaps, and a drainer can use the same instruction to move your tokens if you sign it.",
  "short": [
    { "b": "Approve names a delegate and an amount.", "t": "The token account stores the delegate address and how much of that token it may move. The rest of the account is unaffected." },
    { "b": "Delegates end at the amount or revocation.", "t": "The delegate can move up to the amount it was given; the owner can revoke by approving 0 or running spl-token revoke." },
    { "b": "A drainer can use Approve too.", "t": "A malicious site can ask you to approve a token account to its program and then transfer the tokens. Check the delegate address in the transaction." }
  ],
  "blocks": [
    {
      "h": "What the instruction stores",
      "p": [
        "An SPL token account has an optional delegate address and a delegated amount. The Approve instruction sets those fields; a delegate with an allowance can use the Transfer instruction to move up to that amount from the account. The Token-2022 program has additional approval models for some extensions, but the basic mechanism is the same. The delegated amount does not renew automatically; once used, it decreases.",
        "If the delegate is a program, such as a DEX or a staking program, it may transfer tokens as part of your transaction. If the delegate is an arbitrary wallet, that wallet can move the approved amount out at any time until you revoke it."
      ],
      "table": {
        "head": ["Instruction", "What it changes", "Effect"],
        "rows": [
          ["Approve(delegate, amount)", "Sets delegate and delegated amount on one token account", "Delegate may transfer or burn up to amount"],
          ["Revoke / Approve(0)", "Clears delegate", "No further transfers by a delegate"],
          ["Transfer (by delegate)", "Moves tokens from the owner's account", "Allowed up to the delegated amount"],
          ["CloseAccount", "Closes the account and removes the delegate", "Only if the token balance is zero"]
        ]
      }
    },
    {
      "h": "Reading it in a wallet",
      "p": [
        "In Phantom's transaction details, look for an Approve instruction on the token account. The instruction lists the delegate address and the amount. If you are swapping on Jupiter, a temporary delegate to a program may appear as part of the swap; if you are on an unknown site and the approve names a wallet address you do not recognise, reject.",
        "Check the amount as well. An approval for the full token balance to a contract you do not trust is as dangerous as an EVM unlimited approval. If the site offers a choice, approve only the amount you need."
      ],
      "ul": [
        "<b>Check the delegate address.</b> A program you know for a swap is different from an arbitrary wallet.",
        "<b>Check the amount.</b> Approve only what the action needs.",
        "<b>Revoke afterwards if unsure.</b> Use a wallet's approvals screen or spl-token revoke.",
        "<b>Use the official dApp.</b> A fake swap site can ask for an Approve and then transfer the tokens."
      ]
    },
    {
      "h": "Revoking and its timing",
      "p": [
        "Revocation is another transaction on the same token account: an Approve with amount 0. It needs a small SOL fee. A delegate cannot keep using the permission after revocation. If the token account is later closed (only possible at zero balance), the delegation goes with it. Check the token account on an explorer to confirm the delegate field is empty after revoking."
      ],
      "note": "An Approve instruction can be part of a legitimate DEX swap, so do not reject every approval blindly. Match the delegate program to the dApp and the amount to the trade."
    }
  ],
  "faq": [
    {
      "q": "What is a token delegate on Solana?",
      "a": "An address allowed to transfer or burn up to a delegated amount from one of your token accounts. It is set by the Approve instruction and can be revoked by approving zero."
    },
    {
      "q": "Can a delegate take my whole balance?",
      "a": "Only up to the delegated amount set in the Approve instruction. If that amount was the full balance, then yes — check the amount before you sign."
    },
    {
      "q": "How do I revoke a Solana token approval?",
      "a": "Approve an amount of zero for that token account, or run spl-token revoke on the token account. Wallets such as Solflare and Phantom have an approvals screen that can do it."
    },
    {
      "q": "Why does a Solana swap show an Approve instruction?",
      "a": "Some DEX programs use a temporary delegation to move the token you are selling as part of the swap. The delegate is the program's address; compare it with the program you expect and the amount with the trade."
    }
  ],
  "links": [
    { "h": "/qa/solana-setauthority-drainer-signature-check.html", "t": "SetAuthority drainer signature", "d": "How one SetAuthority signature can empty a Solana wallet." },
    { "h": "/qa/solana-spl-token-burn-close-account-rent.html", "t": "Burn a token and close the account", "d": "How burning SPL tokens and closing the account returns rent." },
    { "h": "/qa/crypto-wallet-solana-revoke-approval-delegate.html", "t": "Revoke a Solana token delegate", "d": "How to clear a Solana token approval you did not intend to give." }
  ]
},
{
  "slug": "crypto-signing-solana-close-account-instruction",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Solana",
  "question": "Can a CloseAccount instruction in a transaction empty my Solana wallet?",
  "shortQ": "CloseAccount only works on a token account whose balance is zero: it closes the account and sends the remaining lamports (its rent deposit) to a destination chosen in the instruction, so a drainer can sweep the small rent SOL from empty token accounts if you sign, but it cannot transfer tokens — if the token account still holds tokens the instruction fails; the risk is the rent loss and setting up authority changes, not emptying big balances",
  "title": "Solana CloseAccount Instruction: Can It Drain a Wallet? | AutoCat",
  "desc": "CloseAccount only closes zero-balance token accounts and sends their rent lamports to the instruction's destination, so it can sweep rent but not tokens.",
  "keywords": "solana closeaccount instruction, close token account drain, phantom close account instruction, solana close account destination, spl token close account rent, solana closeaccount scam",
  "lede": "CloseAccount is a normal SPL Token instruction used every day to tidy up empty token accounts and recover their rent deposit. It is also a common ingredient in shady transactions because it can sweep SOL. The details matter: it only closes a token account whose token balance is zero, and the lamports go to the destination named in the instruction, which does not have to be the account owner.",
  "short": [
    { "b": "It only works on an empty token account.", "t": "If the token account still holds tokens, CloseAccount fails. It cannot move your token balance." },
    { "b": "The rent SOL goes to the instruction's destination.", "t": "The lamports stored in the token account for rent are sent to whichever destination the instruction names; a drainer can name itself." },
    { "b": "Small money, but a sign of a hostile transaction.", "t": "Sweeping rent from empty accounts is a small loss, but it is often bundled with other instructions in a drainer transaction — reject a CloseAccount you did not ask for." }
  ],
  "blocks": [
    {
      "h": "What CloseAccount does",
      "p": [
        "Every Solana token account holds a small rent-exempt deposit of SOL (lamports) so the account can exist. CloseAccount takes a token account whose token balance is zero, closes it, and transfers the account's lamports to a destination account given in the instruction. Only the account's owner or its close authority can sign for the closure.",
        "Because the destination is chosen by the transaction builder, a transaction you did not personally build can close your empty token accounts and send their rent to someone else. The amount per account is small — the rent for one token account — but a wallet with many empty token accounts can lose a noticeable amount across dozens of them."
      ],
      "table": {
        "head": ["Account state", "What CloseAccount does", "Risk"],
        "rows": [
          ["Token balance zero", "Closes account, sends rent lamports to destination", "Rent loss if destination is not you"],
          ["Token balance non-zero", "Instruction fails", "No token drain possible"],
          ["Account you did not expect closed", "Rent swept to an attacker", "Small loss; sign of a malicious dApp"],
          ["CloseAccount bundled with other instructions", "Part of a larger transaction", "Read the whole instruction list"]
        ]
      }
    },
    {
      "h": "Reading it in Phantom",
      "p": [
        "In a transaction's details, a CloseAccount instruction appears with the token account being closed and the destination account. If you did not intentionally close token accounts, reject the transaction. Legitimate wallet cleanup features let you close your own empty accounts and send the rent to your wallet; a dApp should not need to close your accounts at all.",
        "If a CloseAccount appears in the same transaction as a swap or claim, that is a sign the transaction includes extra instructions you did not ask for. Close the site and check whether it is the real dApp."
      ],
      "ul": [
        "<b>Do not sign CloseAccount from a dApp.</b> Only your own wallet's cleanup should close token accounts.",
        "<b>Check the destination.</b> A legitimate close sends rent to your wallet, not a stranger.",
        "<b>Do not confuse with SetAuthority.</b> CloseAuthority is a different authority field that can let someone else close the account; changing it is far more dangerous.",
        "<b>Close accounts yourself</b> from a wallet feature when you want the rent back."
      ]
    },
    {
      "h": "Bigger risks nearby: SetAuthority and delegates",
      "p": [
        "A transaction that asks you to change the close authority or owner of a token account gives another address the power to close the account or take its tokens. That is much more serious than closing empty accounts for rent. If a site asks you to sign a SetAuthority instruction, treat it as full control of the account unless you are deliberately moving an account you own to another key."
      ],
      "warn": "A small rent sweep is not the end of the world, but the same malicious site that gets you to sign CloseAccount will next ask for a delegate or authority change. Reject the whole transaction and leave the site."
    }
  ],
  "faq": [
    {
      "q": "Can a scammer empty my SOL with CloseAccount?",
      "a": "CloseAccount only sends the rent lamports held by an empty token account. It cannot take your main SOL wallet balance or your tokens. It can sweep the small rent deposits from empty token accounts if you sign."
    },
    {
      "q": "Why did Phantom show a CloseAccount instruction when I tried to claim an airdrop?",
      "a": "A dApp should not need to close your token accounts. It is likely a malicious transaction bundling a rent sweep or other instruction. Reject it and check the site."
    },
    {
      "q": "Is it safe to close a token account myself?",
      "a": "Yes, if you do it through your wallet's own cleanup feature with the destination set to your wallet. Closing an empty token account returns its rent to you."
    },
    {
      "q": "What is the difference between CloseAuthority and CloseAccount?",
      "a": "CloseAuthority is an authority on the account that lets another address close it later. CloseAccount is the instruction executed now to close an empty account and send its rent."
    }
  ],
  "links": [
    { "h": "/qa/solana-spl-token-burn-close-account-rent.html", "t": "Burn a token and close the account", "d": "How burning SPL tokens and closing the account returns rent." },
    { "h": "/qa/solana-setauthority-drainer-signature-check.html", "t": "SetAuthority drainer signature", "d": "How one SetAuthority signature can empty a Solana wallet." },
    { "h": "/qa/crypto-wallet-phantom-simulate-instructions-read.html", "t": "Read Phantom transaction instructions", "d": "How to read the instruction list in Phantom before signing." }
  ]
},
{
  "slug": "crypto-signing-offchain-message-cannot-move-funds",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Message Signing",
  "question": "Can signing a plain text message ever move funds out of my wallet?",
  "shortQ": "A plain personal_sign text message cannot by itself move funds: the wallet prefixes it with the EIP-191 header and the signature only proves you control the address; it becomes dangerous when a contract accepts a signature as authorisation — that is what EIP-712 typed data, permits and SIWE sessions do — so check the method and what the dApp says it will do with the signature before approving",
  "title": "Can a Signed Message Move Funds? What Signatures Can Do | AutoCat",
  "desc": "A plain text message signature proves ownership and cannot move funds by itself; typed data and permits can authorise transfers, so the method and fields matter.",
  "keywords": "can sign message steal funds, personal sign danger, sign text message wallet safe, eip 191 message, sign typed data moves funds, wallet signature permissions",
  "lede": "Wallets show a signature request for many things: logging in, proving you own an address, or authorising a permit. Users often ask whether clicking 'Sign' can drain their wallet. The answer depends on what the wallet is signing. A plain text message under personal_sign cannot move funds on chain by itself. A structured typed-data signature or a permit can, because a contract is written to treat it as permission.",
  "short": [
    { "b": "A text message signature is proof only.", "t": "personal_sign prefixes the message with EIP-191 so it cannot be replayed as a transaction; the signature proves control of the address." },
    { "b": "EIP-712 typed data can authorise spending.", "t": "Permits, Permit2 and market orders are signatures contracts accept as permission — signing them can move tokens later." },
    { "b": "Check the method and the fields.", "t": "If the wallet says the request is typed data or a permit, read the spender, amount and domain; do not assume it is just a login." }
  ],
  "blocks": [
    {
      "h": "What a message signature is good for",
      "p": [
        "A wallet signature over a human-readable message is useful for logging in (Sign-In with Ethereum, SIWE), proving control of an address to a service, or signing an off-chain agreement. The EIP-191 prefix separates the message from a transaction, so a signature over 'I own this address' cannot be broadcast as a transfer of funds.",
        "However, the signature is still a secret token: anyone who sees it can present it to the service that asked for it, and a malicious service can design a protocol that treats your signature as consent for something else. The risk is in the protocol behind the signature, not in the cryptography of the message itself."
      ],
      "table": {
        "head": ["Signature type", "Can move funds alone?", "Authorises via"],
        "rows": [
          ["personal_sign text", "No", "Only if a protocol accepts it as proof or consent"],
          ["SIWE login message", "No", "A session on the site; check domain and nonce"],
          ["EIP-712 typed data", "Depends on fields", "A contract verifying the signature (Permit, Permit2, orders)"],
          ["EIP-2612 permit", "Yes", "The token contract's permit function"],
          ["Solana Sign Message", "No", "Login or proof; not a transaction"]
        ]
      }
    },
    {
      "h": "What to check before signing a message",
      "p": [
        "Look at the wallet prompt's method name: personal_sign or signMessage is a message; signTypedData is structured data that a contract may accept. If the site claims it is a login but the wallet shows typed data with spender and value fields, treat it as a permission, not a login. Read the message text for anything that looks like consent to transfer or approve.",
        "Check the domain of the site and the domain in the signature request. A SIWE message for one domain signed on another is a red flag. If the request appeared without you clicking a button, reject it."
      ],
      "ul": [
        "<b>Login: use personal_sign or SIWE.</b> A simple message with a nonce is enough for a login.",
        "<b>Typosquat domains target signatures.</b> Check the exact domain before signing a login message.",
        "<b>Permit-type signatures are permissions.</b> Read the fields as carefully as an approval transaction.",
        "<b>Never sign a hash you cannot read.</b> If the wallet shows only hex for a signature, reject."
      ]
    },
    {
      "h": "If you signed something you should not have",
      "p": [
        "For a text message signature, the worst case is usually that a malicious service logs you in or attributes a statement to you; change the context, disconnect the session and revoke any session token. For typed data or a permit, revoke the allowance it created and move funds to a fresh wallet if the wallet key might be exposed. Signatures cannot be undone, only the permission they create can be revoked."
      ],
      "warn": "A message that says 'Sign to verify you are not a robot' and asks for typed data with a spender is not a captcha — it is a permit. Cancel and close the site."
    }
  ],
  "faq": [
    {
      "q": "Can someone drain my wallet by asking me to sign a message?",
      "a": "A plain personal_sign text message cannot move funds by itself. A typed-data or permit signature can, because a contract accepts it as permission. Check which method your wallet shows before signing."
    },
    {
      "q": "What is EIP-191 and why does it matter?",
      "a": "EIP-191 defines the prefix for signed messages ('Ethereum Signed Message') so they are separated from transactions. It is why a message signature cannot be replayed as a transaction."
    },
    {
      "q": "Is it safe to sign a login message on a new site?",
      "a": "Signing a plain message proves you control the address and creates a session on that site. Check the domain carefully and make sure the request is a login (personal_sign or SIWE), not typed data with a spender."
    },
    {
      "q": "What should I do if I signed a permit by mistake?",
      "a": "Revoke the token allowance to zero and check whether the spender has moved any tokens. If it has, move remaining assets to a new wallet with a new seed."
    }
  ],
  "links": [
    { "h": "/qa/crypto-eip-712-typed-data-domain-mismatch.html", "t": "EIP-712 domain mismatch", "d": "What a typed data domain mismatch means when a signature is rejected." },
    { "h": "/qa/crypto-signing-personal-sign-vs-eth-sign-typed-data.html", "t": "eth_sign vs personal_sign vs typed data", "d": "How the three signing methods differ and what each can authorise." },
    { "h": "/qa/crypto-signing-siwe-message-checklist.html", "t": "SIWE message checklist", "d": "What to check in a Sign-In with Ethereum message before signing." }
  ]
},
{
  "slug": "crypto-signing-solana-sign-message-vs-transaction",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Solana",
  "question": "What can a Solana Sign Message request do compared with a transaction?",
  "shortQ": "A Solana Sign Message request asks the wallet to sign arbitrary bytes with the wallet's Ed25519 key, producing an off-chain signature that proves control of the address for login or verification; it cannot be broadcast as a transaction because a transaction has its own serialized message and fee payer, but a site can misuse the signature as a login token or an authorisation if it designs the protocol that way, so check the domain and the message text",
  "title": "Solana Sign Message vs Transaction: What It Can Do | AutoCat",
  "desc": "A Solana Sign Message signature is off-chain proof of address control; it cannot be broadcast as a transaction, but protocols may accept it as login or authorisation.",
  "keywords": "solana sign message vs transaction, phantom sign message, solana signmessage safe, solana wallet signature login, sign in with solana, solana off chain signature",
  "lede": "Solana wallets offer two things a dApp can ask for: a transaction to sign and send, or a message to sign off-chain. The second is used for Sign-In with Solana and for proving who owns an address. It produces a real Ed25519 signature, but over the message bytes you were shown, not over a transaction that could spend funds.",
  "short": [
    { "b": "Sign Message signs text, not a transaction.", "t": "The wallet signs the bytes of the message with the account key. A transaction contains a different structure — message, fee payer, blockhash — that the node executes." },
    { "b": "It cannot be broadcast as a transaction.", "t": "A signature over an arbitrary message is not a valid transaction signature for a system that checks the signed message structure." },
    { "b": "But a site can treat it as authorisation.", "t": "A service can accept a Sign Message signature as a login or as consent. If the message says something unexpected or the domain is wrong, reject it." }
  ],
  "blocks": [
    {
      "h": "What the request actually contains",
      "p": [
        "In the Solana wallet adapter and in Phantom, a Sign Message request passes a message encoded as text or bytes. The wallet shows the text and signs those bytes with the account's Ed25519 key. The signature can be verified by any backend using the wallet's public key. Sign-In with Solana (SIWS) is a structured example: a message that includes the domain, address, nonce and timestamps, which the backend verifies to issue a session.",
        "A transaction request is different: the wallet receives a serialized transaction with a message, recent blockhash, instructions and fee payer, checks it, signs it and sends it to the network. A transaction can move funds; a Sign Message request cannot move anything on the blockchain by itself."
      ],
      "table": {
        "head": ["Request", "What is signed", "Can move funds on chain?", "What can go wrong"],
        "rows": [
          ["Sign Message", "Arbitrary text or bytes", "No", "Site uses your signature for a login or consent you did not intend"],
          ["Sign Transaction", "A serialized Solana transaction", "Yes, if broadcast", "Approvals, transfers, authority changes hidden in the transaction"],
          ["Sign In With Solana", "A structured SIWS message", "No", "Domain mismatch, replay, or phishing copy"],
          ["Sign and Send Transaction", "A transaction the wallet also broadcasts", "Yes", "Same risks as signing a transaction"]
        ]
      }
    },
    {
      "h": "How to read a Sign Message prompt",
      "p": [
        "Read the message text. A legitimate login message names the site, an address, a nonce and a time window. A message that is a long hex blob or asks for a signature over a hash you cannot read is suspicious. Check the site's domain matches the domain written in the message; if a phishing site asks you to sign a SIWS message for the real domain, the resulting session token may be usable there.",
        "If the site asked to 'verify your wallet' by signing a message and then immediately asks for a transaction, slow down: the message part is proof, but the transaction is where funds move. The two requests are separate decisions."
      ],
      "ul": [
        "<b>Read the text.</b> A login message is readable and names the domain.",
        "<b>Check the nonce and time.</b> A login message with an old timestamp or missing nonce is odd.",
        "<b>Reject unexpected prompts.</b> A Sign Message request you did not trigger is a red flag.",
        "<b>Do not share the signature.</b> It is a login token for that site."
      ]
    },
    {
      "h": "Can a Sign Message signature be reused?",
      "p": [
        "The signature is valid for the exact message bytes. A site should include a one-time nonce and an expiry so the signature cannot be replayed for a new session. If a site accepts a static signed message forever, someone who sees the signature can log in as you. That is a site design issue rather than a wallet one, but it is another reason to read the message."
      ],
      "note": "A Solana Sign Message request proves you own an address; it does not authorise a transfer. Read the transaction prompt as a separate, more serious decision."
    }
  ],
  "faq": [
    {
      "q": "Is signing a message on a Solana wallet dangerous?",
      "a": "The signature itself does not move funds. The danger is that a site treats it as a login or consent, or that it is a prelude to a transaction prompt. Check the domain and the message text, and reject unexpected requests."
    },
    {
      "q": "Can a Sign Message signature be used as a transaction?",
      "a": "No. A transaction has its own serialized message structure with a blockhash, fee payer and instructions. A signature over arbitrary message bytes is not a valid transaction signature."
    },
    {
      "q": "What is Sign-In with Solana (SIWS)?",
      "a": "It is a structured message format for logging in with a Solana wallet. The message includes the domain, address, nonce and timestamps, and the backend verifies the signature to create a session."
    },
    {
      "q": "Why did my wallet show a long hex message to sign?",
      "a": "Some sites ask you to sign a hash or arbitrary bytes. If you cannot read what the message says, reject it; a legitimate login should be readable text with a domain and nonce."
    }
  ],
  "links": [
    { "h": "/qa/solana-sign-in-with-solana-siws-domain-mismatch.html", "t": "Sign in with Solana domain mismatch", "d": "Why a SIWS message fails verification or shows the wrong domain." },
    { "h": "/qa/solana-signature-verification-failed.html", "t": "Solana signature verification failed", "d": "Why a Solana transaction or signature verification can fail." },
    { "h": "/qa/crypto-signing-offchain-message-cannot-move-funds.html", "t": "Can a signed message move funds?", "d": "What a plain message signature can and cannot authorise." }
  ]
},
{
  "slug": "crypto-signing-siwe-message-checklist",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · SIWE",
  "question": "What should I check in a Sign-In with Ethereum (SIWE) message before signing?",
  "shortQ": "Check that the domain field is the site you are actually on, the address is yours, the chainId is the network you use, and the nonce and issuedAt/expirationTime make sense; a SIWE message from a lookalike domain or one with a long expiry can be used for session takeover, and you should reject a sign-in prompt you did not trigger — the message is EIP-4361 structured text, so read it in the wallet preview",
  "title": "SIWE Message Checklist Before You Sign | AutoCat",
  "desc": "Check the SIWE domain, address, chainId, nonce and expiry before signing; a lookalike domain or long expiry can turn a login into a takeover.",
  "keywords": "sign in with ethereum siwe, eip 4361 message, siwe domain check, siwe nonce expiry, metamask sign in message, siwe phishing",
  "lede": "Sign-In with Ethereum is a standard text message format (EIP-4361) that lets a website log you in by asking you to sign a structured message instead of a password. The wallet shows the message text. If the domain in the message does not match the site you are on, a signature made here can be replayed on the real site by whoever asked for it — so the fields in the message are the login security.",
  "short": [
    { "b": "Domain must match the site.", "t": "The first line names the domain and the URI; if you are on a lookalike and the message says the real protocol, the signature can be used on the real site." },
    { "b": "Check address, chain and nonce.", "t": "The address must be the account you mean to log in with, chainId the network you expect, and the nonce should be fresh." },
    { "b": "Watch the expiry.", "t": "A long or missing expirationTime lets a captured signature be reused as a session for a long time." }
  ],
  "blocks": [
    {
      "h": "The SIWE message structure",
      "p": [
        "An EIP-4361 message is human-readable text with labelled lines: domain, address, statement, URI, version, chainId, nonce, issuedAt, optionally expirationTime, notBefore, requestId and resources. The backend recomputes and verifies the message against the signature it receives. A correctly designed login checks the domain it expects and rejects mismatches.",
        "When the wallet shows the message, you can read every field. It is one of the few signature prompts that is designed to be verified by a human, so it is worth pausing for a few seconds."
      ],
      "table": {
        "head": ["Field", "What to check", "Red flag"],
        "rows": [
          ["domain", "Matches the site's domain exactly", "A lookalike or a different domain than the URL bar"],
          ["address", "Your address for this login", "An account you did not select"],
          ["chainId", "The network the site uses", "A chain you do not expect"],
          ["nonce", "Fresh random value", "A static or reused nonce"],
          ["issuedAt / expirationTime", "Recent issue time and short expiry", "Far future expiry or missing time window"],
          ["statement / resources", "Plain description of the login", "Unexpected wording about assets or transfers"]
        ]
      }
    },
    {
      "h": "What can go wrong",
      "p": [
        "The classic SIWE phishing problem is a lookalike domain: you are on a fake site whose login message says the real site's domain, you sign it, and the attacker submits the signature to the real site to log in as you. The real site checks its own domain in the message and accepts it. That is why the domain field must match the site you are actually visiting, not the brand name.",
        "A second issue is expiry. If the site sets a long expiration and does not use short-lived sessions, a stolen signature remains valid for a long time. A third is the statement text: the message can say anything, including consent language; read it."
      ],
      "ul": [
        "<b>Type the URL yourself.</b> Do not log in through a link from a DM or an ad.",
        "<b>Compare domain to the address bar.</b> They should match exactly.",
        "<b>Reject a login you did not click.</b> An unexpected SIWE prompt is a phishing attempt.",
        "<b>Check the chain.</b> A login message for a chain you do not use is suspicious."
      ]
    },
    {
      "h": "If you signed a SIWE message on a fake site",
      "p": [
        "If the message's domain was the real service and you signed it on a lookalike, the attacker can log in to the real service as you. Log in to the real service through its official address, review active sessions and sign out all sessions. If the message's address or chain was wrong, the risk may be lower, but check your account activity. A plain SIWE message cannot move funds directly; the risk is session takeover."
      ],
      "note": "A SIWE message never asks you to approve tokens. If the login prompt shows an approval, a permit or a transfer, it is not a login — reject it and check the site."
    }
  ],
  "faq": [
    {
      "q": "Is SIWE safe to sign?",
      "a": "It is a login message and cannot move funds directly. The risk is if the domain in the message does not match the site you are on, in which case the signature can be used to log in on the real service as you."
    },
    {
      "q": "What is EIP-4361?",
      "a": "It is the standard for Sign-In with Ethereum: a text format with fields such as domain, address, chainId, nonce and issuedAt, which a backend verifies against the wallet signature."
    },
    {
      "q": "Should a SIWE message have an expiry?",
      "a": "Yes. An expirationTime limits how long a captured signature could be used. A far-future or missing expiry is a reason to question the site."
    },
    {
      "q": "Does SIWE work on Solana too?",
      "a": "There is an analogous Sign-In with Solana (SIWS) format. The same checklist applies: domain, address, nonce and timestamps should match the site you are on."
    }
  ],
  "links": [
    { "h": "/qa/solana-sign-in-with-solana-siws-domain-mismatch.html", "t": "Sign in with Solana domain mismatch", "d": "Why a SIWS message fails verification or shows the wrong domain." },
    { "h": "/qa/crypto-eip-712-typed-data-domain-mismatch.html", "t": "EIP-712 domain mismatch", "d": "What a typed data domain mismatch means when a signature is rejected." },
    { "h": "/qa/crypto-signing-personal-sign-vs-eth-sign-typed-data.html", "t": "eth_sign vs personal_sign vs typed data", "d": "How the three signing methods differ and what each can authorise." }
  ]
},
{
  "slug": "crypto-signing-hex-data-transaction-decode",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Blind Signing",
  "question": "My wallet shows only 'Hex data' for a transaction — how do I decode it before signing?",
  "shortQ": "Treat the first 4 bytes of the data as a function selector and the rest as ABI-encoded arguments: look up the selector in a database such as 4byte.directory or use the explorer's 'Decode input data' against the contract's verified source, then check the contract address and the decoded function; if the selector is unknown or the decoded call is an approve, setApprovalForAll or a transfer to an unknown address, reject until you understand it",
  "title": "Raw Hex Data in a Wallet Transaction: How to Decode It | AutoCat",
  "desc": "Decode a transaction's hex data by the 4-byte selector and the contract's ABI on an explorer; an unknown selector or an approval call is a reason to reject.",
  "keywords": "wallet hex data transaction, decode transaction data, 4byte selector, decode input data etherscan, metamask hex data, transaction calldata decode",
  "lede": "When a wallet cannot recognise a contract call, it shows the raw data as a hex string. That is not a reason to click confirm. The hex has a structure: the first four bytes identify the function, the rest carry the arguments. With an explorer and a selector database you can decode most transactions in a minute and see whether the call is a swap, an approval or something else.",
  "short": [
    { "b": "The first 4 bytes are the selector.", "t": "The selector is the first four bytes of the keccak-256 hash of the function signature, like approve(address,uint256)." },
    { "b": "Decode against the contract's ABI.", "t": "An explorer with verified source shows the function and arguments when you paste the data into its 'Decode input data' tool." },
    { "b": "Unknown selectors and approvals are warnings.", "t": "If the selector does not resolve, or resolves to approve, setApprovalForAll or a transfer to an unknown address, reject the transaction." }
  ],
  "blocks": [
    {
      "h": "Decoding step by step",
      "p": [
        "Copy the transaction's 'data' field (and the 'to' address). On the chain's explorer open the target contract's 'Read as Proxy' / 'Contract' tab and look for the Decode input data tool; paste the data and the explorer matches the selector against the verified ABI and shows the function name and arguments. If the contract is not verified, use a public selector database such as 4byte.directory by pasting the first four bytes, then decode the arguments manually or with a tool that knows the ABI.",
        "Common selectors have well-known meanings: approve, transfer, transferFrom, setApprovalForAll, saferTransferFrom for NFTs, and router functions such as exactInputSingle or swapExactTokensForTokens. If the selector maps to multiple candidate signatures, verify the contract's source to see which one it actually implements."
      ],
      "table": {
        "head": ["Data part", "How to read it", "What to check"],
        "rows": [
          ["0xa9059cbb", "transfer(address,uint256)", "Recipient and amount"],
          ["0x095ea7b3", "approve(address,uint256)", "Spender address and amount"],
          ["0xa22cb465", "setApprovalForAll(address,bool)", "Operator address; true means full NFT control"],
          ["0x23b872dd", "transferFrom(address,address,uint256)", "From, to and amount"],
          ["unknown selector", "Not in a database", "Do not sign; verify the contract manually or reject"]
        ]
      }
    },
    {
      "h": "Why wallets show hex at all",
      "p": [
        "A wallet decodes data when it knows the contract's ABI from a registry or a verified source. A new contract, a proxy, or a custom function may not be recognised, so the wallet falls back to showing hex. The safest response is to decode it yourself on the explorer and check the effect on your balances in a simulation. If you cannot decode it and the target is not a contract you trust, do not sign.",
        "A hardware wallet may show the same data as a hash or a contract address; that is blind signing. Avoid enabling blind signing on a device until you have decoded and verified the transaction elsewhere."
      ],
      "ul": [
        "<b>Copy the data and the target contract.</b> The explorer decode needs both.",
        "<b>Check the contract is verified.</b> A verified source shows the exact source and function.",
        "<b>Simulate the result.</b> See what leaves and arrives compared to the decoded call.",
        "<b>Reject unknown selectors.</b> An unknown function on an unknown contract is not worth the risk."
      ]
    },
    {
      "h": "If the call is an approval",
      "p": [
        "An approve selector in a transaction that the site described as a swap or claim is a warning sign. Look at its arguments: the spender and the amount. If the spender is the DEX router you are using, it may be part of a multicall; if the spender is an unknown address or the amount is the maximum when you did not expect it, cancel and re-check the site."
      ],
      "note": "Decoding tells you what the contract will be called with. It does not tell you what the contract's code will do with those arguments, so for an unknown contract combine decoding with the contract's verified source or a simulation."
    }
  ],
  "faq": [
    {
      "q": "What do the first four bytes of transaction data mean?",
      "a": "They are the function selector: the first four bytes of the keccak-256 hash of the function signature. A selector database or the contract's ABI maps it to a function name and arguments."
    },
    {
      "q": "How do I decode transaction input data on Etherscan?",
      "a": "Open the target contract on the explorer, find the Decode input data or 'Read as Proxy' / 'Contract' tool and paste the data. The explorer matches the selector to the verified ABI and shows the function and arguments."
    },
    {
      "q": "Why does MetaMask show hex data for a transaction?",
      "a": "The wallet does not recognise the contract or function from its ABI lists, so it displays the raw data. Decode it on the explorer before signing, or simulate it in a wallet that shows decoded calls."
    },
    {
      "q": "Is an approve call always bad?",
      "a": "No. Swaps and other actions need approvals. It is bad when the spender is an address you do not recognise or the amount is larger than the action needs."
    }
  ],
  "links": [
    { "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", "t": "setApprovalForAll NFT drainer", "d": "How a malicious operator approval drains a wallet." },
    { "h": "/qa/crypto-signing-contract-function-selector-check.html", "t": "Decode a function selector", "d": "How to check which contract function a selector invokes." },
    { "h": "/qa/crypto-signing-simulation-balance-diff-read.html", "t": "Read a simulation balance diff", "d": "How to read what leaves, arrives and changes permissions." }
  ]
}
,
{
  "slug": "crypto-signing-contract-function-selector-check",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Calldata",
  "question": "How do I check which function a contract call selector actually invokes?",
  "shortQ": "Take the first four bytes of the calldata as the selector and look it up in a selector database such as 4byte.directory or against the contract's verified source on the explorer; a selector is the first four bytes of keccak-256 of the function signature, and because different signatures can share a selector, confirm the match against the contract's actual source or ABI before trusting the name",
  "title": "Function Selector Decode: What a Contract Call Really Does | AutoCat",
  "desc": "A function selector is the first 4 bytes of the keccak-256 of a function signature; look it up and verify against the contract's verified source because collisions exist.",
  "keywords": "function selector decode, 4byte directory selector, ethereum function selector, approve selector 0x095ea7b3, setapprovalforall selector, decode calldata selector, keccak 4 bytes",
  "lede": "Every EVM contract call starts with four bytes that tell the contract which function to run. The selector is the first four bytes of the keccak-256 hash of the function's signature, such as transfer(address,uint256). Converting those four bytes back to a name is a lookup: the same selector can be produced by more than one signature, so a database hit is a clue, not proof — the contract's verified source settles which function it implements.",
  "short": [
    { "b": "The selector is the first 4 bytes.", "t": "The calldata begins with the 4-byte selector followed by the ABI-encoded arguments for that function." },
    { "b": "Look it up, then verify the contract.", "t": "A selector database gives candidate names. Because different signatures can collide on the same 4 bytes, check the contract's source or ABI to confirm." },
    { "b": "Common selectors to know.", "t": "Approve, transfer, transferFrom and setApprovalForAll have well-known selectors; seeing one in a 'claim' or 'verify' transaction deserves a pause." }
  ],
  "blocks": [
    {
      "h": "Well-known selectors and what they do",
      "p": [
        "Several selectors appear constantly in wallets and tutorials. If the calldata starts with one of these and the site told you it was doing something else, that is your signal to look closer. Arguments follow the selector, ABI-encoded at 32-byte slots for most types.",
        "For a function with a different signature, compute keccak-256 of the canonical signature string (name plus parenthesised types, no spaces) and take the first four bytes. A selector database or the explorer's decode tool does this for you and shows candidate functions."
      ],
      "table": {
        "head": ["Selector", "Function", "What it can do"],
        "rows": [
          ["0xa9059cbb", "transfer(address,uint256)", "Move tokens from your account to an address"],
          ["0x095ea7b3", "approve(address,uint256)", "Set an allowance for a spender"],
          ["0x23b872dd", "transferFrom(address,address,uint256)", "Move tokens from one address to another"],
          ["0xa22cb465", "setApprovalForAll(address,bool)", "Give an operator control over all your NFTs in a collection"],
          ["0xd0e30db0", "deposit()", "Wrap the native token (for example WETH deposit)"],
          ["0xunknown", "Not in the database", "Get the contract's verified source or reject"]
        ]
      }
    },
    {
      "h": "Why collisions matter",
      "p": [
        "A selector is only 32 bits, and there are vastly more possible function signatures than 4 billion, so collisions exist: two different functions can share a selector. A database entry that says 'transfer' might be only one of several candidates. A malicious contract can define a function whose selector matches a familiar one but whose code does something else entirely.",
        "For a verified contract, the explorer's decode against the contract ABI is the reliable view. For an unverified contract, you cannot know which function the selector actually refers to; treat the transaction as unverified and do not sign it on the word of a database lookup alone."
      ],
      "ul": [
        "<b>Check the target contract is verified.</b> Without source, the selector name is a guess.",
        "<b>Read the decoded arguments.</b> For approve, who is the spender and how much?",
        "<b>Compare with the site's claim.</b> A 'claim' that calls setApprovalForAll is not a claim.",
        "<b>Use a simulator for confirmation.</b> Balance changes and warnings make the effect clearer."
      ]
    },
    {
      "h": "When the selector is unknown",
      "p": [
        "A selector that does not appear in public databases may be new, uncommon or deliberately non-standard. If the target contract has verified source, read the function in the code. If not, there is no reliable way to know what it does; the safest response is to reject and use a dApp whose contract code you can read or whose transactions you have simulated on a trusted wallet."
      ],
      "warn": "A selector match in a database is not proof the function is safe. Verify the contract source and decode the arguments before signing an unfamiliar transaction."
    }
  ],
  "faq": [
    {
      "q": "How is an Ethereum function selector calculated?",
      "a": "Take the function signature in canonical form, such as transfer(address,uint256), hash it with keccak-256 and use the first four bytes. Those four bytes are the start of every calldata call to that function."
    },
    {
      "q": "What is 0x095ea7b3?",
      "a": "It is the selector for approve(address,uint256), which sets an ERC-20 token allowance for a spender. The next arguments are the spender address and the amount."
    },
    {
      "q": "Can two different functions have the same selector?",
      "a": "Yes. The selector is only 32 bits, so collisions happen. A database lookup gives candidates; confirm the actual function from the contract's verified source or ABI."
    },
    {
      "q": "What should I do with an unknown selector?",
      "a": "If the contract's source is verified, read the function in the code. If it is not verified and the selector does not resolve, reject the transaction — you cannot know what it will do."
    }
  ],
  "links": [
    { "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", "t": "setApprovalForAll NFT drainer", "d": "How a malicious operator approval drains a wallet." },
    { "h": "/qa/crypto-signing-hex-data-transaction-decode.html", "t": "Decode raw hex transaction data", "d": "How to decode a transaction's hex data before signing." },
    { "h": "/qa/crypto-signing-zero-value-contract-transaction.html", "t": "0-value contract transactions", "d": "Why a 0 ETH call still needs attention before you sign." }
  ]
},
{
  "slug": "crypto-signing-recover-signer-address-ecrecover",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Verification",
  "question": "How do I recover the address from a signature to verify who signed a message?",
  "shortQ": "For an EVM signature, hash the message with the same prefix the signer used — EIP-191 personal_sign or the EIP-712 typed-data hash — then recover the public key from the v, r, s signature values and derive the address; a mismatch means the wrong prefix, the wrong digest or a malformed v (27/28 versus 0/1), and for smart-contract signers use ERC-1271 isValidSignature instead of ecrecover",
  "title": "Recover the Signer Address From a Signature (ecrecover) | AutoCat",
  "desc": "Recover the signer address by hashing the message with the right prefix and running ecrecover on v, r, s; smart-contract signers need ERC-1271 instead.",
  "keywords": "ecrecover signer address, verify message signature ethereum, recover address from signature, ethers verifyMessage, erc1271 smart contract signature, v r s signature, signature verification backend",
  "lede": "A wallet signature over a message can be checked without contacting the wallet: the signature math lets you recover the address that produced it. That is the basis of Sign-In with Ethereum and many login flows. The details — which prefix was used, whether the digest is a raw message or EIP-712 typed data, and whether the signer is a contract — determine whether the recovered address matches the one you expect.",
  "short": [
    { "b": "Recovery needs the exact digest.", "t": "personal_sign prefixes the message with EIP-191; EIP-712 hashes typed data with a domain. Hash the same way the signer did or the recovered address will differ." },
    { "b": "Watch v, r and s.", "t": "The signature is v, r, s. Ethereum uses v 27/28 in personal_sign, while some libraries expect 0/1; a wrong v gives a wrong or invalid recovery." },
    { "b": "Contract signers use ERC-1271.", "t": "A smart-contract wallet has no ECDSA key; verify its signature by calling isValidSignature on the contract." }
  ],
  "blocks": [
    {
      "h": "Verifying an EVM signature",
      "p": [
        "For a personal_sign signature, the digest is keccak-256 of the EIP-191 prefix plus the message length and the message bytes. For EIP-712, the digest is the typed-data hash (domain separator plus the hashed struct). Given the digest and the signature (r, s, v), ecrecover returns a public key, and the last 20 bytes of its keccak-256 hash are the address.",
        "Libraries such as ethers (verifyMessage, verifyTypedData) and viem (verifyMessage) do the whole process. In Solidity, ecrecover takes the digest, v, r and s and returns the address; the caller compares it with the expected owner. A mismatch usually means the prefix or digest is wrong."
      ],
      "table": {
        "head": ["Signature kind", "Digest to verify against", "How to verify"],
        "rows": [
          ["personal_sign message", "keccak256 of EIP-191 prefix + message", "ethers.verifyMessage / viem verifyMessage"],
          ["EIP-712 typed data", "EIP-712 domain + struct hash", "ethers.verifyTypedData / viem verifyTypedData"],
          ["EIP-2612 permit", "EIP-712 hash with permit struct", "Token contract permit / ecrecover"],
          ["Smart-contract signer", "Any digest", "Call isValidSignature under ERC-1271"],
          ["Solana message", "Ed25519 over the raw message", "TweetNaCl / web3.js verify"]
        ]
      }
    },
    {
      "h": "Debugging a mismatch",
      "p": [
        "The most common errors are using the raw message hash instead of the EIP-191 prefixed one, forgetting that ethers accepts different v values, or verifying typed data with the wrong domain separator (chainId or verifyingContract). Check the method the wallet actually used and hash accordingly. For a smart-contract wallet, ecrecover will not return the contract address; use ERC-1271.",
        "For Solana, the signature is Ed25519 over the message bytes and verification uses the Ed25519 verifier with the wallet's public key — there is no ecrecover step. Make sure the backend expects Ed25519 for Solana and secp256k1 for EVM."
      ],
      "ul": [
        "<b>Match the hash.</b> Prefix, typed data and domain must match what the signer signed.",
        "<b>Normalise v.</b> 27/28 versus 0/1 is a common integration bug.",
        "<b>Then compare the address.</b> Recovery alone is not verification.",
        "<b>Use ERC-1271 for contract wallets.</b> Smart accounts cannot sign with an ECDSA key."
      ]
    },
    {
      "h": "Why verification matters for a login",
      "p": [
        "When a backend verifies a signature to log you in, it should check the recovered address matches the claimed account, check any nonce and expiry in the message, and reject replayed signatures. A login that accepts any address without verification is broken; a login that checks only the message text and not the signer is worse. If you are auditing a dApp, test with a modified signature and a changed message to confirm it rejects."
      ],
      "note": "Recovering the address does not prove the signer intended a specific action unless the message text itself describes it and the nonce prevents reuse. Read what you sign."
    }
  ],
  "faq": [
    {
      "q": "How do I recover the wallet address from a signature?",
      "a": "Hash the message exactly as the signer did (EIP-191 prefix for personal_sign, EIP-712 for typed data), then run ecrecover with the v, r and s values. The resulting address is the signer, if the signature is valid."
    },
    {
      "q": "Why does ecrecover return the wrong address?",
      "a": "Usually the wrong digest: a missing EIP-191 prefix, a different EIP-712 domain or chainId, or the wrong v value (0/1 versus 27/28). Match the hashing method to the one the wallet used."
    },
    {
      "q": "How do I verify a smart contract wallet signature?",
      "a": "Call isValidSignature(bytes32 hash, bytes signature) on the contract under ERC-1271. A smart account has no ECDSA key, so ecrecover cannot recover it."
    },
    {
      "q": "Does ecrecover work for Solana?",
      "a": "No. Solana uses Ed25519 keys and signatures. Verify with an Ed25519 library against the wallet's public key."
    }
  ],
  "links": [
    { "h": "/qa/crypto-eip-712-typed-data-domain-mismatch.html", "t": "EIP-712 domain mismatch", "d": "What a typed data domain mismatch means when a signature is rejected." },
    { "h": "/qa/crypto-signing-personal-sign-vs-eth-sign-typed-data.html", "t": "eth_sign vs personal_sign vs typed data", "d": "How the three signing methods differ and what each can authorise." },
    { "h": "/qa/crypto-signing-offchain-message-cannot-move-funds.html", "t": "Can a signed message move funds?", "d": "What a plain message signature can and cannot authorise." }
  ]
},
{
  "slug": "crypto-signing-hardware-wallet-unreadable-sign-message",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Hardware",
  "question": "Why does a hardware wallet show 'Sign message' with no readable text?",
  "shortQ": "Many hardware wallets sign plain messages as a hash or a generic prompt because the device cannot display arbitrary text, so a malicious site could ask you to sign a message that reads 'unlock' in the browser while the device shows only a hash; for readable signing use EIP-712 typed data where the wallet can decode the fields, and never approve a blind message signature whose content you have not read on a trusted screen",
  "title": "Hardware Wallet Shows an Unreadable Sign Message: Why | AutoCat",
  "desc": "A hardware wallet often cannot show arbitrary message text and signs only a hash; use readable typed data and never sign blind messages without checking content.",
  "keywords": "ledger sign message hash, trezor sign message unreadable, hardware wallet message signing blind, ledger personal sign, hardware wallet eip712 typed data display, sign message hardware wallet",
  "lede": "Hardware wallets are good at showing a transaction's recipient and amount. A plain message signature request is harder: the message can be any bytes, and the device's screen is small. Many hardware wallets therefore show a generic 'Sign message' prompt or a hash. That is fine when you know the message, and dangerous when the computer is the only place showing the text.",
  "short": [
    { "b": "The device may show only a hash.", "t": "The hardware wallet signs the digest of the message; if it cannot render the text, it shows a hash or a generic sign prompt." },
    { "b": "Read the message on a trusted screen.", "t": "If the only readable copy is on a possibly compromised computer, you cannot trust that it matches what the device is signing." },
    { "b": "Typed data is more readable.", "t": "EIP-712 lets a wallet decode fields such as spender, amount and domain; support on hardware wallets is improving but still partial." }
  ],
  "blocks": [
    {
      "h": "What the hardware wallet can display",
      "p": [
        "For a transaction, the hardware wallet shows the destination and value and, with clear signing, decoded contract fields. For a plain message, the device has no standard structure to render: some models show a prefix like 'Sign message' with the hash, some show the first bytes, and some cannot show the message at all. The computer's wallet interface usually shows the text, but that is the machine you are protecting against.",
        "For typed data, newer firmware on some devices can show the domain and fields if the wallet supports clear signing for EIP-712. Coverage varies widely, and many message signatures still appear as a hash on the device."
      ],
      "table": {
        "head": ["Request", "What the device shows", "How to verify"],
        "rows": [
          ["Transaction", "Recipient and amount, plus decoded contract data when supported", "Check on the device screen"],
          ["personal_sign message", "Often a hash or a generic prompt", "Read on a trusted device; compare the hash with the wallet's preview"],
          ["EIP-712 typed data", "Hash; fields on newer firmware if supported", "Read the fields in the wallet and domain; compare hash"],
          ["Sign Message (Solana)", "Message bytes or hash depending on app and device", "Read on a trusted screen"]
        ]
      }
    },
    {
      "h": "How to stay safe with message signing",
      "p": [
        "Only sign a message if you initiated the action on a site you trust and the message text you read makes sense. When the device shows a hash, compare it with the hash shown by your wallet's advanced details if available. Never sign a message on a site whose domain you have not checked, and never sign a message that arrived unexpectedly.",
        "For text you know, such as a login message, the risk is low if the domain is correct. For typed data, read the fields in the wallet — a permit is a message signature that can move funds."
      ],
      "ul": [
        "<b>Read the message before connecting the device.</b> The device may not repeat it.",
        "<b>Prefer typed data when signing structured information.</b> Fields are easier to verify.",
        "<b>Do not sign blind messages.</b> If you cannot see or understand the content, reject.",
        "<b>Compare hashes if your wallet shows them.</b> The wallet's advanced view and the device hash should match."
      ]
    },
    {
      "h": "Why a malicious site likes blind message signing",
      "p": [
        "A drainer can show you an innocent message on its page and send a different payload to the wallet; if the device shows only a hash, the user has no second view to catch the swap. For a permit, the attacker does not need a transaction prompt at all; a signature that signs a hidden permit is enough for the attacker to take the tokens later."
      ],
      "warn": "If a site tells you to 'sign a message to verify' and your hardware wallet cannot show what it is signing, stop. For a simple login use a text message or SIWE you can read; never approve an unreadable typed-data signature."
    }
  ],
  "faq": [
    {
      "q": "Why does my Ledger show a hash when I sign a message?",
      "a": "The Ledger signs the message digest and cannot always display arbitrary text. It shows a prompt or a hash; the readable message is in the computer's wallet interface, which is not fully trustworthy."
    },
    {
      "q": "Is signing a message with a hardware wallet safe?",
      "a": "The key stays on the device, which is good, but if the device cannot show the message you cannot verify what you sign on the trusted screen. Only sign messages you initiated and can read, and avoid blind typed-data signatures."
    },
    {
      "q": "Can a hardware wallet show EIP-712 typed data fields?",
      "a": "Some newer firmware and models support clear signing for typed data and show the domain and fields. Support varies and is incomplete, so do not rely on it for every message."
    },
    {
      "q": "Why does a site ask me to sign a message instead of a transaction?",
      "a": "For login or to prove ownership of the address without paying gas. Legitimate sites use plain text or SIWE. A site asking for a typed-data signature that looks like a permit is asking for permission to move funds, not a login."
    }
  ],
  "links": [
    { "h": "/qa/crypto-eip-712-typed-data-domain-mismatch.html", "t": "EIP-712 domain mismatch", "d": "What a typed data domain mismatch means when a signature is rejected." },
    { "h": "/qa/crypto-hardware-clear-signing-ledger-screen-decode.html", "t": "Clear signing on hardware wallets", "d": "How a device decodes contract details instead of showing raw data." },
    { "h": "/qa/crypto-signing-personal-sign-vs-eth-sign-typed-data.html", "t": "eth_sign vs personal_sign vs typed data", "d": "How the three signing methods differ and what each can authorise." }
  ]
},
{
  "slug": "crypto-signing-after-drain-leftover-approvals",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Recovery",
  "question": "A wallet was drained — why do leftover token approvals still matter afterward?",
  "shortQ": "When a wallet is drained, the attacker often gets in through approvals or permits that remain valid after the first transfer: if any funds arrive at that address later — an airdrop, a refund, a transfer from an exchange — the same spender can take them immediately; revoke every approval to unknown spenders on every chain and stop using the drained address for anything you want to keep",
  "title": "After a Wallet Drain: Why Old Approvals Still Matter | AutoCat",
  "desc": "A drained wallet's approvals and permits often stay valid; revoke them on every chain and abandon the address so new funds are not swept too.",
  "keywords": "wallet drained leftover approvals, revoke after drain, old approvals stay valid, wallet compromised clean up, drainer allowance, move funds new wallet after drain",
  "lede": "After a wallet drain, the first instinct is to move what is left and stop worrying about the old address. But the drainer was probably an approval or a permit, not a key theft. The permission that let the attacker move the tokens is still written on chain until it is revoked or spent. Any new balance that lands in the old address is at the same risk.",
  "short": [
    { "b": "The approval outlives the first drain.", "t": "An ERC-20 allowance or Solana delegate stays active until revoked or fully spent; the attacker can use it again later." },
    { "b": "New deposits get swept instantly.", "t": "Bots watch drained addresses; an airdrop, refund or exchange withdrawal that arrives can be taken in the same block or the next." },
    { "b": "Abandon and revoke.", "t": "Stop using the drained address, revoke every unknown approval on every chain, and use a new wallet with a fresh seed for anything you want to keep." }
  ],
  "blocks": [
    {
      "h": "What the attacker may still hold",
      "p": [
        "If the drain used an unlimited ERC-20 approval, the spender still has permission up to the max allowance for that token. If it used a Permit2 allowance, the permit's expiration may still be in the future. If it used a Solana Approve, the token account delegate may still be set. If it used setApprovalForAll, the operator can still transfer NFTs. Some drains also add a malicious module, guard or session to a smart account and change its owner if the key was compromised.",
        "A key compromise is worse: if the attacker has the seed or private key, no revoke helps. You must move remaining funds to a fresh wallet with a new seed and never use the old address again."
      ],
      "table": {
        "head": ["What the drainer used", "Still valid after drain?", "What to do"],
        "rows": [
          ["ERC-20 unlimited approval", "Yes, until revoked", "Revoke the spender on that chain"],
          ["Permit2 allowance or signature", "Until expiration or nonce used", "Revoke Permit2 allowance; use up or ignore expired permits"],
          ["setApprovalForAll NFT", "Yes, until revoked", "Revoke the operator approval"],
          ["Solana token delegate", "Yes, until revoked", "Approve 0 / spl-token revoke on the token account"],
          ["Seed phrase or private key stolen", "Permanent control", "Abandon the address; new wallet with a new seed"]
        ]
      }
    },
    {
      "h": "A clean-up order",
      "p": [
        "First, move any remaining assets you can still move to a new address from a device you trust. Second, revoke approvals from the old address on every chain where it transacted, starting with unknown spenders. Third, disconnect dApps and revoke session keys if it was a smart account. If the smart account was modified (new owners or modules), stop using it entirely.",
        "Do not send new funds to the old address to 'test' it or to pay for revoke gas beyond the minimum. Gas for the revoke transactions has to come from somewhere, but the smallest amount needed is enough. After you stop using the address, treat anything that arrives there as lost."
      ],
      "ul": [
        "<b>Revoke on every chain.</b> Approvals are per chain and per token.",
        "<b>Treat the old address as burnt.</b> Do not receive future payments there.",
        "<b>Use a fresh seed.</b> A new address derived from the same seed is still exposed if the seed leaked.",
        "<b>Watch for dust.</b> New tokens arriving at the old address can be bait. Do not interact with them."
      ]
    },
    {
      "h": "If you are not sure whether your key was exposed",
      "p": [
        "Assume it was if you typed the seed phrase on a site, approved a blind signing prompt, or ran a .exe or extension from an unknown source. In that case a revoke only buys time: the attacker has the key and will watch the address. Move everything to a new wallet generated on a clean device and stop using the old seed."
      ],
      "warn": "Scammers monitor drained addresses and open fake 'recovery' chats. No service can recover drained funds or 'unlock' the address — offers to do so for a fee are a second scam."
    }
  ],
  "faq": [
    {
      "q": "Are my token approvals still active after a drain?",
      "a": "Often yes. If the drain used an allowance or a Permit2 permit, that permission remains on chain until revoked or spent. New tokens sent to the address can be moved by the same spender."
    },
    {
      "q": "Should I keep using a drained wallet?",
      "a": "No. Treat the address as compromised and stop receiving funds there. Revoke approvals from it and move your activity to a new wallet, ideally with a fresh seed phrase."
    },
    {
      "q": "Do I need to revoke approvals on every chain?",
      "a": "Yes, if the address was used on several EVM chains. Each chain's approvals are separate, and a review on Ethereum does not clear Base or BNB Chain."
    },
    {
      "q": "Can someone recover my drained crypto for a fee?",
      "a": "No. Blockchain transfers are final and no legitimate service can reverse them. Anyone offering paid recovery after a drain is almost certainly running a second scam."
    }
  ],
  "links": [
    { "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html", "t": "Revoke unlimited token approvals", "d": "Should you revoke unlimited approvals, and how to do it." },
    { "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", "t": "setApprovalForAll NFT drainer", "d": "How a malicious operator approval drains a wallet." },
    { "h": "/qa/crypto-wallet-approvals-across-multiple-chains.html", "t": "Approvals across EVM chains", "d": "How to find and revoke approvals separately on each network." }
  ]
},
{
  "slug": "crypto-signing-drainer-signature-request-fake-reward",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Phishing",
  "question": "A dApp asks me to sign a message with a 'reward' attached — how do I tell if it is a drainer?",
  "shortQ": "A legitimate reward or airdrop claim asks for a transaction that sends you tokens; a drainer asks you to sign typed data, a Permit, a Permit2 allowance or an approve to a spender you do not know, and the 'reward' is only text on the site; reject any claim that needs an approval or signature for an unknown contract, and check whether the site's domain and the signature's verifyingContract match the real project",
  "title": "Drainer Signature Requests: How to Spot a Fake Reward Sign | AutoCat",
  "desc": "A real claim sends you tokens; a drainer reward asks for a signature or approval to an unknown spender — check the domain and the request type.",
  "keywords": "fake reward signature drainer, claim airdrop sign message scam, permit signature reward, dapp reward signature, token claim approval scam, drainer site claim reward",
  "lede": "Airdrop and reward claims are a favourite lure because they promise free money and ask for action. On a real protocol, a claim is a transaction that delivers tokens or NFTs to your address. On a drainer site, the 'claim' is a signature request: typed data, a permit or an approval that gives the attacker's contract permission to take what you already hold.",
  "short": [
    { "b": "Real claims send, drainers take.", "t": "A legitimate claim transaction moves tokens to you. If the wallet prompt is an approval or a typed-data signature for an unknown spender, it is not a claim." },
    { "b": "Check what the signature grants.", "t": "Look for spender, amount, value, deadline and the verifying contract. An unknown spender with an unlimited amount is a drain." },
    { "b": "Match the domain to the real project.", "t": "Phishing sites copy the brand; the URL and the signature's domain must match the project's official site." }
  ],
  "blocks": [
    {
      "h": "The shape of a real claim versus a drain",
      "p": [
        "A real airdrop claim usually calls a distributor contract to record that you claimed and send the tokens to your address. The wallet prompt shows a contract interaction with a small gas cost and, in simulation, tokens arriving to you. Nothing is approved for a spender unless the claim requires a specific permission you can see.",
        "A drainer site shows a 'Claim reward' button and then asks you to sign typed data or a permit with a spender address that is the attacker's contract. The wallet may warn about a signature request. When the signature is submitted, the attacker can move your tokens from the same wallet. There is no reward; the tokens leave."
      ],
      "table": {
        "head": ["Wallet prompt", "Real claim?", "What to do"],
        "rows": [
          ["Transaction: tokens arriving in simulation", "Usually", "Check the contract is the project's official distributor"],
          ["Typed data / permit with spender you do not know", "No", "Reject"],
          ["Approve to an unknown contract", "No", "Reject"],
          ["setApprovalForAll for an NFT collection", "No", "Reject unless you are listing on a known marketplace"],
          ["Sign message to 'verify' before claim", "Suspicious", "A plain login message is not a claim; check why it is needed"]
        ]
      }
    },
    {
      "h": "Checking the site and the contract",
      "p": [
        "Type the project's official URL instead of clicking a link from a DM, a Discord announcement or a search ad. Check the domain character by character: scam sites add a hyphen, swap a letter or use a different top-level domain. If the site asks you to connect and the wallet shows a verifyingContract you do not recognise as the project's official contract, stop.",
        "If you are not sure what the project's contract is, look at the project's official documentation or its verified social account. Do not use the site's own help text as your only source — the site could be fake."
      ],
      "ul": [
        "<b>Read the prompt type.</b> Transaction vs personal_sign vs typed data vs permit — each matters.",
        "<b>Unknown spender is a no.</b> An approval or permit to an address not tied to the project is a drain.",
        "<b>Check the URL.</b> Search ads and chat links are common phishing delivery.",
        "<b>Use a separate low-balance wallet for claims.</b> Keep savings in a hardware wallet not connected to unknown sites."
      ]
    },
    {
      "h": "If you already signed a 'reward' request",
      "p": [
        "Revoke the approval or permit2 allowance immediately and check whether tokens moved. If they did, move what is left to a fresh wallet and abandon the old address. If you signed a plain login message with the real project's domain on a fake site, log in to the real project and end all sessions, because the attacker may use the signature to log in as you."
      ],
      "warn": "No legitimate airdrop requires you to sign a permit or approve a spender to receive tokens. 'Pay gas to receive' or 'approve to verify' is the consistent signature of a drainer."
    }
  ],
  "faq": [
    {
      "q": "Can claiming an airdrop drain my wallet?",
      "a": "A legitimate claim does not. A malicious claim site asks you to sign a permit or approve a spender, which gives the attacker access to your tokens. Check the wallet prompt: a claim should send tokens to you, not grant permission to a spender."
    },
    {
      "q": "What does 'approve to verify you are eligible' mean?",
      "a": "It is almost always a lie. Eligibility does not need a token approval. An approve request on an airdrop site is a drainer pattern."
    },
    {
      "q": "I signed a typed-data request on an airdrop site — what now?",
      "a": "Revoke any allowance or Permit2 approval to that spender right away, check your token transfers, and move remaining assets to a new wallet if anything moved."
    },
    {
      "q": "How do I tell a real airdrop site from a fake?",
      "a": "Go to the official project site typed yourself and look for an announcement there. Check the domain carefully, and check the verifyingContract in the wallet prompt against the project's published contracts."
    }
  ],
  "links": [
    { "h": "/qa/crypto-telegram-fake-safeguard-bot-scam.html", "t": "Telegram fake safeguard bot", "d": "Is a Telegram security bot asking to verify your wallet a scam?" },
    { "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", "t": "setApprovalForAll NFT drainer", "d": "How a malicious operator approval drains a wallet." },
    { "h": "/qa/crypto-signing-permit2-what-it-allows.html", "t": "What a Permit2 signature allows", "d": "How Permit2 turns an off-chain signature into a token permission." }
  ]
},
{
  "slug": "crypto-signing-zero-value-contract-transaction",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Calldata",
  "question": "Why does a transaction with 0 ETH value still need attention before I sign?",
  "shortQ": "Because the value field is not the effect: a 0 ETH transaction still runs calldata that can call approve, setApprovalForAll, permit or a contract that moves your tokens later, and the gas fee is still paid; read the target contract and the decoded call and check the simulation's balance changes rather than glancing at the value",
  "title": "0-Value Contract Transactions: Why They Still Matter | AutoCat",
  "desc": "A 0 ETH value transaction can still approve tokens or change permissions through its calldata; read the decoded call and the simulation, not just the value.",
  "keywords": "0 eth transaction danger, zero value transaction approve, metamask 0 value contract interaction, 0 value transaction scam, why 0 eth transaction, contract call no value",
  "lede": "A wallet's transaction card puts the value in large type: 0 ETH looks harmless next to 2 ETH. But for a contract call, the value field is only the amount of native ETH being sent along. The actual action is in the calldata: the function and its arguments. Approvals, NFT operator permissions, permits and proxy calls are all routinely sent with 0 ETH.",
  "short": [
    { "b": "The value is not the action.", "t": "0 ETH can still run contract code that approves a spender, transfers tokens or changes permissions." },
    { "b": "Read the target and the decoded function.", "t": "The contract address and function selector tell you what will run; the value field tells you only how much ETH is attached." },
    { "b": "Gas is real money.", "t": "Even a 0-value transaction pays gas, and a malicious contract can use the call to set up a later transfer." }
  ],
  "blocks": [
    {
      "h": "What a 0-value call can do",
      "p": [
        "In an EVM transaction the 'value' field transfers native currency from sender to the target. Everything else happens because the target contract executes its code with the data you sent. An approval, an NFT operator approval, a token transfer via transferFrom and a governance vote all send 0 value. The gas fee is paid by you, and if the call sets an allowance, the spender can use it later without another prompt.",
        "The same is true on Solana: a 0 SOL instruction can approve a token delegate or change an account authority. The value field of the instruction is not the whole story."
      ],
      "table": {
        "head": ["Transaction shows", "Value", "Real effect"],
        "rows": [
          ["Approve spender", "0 ETH", "Spender can move your tokens up to the amount"],
          ["setApprovalForAll", "0 ETH", "Operator can transfer all NFTs in the collection"],
          ["Permit transfer", "0 ETH", "Token allowance granted from a signature"],
          ["Contract call unknown", "0 ETH", "Whatever the contract code does — check the source"],
          ["Plain ETH transfer", "> 0 ETH", "Moves ETH to the recipient"]
        ]
      }
    },
    {
      "h": "How to check a 0-value transaction",
      "p": [
        "Look at the 'to' address: is it a contract you recognise? Decode the calldata and read the function: approve, setApprovalForAll and unknown selectors deserve scrutiny. Check the simulation: even with 0 value, it should show any token or permission change. If the wallet only shows 'contract interaction' with no decoded details, do not sign until you decode it on an explorer or simulate it in a wallet that displays the call.",
        "A transaction that arrives from a site after you clicked 'verify' or 'claim' and has 0 value but calls approve is the classic drainer shape. Reject it."
      ],
      "ul": [
        "<b>Check the selector.</b> Known approval selectors with 0 value are a red flag unless you initiated an approval.",
        "<b>Check the simulation.</b> It may show a token allowance or balance change even when the value is 0.",
        "<b>Check the target.</b> A brand-new contract asking for an approval is not a reliable counterparty.",
        "<b>Do not trust '0 ETH' as harmless.</b> It is a display choice; the calldata is the transaction."
      ]
    },
    {
      "h": "What is a safe 0-value transaction",
      "p": [
        "Plenty of legitimate actions send 0 native currency: swapping tokens through a router, claiming an airdrop that sends tokens to you, voting on a governance proposal, interacting with a lending protocol. The difference is that the decoded call is what you intended and the simulation shows the expected result. A 0-value call is not bad by itself; it just tells you nothing about what it does."
      ],
      "note": "A hardware wallet screen may show only the contract address and data if it cannot decode it. With blind signing off, it will refuse a call it cannot display — that is a feature for 0-value calls."
    }
  ],
  "faq": [
    {
      "q": "Is a 0 ETH transaction safe?",
      "a": "Not by itself. A 0 ETH value only means no native currency is attached; the calldata can still approve a spender or run contract code that moves tokens. Read the decoded call and the simulation."
    },
    {
      "q": "Why did a scam site ask me to send a 0 value transaction?",
      "a": "Because the value field looks harmless. The actual drain is an approve or setApprovalForAll in the calldata, giving the site's contract permission to move your tokens or NFTs later."
    },
    {
      "q": "Can a 0-value transaction cost me money?",
      "a": "Yes: it always costs gas, and if it sets an allowance, the spender can take your tokens up to that allowance later without another prompt."
    },
    {
      "q": "How do I see what a 0-value contract call does?",
      "a": "Decode the calldata on an explorer against the contract's verified source and check the simulation's balance and approval changes in a wallet that shows them."
    }
  ],
  "links": [
    { "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", "t": "setApprovalForAll NFT drainer", "d": "How a malicious operator approval drains a wallet." },
    { "h": "/qa/crypto-hardware-wallet-contract-call-zero-value-unknown.html", "t": "0-value call to an unknown contract", "d": "Why a hardware wallet shows a contract call with 0 value and no name." },
    { "h": "/qa/crypto-signing-simulation-balance-diff-read.html", "t": "Read a simulation balance diff", "d": "How to read what leaves, arrives and changes permissions." }
  ]
},
{
  "slug": "crypto-signing-eip2612-permit-vs-approve-flow",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Permits",
  "question": "What is the difference between an EIP-2612 permit and a normal approve transaction?",
  "shortQ": "An approve is a transaction you send and pay gas for that writes an allowance into the token contract; an EIP-2612 permit is an off-chain signature containing owner, spender, value, nonce and deadline that a relayer — often the DEX — submits to the token contract and pays gas for, setting the same allowance; the permit is cheaper for you and faster, but it is still a permission, so read the spender, value and deadline before signing",
  "title": "EIP-2612 Permit vs Normal Approve Transaction | AutoCat",
  "desc": "Approve writes an allowance with a gas-paying transaction; an EIP-2612 permit sets the same allowance from an off-chain signature a relayer submits.",
  "keywords": "eip 2612 permit vs approve, permit signature allowance, token permit deadline nonce, permit off chain approval, erc20 permit gas, permit spender value",
  "lede": "A normal ERC-20 approval is a transaction: you call approve(spender, amount), pay gas and wait for it to confirm. EIP-2612 adds a permit function to tokens that support it, so the allowance can be set from an off-chain signature that a relayer submits and pays gas for. The result is the same allowance, but the user experience and the risk profile differ.",
  "short": [
    { "b": "Approve is an on-chain transaction.", "t": "You send approve(spender, amount), pay gas and the token writes the allowance. You can see it in your transaction history." },
    { "b": "Permit is an off-chain signature.", "t": "You sign owner, spender, value, nonce and deadline; a relayer submits permit() and pays the gas, and the token sets the same allowance." },
    { "b": "Both are permissions.", "t": "The permit saves a transaction, not the risk: check the spender, value and deadline as carefully as you would an approve." }
  ],
  "blocks": [
    {
      "h": "How each flow works",
      "p": [
        "With approve, the wallet sends a transaction to the token contract. The spender can then call transferFrom up to the allowance. The transaction costs gas, usually needs a confirmation, and leaves a visible record in your wallet's activity.",
        "With permit, the token contract exposes a permit(owner, spender, value, deadline, v, r, s) function. The user signs the EIP-712 structured data off-chain; the DEX or a relayer submits it in the same transaction as the swap or separately, and the token contract verifies the signature, checks the deadline and nonce, and sets the allowance. No gas is paid by the signer for the permit itself."
      ],
      "table": {
        "head": ["Step", "Approve transaction", "EIP-2612 permit"],
        "rows": [
          ["What you do", "Send approve() transaction", "Sign EIP-712 typed data"],
          ["Who pays gas", "You", "Relayer / DEX"],
          ["What is recorded", "Allowance in the token contract", "Allowance in the token contract (after relayer submits)"],
          ["Expiry", "None unless you change it", "deadline in the signature"],
          ["Replay protection", "Not applicable", "nonce + deadline + chainId in domain"]
        ]
      }
    },
    {
      "h": "Reading a permit request",
      "p": [
        "The wallet should display the permit as typed data: owner (your address), spender, value, nonce and deadline, plus the domain with the token's name, version, chain ID and contract address. Check the spender is the DEX router you are using, the value is the amount you mean to approve, and the deadline is soon. A token that supports permit but a wallet that shows only a hash is a bad combination — try a wallet that decodes EIP-712.",
        "A permit is often combined with a swap in one transaction so the user signs once and the DEX handles the rest. That is convenient; it also means the signature alone can be used by the relayer before the swap, so the spender field is what matters."
      ],
      "ul": [
        "<b>Check spender.</b> The relayer is not the spender; the router contract is.",
        "<b>Check the value.</b> Prefer an exact amount over max uint.",
        "<b>Check the deadline.</b> A long deadline keeps the permission open longer.",
        "<b>Check the domain.</b> verifyingContract must be the token contract you are approving."
      ]
    },
    {
      "h": "If the permit fails",
      "p": [
        "A permit fails if the deadline has passed, the nonce is wrong, the signature is malformed, or the token does not implement EIP-2612. Check the token's support and the wallet's typed-data implementation; re-sign with a fresh nonce and deadline. If the permit was already submitted and expired, it cannot be reused; sign a new one."
      ],
      "note": "Permits and approvals grant the same allowance. A permit just moves the gas to a relayer and adds a deadline; it does not make the permission less real."
    }
  ],
  "faq": [
    {
      "q": "Does a permit cost gas?",
      "a": "Signing the permit is off-chain and free. The relayer or DEX that submits the permit pays the gas. The allowance is only written on chain when the relayer submits the transaction."
    },
    {
      "q": "Is a permit safer than an approve transaction?",
      "a": "It adds a deadline and can be cheaper, but the permission is the same. You must still check the spender and the amount in the typed data. A wallet that displays only a hash for typed data is less safe."
    },
    {
      "q": "What is the deadline in a permit?",
      "a": "A timestamp after which the signature is no longer valid. It limits how long the spender has to use the permit. A far-future deadline makes the permission last longer."
    },
    {
      "q": "Why does my permit fail with an invalid signature?",
      "a": "The hash or domain does not match what the token contract expects: wrong chain ID, wrong verifyingContract, wrong nonce, or a wallet that signed a different structure. Re-sign with the correct version and nonce."
    }
  ],
  "links": [
    { "h": "/qa/crypto-eip-2612-permit-deadline-expired.html", "t": "EIP-2612 permit deadline expired", "d": "Why a permit signature fails with expired deadline or invalid signature." },
    { "h": "/qa/crypto-signing-permit2-what-it-allows.html", "t": "What a Permit2 signature allows", "d": "How Permit2 turns an off-chain signature into a token permission." },
    { "h": "/qa/crypto-signing-permit-replay-cross-chain-domain.html", "t": "Permit replay across chains", "d": "Why the domain and nonce stop a permit from being replayed." }
  ]
},
{
  "slug": "crypto-signing-solana-durable-nonce-presigned-risk",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Solana",
  "question": "Can a pre-signed Solana transaction with a durable nonce be broadcast later without me?",
  "shortQ": "Yes. A durable nonce makes a transaction's signature valid until the nonce account advances, so a transaction you sign with a durable nonce can be held and broadcast later by anyone who has it — that is how offline signing and some escrow flows work, and also why you should only sign a durable-nonce transaction whose full content you understand and keep the nonce account's authority key private; advancing the nonce invalidates any unused pre-signed transaction",
  "title": "Pre-Signed Solana Transactions With Durable Nonces: Risk | AutoCat",
  "desc": "A durable-nonce signature stays valid until the nonce advances, so a pre-signed Solana transaction can be broadcast later; only sign what you fully understand.",
  "keywords": "solana durable nonce risk, presigned transaction solana, durable nonce broadcast later, solana offline transaction, advance nonce account, durable nonce replay",
  "lede": "A regular Solana transaction includes a recent blockhash and dies after a minute or two if it is not confirmed. A durable nonce replaces the blockhash with a value stored in a nonce account, so the transaction remains valid until the nonce advances. That makes offline signing possible, and it also means a signed transaction can be kept and sent when the signer is no longer watching.",
  "short": [
    { "b": "Durable nonce signatures do not expire quickly.", "t": "The transaction is valid until the nonce account's value changes; it stays usable across blocks and days." },
    { "b": "Anyone holding the signed transaction can broadcast it.", "t": "The signature is already valid; whoever has the bytes can send it to the network at any time until the nonce advances." },
    { "b": "Advancing the nonce cancels unused signatures.", "t": "Using the nonce account in another transaction changes the nonce value, making any pre-signed transaction that references the old value invalid." }
  ],
  "blocks": [
    {
      "h": "How a durable nonce works",
      "p": [
        "A nonce account stores an authority and a nonce value. A transaction built with a durable nonce includes an AdvanceNonceAccount instruction as its first instruction, referencing the nonce account and its authority. The blockhash is replaced by the nonce value. The network accepts the transaction as long as the nonce value still matches the account; when the transaction executes, the nonce advances and the same signed transaction cannot be used again.",
        "Because validity does not depend on a recent blockhash, a signer can sign the transaction offline and give it to someone else to broadcast later — an escrow, a multisig offline signer or a scheduled service. The trade-off is that the signed transaction is a bearer instrument until the nonce is advanced."
      ],
      "table": {
        "head": ["Transaction type", "How long valid", "Who can broadcast"],
        "rows": [
          ["Regular (recent blockhash)", "Until the blockhash expires, roughly a minute or two", "Anyone with the signed transaction, but very briefly"],
          ["Durable nonce", "Until the nonce advances", "Anyone with the signed transaction, any time"],
          ["Nonce advanced by another transaction", "Invalid", "Nobody — the old signature no longer matches the nonce"]
        ]
      }
    },
    {
      "h": "Using it safely",
      "p": [
        "Only sign a durable-nonce transaction when you understand exactly what it does and who will hold it. If you use an offline signer or a service, make sure the destination and amount are what you agreed and the transaction has no extra instructions. Do not sign a blank or open-ended durable-nonce transaction for a stranger.",
        "Keep the nonce account's authority key secure. Whoever controls the authority can advance the nonce (cancelling unused transactions) or authorize a new nonce. If a pre-signed transaction is not used as planned, have the authority advance the nonce to invalidate it."
      ],
      "ul": [
        "<b>Read the full transaction.</b> Durable nonce transactions are often used for multisig and escrow; check every instruction.",
        "<b>Know who holds the signed bytes.</b> Anyone holding them can broadcast.",
        "<b>Invalidate with the nonce.</b> Advance the nonce to cancel a deal you no longer want.",
        "<b>Do not pre-sign general authorisations.</b> A signed transaction is not revocable once broadcast."
      ]
    },
    {
      "h": "If a pre-signed transaction was misused",
      "p": [
        "Once a durable-nonce transaction is broadcast, it executes like any other transaction; the signature was valid. If you signed one and the counterparty broadcast it unexpectedly, check the transaction on Solscan and see what instructions it contained. If the authority key is still yours, advance the nonce to prevent any other pre-signed transactions from being used, and stop giving pre-signed durable nonce transactions to untrusted parties."
      ],
      "warn": "A site offering guaranteed execution or 'scheduled' Solana transactions may ask you to pre-sign a durable nonce transaction. That is a standing authorisation until the nonce advances; treat it like a signed cheque."
    }
  ],
  "faq": [
    {
      "q": "How long is a durable nonce transaction valid?",
      "a": "Until the nonce value in the nonce account advances. It does not expire with a blockhash, so it can be broadcast days or weeks later if the nonce is unchanged."
    },
    {
      "q": "Can I cancel a pre-signed Solana transaction?",
      "a": "Yes, by advancing the nonce with the nonce authority key. That changes the value the transaction expects, so the pre-signed transaction becomes invalid."
    },
    {
      "q": "Is a durable nonce dangerous?",
      "a": "It is a normal feature for offline signing and scheduled transactions. The danger is signing one for someone you do not trust or without reading the full transaction, because they can hold and broadcast it later."
    },
    {
      "q": "Why does my durable nonce transaction fail with nonce already used?",
      "a": "The nonce value no longer matches the account: it was advanced by an earlier transaction or the transaction was already executed. Build a new transaction with the current nonce value."
    }
  ],
  "links": [
    { "h": "/qa/solana-durable-nonce-already-used.html", "t": "Durable nonce already used", "d": "Why a durable nonce transaction fails with nonce already used." },
    { "h": "/qa/solana-durable-nonce-first-instruction.html", "t": "AdvanceNonceAccount first instruction", "d": "Why AdvanceNonceAccount must be the first instruction." },
    { "h": "/qa/crypto-signing-solana-sign-message-vs-transaction.html", "t": "Solana Sign Message vs transaction", "d": "How an off-chain message signature differs from a transaction." }
  ]
},
{
  "slug": "crypto-signing-multiple-signature-requests-batch",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Wallet Prompts",
  "question": "Why did a website send several signature requests in a row, and should I approve each one?",
  "shortQ": "Some legitimate actions need more than one signature — a login message plus a transaction, a permit plus a swap, or a multisig proposal with several steps — but a site that queues requests quickly is also a common drainer trick hoping you will click through; treat each prompt as a new decision, check the content and the wallet's warning for each, and if you do not understand why a second prompt arrived, reject it and re-open the site from a typed address",
  "title": "Multiple Signature Requests in a Row: When to Stop | AutoCat",
  "desc": "Sequential prompts are sometimes legitimate steps, but rapid-fire prompts are a drainer tactic; review each one independently and reject anything unexpected.",
  "keywords": "multiple signature requests metamask, several wallet popups in a row, website asks sign twice, permit then swap prompt, wallet requests in sequence, drainer multiple signatures",
  "lede": "A site sometimes asks for more than one wallet action in sequence. A DEX may ask for a token permit and then a swap; a login flow may ask for a message and then a transaction; a multisig may have separate approve steps. Those sequences are normal when the user expects them. Drainers exploit the pattern by firing several prompts in quick succession, hoping the user will approve the harmless-looking ones and miss the harmful one.",
  "short": [
    { "b": "Sequences can be legitimate.", "t": "A permit followed by a swap, or a login message followed by a transaction, are common in real apps." },
    { "b": "Each prompt is its own decision.", "t": "Approving the first does not oblige you to approve the second; read every one from the beginning." },
    { "b": "Stop if you do not expect it.", "t": "If a second or third prompt arrives and you cannot explain why, reject, close the tab and re-open the official site." }
  ],
  "blocks": [
    {
      "h": "Legitimate sequences versus prompt flooding",
      "p": [
        "A normal DEX flow can show two prompts: a permit (typed data) to approve the token, then a transaction to swap. A lending app might ask for an approval then a deposit. A cross-chain bridge may ask for an approval on the source chain then a transfer. In each case the second prompt corresponds to the action you pressed and the wallet describes it clearly.",
        "A drainer may show a fake 'claim' that asks for a signature, then a transaction, then another signature — a rapid queue of unrelated requests. If the sequence does not match the button you pressed or the second prompt comes from a different contract, that is when to stop."
      ],
      "table": {
        "head": ["Sequence", "Legitimate?", "Check"],
        "rows": [
          ["Permit then swap", "Yes for DEXs", "Spender is the router; swap amounts match the quote"],
          ["Login message then transaction", "Yes for some apps", "Why does login need a transaction? Read it"],
          ["Approve, approve, approve on a claim page", "No", "A claim should not need allowances"],
          ["Typed data then transfer to unknown address", "No", "The first set permission; the second uses it"],
          ["Repeated identical prompts", "Suspicious", "Reject and check the site domain"]
        ]
      }
    },
    {
      "h": "A simple habit",
      "p": [
        "Read each prompt on its own. If the first prompt is a signature you did not expect or cannot read, reject it and the sequence stops. If the first was fine and the second is a different contract or a different amount, reject the second. Do not treat the wallet as an annoyance to click through; the wallet popup is the last check before funds can move.",
        "When a site legitimately needs several steps, it usually explains them. If the page says 'one signature' but the wallet shows two requests, ask why."
      ],
      "ul": [
        "<b>Read the prompt title.</b> Signature request vs transaction vs typed data changes the risk.",
        "<b>Check the target each time.</b> A new prompt to a new contract is a new decision.",
        "<b>Reject unexpected second prompts.</b> You can always start the flow again.",
        "<b>Keep the tab focused.</b> A background tab requesting a signature is a red flag."
      ]
    },
    {
      "h": "If you already approved several",
      "p": [
        "Check the wallet's activity and the explorer for the transactions that went through. If an approval was granted, revoke it; if an unknown transfer happened, move remaining funds to a fresh wallet. If you signed a permit, revoke the allowance. Passing through the sequence does not undo the permissions; the clean-up steps are the same as after a single bad signature."
      ],
      "warn": "A drainer that knows you will click through five prompts only needs you to approve one. Slowing down on the first unexpected prompt stops the rest."
    }
  ],
  "faq": [
    {
      "q": "Is it normal for a DEX to ask for two signatures?",
      "a": "Yes. A common flow is an EIP-2612 permit signature followed by the swap transaction, or an approval transaction followed by a swap. The spender should be the router and the amounts should match your trade."
    },
    {
      "q": "Why does MetaMask keep showing signature requests one after another?",
      "a": "The site is queuing several requests. If they match the action you started, read and approve or reject each. If they do not, reject and close the tab — a malicious site may be trying to get one harmful signature past you."
    },
    {
      "q": "Can I reject the second request after approving the first?",
      "a": "Yes. Each prompt is independent. If the first granted an approval, you can ask the wallet to reject the second and then revoke the first on chain if needed."
    },
    {
      "q": "What if I approved a prompt from a background tab?",
      "a": "Check what you approved in the wallet activity and on the explorer. Revoke any allowance and move remaining funds to a fresh wallet if a transfer occurred."
    }
  ],
  "links": [
    { "h": "/qa/crypto-telegram-fake-safeguard-bot-scam.html", "t": "Telegram fake safeguard bot", "d": "Is a Telegram security bot asking to verify your wallet a scam?" },
    { "h": "/qa/crypto-signing-drainer-signature-request-fake-reward.html", "t": "Drainer signature requests", "d": "How to spot a fake reward signature request." },
    { "h": "/qa/crypto-signing-siwe-message-checklist.html", "t": "SIWE message checklist", "d": "What to check in a Sign-In with Ethereum message before signing." }
  ]
},
{
  "slug": "crypto-signing-approval-event-check-explorer-logs",
  "group": "crypto",
  "date": "2026-12-21",
  "tag": "Signing · Approvals",
  "question": "How do I check on an explorer what my approval transaction actually changed?",
  "shortQ": "Open the transaction on the chain's explorer and read the decoded logs: an ERC-20 Approval event lists the owner, the spender and the new value, and the token's Contract → Read 'allowance(owner, spender)' function returns the current number; compare the spender and value with what you expected, and use the token's Write 'approve' function to set it to zero if you need to revoke",
  "title": "Check an Approval Transaction on the Explorer: Logs | AutoCat",
  "desc": "An approval appears as an ERC-20 Approval event with owner, spender and value; read the logs and call allowance() to confirm, then revoke if needed.",
  "keywords": "check approval transaction explorer, approval event logs, erc20 approval event, allowance function read etherscan, verify token approval on chain, approve transaction logs",
  "lede": "When you approve a token, the transaction receipt contains an Approval event emitted by the token contract. That event is the record of who was approved for how much. Reading it on the explorer is the reliable way to confirm what an approval actually did — especially if the popup's name or amount was unclear, or you are checking a wallet you think was compromised.",
  "short": [
    { "b": "Find the Approval event.", "t": "On the transaction page open Logs; the token contract emits Approval with indexed owner and spender and a value field." },
    { "b": "Read the current allowance.", "t": "On the token's contract page use Read 'allowance(owner, spender)' to check the live number." },
    { "b": "Revoke from the same page.", "t": "Write 'approve(spender, 0)' from the token contract page to zero the allowance, or use a revoke tool." }
  ],
  "blocks": [
    {
      "h": "Where to look on the explorer",
      "p": [
        "On Etherscan or the equivalent explorer for the chain, open your address and find the approval transaction. The transaction page has an Overview, Input Data and Logs. The Logs tab shows the decoded events emitted by the token contract: for ERC-20 approvals, an Approval event with three fields — owner, spender and value. Compare the spender address with the protocol's router and the value with the amount you intended.",
        "To check the current state rather than the event, open the token contract's page, go to the Read Contract tab and find allowance(address owner, address spender). Enter your address and the spender and it returns the number. A non-zero number means the approval is still active."
      ],
      "table": {
        "head": ["What to check", "Explorer location", "Expected value"],
        "rows": [
          ["Who was approved", "Transaction → Logs → Approval event (spender)", "Protocol router address"],
          ["How much", "Approval event value", "Exact amount or the maximum value"],
          ["Current allowance", "Token contract → Read → allowance(owner, spender)", "Zero after revoke; amount otherwise"],
          ["Revoke", "Token contract → Write → approve(spender, 0)", "New transaction, allowance becomes 0"],
          ["Permit2 approval", "Permit2 contract → allowance or allow tools", "Stored in Permit2, not the token"]
        ]
      }
    },
    {
      "h": "Why the event and the current state can differ",
      "p": [
        "The Approval event records the value at the time of that transaction. If the spender used the allowance afterwards, the event still shows the old amount while the current allowance may be lower. If you revoked later, the event shows the grant and a later Approval event shows 0. To know the live number, call allowance on the token contract.",
        "A transaction can emit several events, including ones from other contracts called inside it. Read the log with the token contract's address as the emitter; an unrelated contract cannot change your token allowance."
      ],
      "ul": [
        "<b>Check the emitter address.</b> The Approval event must come from the token contract itself.",
        "<b>Check the spender.</b> An address you do not recognise means revoke first.",
        "<b>Read the live allowance.</b> The event is history; allowance is current.",
        "<b>Revoke via approve(spender, 0).</b> That is what revoke tools do behind the scenes."
      ]
    },
    {
      "h": "When you cannot find the approval",
      "p": [
        "If you approved through Permit2, the allowance lives in the Permit2 contract, not in the token contract's allowance mapping. A Permit2 approval is not an ERC-20 Approval event from the token; it may appear as an event from Permit2 or a permit transaction. Use a revoke tool that supports Permit2 or read the Permit2 allowance."
      ],
      "note": "A token approval to a contract you do not recognise should be revoked before you do anything else. Revoking is a normal transaction you sign from your wallet; no website or support agent needs your seed phrase for it."
    }
  ],
  "faq": [
    {
      "q": "How do I see who I approved a token to?",
      "a": "Open the approval transaction on the explorer and read the Approval event in the Logs tab — the spender address is one of its fields. Or check a token approval dashboard for your address."
    },
    {
      "q": "How do I check the current allowance on Etherscan?",
      "a": "Open the token contract's page, go to Read Contract, find allowance(owner, spender) and enter your address and the spender's address. The returned number is the current allowance."
    },
    {
      "q": "Why does the Approval event show the max amount when I approved a smaller one?",
      "a": "Some interfaces or bundles approve the maximum value even when you expect a smaller amount. Check the transaction's input data and the event value; if it is the max and you did not intend it, revoke and approve again."
    },
    {
      "q": "How do I revoke an approval directly from the explorer?",
      "a": "Open the token contract's Write Contract tab, connect your wallet, call approve(spender, 0) and confirm the transaction. That sets the allowance to zero."
    }
  ],
  "links": [
    { "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html", "t": "Revoke unlimited token approvals", "d": "Should you revoke unlimited approvals, and how to do it." },
    { "h": "/qa/crypto-erc20-transfer-from-exceeds-allowance.html", "t": "ERC20 transfer amount exceeds allowance", "d": "What the transfer amount exceeds allowance error means." },
    { "h": "/qa/crypto-signing-infinite-approval-vs-exact-amount.html", "t": "Exact vs unlimited approval", "d": "Why an exact token approval is safer than an unlimited allowance." }
  ]
}
];
