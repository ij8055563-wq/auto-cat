#!/usr/bin/env node
/* =====================================================================
   Batch 13b (2026-12-20): answers six to ten — the dropped Phantom
   transaction, USDT on the wrong network, a missing exchange memo or tag,
   MetaMask's nonce errors and the BIP-39 checksum.

   The Phantom page's 150-block window and the RPC lookups are the ones
   already quoted on /qa/solana-blockhash-not-found-150-blocks; the USDT
   contract addresses are Tether's own supported-protocols list (checked
   20 December 2026) and the recovery fees are the receiving exchanges'
   published help pages. MetaMask's 10% / 30% guidance and go-ethereum's
   10% default price bump are from the client documentation. The BIP-39
   vectors were run in Node v22.14.0 against the 2,048-word English list:
   sha256(16 zero bytes) starts 0x37, sha256(32 zero bytes) starts 0x66,
   and all 2,048 four-letter prefixes are unique.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solana-phantom-transaction-dropped-unconfirmed",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · wallets",
    question: "Why did Phantom say my transaction may have been dropped, and did my money move?",
    shortQ: "A dropped transaction expired before landing — check the signature first",
    title: "Phantom Transaction Dropped or Unconfirmed: What Happened | AutoCat",
    desc: "A dropped Solana transaction never landed: its 150-block blockhash expired or no leader took it, so no fee was charged. Look up the signature before resending.",
    keywords: "phantom transaction dropped, phantom transaction failed, solana transaction expired, phantom pending transaction, solana transaction not confirmed, getSignatureStatuses, blockhash expired, resend transaction solana, phantom priority fee",
    lede: "Phantom hands back a signature the moment the RPC accepts the bytes, and that is not a confirmation. If no leader includes the transaction before its blockhash ages out — 150 blocks — it can never land. The wallet may call that failed, dropped or timed out; the chain's answer is the only one that matters, and it takes one lookup.",
    short: [
      { b: "A dropped transaction did not happen and cost nothing.", t: "Once the blockhash is past its 150-block window every validator discards the transaction: no instruction ran, no SOL left the wallet and no fee was charged." },
      { b: "Look the signature up before resending.", t: "Copy the signature from Phantom and search it on an explorer, or call <code>getSignatureStatuses([sig], { searchTransactionHistory: true })</code>; <code>null</code> after the window means dropped." },
      { b: "Resend with a fresh blockhash and a higher fee if it keeps happening.", t: "A new send signs a new transaction; congestion is the usual reason a default fee loses, so raise the priority fee one notch and sign promptly." }
    ],
    blocks: [
      {
        h: "What the wallet meant by \"dropped\"",
        p: [
          "Phantom's status line describes what the wallet last heard, not what the chain decided. One explorer lookup sorts the three real outcomes apart:"
        ],
        table: {
          head: ["What the explorer or RPC says", "What happened", "What to do"],
          rows: [
            ["Signature not found after the window", "Expired or dropped before any leader included it", "Nothing moved, no fee. Send again with a fresh blockhash"],
            ["Success, confirmed", "It landed; the wallet display is behind", "Close and reopen Phantom to refresh"],
            ["Failed, with an error", "It was processed and rejected; the fee was taken", "Read the error — the reason is in the log line"]
          ]
        },
        after: [
          "A signature string can exist in the wallet even when the transaction is not on-chain: the RPC returns it as soon as it accepts the bytes, before any validator includes them. \"Pending\" for more than a minute usually means the same thing as dropped — the ticket ran out while the wallet was still waiting for an answer."
        ]
      },
      {
        h: "Why 150 blocks is the whole deadline",
        p: [
          "Every Solana transaction carries a recent blockhash, and validators accept it only for the next 150 blocks. At 400 ms blocks that is about 60 seconds; when slots run at the newer 200 ms target the same 150 blocks pass in half a minute. Past that, the blockhash is no longer in the node's recent window and the transaction is refused as expired — the same <code>BlockhashNotFound</code> answer a completely unknown hash gets."
        ],
        note: "The deadline is measured in block height, not your clock. <code>getLatestBlockhash</code> returns <code>lastValidBlockHeight</code> with the hash; when <code>getBlockHeight</code> passes it, the transaction is dead and re-sending the same bytes can never succeed."
      },
      {
        h: "Checking it in code",
        p: [
          "The same lookup Phantom's explorer link does, from a script. <code>searchTransactionHistory: true</code> matters: without it the RPC only checks its recent cache and returns <code>null</code> for a transaction that landed a few minutes ago."
        ],
        code: {
          lines: [
            "const { value } = await connection.getSignatureStatuses([sig], {",
            "  searchTransactionHistory: true,",
            "});",
            "",
            "value[0]",
            "// null                       -> never seen (dropped if the window has passed)",
            "// { slot: 483575982,",
            "//   confirmations: null,",
            "//   err: null,",
            "//   confirmationStatus: \"finalized\" }   -> it landed",
            "// { err: { InstructionError: [0, { Custom: 6001 }] }, ... }  -> failed on-chain"
          ]
        }
      },
      {
        h: "The resend that is safe",
        p: [
          "There are two situations and they call for different bytes. Inside the window, re-broadcasting the <i>same signed bytes</i> is safe: a signature can execute once, so a duplicate cannot run twice. After the window, the old transaction can never land, so it is safe to build a new one with a new blockhash — but a new blockhash means a new signature, and if you do that while the old one is still valid both could execute. For a swap that is a double trade, so check the height first."
        ],
        code: {
          lines: [
            "const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash(\"confirmed\");",
            "tx.recentBlockhash = blockhash;",
            "tx.sign(payer);",
            "const raw = tx.serialize();",
            "const sig = await connection.sendRawTransaction(raw, { skipPreflight: true, maxRetries: 0 });",
            "",
            "while ((await connection.getBlockHeight(\"confirmed\")) <= lastValidBlockHeight) {",
            "  const st = await connection.getSignatureStatuses([sig]);",
            "  if (st.value[0]?.confirmationStatus) break;   // confirmed or failed",
            "  await connection.sendRawTransaction(raw, { skipPreflight: true, maxRetries: 0 });",
            "  await new Promise(r => setTimeout(r, 2000));",
            "}",
            "// after lastValidBlockHeight: not landed, safe to rebuild and re-sign"
          ]
        },
        note: "Re-sending the same <code>raw</code> bytes every couple of seconds is what pushes a transaction through a busy leader; re-sending the same bytes after <code>lastValidBlockHeight</code> is a loop that can only ever receive <code>BlockhashNotFound</code>."
      },
      {
        h: "Stopping it next time",
        ul: [
          "<b>Raise the priority fee.</b> Phantom sets one automatically for its own sends and swaps; dApps often offer normal/fast/turbo. During congestion the default loses to transactions paying more per compute unit.",
          "<b>Sign promptly.</b> A hardware wallet review that takes two minutes eats the whole blockhash window before the transaction is even broadcast.",
          "<b>Keep one send in flight.</b> Do not tap send again with a rebuilt transaction while the first could still be valid; check the signature or the height instead.",
          "<b>Switch RPC if your own node lags.</b> A transaction built against a blockhash one node has not seen yet comes back <code>BlockhashNotFound</code> before it starts. Phantom uses its own RPC; a dApp uses the connection it configured."
        ]
      }
    ],
    faq: [
      { q: "If Phantom says dropped, was my SOL taken?", a: "No. A transaction that never landed ran no instruction and paid no fee. Only a transaction that was processed and failed — shown on an explorer with an error — costs the small network fee (5,000 lamports per signature plus any priority fee)." },
      { q: "How long should I wait before sending again?", a: "Until the blockhash window has passed: 150 blocks, about a minute at 400 ms blocks and as little as 30 seconds when slots run at 200 ms. If the signature is still unknown after that, the old transaction can never land and a new send is safe." },
      { q: "Why does my transaction stay pending for minutes in Phantom?", a: "Phantom shows pending until it sees a confirmation or gives up. Once the blockhash has expired there is no confirmation coming; open the transaction's explorer link. If it is not found, nothing moved — close and resend with a fresh blockhash." },
      { q: "Can I resend the exact same transaction?", a: "Yes while its blockhash is still valid: the bytes carry the same signature, and Solana processes a signature at most once. After <code>lastValidBlockHeight</code> the same bytes are dead and must be rebuilt with a new blockhash, which produces a new signature." },
      { q: "Why did it work right after I raised the priority fee?", a: "Because the transaction was waiting behind higher-paying ones and its blockhash was close to expiring. A higher price per compute unit moves it up the leader's queue; the wallet's default price is only an estimate of current demand." }
    ],
    links: [
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "Why a blockhash expires after 150 blocks", d: "The measured lastValidBlockHeight, the retry loop that re-signs, and where BlockhashNotFound comes from." },
      { h: "/dev/priority-fee.html", t: "Price a transaction with a priority fee", d: "Give it the compute unit limit and the micro-lamport price and read the fee in lamports." },
      { h: "/qa/solana-commitment-processed-confirmed-finalized.html", t: "Processed, confirmed and finalized", d: "Which commitment level a wallet's \"pending\" is actually waiting for." },
      { h: "/qa/solana-gettransaction-null-status-confirmed.html", t: "Confirmed but getTransaction returns null", d: "The RPC-side lookups that hide a transaction that really did land." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "crypto-usdt-sent-wrong-network-recovery",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · transfers",
    question: "I sent USDT on the wrong network — can I get it back?",
    shortQ: "Wrong-network USDT sits at your address on the chain you actually sent it",
    title: "Sent USDT on the Wrong Network? What Is Recoverable | AutoCat",
    desc: "USDT sent over the wrong chain is not destroyed: it is at the receiving address on that chain. EVM-to-EVM you can fix yourself; an exchange depends on its support.",
    keywords: "sent usdt wrong network, usdt trc20 erc20 bep20 wrong chain, wrong network recovery metamask, usdt contract address, 0xdac17f958d2ee523a2206206994597c13d831ec7, TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t, Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB, crypto sent wrong chain, usdt bep20 18 decimals",
    lede: "The ticker is the same on a dozen chains; the token is not. USDT on Ethereum, BNB Smart Chain, Tron and Solana are four different contracts on four ledgers, and a deposit address on one chain does not exist on another. The transfer that went through anyway is not gone — it is sitting on the chain you actually used, and who controls that address decides whether you ever see it.",
    short: [
      { b: "The funds are on the chain you actually sent.", t: "A confirmed transfer is final, but it is not destroyed: the USDT sits at the receiving address on the network whose explorer finds the transaction ID." },
      { b: "EVM-to-EVM to your own wallet is usually recoverable.", t: "The same private key gives the same <code>0x</code> address on Ethereum, BNB Smart Chain, Polygon, Arbitrum and other EVM chains; switch the wallet to the chain you sent on and add that USDT contract." },
      { b: "To an exchange's address, only the exchange can move it.", t: "The deposit sits at an address the exchange controls. Support can recover it at its discretion, often for a fee, and the sending exchange cannot help." }
    ],
    blocks: [
      {
        h: "Read the transaction ID first",
        p: [
          "Before contacting anyone, collect four facts. Every recovery path starts from them, and none of them needs a private key:"
        ],
        ol: [
          "<b>The transaction ID (TXID).</b> It is in the sender's withdrawal history or wallet activity, not in the receiver's.",
          "<b>The network it actually went out on.</b> The withdrawal record names it; if not, the chain whose explorer finds the TXID is the one used.",
          "<b>The receiving address and its status.</b> The explorer shows the destination and whether the transaction succeeded.",
          "<b>Who controls that address.</b> You (a seed or key you hold), an exchange, a swap service, a token contract, or a stranger. That answer decides what happens next."
        ],
        warn: "A confirmed blockchain transfer cannot be reversed by the sender, the network or the receiving exchange. Recovery always means whoever controls the receiving address signs a new transaction to send the USDT out — and only they can."
      },
      {
        h: "USDT is a different contract on every chain",
        p: [
          "Tether's supported-protocols page lists a separate contract for each chain. The ticker on the explorer is not the proof; the contract address is:"
        ],
        table: {
          head: ["Network", "Address format", "USDT contract", "Decimals"],
          rows: [
            ["Ethereum (ERC-20)", "<code>0x</code> + 40 hex, 42 chars", "<code>0xdAC17F958D2ee523a2206206994597C13D831ec7</code>", "6"],
            ["BNB Smart Chain (BEP-20)", "<code>0x</code> + 40 hex, 42 chars", "<code>0x55d398326f99059fF775485246999027B3197955</code> (Binance-Peg)", "18"],
            ["Tron (TRC-20)", "<code>T</code> + 33 chars, 34 chars", "<code>TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t</code>", "6"],
            ["Solana (SPL)", "Base58 32 bytes, 43–44 chars", "<code>Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB</code>", "6"]
          ]
        },
        after: [
          "Two rows catch people out. The BSC token is Binance-Peg USDT with 18 decimals, not Tether's native 6-decimal contract — a wallet that adds \"USDT\" by ticker can show the wrong one. And a Solana address is a 32-byte ed25519 public key: no seed phrase produces the same address on Solana and on an EVM chain, so a wrong-network send to a Solana address from an EVM address is a different situation from switching EVM chains."
        ]
      },
      {
        h: "Case 1: it went to your own EVM address",
        p: [
          "This is the common case and usually the easiest. Ethereum, BNB Smart Chain, Polygon, Arbitrum, Optimism, Base and Avalanche C-Chain all use the same <code>0x</code> address for the same key — the address comes from your key, not from the chain. So USDT you sent to your own <code>0x</code> address over the wrong EVM chain is sitting at that address on the chain you used:"
        ],
        ol: [
          "Open the wallet that holds the address and switch to the network the USDT went out on (chain IDs: Ethereum 1, BNB Smart Chain 56, Polygon 137, Arbitrum One 42161, Optimism 10, Base 8453, Avalanche C-Chain 43114).",
          "If the wallet cannot show that chain, import the same seed into wallet software you installed yourself that can. Never type a seed phrase into a website, a form or a chat.",
          "Add the USDT contract for that chain from the table above so the balance is displayed.",
          "Fund the address with that chain's gas coin (ETH, BNB, POL, AVAX) and send the USDT to the right network.",
          "A smart-contract wallet (a multisig or an account-abstraction wallet) exists only on the chains where it was deployed — ask its provider before trying."
        ]
      },
      {
        h: "Case 2: it went to an exchange deposit address",
        p: [
          "An exchange credits a deposit only on the networks it watches for that token at that address. BEP-20 USDT sent to an address listed only for ERC-20 sits at an address the exchange controls and is never credited automatically. Technically the key behind an EVM deposit address also controls the same address on other EVM chains, so the exchange <i>can</i> move the funds — whether it will is its policy:"
        ],
        ul: [
          "<b>Open a ticket with the receiving exchange, not the sending one.</b> The sender has already put the transaction on-chain; Binance's help page says it cannot help with a withdrawal that went wrong at the other side.",
          "<b>Include the TXID, network, amount, deposit address and date.</b> Ask explicitly for the deposit-recovery team.",
          "<b>Expect a fee and a wait, and no guarantee.</b> Published schedules vary: Crypto.com lists up to 150 USDT/USDC for an unsupported-token recovery, Kraken lists $200 for an unsupported token on a supported network, and both say recovery is not guaranteed.",
          "<b>Stop sending.</b> A second transfer does not attach identity to the first unless the venue documents it, and anyone in a DM offering to recover it for a fee is a scam."
        ]
      },
      {
        h: "Case 3: the address formats themselves did not match",
        p: [
          "Trying to send TRC-20 USDT to an <code>0x</code> address, or ERC-20 USDT to a <code>T</code> address, normally fails before broadcast: an exchange form checks the address against the network selected and rejects the wrong shape. Tron addresses are 34 characters starting with T (Base58Check, a double SHA-256 checksum); EVM addresses are 42 characters starting <code>0x</code>; Solana addresses are 32 bytes in Base58, 43–44 characters, with no <code>0</code>, <code>O</code>, <code>I</code> or <code>l</code>. If a bridge or swap service accepted the mismatch and converted the transfer, only that service can help — send it the TXID."
        ]
      },
      {
        h: "Check the format before the next send",
        table: {
          head: ["Chain family", "Looks like", "Length", "Checksum"],
          rows: [
            ["EVM (Ethereum, BNB, Polygon, Arbitrum…)", "<code>0x…</code>", "42 characters", "EIP-55 mixed case (optional; lower case is valid)"],
            ["Tron", "<code>T…</code>", "34 characters", "Base58Check, double SHA-256"],
            ["Solana", "Base58, no 0/O/I/l", "43–44 characters", "None — a typo is another valid address"]
          ]
        },
        after: [
          "Send a small test transfer first for any amount you would miss, and compare the contract address on the explorer with the list above rather than trusting the ticker a wallet added for you."
        ]
      }
    ],
    faq: [
      { q: "Is USDT sent on the wrong network lost forever?", a: "Not automatically. It is at the receiving address on the chain you actually sent — so the question is who controls that address. If it is your own EVM address, you hold the key and can usually move it. If it is an exchange's deposit address, only the exchange can send it out, and it decides whether to." },
      { q: "I sent USDT from Ethereum to the same address on BNB Smart Chain by mistake. Can I get it?", a: "If that address is your own wallet, yes: switch the wallet to BNB Smart Chain, add the BEP-20 USDT contract, fund it with BNB for gas and send it back. The same private key controls the same <code>0x</code> address on every EVM chain." },
      { q: "Can TRC-20 USDT be sent to an ERC-20 address?", a: "An ordinary wallet or exchange form rejects it because the formats differ — <code>T</code> plus 33 characters against <code>0x</code> plus 40 hex. Most \"TRC-20 to ERC-20\" stories are really an EVM-chain mix-up such as BEP-20 to an ERC-20 address. If a bridge accepted the mismatch, contact that bridge." },
      { q: "Why did my wallet show the wrong USDT balance after I switched chains?", a: "Because USDT is a different contract on each chain. A wallet that adds a token by ticker may pick the BSC version with 18 decimals or a counterfeit contract; add the token by its contract address from Tether's supported-protocols page and check the decimals." },
      { q: "Who should I contact first?", a: "The receiving side. If it is your own address, that is you. If it is an exchange deposit address, open a ticket with that exchange's support and include the TXID, the network, the amount and the address. The sending exchange has already broadcast the transaction and cannot pull it back." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridges, defined", d: "How an asset moves between chains, and why the same ticker on two chains is not the same token." },
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Missing memo or tag on a deposit", d: "The other half of a misrouted exchange deposit: funds that arrived at the right address without the label that credits them." },
      { h: "/qa/solana-base58-no-checksum-pitfalls.html", t: "Why a Solana address has no checksum", d: "One wrong character in a Base58 address lands on another valid 32-byte key." },
      { h: "/dev/base58.html", t: "Decode Base58 to bytes", d: "Check what a Solana address or key really decodes to before pasting it into a form." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "crypto-exchange-deposit-memo-tag-missing",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · exchanges",
    question: "I forgot the memo or tag on an exchange deposit — is my crypto lost?",
    shortQ: "A missing memo leaves the funds at the exchange, uncredited — only support can match them",
    title: "Missing Memo or Tag on an Exchange Deposit: How to Recover | AutoCat",
    desc: "A memo or destination tag tells a shared deposit address whose money arrived. Without it the exchange has your funds but cannot credit them automatically — open a ticket with the TXID.",
    keywords: "missing memo, destination tag missing, exchange deposit not credited, forgot memo tag, xrp destination tag, xlm memo, solana memo exchange, deposit recovery fee, crypto deposit tag wrong, memo tag recovery support",
    lede: "Exchanges that use one deposit address for thousands of users need something on-chain to tell them apart, and that is the memo or destination tag. Send without it and the transaction still confirms — the money is at the exchange's address, but nothing says whose it is. The chain cannot fix that; only the receiving exchange can.",
    short: [
      { b: "The funds arrived but are unlabelled.", t: "A shared deposit address credits the account named by the memo or tag; with it missing or wrong, the exchange's system has no automatic way to know who sent the deposit." },
      { b: "Only the receiving exchange can credit it.", t: "The transaction is final and the address is theirs. Support can look it up by transaction hash and credit it manually, usually after a review and often for a fee." },
      { b: "Open a ticket with the transaction ID and stop sending.", t: "Send the TXID, asset, amount, date and the memo you should have used; do not send a second transfer or pay anyone who offers recovery in a DM." }
    ],
    blocks: [
      {
        h: "Why a memo exists at all",
        p: [
          "A shared deposit address is one wallet controlled by the exchange, used for every customer of that asset. The memo, destination tag or comment is a short value attached to the transfer that the exchange's ledger reads to decide whose balance to raise. Different chains encode it differently:"
        ],
        table: {
          head: ["Chain", "What the field is called", "What it carries"],
          rows: [
            ["XRP Ledger", "Destination Tag", "a 32-bit unsigned integer, 0 to 4,294,967,295"],
            ["Stellar", "Memo", "text, an ID or a hash"],
            ["TON", "Comment", "text attached to the transfer"],
            ["Solana", "Memo instruction", "UTF-8 bytes in a separate Memo program instruction in the same transaction"]
          ]
        },
        after: [
          "The field is meaningless on its own — a self-custody wallet that receives XRP ignores a destination tag. It matters only because the receiver's address is shared and the exchange needs it to route the credit."
        ]
      },
      {
        h: "On Solana the memo is its own instruction",
        p: [
          "Solana has no memo field inside a transfer. The memo is an instruction to the Memo program — <code>MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr</code> is the v2 program, <code>Memo1UhkJRfHyvLMcVucJwxXeuD728EqVDDwQDxFMNo</code> the older one — whose data is just the UTF-8 text. Exchanges that require a memo put it in that instruction next to the transfer in the same transaction. If you left it out, there is nothing to attach afterwards: the transaction is signed and final, and the memo program cannot be called on its past."
        ],
        note: "The memo is also capped by the 1,232-byte transaction packet long before the program cares: a 1,028-byte memo fits with one signer and three keys, and 342 Korean characters is the practical ceiling."
      },
      {
        h: "What support needs from you",
        p: [
          "Open the ticket in the exchange's official app or help centre — not through a link someone sent you — and put everything in the first message so it is not bounced back:"
        ],
        ul: [
          "<b>The transaction ID (TXID).</b> The string the explorer uses to find the deposit.",
          "<b>The network, the asset and the exact amount.</b> Plus the deposit address you sent to.",
          "<b>The date and time</b> of the withdrawal, and the exchange account it should be credited to.",
          "<b>The memo or tag that was required</b> and what you actually entered, or that the field was left blank.",
          "<b>Screenshots</b> of the withdrawal from the sending wallet or exchange."
        ]
      },
      {
        h: "What it costs and how long it takes",
        p: [
          "Recovery is a manual transaction by the exchange, so it is priced and scheduled like one. Published schedules differ and change, but two examples from December 2026 show the shape:"
        ],
        table: {
          head: ["Exchange", "Published charge for a missing or wrong memo/tag", "Guarantee"],
          rows: [
            ["Crypto.com", "50 USDT/USDC manual recovery fee (unsupported tokens: up to 150)", "Not guaranteed; may be impossible in some cases"],
            ["Kraken", "Network fee; missing/incorrect tag or memo", "Not guaranteed; time varies with complexity"]
          ]
        },
        after: [
          "Processing is usually days to several weeks. Some venues refuse recovery below a minimum amount, and some have an internal cut-off window, so the ticket is worth opening the same day. The blockchain side never changes: the deposit was always a successful transaction, only the exchange's internal credit was pending."
        ]
      },
      {
        h: "The rules that stop it happening again",
        ul: [
          "<b>Copy the address and the memo together</b> from the deposit page; a QR code for the asset usually encodes both.",
          "<b>When the deposit page shows a memo, it is mandatory.</b> The rule is per exchange and per asset, not per chain.",
          "<b>Do not send from exchange to exchange without checking the receiving side's memo field.</b> The sending exchange's withdrawal form only knows its own rules.",
          "<b>Send a small test first</b> whenever the asset is new to you or the venue changed its deposit address.",
          "<b>Never pay a \"recovery fee\" to a person who contacts you first.</b> A legitimate support team never asks for your seed phrase, private key, one-time codes or remote access."
        ]
      }
    ],
    faq: [
      { q: "Is my deposit lost if I forgot the memo or tag?", a: "Not lost — it is at the exchange's address but uncredited, because the exchange cannot tell whose it is. Only the receiving exchange can match it to your account, usually by manual review after a support ticket with the transaction ID. It may charge a fee and is not obliged to succeed." },
      { q: "Can the exchange find it without me sending anything else?", a: "Yes. The transaction is already on-chain and public: the TXID shows the amount, the address and the time. A second transfer does not attach your name to the first one and risks the same problem again." },
      { q: "How much do exchanges charge to recover a missing memo?", a: "It varies. Crypto.com lists a 50 USDT/USDC manual recovery fee for a missing or incorrect memo/tag and up to 150 for an unsupported token; Kraken lists the network fee for a missing or incorrect tag. Both state that recovery is not guaranteed." },
      { q: "What is a destination tag compared with a memo?", a: "Both are the same idea in different encodings: XRP calls it a destination tag and limits it to a 32-bit integer; Stellar and several others call it a memo and allow text or an ID; TON calls it a comment; on Solana it is a separate Memo program instruction. Whatever the deposit page labels it, copy it exactly." },
      { q: "Is it safe to contact support through Telegram or X?", a: "Only through the link in the exchange's own app or website. Fake \"support\" accounts watch these situations and ask for a fee or for your seed phrase. Real support never asks for the seed, private key, one-time codes or remote access." }
    ],
    links: [
      { h: "/qa/solana-memo-utf8-bytes-1232-limit.html", t: "How long a Solana memo can be", d: "A Memo instruction is UTF-8 bytes inside the 1,232-byte packet: 1,028 bytes fit, and 342 Korean characters." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridges, defined", d: "How chains pass value, and why a deposit on the wrong network is a different problem from a missing memo." },
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "The other common misrouted deposit: who controls the address decides whether it comes back." },
      { h: "/guides/solana-scam-patterns-address-poisoning-airdrops.html", t: "Scam patterns around a stuck deposit", d: "Address poisoning, fake support DMs and airdrops that target people already looking for help." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "crypto-metamask-nonce-too-low-stuck-transaction",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · Ethereum wallets",
    question: "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
    shortQ: "Nonce too low means the slot is used; underpriced means a pending tx holds it",
    title: "MetaMask Nonce Too Low & Replacement Transaction Underpriced | AutoCat",
    desc: "Every Ethereum account numbers its transactions. Nonce too low means that number is already confirmed; replacement underpriced means a pending tx holds it at a higher fee.",
    keywords: "metamask nonce too low, replacement transaction underpriced, stuck transaction metamask, cancel transaction metamask, speed up transaction, eth_getTransactionCount pending, geth pricebump 10 percent, metamask clear activity tab data, nonce pending, eip-1559 fee bump",
    lede: "The two errors are one rule: an Ethereum account sends transactions in strict order, and each nonce belongs to exactly one transaction. \"Nonce too low\" says the number you picked has already been mined. \"Replacement transaction underpriced\" says a transaction is still pending at that number and yours does not pay enough more to take its place.",
    short: [
      { b: "A nonce is used once, in order.", t: "An account's first transaction is nonce 0 and the next is 1; a node accepts a transaction only when its nonce equals the next expected count from the <code>pending</code> tag, and higher nonces queue behind the gap." },
      { b: "\"Nonce too low\" means that slot is confirmed.", t: "Another device, a previous retry or a Speed up already consumed that nonce; check the address on a block explorer before resending." },
      { b: "\"Replacement transaction underpriced\" means a pending tx holds the nonce.", t: "A replacement must raise fees enough: go-ethereum's default bump is 10% on both the max fee and the priority fee; MetaMask's guidance is +10% priority and +30% max fee." }
    ],
    blocks: [
      {
        h: "The counter and the three cases",
        p: [
          "Every externally owned account has a transaction counter. A node compares the nonce in your transaction with the account's next expected value:"
        ],
        table: {
          head: ["Your nonce vs. on-chain count", "What the node does", "Error or result"],
          rows: [
            ["Lower", "Rejects it — that nonce is already used by a mined transaction", "<code>nonce too low</code>"],
            ["Equal", "Eligible for the next block", "Included"],
            ["Higher", "Accepted into the pool but held as queued until the gap fills", "Waits behind the missing nonce"]
          ]
        },
        after: [
          "Read the next nonce with <code>eth_getTransactionCount(address, \"pending\")</code>. The <code>latest</code> tag counts only mined transactions, so a wallet or script that asks for <code>latest</code> while a transaction is pending picks the same nonce twice — one wins and the other fails."
        ]
      },
      {
        h: "The two error strings and where they come from",
        p: [
          "Both strings are go-ethereum's own error text, returned by the node and shown by MetaMask. When a transaction with the same sender and nonce is already pending, the new one is treated as a replacement, and the pool accepts it only if it pays more:"
        ],
        code: {
          lines: [
            "// core/txpool/errors.go (go-ethereum)",
            "//   ErrNonceTooLow        \"nonce too low\"",
            "//   ErrReplaceUnderpriced \"replacement transaction underpriced\"",
            "//   ErrAlreadyKnown       \"already known\"  (exact same signed tx resent)",
            "",
            "// legacypool: PriceBump defaults to 10  (--txpool.pricebump 10)",
            "// list.Add requires, for EIP-1559, BOTH to rise by >= 10%:",
            "//   maxFeePerGas        old × 110 / 100",
            "//   maxPriorityFeePerGas old × 110 / 100"
          ]
        },
        table: {
          head: ["Transaction type", "Original", "Node minimum to replace (10%)"],
          rows: [
            ["Legacy (<code>gasPrice</code>)", "20 gwei", "22 gwei"],
            ["EIP-1559 max fee", "50 gwei", "55 gwei"],
            ["EIP-1559 priority fee", "2 gwei", "2.2 gwei"]
          ]
        },
        after: [
          "The 10% is a node default, not a protocol rule: an RPC provider can set <code>--txpool.pricebump</code> higher. MetaMask's own guide for the related \"transaction underpriced\" dialog suggests raising the priority fee by at least 10% and the max fee by at least 30% over the transaction being replaced — the extra 20 points are headroom against a base fee that moves before the next block."
        ]
      },
      {
        h: "Fix 1: wait, or use Speed up",
        p: [
          "Open the pending transaction in MetaMask and choose <b>Speed up</b>. That resubmits the same transaction with the same nonce and a higher fee, so you do not pay twice; once the replacement is mined the original is marked \"Dropped &amp; Replaced\" on the explorer. If Speed up itself returns underpriced, edit the fee manually higher instead of accepting the suggested option."
        ]
      },
      {
        h: "Fix 2: cancel with a 0-value send to yourself",
        p: [
          "A cancellation is a replacement that does nothing: send 0 of the native coin to your own address, with the stuck nonce and a fee above the pending one. In MetaMask the custom nonce field may be hidden behind Settings → Transactions (Smart Transactions off); turn it back on afterwards. Raise the priority fee at least 10% and the max fee at least 30%, and keep the gas limit at or slightly above the original."
        ],
        note: "If several transactions are stuck, start from the lowest nonce. Nonce 10 cannot be replaced before nonce 9, because every later nonce waits for the gap in front of it to fill."
      },
      {
        h: "Fix 3: resync the wallet's nonce",
        p: [
          "When the wallet's idea of the count is stale — after a local test chain was restarted, or after a failed send — clear its local data. In MetaMask, Settings → Advanced → Clear activity tab data resets the activity and nonce for the current network; it is a local history reset, does not cancel any on-chain transaction, does not touch your balance, and cannot be undone in the wallet. Switching networks away and back is the older workaround."
        ]
      },
      {
        h: "When a script is doing the sending",
        p: [
          "The same rule applies to code: always read the pending nonce, and send one transaction per account at a time — two concurrent tasks that fetch the same count and sign with it produce exactly one <code>nonce too low</code>."
        ],
        code: {
          lines: [
            "const nonce = await provider.getTransactionCount(address, \"pending\");",
            "// serialize sends per account (a queue or mutex); never cache the nonce",
            "",
            "// to replace a pending transaction: reuse the same nonce",
            "// and raise maxFeePerGas and maxPriorityFeePerGas by > 10%",
            "const repl = await wallet.sendTransaction({",
            "  to, value, nonce,",
            "  maxFeePerGas: oldMaxFee * 130n / 100n,",
            "  maxPriorityFeePerGas: oldTip * 110n / 100n,",
            "});"
          ]
        }
      }
    ],
    faq: [
      { q: "What does nonce too low mean in MetaMask?", a: "The nonce on the transaction is below the account's next expected count, so that number was already used by a mined transaction. It happens when another device sent, a retry or Speed up consumed the nonce first, or the wallet's local counter is stale after a chain reset." },
      { q: "Why do I get replacement transaction underpriced when I try to send again?", a: "A transaction with that nonce is still pending, so the node treats yours as a replacement and requires a higher fee. Go-ethereum's default is a 10% bump on both the max fee and the priority fee; raising only one of them leaves the replacement underpriced." },
      { q: "What is the fastest way to cancel a stuck transaction?", a: "Send a 0-value transaction to your own address with the same nonce and a higher fee — MetaMask's Speed up and Cancel buttons build exactly that replacement. If they fail with underpriced, enter the fee manually above the pending transaction's fee." },
      { q: "Does Clear activity tab data cancel the transaction?", a: "No. It clears MetaMask's local activity and nonce data for the current network so the wallet re-reads the chain, and it cannot be undone in the wallet. A transaction already in the mempool is only replaced by another transaction with the same nonce, or dropped by the network." },
      { q: "How do I read the right nonce in code?", a: "Ask for <code>eth_getTransactionCount(address, \"pending\")</code> before each send, keep one send in flight per account, and never cache the count. For a replacement, reuse the same nonce and raise both fee fields by more than 10%." }
    ],
    links: [
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "When a confirmed transfer cannot be pulled back — and which chain mix-ups you can still undo yourself." },
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Missing memo or tag on a deposit", d: "The other error that leaves a transfer looking lost while the funds are actually accounted for somewhere." },
      { h: "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", t: "Why a recovery phrase is rejected", d: "The checksum inside the last word of a BIP-39 phrase, and what a single typo does to it." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "crypto-bip39-mnemonic-checksum-invalid-word",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · wallets",
    question: "Why does my wallet say my 12-word recovery phrase is invalid?",
    shortQ: "A BIP-39 phrase carries a checksum in its last word",
    title: "Invalid Recovery Phrase? The BIP-39 Checksum Explained | AutoCat",
    desc: "A 12-word BIP-39 phrase is 132 bits: 128 of entropy plus a 4-bit SHA-256 checksum. One mistyped word fails the checksum, and every word's first 4 letters are unique.",
    keywords: "invalid recovery phrase, invalid mnemonic, bip39 checksum, 12 word seed phrase invalid, 24 word mnemonic checksum, bip39 wordlist 2048, sha256 checksum entropy, phantom invalid secret recovery phrase, metamask invalid seed phrase, secret recovery phrase won't import",
    lede: "A recovery phrase is not just a list of words — the last word encodes a checksum of the other bits, so a single wrong word almost always makes the whole phrase fail validation. That is the good news: the wallet refusing to import a typo is protecting you from an empty account.",
    short: [
      { b: "A BIP-39 phrase is bits plus a checksum.", t: "12 words are 132 bits — 128 bits of entropy and a 4-bit checksum; 24 words are 264 bits — 256 of entropy and an 8-bit checksum." },
      { b: "The checksum is the first bits of a SHA-256 hash.", t: "Hash the entropy with SHA-256 and compare its first 4 bits (12 words) or 8 bits (24) with the last bits of the phrase; one mismatch rejects the phrase." },
      { b: "Every BIP-39 word is fixed by its first four letters.", t: "The list has 2,048 words and all 2,048 four-letter prefixes are unique, so a misspelt word usually is not on the list at all." }
    ],
    blocks: [
      {
        h: "The arithmetic, run on the standard vectors",
        p: [
          "Each word is an 11-bit index into the 2,048-word English list. A 12-word phrase is 12 × 11 = 132 bits: the first 128 are the random entropy and the last 4 are the checksum. A 24-word phrase is 264 bits: 256 of entropy and 8 of checksum. The checksum bits are the first bits of <code>SHA-256(entropy)</code>. Run in Node v22.14.0 on 20 December 2026:"
        ],
        table: {
          head: ["Phrase", "Bits", "SHA-256 starts", "Result"],
          rows: [
            ["<code>abandon</code> × 11 + <code>about</code>", "checksum 0011", "0x37 = 0011 0111", "valid"],
            ["<code>abandon</code> × 12", "checksum 0000", "expected 0011", "invalid"],
            ["<code>abandon</code> × 11 + <code>above</code>", "checksum 0100", "expected 0011", "invalid"],
            ["<code>abandon</code> × 23 + <code>art</code>", "checksum 01100110", "0x66 = 0110 0110", "valid"],
            ["<code>abandon</code> × 24", "checksum 00000000", "expected 01100110", "invalid"]
          ]
        },
        code: {
          lines: [
            "12 words × 11 bits = 132 bits",
            "  entropy  = 132 × 32 / 33 = 128 bits      checksum = 4 bits",
            "24 words × 11 bits = 264 bits",
            "  entropy  = 264 × 32 / 33 = 256 bits      checksum = 8 bits",
            "",
            "sha256(16 zero bytes) starts 0x37 -> first 4 bits  0011  -> \"...about\"",
            "sha256(32 zero bytes) starts 0x66 -> first 8 bits  01100110 -> \"...art\"",
            "",
            "the 2,048-word list: 2,048 unique four-letter prefixes (2,048 / 2,048)"
          ]
        }
      },
      {
        h: "Why one typo makes the whole phrase fail",
        ul: [
          "<b>A word not on the list.</b> The wallet stops at that word — it is not a BIP-39 word, so there is no 11-bit index to read.",
          "<b>A real word in the wrong place.</b> The 11-bit index changes, the entropy changes, and with it the checksum the last word carries. A 4-bit checksum catches 15 of 16 such mistakes; an 8-bit checksum catches 255 of 256.",
          "<b>Two words swapped.</b> The set of words is identical but the bits are not, so the checksum fails unless the swap happens to leave the first bits of the hash unchanged.",
          "<b>13 or 15 words.</b> Word count is the first thing a wallet checks; BIP-39 allows 12, 15, 18, 21 or 24 words, and 12 and 24 are what almost every wallet offers."
        ]
      },
      {
        h: "What the error looks like in wallets",
        p: [
          "Wallets say it in their own words — \"Invalid Secret Recovery Phrase\", \"Invalid recovery phrase\", \"Invalid mnemonic\" or \"invalid checksum\" — and some reject the phrase before checking the checksum because a word is missing or unknown. A few also ask for a BIP-39 passphrase (the optional \"25th word\"); it is not part of the checksum and it is not stored in the phrase, so a phrase that restored an empty account with a passphrase needs the same passphrase again. Phantom and most EVM wallets import 12-word BIP-39 phrases; the phrase is validated the same way whatever the wallet is."
        ]
      },
      {
        h: "How to find the bad word — offline",
        p: [
          "Check the phrase in a script on your own offline machine, never on a website. The validator is short: map each word to its index, concatenate the 11-bit strings, split off the checksum bits and compare them with the first bits of the hash."
        ],
        code: {
          lines: [
            "const WORDS = require(\"./english.json\");   // the 2,048-word BIP-39 list, offline",
            "const crypto = require(\"node:crypto\");",
            "",
            "function bip39Valid(phrase) {",
            "  const ws = phrase.trim().split(/\\s+/);",
            "  if (![12, 15, 18, 21, 24].includes(ws.length)) return \"word count\";",
            "  const bits = ws.map(w => {",
            "    const i = WORDS.indexOf(w);",
            "    if (i < 0) throw new Error(\"not a BIP-39 word: \" + w);",
            "    return i.toString(2).padStart(11, \"0\");",
            "  }).join(\"\");",
            "  const entBits = bits.length * 32 / 33;",
            "  const entropy = Buffer.from(bits.slice(0, entBits).match(/.{8}/g).map(b => parseInt(b, 2)));",
            "  const want = crypto.createHash(\"sha256\").update(entropy).digest()[0]",
            "    .toString(2).padStart(8, \"0\").slice(0, bits.length - entBits);",
            "  return bits.slice(entBits) === want;",
            "}"
          ]
        },
        note: "Every word's first four letters are enough to look it up in the list — the 2,048 prefixes are all distinct — but a four-letter prefix match does not fix a wrong word in the middle. Compare the word list with your backup one word at a time."
      },
      {
        h: "Safety while you check",
        ul: [
          "<b>Never paste a real phrase into a website, a browser extension or a chat</b> that claims to check it. A phrase that passes the checksum is a working wallet key; anyone who sees it holds everything.",
          "<b>Use offline tools only.</b> The script above runs on Node with the word list saved to disk; a hardware wallet's own recovery check or a wallet's import screen is the other safe place.",
          "<b>A passing checksum does not prove the phrase is yours.</b> One wrong word in a million still has a 1-in-16 chance of landing on a valid checksum; if the restored account is empty, check the words again before assuming the funds are gone.",
          "<b>No legitimate service needs your phrase to \"repair\" it.</b> Recovery offers that ask for the words, a remote session or a fee are scams."
        ]
      }
    ],
    faq: [
      { q: "Why is my 12-word recovery phrase invalid?", a: "Almost always one word is misspelt, not on the BIP-39 list, out of order, or the phrase has the wrong number of words. The last word also encodes a checksum of the first 128 bits of entropy: a single wrong word changes those bits and the checksum no longer matches." },
      { q: "How many bits is a BIP-39 word and a checksum?", a: "Each word index is 11 bits. Twelve words give 132 bits — 128 of entropy plus a 4-bit checksum — and 24 words give 264 bits — 256 plus an 8-bit checksum. The checksum is the first 4 or 8 bits of SHA-256 of the entropy." },
      { q: "What if one of my words is not on the list?", a: "The mnemonic check fails immediately at that word. Compare it with the 2,048-word English list: every word is uniquely identified by its first four letters, so a spelling close to a real word usually points at one specific entry." },
      { q: "Can a wrong phrase still pass the checksum?", a: "Rarely. A 4-bit checksum lets about 1 in 16 single-word errors pass; an 8-bit checksum about 1 in 256. A phrase that passes but restores an empty account is still worth re-checking word by word against the original backup." },
      { q: "Does the passphrase (25th word) affect the checksum?", a: "No. The optional BIP-39 passphrase is not part of the mnemonic and not part of its checksum; the phrase validates without it. It changes which wallet the phrase unlocks, so restoring an account created with a passphrase requires entering the same passphrase again." }
    ],
    links: [
      { h: "/dev/uuid-hash.html", t: "SHA-256 hash tool", d: "Hash text in your browser with SHA-256 — the same hash BIP-39 takes over the entropy, without uploading anything." },
      { h: "/qa/uuid-v4-collision-and-crypto-randomuuid.html", t: "Where wallet randomness comes from", d: "crypto.getRandomValues, 122 bits of randomness, and why a recovery phrase's entropy has to be just as random." },
      { h: "/qa/solana-keypair-json-64-bytes-vs-32-seed.html", t: "The 64-byte Solana keypair file", d: "How a 32-byte seed and a 64-byte secret key relate — the other half of restoring a wallet from a backup." },
      { h: "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html", t: "Nonce too low and stuck transactions", d: "What to do when the wallet is restored and the first send fails because its nonce is out of date." }
    ]
  }
];
