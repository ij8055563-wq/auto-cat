/* =====================================================================
   Batch 3 of the /errors/ cluster: ten more messages, split between the
   two audiences that search for them.

     Wallet and sending:  wallet-sign-transaction-error, send-transaction-error,
                          insufficient-funds-for-fee, wallet-not-connected-error,
                          solana-rpc-504-gateway-timeout
     Program and Anchor:  anchor-constraint-mut-2000, anchor-constraint-signer-2002,
                          anchor-account-discriminator-mismatch-3002,
                          account-already-in-use, jito-bundle-not-landed

   Same shape as the first twenty (see tools/errors-pages.data.js for the
   field list) and the same rules: free public data only, no wallet, no
   promise of profit, no holder count, and every page says what its
   explanation cannot prove.

   The builder, the hub, the sitemap, the guides card and the tests read
   the merged list from tools/errors-pages.data.js, so this file can be
   read or replaced on its own.
   ===================================================================== */
"use strict";

const ERRORS3 = [

  /* ======================= 21 · wallet signing ======================= */
  {
    slug: "wallet-sign-transaction-error",
    code: "WS",
    short: "WalletSignTransactionError",
    title: "WalletSignTransactionError on Phantom: Rejected or Signing Failed",
    desc: "What WalletSignTransactionError means in Phantom, Solflare and Backpack — the 4001 rejection behind it, the wallet failures that look identical, and the fix for each.",
    keywords: "walletsigntransactionerror, phantom user rejected the request, wallet sign transaction error solana, error 4001 phantom, solflare signing failed, backpack wallet error, solana wallet rejected transaction",
    eyebrow: "Error 21 · Wallet signing",
    h1: "WalletSignTransactionError — the signature never reached the chain",
    lede: "The wallet received the transaction, decoded it, and then either you declined it or its own signing step broke. Either way no signature exists, so nothing was sent, nothing was charged, and the blockhash inside the message is still unspent. The only useful question is which half of the error you are reading: your own rejection, which one tap undoes, or a wallet-side failure — an expired session, the wrong network, a locked device — which will repeat on every attempt until the cause is removed. This page separates the two and gives each one a fix.",
    definition: "WalletSignTransactionError is the error Phantom and the Solana wallet adapter throw when signTransaction ends without a signature: either the user rejected the request (code 4001) or the wallet itself could not sign, and in both cases no signed transaction is returned to the dApp.",
    quick: {
      head: "No signature was made, so no transaction exists — read the inner code before retrying",
      lines: [
        "<b>What you see:</b> a dApp or console line such as <code>WalletSignTransactionError: User rejected the request.</code> Phantom's provider rejects with <code>{ code: 4001, message: 'User rejected the request.' }</code> and the adapter wraps that object in this name.",
        "<b>4001 is a rejection,</b> 4100 is a site that was never approved, and -32603 or a bare 'failed to sign' is the wallet's own failure. The same wrapper carries all three.",
        "<b>Nothing was sent:</b> signing comes before sending. No fee, no state change, and the bytes can be signed again — but a message built more than a minute ago has an expired blockhash.",
        "<b>Read the inner error:</b> wallet-adapter keeps the wallet's object at <code>err.error</code>, so the code the wallet sent is one property away even when your app prints only the wrapper name."
      ]
    },
    sections: [
      {
        h2: "What the wallet does between your click and the signature",
        blocks: [
          { p: "A dApp hands the wallet a serialized message and a short description of what it does. The wallet decodes every instruction, simulates them against a node, runs its own risk checks, shows an approval sheet, and only then signs with the key it holds. A failure at any of those steps ends the call with this error, and the last step — the actual signature — is the only one that produces something the network can accept." },
          { p: "Because the key never leaves the wallet, the dApp receives exactly two possible outcomes: a signed transaction, or a rejection. There is no partial signature and no 'unsigned success'. That is why the error is usually the end of the story for one attempt and the start of the next, not a state you have to repair on chain." },
          { ul: [
            "<b>Decode:</b> a message the wallet cannot parse (wrong version, unknown instruction encoding) is refused before any approval sheet appears.",
            "<b>Simulate:</b> Phantom and Solflare run the transaction against a live node first. If that simulation fails, the wallet stops with the inner program error instead of the approval screen.",
            "<b>Approve:</b> the sheet was closed, cancelled, or timed out — the 4001 path.",
            "<b>Sign:</b> an unlocked software wallet signs in milliseconds; a hardware wallet, a passkey or a locked extension can fail here with a device or internal error."
          ] }
        ]
      },
      {
        h2: "The codes behind one message",
        blocks: [
          { p: "The wrapper name is the same in every case, so the code inside is what tells you whether a person or a machine said no. These are the values that appear most often across the four wallets people use on Solana." },
          { table: {
            head: ["Inner code or message", "Who sends it", "What it means", "Fix"],
            rows: [
              ["4001 · User rejected the request", "Phantom, Solflare, Backpack, Glow", "The approval sheet was dismissed, cancelled or left to time out.", "Nothing is broken. Press the action again and approve."],
              ["4100 · Unauthorized", "Phantom", "The site is not approved in this session: connect was skipped, or the app was removed from trusted apps.", "Call connect() and approve the site before signing."],
              ["-32603 · Internal error", "Wallet internals", "The key could not be used: locked extension, disconnected device, wrong passcode, or an update mid-session.", "Unlock, reconnect the device, reload the tab."],
              ["Blockhash not found, at signing time", "Wallet preflight", "The message is older than the roughly 60-second blockhash window.", "Rebuild from fresh state and ask for a new signature."],
              ["Unexpected error / Something went wrong", "Extension or its RPC", "The wallet's own simulation could not reach a node, or the extension crashed.", "Switch the wallet's RPC endpoint, retry, reload."]
            ]
          } },
          { p: "'User rejected the request' arrives with a code of 4001 in Phantom, Solflare and Backpack alike because the number comes from the convention the providers agreed on, not from the chain. A rejection therefore looks identical in a log whether a person pressed cancel or a script auto-dismissed the sheet — the difference is only visible to whoever was looking at the screen." }
        ]
      },
      {
        h2: "Telling a rejection from a wallet failure",
        blocks: [
          { p: "Three checks settle it in order, and each one is cheaper than the next." },
          { ol: [
            "<b>Read the code.</b> 4001 or 'rejected' is a person. Anything else is the wallet. If your code catches the wrapper without logging <code>err.error</code>, change it once — the inner object is dropped by every generic catch block.",
            "<b>Notice whether the sheet appeared.</b> A failure before the approval screen (simulation error, 4100) never asked the user anything, so 'I did not click anything' is consistent with both and rules nothing out.",
            "<b>Check whether it repeats.</b> A rejection happens once and succeeds on the second attempt. A wallet failure repeats on every attempt, often on every site, and survives a reload only until the underlying condition returns."
          ] },
          { note: "A dApp that shows 'transaction failed' for 4001 is mislabelling a decision as a fault. The honest message is that the request was cancelled and nothing was sent — which is also the line that stops a user from approving the next prompt blindly to 'make the error go away'." }
        ]
      },
      {
        h2: "Why the same message keeps coming back on one site",
        blocks: [
          { p: "When one site fails and every other site works, the wallet is usually fine and the session is not." },
          { ul: [
            "<b>Session lost on reload.</b> The wallet remembers an approval per site and per tab in some browsers. After a refresh the adapter may hold a public key while the site is no longer authorised, so signing returns 4100 rather than 4001.",
            "<b>The wrong network.</b> A wallet set to devnet and a dApp built for mainnet produce a message the wallet will simulate against a cluster where the accounts do not exist — the failure appears at signing time, not at connect time.",
            "<b>Two extensions, one window.</b> Phantom, Backpack and Solflare all inject a provider. An app that grabs the first one on the page can end up asking a wallet the user is not looking at, and the sheet appears in a different extension.",
            "<b>An in-app browser.</b> Links opened inside X, Telegram or Discord run in a webview with no extension; the wallet deeplink comes back to the app without the approval, which surfaces as a rejection.",
            "<b>A hardware wallet asleep.</b> Ledger-style devices need the Solana app open and the device unlocked at the moment of signing, not at the moment of connecting."
          ] }
        ]
      },
      {
        h2: "Rebuilding the transaction after a rejection",
        blocks: [
          { p: "The signed bytes are only valid inside a blockhash window of about a minute, and a rejected attempt usually burns part of it. Re-sending the same bytes after the user has thought about it is the most common self-inflicted 'blockhash not found' in Solana dApps." },
          { ol: [
            "Fetch a fresh blockhash and rebuild the message with current pool state — a quote that is two minutes old is a different trade.",
            "Recalculate the priority fee, because the fee that was enough before the user's pause may not be now.",
            "Ask for the signature once, with a plain description of what the transaction does; a prompt that repeats after a refusal trains people to approve without reading.",
            "If the first attempt did reach a node (a rare double-send), check the signature in an explorer before building a second transaction — two swaps are not the same as one."
          ] },
          { fine: "A rejection costs nothing on chain. The only real cost is the minute of attention, which is why the correct fix is often a clearer prompt rather than a code change." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says nothing about the token, the pool or the price. A signature request can be perfectly formed, simulate cleanly and still be a bad trade, and the wallet's simulation only proves the instructions will not revert — not that the swap is fair, that the mint is safe, or that the recipient is who the site claims." },
          { warn: "Treat a signing request you did not expect as an attack, not an error. Sites that ask you to 'verify' or 'validate' a wallet by signing, or that hand you a transaction with an instruction you cannot read, are the standard drainer pattern; a wallet that refuses them is doing its job. Never enter a seed phrase to fix a signing error — no legitimate repair needs it." }
        ]
      }
    ],
    fix: {
      name: "Clear WalletSignTransactionError in four steps",
      intro: "Find the inner code, fix the condition it names, then rebuild the message instead of re-sending it.",
      steps: [
        ["Read the inner code", "Open the browser console and expand the error object: wallet-adapter keeps the wallet's own rejection at err.error, so 4001, 4100 and -32603 are visible there even when the app prints only the wrapper name."],
        ["Match the network and approve the site", "Check the wallet's network selector against the app's cluster, then look for the site in the wallet's trusted or connected apps. A revoked site returns 4100 before any signing is attempted."],
        ["Rebuild the message with a fresh blockhash", "If the approval took more than about a minute, the blockhash is stale. Fetch a new one, rebuild with current state, and ask for a signature rather than pushing the old bytes again."],
        ["Clear a wallet-side failure", "For -32603 or a bare 'failed to sign', unlock the extension, reconnect any hardware wallet, close duplicate wallet extensions and reload the tab. If it fails on every site, reinstall the wallet from a backed-up seed phrase."]
      ]
    },
    tools: [
      ["Glossary", "Blockhash, transaction message and signature defined, including the one-minute window that makes an old message fail.", "/glossary/"],
      ["Pre-trade 8-point gate", "The checks to run on a token before you sign anything a site hands you, so an approval request can be judged by what it touches.", "/#scanPanel"],
      ["Wallet X-ray", "What a wallet has signed and sent, useful when an attempt left no trace in the explorer and you need to prove nothing was sent.", "/#scanPanel"],
      ["Live token scans", "Written reads of mints that most often appear behind a signature request someone stopped to question.", "/scan/"]
    ],
    faq: [
      ["Why does Phantom show WalletSignTransactionError?", "Because signTransaction ended without producing a signature. Phantom rejects with an object carrying a code and a message, and the dApp's wallet adapter wraps that object in this name. The wrapper is not a diagnosis; the code inside it — 4001, 4100, -32603 — is what says whether the request was declined, the site unapproved or the wallet itself unable to sign."],
      ["Is anything charged when signing fails?", "No. A signature is created before a transaction is sent, so a failure at signing leaves no transaction to land and no fee to charge. The blockhash stays unused until it expires, which is why a corrected transaction built from the same state can still be signed and sent within its window."],
      ["What is error code 4001 in Phantom?", "The code Phantom and the other Solana providers use for 'the user rejected the request': the approval sheet was cancelled, closed or timed out. It is a decision rather than a fault, so a retry with the same prompt usually succeeds and the same prompt on every visit usually means the sheet is unclear."],
      ["Can a dApp sign a transaction without my approval?", "No. The key stays inside the wallet and every signature comes from an approval inside it. A site that appears to have signed for you either asked earlier and stored the result, or is showing a transaction it never sent. That is also why a signing prompt you did not expect is worth reading rather than approving."]
    ],
    related: ["send-transaction-error", "signature-verification-failed", "wallet-not-connected-error"]
  },

  /* ======================= 22 · sending ======================= */
  {
    slug: "send-transaction-error",
    code: "STE",
    short: "SendTransactionError",
    title: "SendTransactionError in Solana web3.js: Read the Logs It Throws",
    desc: "What SendTransactionError means in @solana/web3.js — the preflight logs it carries, the six inner failures behind it, and how to read them without an explorer.",
    keywords: "sendtransactionerror, solana web3.js sendtransaction error, failed to send transaction solana, sendtransactionerror logs, solana rpc send error, preflight failure skipPreflight, solana dapp transaction error",
    eyebrow: "Error 22 · Sending",
    h1: "SendTransactionError — the RPC refused the bytes before a leader took them",
    lede: "This is the error a dApp sees, not a wallet: @solana/web3.js throws SendTransactionError when sendTransaction or sendRawTransaction comes back with a failure, and the object it throws carries the thing everyone needs and almost nobody logs — the simulated transaction logs. One property away is the instruction that failed, the program that refused it and the amount by which it fell short. This page shows how to read that payload, the six failures that produce it most often, and why the correct retry is a status lookup rather than a second send.",
    definition: "SendTransactionError is the error @solana/web3.js raises when a sendTransaction or sendRawTransaction call fails: either the RPC's preflight simulation returned an error or the node rejected the request, and the thrown object carries the simulation logs, the transaction message and the underlying error.",
    quick: {
      head: "The error object already contains the answer — log err.logs before anything else",
      lines: [
        "<b>What you see:</b> <code>SendTransactionError: failed to send transaction: Transaction simulation failed</code>, usually followed by a stack trace that names nothing useful. <code>err.logs</code> and <code>err.getLogs(connection)</code> hold the program's own lines.",
        "<b>Preflight is the default:</b> with <code>skipPreflight: false</code> the node simulates first, so most of these errors never reached a leader and no fee was charged.",
        "<b>The inner error names a page:</b> 'Blockhash not found', 'insufficient funds for fee', 'account already in use', 0x1, 6001, AccountNotInitialized — each is a different fix, and the logs say which.",
        "<b>Check before re-sending:</b> a send can fail at the client while the transaction still lands. Look the signature up with <code>getSignatureStatuses</code> before building a second one."
      ]
    },
    sections: [
      {
        h2: "What the library actually threw",
        blocks: [
          { p: "web3.js wraps two different events in the same class. The first is a preflight failure: the RPC simulated the transaction, the simulation returned an error, and the node refused to forward the bytes. The second is a send failure: the node accepted the request but could not process it — a blockhash it does not know, a signature that does not verify, a message over the packet limit, a rate limit, or a node that is behind." },
          { p: "The wrapper's message is generated from those cases and is deliberately short. The payload is where the detail lives, and it is the same payload in both branches: <code>logs</code>, <code>transactionLogs</code>, <code>transactionMessage</code> and, in newer versions, an <code>error</code> field with the RPC's own error object." },
          { table: {
            head: ["Property", "What it holds", "Why it matters"],
            rows: [
              ["err.logs", "The simulation's program logs, one line per msg! call and runtime event", "The failing program usually names its own reason here, including amounts and limits"],
              ["err.transactionLogs", "The same lines, grouped per instruction in some versions", "Shows which instruction of a multi-step route produced them"],
              ["err.transactionMessage", "The message that was sent, base58 or decoded", "Confirms the accounts and the blockhash you thought you sent"],
              ["err.error", "The RPC's raw error object, when the node returned one", "Carries the JSON-RPC code for transport-level failures"],
              ["err.signature", "Present when the node answered after accepting the bytes", "The value to look up before assuming nothing landed"]
            ]
          } },
          { note: "A catch block that prints <code>err.message</code> and discards the object is the single most common reason a Solana bug takes an afternoon instead of a minute. Log the object once, and every later report carries its own diagnosis." }
        ]
      },
      {
        h2: "The six failures behind most SendTransactionError reports",
        blocks: [
          { ol: [
            "<b>Blockhash not found.</b> The message was built too long ago, or against a different cluster. The node has no record of that hash, so it refuses before simulating anything. Rebuild from a fresh <code>getLatestBlockhash</code>.",
            "<b>Insufficient funds for fee.</b> The fee payer cannot cover 5,000 lamports per signature plus the priority fee. Common when the payer is a freshly generated keypair or a wallet holding only tokens.",
            "<b>Account already in use.</b> A create-account instruction reused a keypair that already exists on chain — typical in scripts and tests that hardcode a key.",
            "<b>Custom program error inside the simulation.</b> 0x1, 6001, AccountNotInitialized, ConstraintSeeds: the program ran and refused, and the logs carry the code and the accounts.",
            "<b>Transaction too large.</b> Over 1,232 bytes after encoding. A route with many accounts, or an address that needed a lookup table that was not passed.",
            "<b>Transport failures.</b> 429 for rate limits, 503 for a node that is behind or syncing, and a socket that closes mid-request. These are the only cases where the transaction's fate is genuinely unknown."
          ] },
          { p: "The first five are decisions: the node or the program said no and nothing was written. The last is the one that requires a lookup, because a timeout at the client does not mean the bytes were dropped — a leader may already have processed them." }
        ]
      },
      {
        h2: "Getting the logs the wrapper hides",
        blocks: [
          { p: "If the error object is gone, reproduce the failure without spending anything. Build the same transaction, then call <code>simulateTransaction</code> with <code>sigVerify: false</code>, <code>replaceRecentBlockhash: true</code> and <code>innerInstructions: true</code>. The response repeats the error, the logs and the units consumed, and it costs no fee." },
          { ul: [
            "<b>logs</b> — the program's own messages, which on aggregator routes name the pool that refused and the price it saw.",
            "<b>err</b> — the structured instruction index and program error, the same value the wallet would have shown.",
            "<b>unitsConsumed</b> — what to put in <code>setComputeUnitLimit</code>, with a margin, so the next attempt does not run out.",
            "<b>accounts</b> — post-simulation state for the addresses you asked for, which shows whether the balance you assumed was real."
          ] },
          { p: "When the failure is in the send path rather than the simulation, the node's own error is all there is. A 429 needs a backoff and, usually, a different endpoint; a 503 needs a node that is caught up; a closed socket needs a retry with the same signed bytes, which is safe because a signature can land only once." }
        ]
      },
      {
        h2: "Retrying without sending twice",
        blocks: [
          { p: "A transaction is identified by its signature, and a signature can be processed at most once. That makes a resend of the same signed bytes idempotent — the worst case is that the node answers 'already processed'. It also means a retry is only safe while the signature is unchanged." },
          { ol: [
            "Take the signature before the first send, so it exists even when the call throws.",
            "After any transport failure, call <code>getSignatureStatuses</code> with that signature before doing anything else.",
            "If the status is confirmed or finalized, stop: the transaction landed and a retry would build a second, different one.",
            "If the status is unknown and the blockhash has expired, rebuild the transaction — a new blockhash means a new signature and a genuinely new attempt.",
            "If the status is unknown and the blockhash is still valid, resend the same bytes to a healthy endpoint with <code>skipPreflight: true</code> and a short poll loop."
          ] },
          { fine: "Resending with a new blockhash inside an automatic retry helper is how a single swap becomes two. The blockhash belongs to the attempt, not to the loop." }
        ]
      },
      {
        h2: "When the error is a simulation of your own bug",
        blocks: [
          { p: "Many SendTransactionError reports come from code that is correct on the happy path and wrong on the second call: an associated token account created twice, a PDA initialised without checking, a route built from a quote fetched before the wallet prompt. The error text points at the program, but the fix is in the client's ordering." },
          { ul: [
            "<b>Create what may already exist</b> with an idempotent instruction, or check for the account first instead of assuming it is absent.",
            "<b>Fetch the quote as late as possible</b>, and re-fetch if the approval took more than a few seconds, so the amounts in the message match the pool at signing time.",
            "<b>Set the compute limit from the simulation</b> rather than a constant, so a heavier route does not fail on a limit that was tuned for a light one.",
            "<b>Keep the error object in your logs,</b> once, with the signature: the next report of the same bug arrives with its diagnosis attached."
          ] }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It describes a send, not a trade. A transaction that throws SendTransactionError may be a perfectly good trade that hit a stale blockhash, and a transaction that sends cleanly can still be a bad one — the error surface knows nothing about the mint, the pool depth or the price you are about to accept." },
          { warn: "A dApp that retries on this error by rebuilding silently can move your balance twice. If a page offers to 'retry automatically', confirm in the wallet history or an explorer that the first attempt did not land before approving the second." }
        ]
      }
    ],
    fix: {
      name: "Fix SendTransactionError in four steps",
      intro: "Log the error object, read the inner failure, and check the signature before sending anything again.",
      steps: [
        ["Log the whole error object", "Print err.logs and err.error rather than err.message. The program's own lines name the failing instruction and the code, which is what turns a stack trace into a diagnosis."],
        ["Read the inner failure", "Blockhash not found means rebuild from a fresh blockhash; insufficient funds for fee means the payer needs lamports; a custom program error means the program refused and the logs carry its code and amounts."],
        ["Check the signature before retrying", "Call getSignatureStatuses with the signature you generated. If it is confirmed, the send succeeded despite the error and a second transaction would be a second swap."],
        ["Resend the same bytes or rebuild once", "While the blockhash is valid, resending identical bytes is safe and idempotent. Once it expired, rebuild with a new blockhash and a new compute limit from a fresh simulation."]
      ]
    },
    tools: [
      ["Glossary", "Blockhash, simulation, preflight and signature defined in the order a send actually uses them.", "/glossary/"],
      ["Pre-trade 8-point gate", "The checks worth running before a transaction is built, so a client bug and a bad trade are not confused.", "/#scanPanel"],
      ["RugCheck panel", "Mint and freeze authority, decimals and supply, the account facts that decide whether a create or transfer can succeed.", "/#scanPanel"],
      ["Live token scans", "Worked reads of real mints, useful when the failing instruction depends on a mint's accounts.", "/scan/"]
    ],
    faq: [
      ["What is SendTransactionError in Solana web3.js?", "It is the error the library throws when sendTransaction or sendRawTransaction fails, and it bundles the RPC's answer into one object. When preflight ran, that object carries the simulation logs, which name the instruction and the program error behind the generic message; when the node refused the bytes, it carries the JSON-RPC error instead."],
      ["Was my transaction sent when SendTransactionError appears?", "Usually not: with preflight on, the node simulated and refused, so nothing reached a leader and no fee was charged. The exception is a transport failure such as a timeout or a closed socket, where the bytes may already have landed — which is why the signature should be checked before any retry."],
      ["How do I read the logs from a SendTransactionError?", "Read err.logs on the caught object, or call err.getLogs(connection) in newer web3.js versions. If the object was already discarded, rebuild the transaction and call simulateTransaction with sigVerify false and replaceRecentBlockhash true: it returns the same logs, the structured error and the compute used, at no cost."],
      ["Is it safe to retry after this error?", "With the same signed bytes and the same blockhash, yes: a signature can be processed at most once, so the worst case is an 'already processed' answer. With a rebuilt transaction and a new blockhash it is a new attempt that can land twice, so check the first signature's status before rebuilding."]
    ],
    related: ["wallet-sign-transaction-error", "insufficient-funds-for-fee", "blockhash-not-found-expired"]
  },

  /* ======================= 23 · Anchor 2000 ======================= */
  {
    slug: "anchor-constraint-mut-2000",
    code: "2000",
    short: "AnchorError 2000 ConstraintMut",
    title: "AnchorError 2000 ConstraintMut: The Account Was Not Writable",
    desc: "How to fix AnchorError 2000 ConstraintMut on Solana — where the writable flag is set, why a client's account meta is usually the cause, and the three checks that prove it.",
    keywords: "anchorerror 2000, constraintmut, anchor error constraint mut, solana account not writable, anchor mut constraint, read only account solana, anchor 2000 fix",
    eyebrow: "Error 23 · Anchor programs",
    h1: "AnchorError 2000 ConstraintMut — the instruction tried to write a read-only account",
    lede: "Anchor's mut constraint is a claim about the message, not about the program: this account is passed as writable, so the runtime will let the instruction change its lamports or its data. Code 2000 is that claim being false. The program logic may be perfect and the account perfectly real; what failed is the account meta the transaction carried, which is why the fix is almost always in the client that built the message rather than in the handler that received it.",
    definition: "AnchorError 2000 ConstraintMut means an Anchor #[account(mut)] constraint failed: the account was passed to the instruction without the writable flag, so the runtime would reject any change to its lamports or data and the generated constraint check refuses the instruction first.",
    quick: {
      head: "The account arrived read-only, so the program refused before changing anything",
      lines: [
        "<b>What you see:</b> <code>AnchorError caused by account: vault. Error Code: ConstraintMut. Error Number: 2000. Error Message: A mut constraint was violated.</code>",
        "<b>Where the flag lives:</b> in the transaction message's account metas, not in the account data. A client that lists an account once as read-only makes the whole instruction read-only for that key.",
        "<b>The usual cause:</b> a hand-built <code>AccountMeta</code> without <code>isWritable: true</code>, or an Anchor client built from an older IDL where the field was not marked mutable.",
        "<b>Not a token problem:</b> the mint, the balance and the owner are all still true. Only the permission to write is missing, and nothing was changed."
      ]
    },
    sections: [
      {
        h2: "What mut actually checks",
        blocks: [
          { p: "Every account in a Solana message carries two flags: whether it must sign, and whether it may be written. The runtime builds one list of accounts per transaction, and an instruction can only write an account that appears in that list as writable. Anchor's <code>#[account(mut)]</code> becomes a check at the start of the handler: is this key flagged writable in the message the runtime passed in?" },
          { p: "That check runs before any business logic. A program that would have returned a clean error about an amount instead returns 2000, because the runtime would never have allowed the write that follows. The error is a permission error at the message level, dressed in the program's own vocabulary." },
          { ul: [
            "<b>It is per message, not per instruction.</b> If the same key appears in two instructions, the message-level flag is what counts, and clients that merge duplicates inconsistently produce exactly this error.",
            "<b>It says nothing about ownership.</b> A writable account can still be owned by another program; that failure is a different error, and it comes later.",
            "<b>It does not mean the account is read-only on chain.</b> Every account is writable by its owner. The flag describes this message and this instruction only."
          ] }
        ]
      },
      {
        h2: "The three ways the flag goes missing",
        blocks: [
          { ol: [
            "<b>A hand-built account meta.</b> Code that constructs <code>new TransactionInstruction({ keys: [...] })</code> defaults every key to read-only and non-signer. An account the program will write needs <code>{ pubkey, isSigner: false, isWritable: true }</code>, and forgetting one field is the most common cause of 2000 in a dApp.",
            "<b>An Anchor client built from a stale IDL.</b> The generated client marks accounts writable from the IDL's <code>isMut</code>. If the program added a <code>mut</code> after the IDL in the client was generated, the client builds a read-only account while the program expects otherwise — the code was right when it was generated.",
            "<b>A duplicate key resolved the wrong way.</b> When the same account appears in several instructions, a client that deduplicates accounts by key can keep the read-only entry and drop the writable one. The message then contains one entry, flagged read-only, and every instruction that writes it fails."
          ] },
          { table: {
            head: ["Symptom", "Likely cause", "Check"],
            rows: [
              ["Fails on the first instruction, always", "Account meta built by hand without isWritable", "Log the compiled message and read the flags per key"],
              ["Worked before an upgrade", "IDL in the client is older than the program", "Regenerate the client from the deployed IDL"],
              ["Fails only for some accounts", "A conditional branch adds a write path", "Compare the account list of a passing and a failing call"],
              ["Fails in a bundle or a route", "Two instructions disagree about the same key", "Count the occurrences of that key in the message"],
              ["Passes in tests, fails in the app", "Tests use the Anchor client, the app builds metas", "Build the same instruction both ways and compare"]
            ]
          } }
        ]
      },
      {
        h2: "Reading the message to prove it",
        blocks: [
          { p: "The compiled message is the only authority. Serialize the transaction before signing and decode it: <code>Message.from(buffer)</code> gives <code>accountKeys</code> and, more importantly, the header plus the ordered key list where the first <code>numReadonlySignedAccounts</code> and <code>numReadonlyUnsignedAccounts</code> decide which keys are read-only." },
          { p: "A quicker check is to search the account keys for the failing key's index and compare that index with the boundary the header sets. If the index falls in the read-only range, the client is the bug; if it falls outside, the program is asking for a write on an account that should be read-only, and the handler's attribute list is the thing to read." },
          { note: "Simulation shows the same thing without a wallet: <code>simulateTransaction</code> returns the error and the logs, and the logs name the account by declaration. Run it once with the meta fixed and once without, and the two log lines differ only in the code that failed." }
        ]
      },
      {
        h2: "Fixing it on the client",
        blocks: [
          { p: "The fix is one flag per account, but where to put it depends on how the instruction is built." },
          { ul: [
            "<b>With the Anchor client:</b> regenerate from the deployed IDL. The <code>accounts</code> object then carries the mutability, and hand-writing metas is no longer needed.",
            "<b>With a raw TransactionInstruction:</b> set <code>isWritable: true</code> on every account the program writes — the vault, the position, the token account being debited, and any account created in the same instruction.",
            "<b>With a CPI:</b> the caller's meta decides. A program that passes an account to a CPI as read-only gets 2000 from the callee even though the caller's own constraint said mut.",
            "<b>With a lookup table:</b> the table supplies addresses, not flags. A writable account loaded through a lookup table still needs its writable flag in the instruction's account list."
          ] }
        ]
      },
      {
        h2: "When the program is the one that is wrong",
        blocks: [
          { p: "Sometimes the handler writes an account it never declared mutable. That happens most often when a field is added to a struct and the attribute list is not updated, or when an instruction writes a fee vault through a helper that takes a read-only reference. The result is a program that compiles, deploys and fails on the one path that writes." },
          { p: "The honest fix there is to add <code>mut</code> to the declaration — and to check whether the new write is something the program should be allowed to do at all. A vault that becomes writable for convenience is a vault that an attacker can now reach through any instruction that passes it." },
          { warn: "Do not 'fix' 2000 by marking every account writable in the client. The runtime charges for writable accounts, the message grows, and a program that receives write access it did not ask for can change state a reviewer never expected." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It carries nothing about the token, the price or the balance. It is a builder's error, seen in development and in clients that outgrew their IDL, and a program that returns it is behaving exactly as its constraints intend — failing before a write instead of half way through one." },
          { p: "For a user, the practical reading is that nothing happened: no lamports moved, no account changed. The transaction either never reached a leader or was rolled back in full, so the only cost is the fee on a landed attempt." }
        ]
      }
    ],
    fix: {
      name: "Fix AnchorError 2000 in four steps",
      intro: "Find the account the program wanted to write, prove its flag in the compiled message, and set it where the instruction is built.",
      steps: [
        ["Read the account name in the error", "The message names the declaration, such as vault or position. Open that #[account(...)] line in the program and confirm it carries mut, which is the permission the message has to grant."],
        ["Decode the message and read the flag", "Serialize before signing and check the failing key's index against the read-only boundary in the message header. If it sits inside the read-only range, the client built the wrong meta."],
        ["Set isWritable where the instruction is built", "In a raw instruction, add isWritable: true to that account's meta. With the Anchor client, regenerate from the deployed IDL so the generated accounts object carries the mutability."],
        ["Repair duplicates and CPIs", "If the key appears more than once, keep one writable entry rather than a read-only one. If the failure comes from a cross-program call, set the flag in the calling program's meta for that account."]
      ]
    },
    tools: [
      ["Glossary", "Account meta, writable flag and the message header, defined with what each one changes about an instruction.", "/glossary/"],
      ["Pre-trade 8-point gate", "For the user-facing side of a dApp failure: what to check before assuming the token is at fault.", "/#scanPanel"],
      ["RugCheck panel", "Ownership and authorities, so a message-level permission error is not mistaken for a token problem.", "/#scanPanel"],
      ["Guides", "The longer methods behind account layouts and instruction building, with worked examples.", "/guides/"]
    ],
    faq: [
      ["What does AnchorError 2000 ConstraintMut mean?", "It means a #[account(mut)] constraint failed: the account was passed to the instruction without the writable flag in the transaction message, so the runtime would refuse any change to its lamports or data and Anchor's generated check rejects the instruction before the handler runs. The account itself is usually real and correct."],
      ["How do I make an account writable in a Solana transaction?", "Set isWritable: true on that account's meta when the instruction is built, or mark it mutable in the program's IDL so the Anchor client does the same. With a raw TransactionInstruction, keys default to read-only and non-signer, so every account the program writes needs the flag set explicitly."],
      ["Why did 2000 start after a program upgrade?", "Because the client's IDL is older than the deployed program. If the program added mut to an account, the generated client still marks it read-only, and the message it builds no longer matches what the program checks. Regenerate the client from the deployed IDL and the mismatch disappears."],
      ["Can a read-only account still be read by the program?", "Yes. Read-only is a statement about writing for this message: the program can read lamports, owner, data and the key itself. It cannot debit lamports, change data, close the account or write a discriminator, and any instruction that needs to do so fails with this error."]
    ],
    related: ["anchor-constraint-signer-2002", "anchor-account-discriminator-mismatch-3002", "account-owned-by-wrong-program"]
  },

  /* ======================= 24 · Anchor 2002 ======================= */
  {
    slug: "anchor-constraint-signer-2002",
    code: "2002",
    short: "AnchorError 2002 ConstraintSigner",
    title: "AnchorError 2002 ConstraintSigner: The Account Did Not Sign",
    desc: "How to fix AnchorError 2002 ConstraintSigner on Solana — why a valid account fails the signer check, what a PDA needs instead, and how CPI signer privileges work.",
    keywords: "anchorerror 2002, constraintsigner, anchor error signer, solana signer constraint, anchor 2002 fix, account did not sign solana, invoke_signed pda signer",
    eyebrow: "Error 24 · Anchor programs",
    h1: "AnchorError 2002 ConstraintSigner — a signature the message does not carry",
    lede: "A signer constraint is the strongest claim an instruction can make about an account: not just that this account exists, but that its key holder agreed to this exact transaction. Code 2002 says the message did not carry that agreement. The account can be the right one, owned by the right program and passed in the right position; what is missing is a signature, and where that signature has to come from is the whole question this page answers.",
    definition: "AnchorError 2002 ConstraintSigner means an Anchor #[account(signer)] constraint failed: the account appears in the transaction message without the signer flag, so no signature from that key was required or verified for this transaction.",
    quick: {
      head: "The account is right, the signature is missing — and a PDA cannot sign by itself",
      lines: [
        "<b>What you see:</b> <code>AnchorError caused by account: authority. Error Code: ConstraintSigner. Error Number: 2002. Error Message: A signer constraint was violated.</code>",
        "<b>Two audiences:</b> a wallet user whose transaction was built without that account as a signer, and a program author whose CPI needs a PDA signature that only <code>invoke_signed</code> can provide.",
        "<b>A PDA never signs</b> with a private key. The program signs for it with the seeds, and the callee sees it as a signer only if the caller passed the seeds in <code>invoke_signed</code>.",
        "<b>Nothing changed:</b> the check runs at instruction start, so the transaction failed before any state was written."
      ]
    },
    sections: [
      {
        h2: "What a signature proves, and what the flag proves",
        blocks: [
          { p: "Solana verifies signatures against the message, not against an instruction. The message header lists how many of the first keys must be signers, and the runtime checks that each one has a valid signature over the serialized message. An instruction's account list then marks which of those keys it expects to be a signer; Anchor's <code>signer</code> constraint reads that mark." },
          { p: "So 2002 can be true in two different ways: the account never had a signer flag in the message, or it had one and the runtime never saw a valid signature. Anchor reports the same code for both because, from inside the program, both look like 'this account is not a signer'." },
          { ul: [
            "<b>Flag first.</b> A client that passes a real key as a non-signer produces a message the program rejects, without any signature being asked for.",
            "<b>Signature second.</b> A client that sets the flag but cannot sign — a key it does not hold — gets a runtime signature-verification failure before the program runs at all.",
            "<b>PDAs are the third case.</b> They have no key to sign with, so only a program can make them signers, and only inside a cross-program invocation."
          ] }
        ]
      },
      {
        h2: "The three causes, in order of frequency",
        blocks: [
          { ol: [
            "<b>The client forgot the signer flag or the signature.</b> Building an instruction by hand defaults every account to non-signer; adding the flag without adding the keypair to the signers list produces a message that claims a signature it does not carry.",
            "<b>The signer is a different account than the one passed.</b> A session key, a delegate, or a wallet that switched accounts after the transaction was built. The key in the message is not the key that signed, so the check names an account that looks correct in the app's own UI.",
            "<b>The program is calling another program.</b> A CPI passes accounts to a callee; a PDA must be made a signer with <code>invoke_signed</code> and the exact seeds, and a wallet key must already be a signer in the outer message, because a program cannot add a signature it was not given."
          ] },
          { table: {
            head: ["Where you see it", "What is missing", "Fix"],
            rows: [
              ["A dApp's own instruction", "isSigner: true, or the keypair in the signers array", "Build the meta and the signer list from the same source"],
              ["After switching wallet accounts", "The message was built for the old public key", "Rebuild the transaction after connect returns"],
              ["Inside a CPI", "invoke_signed with the PDA seeds and bump", "Pass the seeds; the callee then sees a signer"],
              ["A multisig or Squads vault", "The vault signs through an inner instruction", "Let the multisig execute; do not pass the vault as a direct signer"],
              ["A test that passes alone", "The test wallet is the payer and signs by default", "Add the signer explicitly; do not rely on the payer flag"]
            ]
          } }
        ]
      },
      {
        h2: "Making a PDA a signer",
        blocks: [
          { p: "A program-derived address has no private key, so it can never produce a signature. What it can have is a program that derives it and signs on its behalf: <code>invoke_signed</code> takes the same instruction as <code>invoke</code> plus a list of seed arrays and bumps, and the runtime treats each derived address as a signer for the duration of that call." },
          { ol: [
            "Derive the account with <code>find_program_address</code> in the caller, keeping the seeds in the exact order and encoding the callee will use.",
            "Pass the bump that derivation returned; a different bump derives a different address, which is not a signer for this account.",
            "Call <code>invoke_signed</code> with the seeds and the account list that marks the PDA as a signer.",
            "Confirm the callee's own constraint is <code>signer</code> and not <code>mut</code> alone — a constraint that expects a signature needs the signed invocation, not just a writable account."
          ] },
          { note: "The seeds must be the caller's seeds for the callee's program id. Using the caller's own program id derives an address that is not the one the callee checks, and the failure is 2002 with an account name that looks correct." }
        ]
      },
      {
        h2: "Why a proxy or a session key breaks it",
        blocks: [
          { p: "Wallets and apps that let one key act for another — session keys, delegate approvals, relayer patterns — all run into the same wall: a signature proves the key that signed, and the program checks the key it was given. If the program requires the owner's signature, a session key cannot stand in for it, however the app's UI frames it." },
          { ul: [
            "<b>Delegates work where the program checks a delegate,</b> not where it checks the owner. A token approval is a delegate pattern because the token program was written for it.",
            "<b>A relayer can pay the fee</b> while the user signs; the fee payer is a separate account and does not change who signed the instruction.",
            "<b>A multisig owns accounts through a vault PDA,</b> and the vault signs by CPI — not by any single member's signature in the outer message."
          ] }
        ]
      },
      {
        h2: "Proving which key was expected",
        blocks: [
          { p: "The error names the declaration, and the declaration's constraints name the account. Compare that with the compiled message's signer list: the number of required signatures is in the header, and the keys that must sign are the first entries. If the account the program asked for is not in that range, the client never asked for its signature." },
          { p: "For a CPI failure, the outer transaction can be perfectly signed and the inner call can still fail, because a signature in the outer message does not automatically mark every inner account as a signer. Read the callee's constraint and the caller's account list for that instruction side by side; the mismatch is always visible there." },
          { fine: "Simulation reproduces it without a wallet: <code>simulateTransaction</code> with <code>sigVerify: false</code> still runs the program, so an inner 2002 appears with its logs and the account name." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says nothing about the trade, the amount or the pool. It is a permission error, and a program that returns it is refusing to act on an unsigned account — which is the behaviour a signer constraint exists to produce." },
          { warn: "A page that offers to 'add the missing signature' for you is a page asking for your key. Signatures come from the wallet, one transaction at a time; no legitimate fix needs a seed phrase, a private key export or a signature over an unrelated message." }
        ]
      }
    ],
    fix: {
      name: "Fix AnchorError 2002 in four steps",
      intro: "Find out whether the message lacked the flag, the signature or the signed invocation, and supply exactly that.",
      steps: [
        ["Read the account name and its constraint", "The error names the declaration; open its #[account(...)] line and confirm the program requires a signature rather than mere mutability. That tells you which of the three causes you are looking at."],
        ["Check the message's signer list", "Decode the compiled message: the header states how many keys must sign, and they are the first keys. If the failing account is not among them, the client never requested its signature."],
        ["Build the flag and the signature together", "Set isSigner: true on the meta and include that keypair in the signers passed to the send. A flag without a signature fails verification, and a signature without the flag fails this constraint."],
        ["Use invoke_signed for a PDA", "In a cross-program call, derive the address with the callee's seeds in order, pass the canonical bump and call invoke_signed so the runtime treats the PDA as a signer for that call."]
      ]
    },
    tools: [
      ["Glossary", "Signer, message header, PDA and invocation defined, with what each one proves about a transaction.", "/glossary/"],
      ["Pre-trade 8-point gate", "The checks that belong before an approval, so a signature request is judged by what it will authorise.", "/#scanPanel"],
      ["Wallet X-ray", "Read what a wallet has signed, which settles whether a missing signature ever existed.", "/#scanPanel"],
      ["Guides", "Worked methods for reading transactions and instructions without trusting a UI.", "/guides/"]
    ],
    faq: [
      ["What is AnchorError 2002 ConstraintSigner?", "It is a failed #[account(signer)] constraint: the account was passed to the instruction without being a signer in the transaction message, so the runtime did not require or verify a signature from that key. Anchor's generated check reports it before the handler runs, so no state was changed."],
      ["How does a PDA sign a transaction it has no key for?", "It does not sign; the program that derives it signs on its behalf. invoke_signed takes the instruction plus the seed arrays and bump, the runtime re-derives the address, and for that call only the derived account is treated as a signer. Outside that call the same address is an ordinary account with no signature."],
      ["Why does the same transaction work in my test but fail in the app?", "Tests often sign with the payer keypair, which is a signer in every message, so an account that should have carried its own signature passes by accident. In the app that key is a non-signer, and the constraint fails. Add the signer explicitly and the two environments behave the same."],
      ["Can a program add a signature to an account it received?", "No. A program can only make a PDA it derives a signer, and only inside invoke_signed. For any other key the signature has to be present in the outer message before the program runs, which is why an inner call cannot promote an unsigned wallet account to a signer."]
    ],
    related: ["signature-verification-failed", "anchor-constraint-mut-2000", "wallet-sign-transaction-error"]
  },

  /* ======================= 25 · Anchor 3002 ======================= */
  {
    slug: "anchor-account-discriminator-mismatch-3002",
    code: "3002",
    short: "AnchorError 3002 DiscriminatorMismatch",
    title: "AnchorError 3002 AccountDiscriminatorMismatch: Wrong Account Type",
    desc: "How to fix AnchorError 3002 AccountDiscriminatorMismatch on Solana — what the first eight bytes of an account prove, and the four ways the wrong account arrives.",
    keywords: "anchorerror 3002, accountdiscriminatormismatch, anchor 3002 fix, solana account discriminator, anchor account type mismatch, solana account data invalid, anchor deserialize error",
    eyebrow: "Error 25 · Anchor accounts",
    h1: "AnchorError 3002 AccountDiscriminatorMismatch — this account is another type",
    lede: "Anchor tags every account its programs own with an eight-byte prefix derived from the account's type name. Before deserializing, it compares that prefix with the type the instruction declared, and code 3002 is the comparison failing. The account exists, is owned by the right program and has data; it is simply a different kind of thing than the instruction asked for, which is why the fastest fix is to look at the first eight bytes rather than at the whole account.",
    definition: "AnchorError 3002 AccountDiscriminatorMismatch means the first eight bytes of an account do not match the discriminator of the account type the instruction expects, so Anchor refuses to deserialize it — usually because a different account type, an uninitialised account or a hand-written account was passed.",
    quick: {
      head: "Eight bytes at the front of the account say what it is — and they say it is something else",
      lines: [
        "<b>What you see:</b> <code>AnchorError caused by account: position. Error Code: AccountDiscriminatorMismatch. Error Number: 3002.</code> The account name is Anchor's declaration, not a hint about which account was actually passed.",
        "<b>The prefix is derived, not stored by hand:</b> the first eight bytes are the beginning of <code>sha256('account:' + TypeName)</code>, written when the account was initialised.",
        "<b>Four usual causes:</b> the wrong account type passed, an account that was never initialised (all zeros), an account created outside Anchor, or a program upgrade that renamed or replaced the type.",
        "<b>Nothing was read or written:</b> the check runs before deserialization, so no state changed and the fee is the only cost."
      ]
    },
    sections: [
      {
        h2: "What the discriminator is",
        blocks: [
          { p: "Anchor's account types are Rust structs, and two structs can have identical layouts: same field count, same sizes, same order. Layout alone therefore cannot tell a Position from a Vault. Anchor solves that by writing a tag: the first eight bytes of <code>sha256(\"account:Position\")</code>, stored as the first eight bytes of the account data when the account is created." },
          { p: "Every generated instruction reads those eight bytes and compares them with the expected tag before it deserializes. A mismatch is a hard stop: the program does not attempt to interpret the rest of the data, which is what keeps a Vault from being read as a Position with plausible values." },
          { ul: [
            "<b>It is not the owner check.</b> Ownership says which program may write the account; the discriminator says which type inside that program it is.",
            "<b>It is not a checksum.</b> It proves the type, not that the data is sane; a corrupted Position still has a valid tag.",
            "<b>It is stable for a given name.</b> Renaming the struct changes the tag, which is why a rename is a data migration and not a refactor."
          ] }
        ]
      },
      {
        h2: "The four ways the wrong account arrives",
        blocks: [
          { ol: [
            "<b>The client passed a different account type.</b> A vault where a position was expected, or a config account where the per-user account was expected. This is common with clients that derive addresses from a seed list and get one seed wrong: the address is real, its type is not.",
            "<b>The account was never initialised.</b> Its data is zeroed, so the first eight bytes are zeros and match nothing. Anchor reports this as 3001 AccountDiscriminatorNotFound in some paths and 3002 in others, depending on whether the account is empty or merely wrong.",
            "<b>The account was created outside Anchor.</b> A hand-built account with the right size and fields but no tag fails at the first comparison. Layout compatibility without the prefix is not compatibility.",
            "<b>The type changed under an existing deployment.</b> A struct renamed, split or replaced leaves old accounts carrying the old tag; the new code expects a tag those accounts never had."
          ] },
          { table: {
            head: ["What the account data starts with", "Reading", "Fix"],
            rows: [
              ["Eight bytes of a different known type", "Wrong account passed", "Compare the derived address with the one the program expects"],
              ["All zeros, length 0 or 8", "Account exists but was never initialised", "Initialise it, or create it in the same transaction"],
              ["Eight bytes of an old type name", "Account predates a rename", "Migrate the account, or keep the old type for old data"],
              ["A tag that is not eight bytes of hash", "Written by something other than Anchor", "Recreate the account through the program's init path"],
              ["Right tag, wrong length", "Type matches, data truncated", "Check the account size against the struct's space"]
            ]
          } }
        ]
      },
      {
        h2: "Reading the first eight bytes yourself",
        blocks: [
          { p: "An explorer shows account data as base64 or as a byte array, and the first eight bytes are the tag. Take them and compare with the type you expect: the value is the leading eight bytes of the SHA-256 of <code>account:</code> followed by the struct name, which you can compute for any candidate type in a few lines." },
          { ol: [
            "Open the account in an explorer and read the first eight bytes of the data field.",
            "Compute the tag for each candidate type name: <code>sha256(\"account:Position\").slice(0, 8)</code>.",
            "Match the bytes you read with the type they belong to; the name that matches is what the instruction actually received.",
            "Compare the account's address with the address the program derives for the name it wanted, and the difference is the bug."
          ] },
          { note: "A raw struct without the <code>#[account]</code> macro has no discriminator, so a program that mixes both styles has accounts of two kinds with the same owner. That mixture is legitimate but makes 3002 far more likely during development." }
        ]
      },
      {
        h2: "Fixing it without a migration",
        blocks: [
          { p: "Most 3002s are a client bug and need nothing on chain. The account the instruction wanted is derivable, and the account it got is derivable too, so the fix is to compare the two derivations and correct the seeds." },
          { ul: [
            "<b>Check the seed order</b> in the client against the program's declaration; a swapped pair of seeds derives a real account of another type.",
            "<b>Check the program id</b> used for the derivation; the same seeds under a different deploy give a different account.",
            "<b>Check the instruction's account order</b> in a hand-built message; one misplaced account shifts every later one, and the error names the declaration that received the wrong thing.",
            "<b>Initialise before reading:</b> a read that runs before the create instruction in the same transaction sees an account that does not exist yet."
          ] }
        ]
      },
      {
        h2: "When the type really did change",
        blocks: [
          { p: "A rename is a data change. If the program renames Position to UserPosition, every existing account keeps the old tag and the new code rejects them all. Anchor offers a way out — a discriminator override, or an explicit version field in the account — but each one means the program now reads data written by an older version of itself, which is a compatibility promise someone has to keep." },
          { p: "For a program that is still in development, the cheapest migration is to close and recreate the accounts, because nothing valuable depends on them. For a deployed program holding user state, the migration is a separate instruction with its own tests, and the old tag has to be accepted until every account has moved." },
        { warn: "Never patch a live account's discriminator by hand. The tag is what makes deserialization safe; rewriting it tells the program to read one type's bytes as another's, and the resulting state can be worse than a failed transaction." }
      ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says nothing about the token, the pool or the amount. A program returning 3002 is protecting itself from reading the wrong data, and the protection working is a good outcome — the transaction failed closed, with no partial write." }
        ]
      }
    ],
    fix: {
      name: "Fix AnchorError 3002 in four steps",
      intro: "Read the account's tag, name the type it actually is, and compare the address you passed with the one the instruction derives.",
      steps: [
        ["Read the first eight bytes", "Open the account the error names in an explorer and take the first eight bytes of its data. Those bytes identify the account's type; all zeros mean it was never initialised."],
        ["Compute the tag for the expected type", "Hash 'account:' plus the struct name and keep the leading eight bytes. If the bytes differ, the instruction received a different type than it declared."],
        ["Compare the two derivations", "Derive the address the program wanted with the declared seeds, in order, under the deployed program id, and compare it with the account that was passed. A seed order or program id difference explains most cases."],
        ["Initialise or migrate deliberately", "If the account exists but is empty, create it through the program's init path first. If the type name changed in a deployed program, write a migration rather than rewriting the tag by hand."]
      ]
    },
    tools: [
      ["Glossary", "Account layout, discriminator and PDA defined, with what each one guarantees about account data.", "/glossary/"],
      ["Pre-trade 8-point gate", "The account-level checks worth running before a program reads state on your behalf.", "/#scanPanel"],
      ["RugCheck panel", "Owner, authority and decimals, so an account-type failure is not mistaken for a token being unsafe.", "/#scanPanel"],
      ["Guides", "Longer methods for reading accounts and instructions directly from public data.", "/guides/"]
    ],
    faq: [
      ["What is a discriminator in an Anchor account?", "An eight-byte tag at the start of an account's data, derived from the account type's name, that tells the program which struct the bytes represent. Anchor writes it when the account is initialised and checks it before deserializing, so two structs with identical layouts can never be confused for one another."],
      ["Why does AnchorError 3002 appear for an account that exists?", "Because existing is not the same as being the right type. The account is owned by the program and holds data, but its first eight bytes belong to a different type — often because the client derived an address with the wrong seed order, and the address it derived is a real account of another kind."],
      ["What is the difference between 3002 and 3012?", "3002 is AccountDiscriminatorMismatch: the account exists with the wrong type tag. 3012 is AccountNotInitialized: the account does not exist, or its data carries no tag yet. The first is a wrong account, the second is a missing one, and the fix differs accordingly."],
      ["Does a program upgrade keep old accounts readable?", "Not automatically. A renamed or replaced account type has a new tag, and accounts written under the old name keep the old one, so the new code rejects them. Programs that upgrade in place usually keep an explicit version field or accept the old discriminator until every account has been migrated."]
    ],
    related: ["invalid-account-data", "account-not-initialized", "account-owned-by-wrong-program"]
  },

  /* ======================= 26 · Jito bundles ======================= */
  {
    slug: "jito-bundle-not-landed",
    code: "JITO",
    short: "Jito bundle not landed",
    title: "Jito Bundle Not Landed: Expired, Underpaid or Failed Simulation",
    desc: "Why a Jito bundle fails to land on Solana — bundle status meanings, the tip floor that decides inclusion, and the retry loop that does not send twice.",
    keywords: "jito bundle not landed, jito bundle failed, bundle simulation failed jito, jito tip too low, jito bundle expired, getbundlestatuses, jito mev bundle status, solana bundle dropped",
    eyebrow: "Error 26 · Bundles and tips",
    h1: "A Jito bundle that never landed — expired, underpaid or rejected",
    lede: "A bundle is not a transaction and does not fail like one. It is a small group of transactions handed to a block engine that will execute all of them or none, in one slot, on a leader that runs Jito's client. When it does not land, the answer is in the bundle's status rather than in an explorer: invalid, expired, dropped for a fee that was too low, or waiting for a leader that never came. This page maps each status to its cause and gives the retry loop that does not send the same trade twice.",
    definition: "A Jito bundle not landing means the block engine did not include the bundle in a block: the bundle was rejected as invalid or its simulation failed, its blockhash expired before a Jito leader's slot, the tip was below what that slot accepted, or the bundle is still pending with no leader slot available.",
    quick: {
      head: "Read the bundle status first — 'not landed' is four different outcomes",
      lines: [
        "<b>What you see:</b> a bundle id from <code>sendBundle</code> and then no confirmation, or a status of <code>Invalid</code>, <code>Failed</code>, <code>Dropped</code> or <code>Pending</code> from <code>getInflightBundleStatuses</code> / <code>getBundleStatuses</code>.",
        "<b>All or nothing:</b> a bundle of up to five transactions executes atomically. If one transaction fails, none of them land and no fee is paid for the ones that would have succeeded.",
        "<b>The tip decides the slot:</b> the last transaction must transfer lamports to a Jito tip account, and the amount is compared with what other bundles offered for the same leader slot.",
        "<b>Jito leaders only:</b> a bundle lands when a validator running the Jito client is the leader. Between those slots it waits — and its blockhash keeps expiring while it waits."
      ]
    },
    sections: [
      {
        h2: "What a bundle actually is",
        blocks: [
          { p: "A bundle is a list of up to five signed transactions sent to a block engine rather than to a normal RPC. The engine forwards it to a Jito-Solana validator that is about to lead, and that validator executes the whole list in order inside one slot, atomically. If any transaction in the bundle fails, the validator drops the entire bundle." },
          { p: "Because the bundle is atomic and ordered, it is the standard tool for anything that must not be separated: a backrun after a swap, a liquidation with its own price update, a buy and a sell at a known price. It is also the reason a partial failure is never a partial fill — a bundle either does all of it or none." },
          { ul: [
            "<b>The tip is inside the bundle,</b> as a transfer to one of the Jito tip accounts in the last transaction. It is not a priority fee and not a separate payment.",
            "<b>The tip is paid only on landing,</b> so a dropped bundle costs nothing on chain; a landed one pays the tip plus normal fees.",
            "<b>Blockhash windows still apply,</b> so a bundle that waits through several non-Jito leaders expires like any transaction."
          ] }
        ]
      },
      {
        h2: "The statuses and what each one means",
        blocks: [
          { table: {
            head: ["Status", "What happened", "What to do"],
            rows: [
              ["Invalid", "The bundle was malformed: a transaction failed simulation, a signature was missing, or the tip account was not one of the eight", "Fix the transaction, re-simulate, check the tip instruction"],
              ["Failed", "The bundle reached a leader and one transaction failed during execution", "Read the inner error of the failing transaction; the state moved under you"],
              ["Dropped", "The engine or the leader discarded it: usually an expired blockhash or a tip below the floor", "Rebuild with a fresh blockhash and a higher tip"],
              ["Pending", "Accepted and waiting for a Jito leader slot", "Wait, but watch the blockhash: a long wait ends in expiry"],
              ["Landed", "Included in a block; the transactions have signatures to look up", "Confirm each signature and stop retrying"]
            ]
          } },
          { p: "The engine's own error strings matter as much as the status. 'Bundle simulation failed' names the transaction and the program error, so it is the fastest route to the real problem; 'Blockhash not found' inside a drop means the wait outlasted the message's validity; a tip rejection usually cites the minimum the slot wanted." }
        ]
      },
      {
        h2: "The tip, and why a reasonable tip stops working",
        blocks: [
          { p: "The tip is a lamport transfer to one of a fixed set of tip accounts, usually placed as the last instruction of the last transaction. It is the bid: block engines order candidate bundles by what they pay the validator, and a slot has a finite amount of compute to sell. The floor moves with demand, which is why a tip that landed an hour ago can be dropped now." },
          { ul: [
            "<b>Ask before you bid.</b> Read the current tip floor from Jito's published endpoint, and use a percentile rather than the median when the bundle matters.",
            "<b>Keep the tip in the last transaction,</b> as a plain System Program transfer; a tip routed through another program is not recognised as a tip.",
            "<b>Do not tip from an account that also pays the fee</b> unless you have checked the balance covers both, or the tip transfer fails and the bundle fails with it.",
            "<b>Never raise the tip by editing a signed transaction.</b> A new amount means a new signature and a new bundle id."
          ] }
        ]
      },
      {
        h2: "Why the bundle never landed even with a good tip",
        blocks: [
          { ol: [
            "<b>No Jito leader in the window.</b> Only validators running the Jito client process bundles. A bundle sent just before a run of non-Jito leaders waits, and its blockhash usually expires first.",
            "<b>The blockhash expired while waiting.</b> Bundles are not refreshed by the engine. The signed message has a fixed blockhash, so a long wait is a guaranteed drop.",
            "<b>The engine was rate limited.</b> Sending many bundles from one IP or one key gets throttled; the responses look like a slow network rather than a refusal.",
            "<b>The bundle conflicted with state.</b> A transaction that read an account another transaction changed in the same slot fails, and the whole bundle fails with it — that is the atomicity working, not a delivery problem.",
            "<b>The tip account was wrong.</b> A transfer to any address other than one of the eight tip accounts is just a transfer; the bundle has no bid and is treated as the lowest priority."
          ] }
        ]
      },
      {
        h2: "The retry loop that does not double-fill",
        blocks: [
          { p: "A bundle that has not landed has not happened, with one exception: a bundle can land after your client has given up waiting. So the loop starts with a lookup, never with a rebuild." },
          { ol: [
            "Keep the bundle id and the signatures of every transaction in it.",
            "Poll <code>getBundleStatuses</code> before deciding anything; a Landed status settles it and no retry happens.",
            "Check each signature with <code>getSignatureStatuses</code> as a second opinion, because a bundle can land with the status lookup lagging behind the chain.",
            "If nothing landed and the blockhash is still valid, resend the same bundle with the same tip and a short timeout.",
            "If the blockhash expired, rebuild with a fresh one, re-simulate, re-quote the tip and send as a new bundle id."
          ] },
          { fine: "Each rebuild is a new attempt with a new signature. That is the point at which a duplicated swap becomes possible, so the status check before the rebuild is the step that matters." }
        ]
      },
      {
        h2: "What a landed bundle does not prove",
        blocks: [
          { p: "Landing says the transactions executed in one slot, in order, with the tip paid. It says nothing about whether the price you got was good: a bundle is a delivery guarantee, not an execution guarantee, and a sandwich protection bundle protects one specific ordering, not the whole block." },
          { warn: "Bundle services and 'MEV protection' bots that promise a better fill are selling ordering, not price. Read the tip and the amounts in the signed transaction before approving — the tip is your money and it is not refunded when the trade itself is a loss." }
        ]
      }
    ],
    fix: {
      name: "Get a Jito bundle to land in four steps",
      intro: "Read the bundle status, fix what it names, and rebuild only after proving the first attempt did not land.",
      steps: [
        ["Read the bundle status", "Call getBundleStatuses with the bundle id and read the status and the engine's error string. Invalid and Failed point at the transactions; Dropped points at the blockhash or the tip."],
        ["Check the tip against the current floor", "Read Jito's published tip floor and raise the transfer to a percentile you are willing to pay. A tip that lands the last transaction and is recognised as a bid is the difference between Pending and Dropped."],
        ["Rebuild with a fresh blockhash", "A bundle is not refreshed by the engine, so a wait ends in expiry. Fetch a new blockhash, rebuild and re-sign every transaction, then simulate the bundle once before sending."],
        ["Poll before every retry", "Look up the old bundle id and each signature before sending a new bundle. Only a confirmed miss justifies a rebuild, because a bundle that lands after the client gave up is a trade you would otherwise place twice."]
      ]
    },
    tools: [
      ["Glossary", "Bundle, tip, block engine and leader schedule defined, with what each one changes about landing.", "/glossary/"],
      ["Priority fee panel", "The fee side of the same question: what the network is charging right now, next to what a bundle bid costs.", "/#scanPanel"],
      ["Wallet X-ray", "What a wallet signed and sent, useful for proving a bundle attempt left no transaction behind.", "/#scanPanel"],
      ["Guides", "The longer read on priority fees and landing, including the arithmetic behind a tip.", "/guides/"]
    ],
    faq: [
      ["Why did my Jito bundle not land?", "Usually one of four reasons: the bundle was invalid or its simulation failed, its blockhash expired while it waited for a Jito leader, the tip was below what that slot accepted, or the transactions conflicted with state changed in the same slot. The bundle status and the engine's error string name which one it was."],
      ["Does a dropped bundle cost anything?", "No. A bundle pays its tip only when it lands, and a dropped or invalid bundle never reaches a block, so no tip and no transaction fee are charged. The cost is the time spent waiting and the work of building the attempt, not lamports."],
      ["How much tip does a Jito bundle need?", "Enough to beat the other bundles bidding for the same leader slot, which changes minute to minute. Read Jito's published tip floor and bid at a percentile you accept rather than a fixed number, because a tip that landed an hour ago can be dropped now."],
      ["Can a bundle land after my client stops waiting?", "Yes, which is why a retry must start with a status lookup. Poll getBundleStatuses for the bundle id and getSignatureStatuses for each transaction; only when both show nothing and the blockhash has expired is a rebuild safe."]
    ],
    related: ["transaction-not-confirmed", "blockhash-not-found-expired", "send-transaction-error"]
  },

  /* ======================= 27 · fee ======================= */
  {
    slug: "insufficient-funds-for-fee",
    code: "FEE",
    short: "Insufficient funds for fee",
    title: "Insufficient Funds for Fee on Solana: The Payer Is Short of SOL",
    desc: "Why Solana returns 'insufficient funds for fee' — how the fee is calculated, why the fee payer is usually a fresh keypair, and the exact balance that fixes it.",
    keywords: "insufficient funds for fee solana, solana fee payer error, transaction fee solana insufficient, insufficientfundsforfee, solana not enough sol for fee, phantom insufficient funds for fee",
    eyebrow: "Error 27 · Fees",
    h1: "Insufficient funds for fee — the payer cannot cover its own transaction",
    lede: "This error is about the account that pays, not the account that trades. Solana charges the fee before it runs anything, from a single designated fee payer, and that account has to hold the base fee plus whatever priority fee the message set. When it does not, the node refuses the transaction without simulating it. The amount is small and the arithmetic is exact, which makes this one of the few Solana errors with a one-line fix — once you know which account is actually paying.",
    definition: "Insufficient funds for fee means the transaction's designated fee payer does not hold enough lamports to cover the base fee of 5,000 lamports per signature plus the priority fee set by the message, so the runtime rejects the transaction before executing any instruction.",
    quick: {
      head: "One account pays every fee, and it is often not the account you are looking at",
      lines: [
        "<b>What you see:</b> <code>insufficient funds for fee</code>, in a wallet, a simulation result or a SendTransactionError's logs. No instruction ran and nothing changed.",
        "<b>The arithmetic:</b> 5,000 lamports per required signature, plus the priority fee — compute unit price in micro-lamports times the compute unit limit, divided by one million.",
        "<b>The payer is the first signer</b> in the message, not necessarily the wallet that will receive the tokens. A fresh keypair used as payer starts at zero and fails immediately.",
        "<b>Check the unit:</b> one SOL is a billion lamports. A balance shown as 0.0009 SOL is 900,000 lamports — enough for a plain transfer, not for a heavy priority fee."
      ]
    },
    sections: [
      {
        h2: "How the fee is built",
        blocks: [
          { p: "Solana's fee has two parts. The base fee is a flat 5,000 lamports for every signature the message requires — a transaction with two signers pays 10,000. The priority fee is optional and computed from the message: the compute unit price in micro-lamports multiplied by the compute unit limit, divided by one million. A limit of 200,000 units at a price of 10,000 micro-lamports is 2,000 lamports on top of the base." },
          { p: "Both parts are debited from one account, the fee payer, at the start of processing. The runtime checks the balance first; if it cannot cover the whole fee, the transaction ends with this error and no instruction is attempted. That is why a transaction whose swap would have failed for another reason still reports the fee error: nothing got far enough to fail differently." },
          { table: {
            head: ["Part", "How it is set", "Typical size"],
            rows: [
              ["Base fee", "5,000 lamports per required signature, by the protocol", "5,000 for one signer, 10,000 for two"],
              ["Priority fee", "Compute unit price times compute unit limit, divided by one million", "A few hundred to a few thousand lamports in normal conditions"],
              ["Rent for new accounts", "Charged by the instruction that creates the account, not by the fee", "About 0.00075 SOL per token account"],
              ["Tip", "A separate transfer instruction, not part of the fee", "Whatever the tip instruction says"]
            ]
          } },
          { note: "Rent and tips are not fees. A transaction can have enough for its fee and still fail because the create instruction inside it could not fund rent — that is a different error, with a different fix." }
        ]
      },
      {
        h2: "Why the payer is usually the surprise",
        blocks: [
          { p: "The fee payer is the first account in the message, and in most wallet-built transactions it is the wallet you connected. Code that builds transactions on a server, in a bot or in a test often sets the payer explicitly, and that is where the empty balance hides." },
          { ol: [
            "<b>A freshly generated keypair.</b> A new account starts at zero lamports, so a payer created in the same script needs funding before it can pay — and funding it is a transaction that needs its own payer.",
            "<b>A token account used as payer.</b> An associated token account holds the token, not SOL. Its lamport balance is the rent-exempt minimum and cannot pay a fee.",
            "<b>A wallet that spent its SOL but kept its tokens.</b> Swapping every lamport into a token leaves nothing for fees; the wallet shows a balance in dollars, which hides the empty SOL line.",
            "<b>A payer with a huge priority fee.</b> A bot that sets a high compute unit price to land quickly can exceed the balance it was funded with, especially after a few hundred retries."
          ] }
        ]
      },
      {
        h2: "Telling it apart from the other balance errors",
        blocks: [
          { p: "Four messages look alike and mean different things. The distinction matters because the fix is different in each case." },
          { ul: [
            "<b>insufficient funds for fee</b> — the payer cannot cover the fee itself. No instruction ran.",
            "<b>Custom program error 0x1</b> — an instruction ran and an amount was short: lamports for a transfer, tokens for a transfer. The program made the decision.",
            "<b>Insufficient funds for rent</b> — an account the transaction creates cannot be funded to the rent-exempt minimum.",
            "<b>No record of prior credit</b> — the runtime found no record that the account was ever funded, which usually means the address was never created on this cluster."
          ] },
          { p: "A transaction can hit more than one of these on different attempts, which is why logging the exact message instead of a generic 'not enough SOL' saves a round of guessing." }
        ]
      },
      {
        h2: "Working out the balance you need",
        blocks: [
          { p: "Take the number of required signatures, multiply by 5,000, add the priority fee the message sets, then add the lamports any create instruction will need for rent. That total is what the payer must hold at the moment the transaction starts — not a minute earlier, because another transaction may have spent it." },
          { ol: [
            "Read the message's required signatures from the header: one for a normal wallet transaction.",
            "Read the compute unit price and limit from the compute budget instructions and multiply.",
            "Add the rent-exempt minimum for every account the transaction creates, plus the amount of any SOL transfer.",
            "Compare with the payer's lamport balance, not with a fiat value shown in a wallet."
          ] },
          { fine: "A wallet that shows a dollar balance and a token balance may be showing zero SOL. The lamport line is the only one that answers this question." }
        ]
      },
      {
        h2: "The fix, and the trap after it",
        blocks: [
          { p: "Fund the payer. For a wallet user that means sending SOL to the wallet on the right cluster; for a bot it means topping up the payer account and keeping a floor that covers a burst of retries; for a test it means airdropping on devnet, which is free." },
          { warn: "After funding, the same transaction may fail differently — often on rent for an account it creates, or on the amount the swap needed. That is progress: the fee check passed and the instructions now run. Read the new message rather than assuming the funding did not work." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says nothing about the trade. A funded payer and a clean fee tell you the transaction can start, not that the swap is fair, that the mint is safe or that the price is what the UI showed. Those are separate reads, and none of them happen automatically." }
        ]
      }
    ],
    fix: {
      name: "Fix 'insufficient funds for fee' in four steps",
      intro: "Identify the fee payer, compute what it owes, and fund that exact account on the right cluster.",
      steps: [
        ["Identify the fee payer", "The payer is the first signer in the message. In a wallet-built transaction that is the connected wallet; in a script it is whatever keypair was passed as payer, which is often a fresh account with a zero balance."],
        ["Compute the fee it needs", "5,000 lamports per required signature plus the priority fee, which is the compute unit price in micro-lamports times the compute unit limit divided by one million. Add any rent the transaction's create instructions will need."],
        ["Fund that account on the right cluster", "Send SOL to the payer on the cluster the transaction targets. Devnet has free airdrops; mainnet needs a real transfer, and a bot's payer wants a floor for a burst of retries."],
        ["Re-run and read the next message", "With the fee covered the instructions execute, so a different error now means real progress. A rent error means the create instruction needs more, and a program error means the amount being traded does not fit."]
      ]
    },
    tools: [
      ["Glossary", "Lamport, priority fee and rent-exempt minimum defined, with the arithmetic each one uses.", "/glossary/"],
      ["Priority fee panel", "What the network is charging for compute right now, which is the variable half of the fee.", "/#scanPanel"],
      ["Wallet X-ray", "Read a wallet's lamport balance and recent sends, the two facts that explain a payer that keeps coming up short.", "/#scanPanel"],
      ["Guides", "The longer piece on priority fees and landing, with the fee formula worked through.", "/guides/"]
    ],
    faq: [
      ["What does 'insufficient funds for fee' mean on Solana?", "It means the transaction's fee payer does not hold enough lamports for the base fee plus the priority fee, so the runtime refused the transaction before executing any instruction. It is a check on one account, the first signer, not on the wallet that would receive or swap the tokens."],
      ["How much SOL does a Solana transaction need for fees?", "At minimum 5,000 lamports per required signature, which is 0.000005 SOL for a normal one-signer transaction, plus whatever priority fee the message sets. A typical priority fee adds a few hundred to a few thousand lamports, and a congested market can push it far higher."],
      ["Why does a wallet with a balance still fail the fee check?", "Because the balance shown is usually in dollars or in a token, and the fee is paid in SOL. A wallet that swapped all its SOL into a token holds plenty of value and zero lamports, and a fresh payer keypair in a script starts at zero by definition."],
      ["Is rent part of the transaction fee?", "No. Rent is charged by the instruction that creates an account, to keep that account rent-exempt, and it is paid to the account itself rather than to a validator. A transaction can cover its fee and still fail because a create instruction inside it could not fund the rent-exempt minimum."]
    ],
    related: ["custom-program-error-0x1", "insufficient-lamports-for-rent", "no-record-of-prior-credit"]
  },

  /* ======================= 28 · account already in use ======================= */
  {
    slug: "account-already-in-use",
    code: "0x0",
    short: "Account already in use",
    title: "Account Already in Use (Custom 0) on Solana: Create a Fresh Keypair",
    desc: "What 'account already in use' with Custom program error 0 means on Solana — why create-account collides, the keypair reuse behind it, and the idempotent fix.",
    keywords: "account already in use solana, custom program error 0, system program 0x0, spl token create account error, solana create account failed, accountalreadyinuse, anchor init fails already in use",
    eyebrow: "Error 28 · Account creation",
    h1: "Account already in use — the address you are creating already exists",
    lede: "The System Program returns this with custom error 0 when a create instruction names an address that already holds lamports. Nothing is corrupt and nothing is stuck: the account's existence is simply the one condition a create instruction cannot satisfy. The interesting part is why the same address was chosen twice, and in practice there are only three answers — a reused keypair, a derived address that was never meant to be created, or a retry that created the account on the first attempt.",
    definition: "Account already in use is System Program custom error 0 on Solana, returned when a create-account instruction targets an address that already has lamports, because account creation requires an address that does not yet exist on chain.",
    quick: {
      head: "A create instruction needs an empty address — this one is already funded",
      lines: [
        "<b>What you see:</b> <code>custom program error: 0x0</code> with the log line <code>account already in use</code>, usually from the System Program within a create-account or init instruction.",
        "<b>It happens before your program's logic:</b> the account exists, so the create instruction cannot run; in an Anchor init flow the whole transaction fails at that instruction.",
        "<b>The usual cause is a reused keypair:</b> a hardcoded key in a script, a cached account in a test, or a retry that did not notice the first attempt succeeded.",
        "<b>Not the same as 'already initialised':</b> a token account that exists with the wrong owner or the wrong mint fails differently, later, with a message about the account's state."
      ]
    },
    sections: [
      {
        h2: "What the create instruction actually requires",
        blocks: [
          { p: "Creating an account on Solana means allocating space, assigning an owner and funding the rent-exempt minimum, all in one instruction. The runtime allows that only for an address that does not exist — its balance must be zero and it must have no data. An address with lamports is already a real account, so the create is refused with custom error 0 before anything else is considered." },
          { p: "This is a property of the System Program, not of your program. Any instruction that eventually calls <code>create_account</code> — including Anchor's <code>init</code>, the SPL token program's <code>create_account</code> helper, and every 'create associated token account' helper — will fail this way if the target already exists." },
          { ul: [
            "<b>The address is not the account you meant.</b> A typo or a derivation mistake can point at an address that happens to exist, which is rare but happens with vanity addresses.",
            "<b>The address is the account you meant, and it exists.</b> That is the common case, and it means the earlier attempt landed.",
            "<b>The address cannot be created at all.</b> Program-derived addresses are not keypairs; creating one requires the program to sign for it, and an attempt to create a PDA from a client fails differently but for the same reason."
          ] }
        ]
      },
      {
        h2: "The three ways the same address is chosen twice",
        blocks: [
          { ol: [
            "<b>A hardcoded keypair in a script.</b> A bot or a test that loads <code>Keypair.fromSecretKey</code> from a constant will succeed once and then fail on every run. The first run created the account; the second run is creating it again.",
            "<b>A retry that did not check.</b> A send that timed out, a client that resends the same signed transaction, or a user who pressed the button twice: the first transaction landed and the second, correctly built, hits an account that now exists.",
            "<b>An associated token account created twice.</b> Two instructions in one transaction that both create the same token account, or a create that was not wrapped in an idempotent helper, produces this error inside an otherwise valid transaction."
          ] },
          { table: {
            head: ["Where it appears", "Why", "Fix"],
            rows: [
              ["A script or bot, every run after the first", "The keypair is constant", "Generate a keypair per run, or reuse the existing account"],
              ["A test suite, on the second test", "Shared fixture state", "Create once and pass the account, or use a fresh key per test"],
              ["A token account create", "The ATA already exists", "Use getOrCreateAssociatedTokenAccount or the idempotent instruction"],
              ["An Anchor init instruction", "The account was initialised earlier", "Guard with an exists check, or use init_if_needed only where re-init is safe"],
              ["A wallet transaction that failed once", "The first attempt actually landed", "Look the signature up before rebuilding"]
            ]
          } }
        ]
      },
      {
        h2: "Proving whether the account already existed",
        blocks: [
          { p: "Before changing code, look the address up. If it exists, its lamports, owner and data tell you what created it and when, and the transaction that created it is one click away in an explorer. That distinguishes 'my retry created it' from 'something else owns this address'." },
          { ul: [
            "<b>Owner is the System Program and data is empty:</b> a funded address that was never assigned, often a wallet. It cannot be created, but it can be used as the payer or as a destination.",
            "<b>Owner is the token program:</b> the create succeeded earlier and the account is a token account, so the fix is to use it rather than create it.",
            "<b>Owner is your program:</b> the account was initialised by your own init path, and a second init is a logic question, not a creation question.",
            "<b>No account at all, but the create still fails:</b> check the address is one the signer can create — a PDA needs the program to sign."
          ] }
        ]
      },
      {
        h2: "Making creation idempotent",
        blocks: [
          { p: "The durable fix is to stop treating create as an action and start treating it as a goal: ensure the account exists. Both the client and the program can express that." },
          { ol: [
            "On the client, use the helper built for it — <code>getOrCreateAssociatedTokenAccount</code> reads first and creates only if needed.",
            "For your own accounts, derive the address, fetch it, and skip the create instruction when the account already exists.",
            "In Anchor, use <code>init</code> for accounts that must be new, and <code>init_if_needed</code> only where re-initialising is genuinely safe, with the feature flag enabled deliberately.",
            "In a program that creates by CPI, check existence with the account's lamports before the call rather than catching the error afterwards."
          ] },
          { warn: "init_if_needed is not a fix for a race. Two transactions in the same slot can both see an empty account; the second fails the create, which is the correct outcome. Design the instruction so a failure is harmless and the retry succeeds." }
        ]
      },
      {
        h2: "When the address is a PDA",
        blocks: [
          { p: "A program-derived address has no private key, so a client cannot create it — only the program can, and only with <code>invoke_signed</code> and the seeds that derive it. A client that builds a create-account instruction for a PDA usually fails with a signature error rather than this one, but a program that tries to create a PDA it already initialised returns custom 0, and the answer is the same: check first." },
          { p: "For PDAs the existence check is also cheap and unambiguous: fetch the account, compare its owner with your program, and read the discriminator if it is an Anchor account. That tells you whether to init, to migrate or to leave it alone." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says nothing about the token or the trade. It is a creation collision, and a transaction that returns it has changed nothing: no lamports moved beyond the fee, and the account that caused it is exactly as it was." },
          { warn: "A tool that offers to 'free' an in-use address is offering to close or transfer an account. Closing an account returns its rent to its owner and can destroy data; no error message justifies doing that without knowing which account it is." }
        ]
      }
    ],
    fix: {
      name: "Fix 'account already in use' in four steps",
      intro: "Find out whether the account already existed or your own first attempt created it, then make creation conditional.",
      steps: [
        ["Look the address up", "Fetch the account in an explorer or with getAccountInfo. Lamports, owner and data say whether it is a wallet, a token account or one of your program's accounts, and its history names the transaction that created it."],
        ["Check the first signature", "If a previous attempt timed out or was retried, look up its signature before rebuilding. A landed first attempt explains this error completely and needs no code change."],
        ["Create a fresh keypair per attempt", "Scripts and tests should generate the account key at runtime rather than loading a constant. A constant key works once and then collides on every later run."],
        ["Use an idempotent create", "Get-or-create helpers read first and create only if needed; in Anchor, reserve init for accounts that must be new and use init_if_needed only where re-initialising is safe."]
      ]
    },
    tools: [
      ["Glossary", "Account, rent-exempt minimum and PDA defined, with what creation actually writes on chain.", "/glossary/"],
      ["RugCheck panel", "Token account facts — owner, mint, decimals — so an existing account is identified before it is recreated.", "/#scanPanel"],
      ["Wallet X-ray", "Recent transactions from a wallet, the fastest way to see that an earlier create attempt already landed.", "/#scanPanel"],
      ["Live token scans", "Real accounts as worked examples of what exists, who owns it and what a second create would collide with.", "/scan/"]
    ],
    faq: [
      ["What does 'account already in use' with custom error 0 mean?", "It is the System Program's code 0: a create-account instruction was given an address that already holds lamports. Account creation needs an address that does not exist yet, so the runtime refuses before allocating space or assigning an owner. Nothing was changed and the fee is the only cost."],
      ["Why does my script work once and then fail every time?", "Because it loads the same keypair on every run. The first run created the account, so every later run tries to create an address that exists. Generate a new keypair per run, or look the account up and reuse it when it is already there."],
      ["Is this the same as a token account that already exists?", "Closely related but not identical. A create for an existing token account fails the same way, while using an existing token account with the wrong mint or the wrong owner fails later with a message about the account's state. The address lookup tells you which one you have."],
      ["Can I create a PDA with a create-account instruction?", "No, not from a client. A PDA has no private key, so only the program that derives it can create it, by invoking the System Program with invoke_signed and the right seeds. A client-side create for a PDA fails on the signature requirement rather than on the address already existing."]
    ],
    related: ["custom-program-error-0x1", "account-not-initialized", "token-account-not-found"]
  },

  /* ======================= 29 · wallet not connected ======================= */
  {
    slug: "wallet-not-connected-error",
    code: "WNC",
    short: "WalletNotConnectedError",
    title: "WalletNotConnectedError: No Account Was Connected to Sign",
    desc: "Why WalletNotConnectedError appears in a Solana dApp — the difference between an adapter and a connected account, and the four states that look connected but are not.",
    keywords: "walletnotconnectederror, wallet not connected solana, wallet adapter error, solana sendtransaction no signer, phantom not connected dapp, walletconnectionerror, solana dapp wallet error",
    eyebrow: "Error 29 · Wallet connection",
    h1: "WalletNotConnectedError — the provider has no account to sign with",
    lede: "This error is thrown before a transaction is built, by code that asked the wallet to sign and found no account attached to the request. It is a state error, not a network one: the page has a provider object, the extension is installed, and everything looks ready — but nothing has completed a connection, so there is no public key and no signature to be had. The four states that produce it look identical on screen and are fixed in four different places.",
    definition: "WalletNotConnectedError is thrown when a Solana transaction or signing request is made without a connected account: the wallet adapter has no public key, or a sendTransaction call was given neither a signer nor a wallet that had completed a connection.",
    quick: {
      head: "Installed is not connected — the page needs an authorised public key, not just a provider",
      lines: [
        "<b>What you see:</b> <code>WalletNotConnectedError: Wallet not connected</code>, thrown by a send or sign call, usually immediately and without a wallet prompt appearing.",
        "<b>Two kinds of call</b> produce it: web3.js <code>sendTransaction</code> with an empty signers array and no wallet, and a wallet adapter called before <code>connect()</code> resolved.",
        "<b>A page reload drops the connection</b> in most adapters unless autoConnect is on, so a session that worked a minute ago can be back to this state.",
        "<b>No transaction exists yet,</b> so there is no fee, no signature and nothing to look up — the fix is always to establish the connection first."
      ]
    },
    sections: [
      {
        h2: "What 'connected' actually means to a Solana app",
        blocks: [
          { p: "A browser wallet injects a provider object, and that object existing is not a connection. Connecting is a separate, explicit step: the app calls <code>connect()</code>, the wallet shows an approval, and the result is a public key the app may now ask to sign. Until that resolves, the provider has no account to use, and any signing call fails before the wallet is even asked." },
          { p: "web3.js has its own version of the same idea. <code>connection.sendTransaction(transaction, signers)</code> signs with the signers you pass; if the array is empty, the library has nothing to sign with and throws this error. A dApp that intends the wallet to sign must send through the wallet adapter, not through the connection." },
          { ul: [
            "<b>Injected</b> — the extension is on the page. Nothing is authorised.",
            "<b>Connected</b> — an approval happened and a public key is available.",
            "<b>Authorised</b> — the wallet remembers the site, so a later visit can connect silently.",
            "<b>A live signer</b> — the wallet will actually sign now: unlocked, on the right network, device connected."
          ] }
        ]
      },
      {
        h2: "The four states that look connected but are not",
        blocks: [
          { ol: [
            "<b>The provider exists but connect never ran.</b> An app that reads <code>window.solana.isConnected</code> can find it true after an earlier session while its own state holds no key, or false while its state holds a stale key. The adapter's publicKey is the value that matters.",
            "<b>The reload dropped it.</b> Without autoConnect, a refresh clears the adapter's connection and the public key becomes null; a click that ran fine a minute earlier now throws.",
            "<b>The wallet was disconnected from inside the wallet.</b> Revoking the site, switching accounts or locking the extension fires a disconnect event, and the app that ignores it keeps a key that no longer signs.",
            "<b>A different provider answered.</b> With two extensions installed, an app that grabs the first provider on the page can be connected to one wallet while the user looks at another."
          ] },
          { table: {
            head: ["Symptom", "Likely state", "Fix"],
            rows: [
              ["Error on the first click after loading", "Adapter never connected or lost the session", "Connect on load, or gate the action on publicKey"],
              ["Works until the page is refreshed", "No autoConnect", "Enable autoConnect, or reconnect before the action"],
              ["Error only for some users", "Two wallets installed, wrong provider", "Let the user choose a wallet, do not auto-pick"],
              ["Works on desktop, fails in a wallet browser", "No injected provider in the webview", "Use a deeplink flow, or explain the limitation"],
              ["Error after switching accounts in the wallet", "App state holds the old key", "Listen for account changes and update state"]
            ]
          } }
        ]
      },
      {
        h2: "Where the error is thrown from",
        blocks: [
          { p: "There are three common call paths and each fails in its own place. Recognising the path tells you which object to inspect." },
          { ul: [
            "<b>Wallet adapter <code>sendTransaction</code> or <code>signTransaction</code></b> — throws when the adapter has no public key. The stack points at the adapter, and the fix is to await <code>connect()</code> first.",
            "<b>web3.js <code>connection.sendTransaction</code></b> — throws when the transaction needs a signature and the signers array is empty. The stack points at your code, and the fix is either a local signer or the wallet path.",
            "<b><code>signMessage</code> on a provider</b> — throws when the provider is present but not connected, which is the same state as the first case with a different method name."
          ] },
          { note: "The error is thrown synchronously in most versions, so an <code>await</code> does not turn it into a rejected promise that a nearby catch will see. Wrap the call itself, not only the code that builds the transaction." }
        ]
      },
      {
        h2: "Making the connection a precondition",
        blocks: [
          { p: "The durable fix is to treat the public key as a dependency of every action rather than a side effect of a connect button." },
          { ol: [
            "Render the action disabled until a public key exists, so the click cannot reach a signing call without one.",
            "Subscribe to the adapter's disconnect and account-change events and clear or replace the stored key when they fire.",
            "Call <code>connect()</code> inside the action when no key is present, then continue in the same handler instead of asking for a second click.",
            "On a page that should survive a reload, enable autoConnect and handle its silent failure — a wallet that refuses autoConnect is not an error, just an unconnected state."
          ] },
            { fine: "A connect button that only sets a flag in React state is the most common source of this error: the flag is not the connection, and the adapter is the only authority on whether a key exists." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says nothing about the chain, the token or your balance. The app never reached a node with a signed transaction, so nothing was simulated and nothing was charged. A dApp that reports it as a failed trade is mislabelling a missing step." },
          { warn: "A site that asks you to reconnect repeatedly, or to approve a connection it then uses for a transaction you did not request, is worth closing. Connecting is read access; every signature after it should be a separate, legible request." }
        ]
      }
    ],
    fix: {
      name: "Fix WalletNotConnectedError in four steps",
      intro: "Establish an authorised public key before any signing call, and keep it current when the wallet changes.",
      steps: [
        ["Confirm which call threw it", "A wallet adapter method means the adapter has no public key; connection.sendTransaction means the signers array was empty. The first needs connect(), the second needs either a signer or the wallet path."],
        ["Await connect() before the action", "Call connect() inside the click handler and continue after it resolves, rather than relying on a connect button that ran earlier. Check the adapter's publicKey, not a flag in your own state."],
        ["Restore the session deliberately", "Enable autoConnect if the page should survive a reload, and handle a silent refusal by offering a connect prompt instead of throwing on the first action."],
        ["Listen for disconnect and account changes", "Subscribe to the adapter's events and clear the stored key on disconnect, replace it on account change, so the app never signs with a key the wallet has already dropped."]
      ]
    },
    tools: [
      ["Glossary", "Wallet adapter, provider and signer defined, with what each one is allowed to do.", "/glossary/"],
      ["Pre-trade 8-point gate", "The checks to run before connecting a wallet to a new site, so a connection is a decision rather than a reflex.", "/#scanPanel"],
      ["Wallet X-ray", "What a wallet has already signed, which shows whether a session ever produced a transaction.", "/#scanPanel"],
      ["Guides", "The longer read on signatures and approvals, including what connecting does and does not grant.", "/guides/"]
    ],
    faq: [
      ["What causes WalletNotConnectedError?", "A signing request made without a connected account. Either the wallet adapter was called before connect() resolved, so it holds no public key, or web3.js sendTransaction was given an empty signers array. In both cases no wallet prompt appears and no transaction is built."],
      ["Why did it start after a page refresh?", "Most adapters do not keep a connection across reloads unless autoConnect is enabled. The wallet still remembers the site, but the page has to ask again, and until it does the adapter's public key is null while the extension remains installed."],
      ["Does connecting a wallet give a site access to my funds?", "No. Connecting shares the public key and lets the site ask for signatures. Every transaction and every message signature needs a separate approval in the wallet, and a site that cannot show you what it is asking to sign should not receive one."],
      ["How is this different from WalletConnectionError?", "WalletConnectionError is a failed connect attempt: the wallet was asked and refused, or the provider was missing. WalletNotConnectedError is a signing call made while no connection exists. One is a broken handshake, the other a missing precondition."]
    ],
    related: ["wallet-sign-transaction-error", "send-transaction-error", "transaction-simulation-failed"]
  },

  /* ======================= 30 · RPC 504 ======================= */
  {
    slug: "solana-rpc-504-gateway-timeout",
    code: "504",
    short: "RPC 504 Gateway Timeout",
    title: "Solana RPC 504 Gateway Timeout: Did My Transaction Land?",
    desc: "What a 504 Gateway Timeout from a Solana RPC means, why it is the provider's edge and not the chain, and how to find out whether your transaction landed anyway.",
    keywords: "solana rpc 504, 504 gateway timeout solana, helius 504, quicknode solana timeout, solana rpc timeout error, getprogramaccounts timeout, solana transaction unknown status",
    eyebrow: "Error 30 · RPC and transport",
    h1: "504 Gateway Timeout — the RPC's edge gave up waiting on its own node",
    lede: "A 504 is not a Solana error at all. It is an HTTP status from the provider sitting in front of a node: the proxy asked for an answer, the node did not reply in time, and the proxy returned the request as failed. The chain never said anything, which is exactly why this one needs care — a transaction sent into a timeout may be processed a second later, and a build that treats the error as 'did not send' is how a single order becomes two.",
    definition: "A Solana RPC 504 Gateway Timeout is an HTTP response from the provider's edge layer, not from the cluster: the proxy did not receive a timely answer from the node behind it, so the request is reported as failed without any statement about whether the transaction was processed.",
    quick: {
      head: "The chain never answered — so check the signature before assuming nothing happened",
      lines: [
        "<b>What you see:</b> <code>504 Gateway Timeout</code>, often with an HTML body, a provider error page, or a gateway id instead of a JSON-RPC error object.",
        "<b>It comes from the edge,</b> not the runtime: no slot, no program and no instruction index, because the request never produced a chain answer.",
        "<b>Your transaction may have landed.</b> A send that timed out at the proxy can be processed by a leader a moment later; the signature is the only way to know.",
        "<b>Retries are safe while the blockhash is valid:</b> resending identical signed bytes cannot execute twice. A rebuild with a new blockhash is a new transaction."
      ]
    },
    sections: [
      {
        h2: "Where a 504 is generated",
        blocks: [
          { p: "Every hosted Solana RPC is a stack: an edge proxy with a timeout budget, one or more nodes behind it, and a load balancer choosing between them. A request that reaches the proxy is forwarded, and if the node has not answered within the budget the proxy returns 504 and closes the request. The node may still be working on it; the answer is simply no longer being waited for." },
          { p: "That is why the response looks nothing like a Solana error. There is no JSON-RPC error object with a code, no logs and no slot. It is a transport-level failure, and everything the runtime would have told you is missing from it." },
          { ul: [
            "<b>Not the same as 429.</b> 429 is a rate limit: the provider counted your requests and refused more. 504 is a timeout: your request was accepted and did not come back in time.",
            "<b>Not the same as a node that is behind.</b> A lagging node answers, just with older data; that produces wrong-looking reads rather than an HTTP error.",
            "<b>Not proof of failure.</b> The most dangerous property of a 504 is that the operation behind it may have completed."
          ] }
        ]
      },
      {
        h2: "Which calls produce it",
        blocks: [
          { table: {
            head: ["Call", "Why it times out", "What to do"],
            rows: [
              ["getProgramAccounts", "Scans every account a program owns; large programs return hundreds of megabytes", "Use filters, getTokenAccountsByOwner, or an indexed API instead"],
              ["A heavy simulateTransaction", "Runs a long transaction against the node's bank, including all inner instructions", "Ask for fewer accounts, or simulate locally with a cloned state"],
              ["sendTransaction during congestion", "The node forwards to a leader and waits for a result it does not have to wait for", "Send with skipPreflight and poll the signature yourself"],
              ["getSignaturesForAddress on a busy account", "Huge history, sorted and paginated by the node", "Request a small limit and page with the before cursor"],
              ["A websocket subscription on a busy slot", "The connection is held open while the node falls behind", "Reconnect and resubscribe rather than assuming the account is idle"]
            ]
          } },
          { p: "During a congestion spike or a leader skip, timeouts cluster: the same endpoint that answered in 80 milliseconds returns 504 for every request, then recovers. A provider's status page usually shows it one step later than your logs do." }
        ]
      },
      {
        h2: "Finding out whether a send landed",
        blocks: [
          { p: "If the timeout came from <code>sendTransaction</code> or <code>sendRawTransaction</code>, treat the transaction's fate as unknown until you check. The signature is deterministic: it exists before the send, so it can be looked up even though the call threw." },
          { ol: [
            "Take the signature that was generated for the transaction, not one read back from the response.",
            "Call <code>getSignatureStatuses</code> with that signature and <code>searchTransactionHistory: true</code> when the confirmation status is unknown.",
            "If the status is processed, confirmed or finalized, the transaction landed — do not send it again.",
            "If it is unknown and the blockhash is still inside its window, resend the same signed bytes; that is idempotent and fixes most timeouts.",
            "If it is unknown and the blockhash expired, nothing landed from that attempt, and a fresh build is a genuinely new transaction."
          ] },
          { fine: "A wallet that reports 'transaction failed' after a 504 has reported a transport failure, not a chain result. The history is the only place that knows." }
        ]
      },
      {
        h2: "Retrying without making it worse",
        blocks: [
          { p: "Naive retry logic turns a timeout into a load spike: the same request, repeated at the same endpoint, at the same moment, while the endpoint is already behind. The client that recovers is the one that backs off and changes something." },
          { ul: [
            "<b>Back off with jitter,</b> and cap the attempts; a burst of identical calls in the same second is what the proxy is already failing to serve.",
            "<b>Switch endpoints</b> rather than repeating at one. A second provider sees a different node and often answers immediately.",
            "<b>Do not rebuild on a timeout</b> while the blockhash is valid. Rebuilding means a new signature and a second chance to execute the same trade.",
            "<b>Poll with a lower frequency than you send.</b> Confirmation polling every 400 milliseconds for a minute adds 150 requests to an endpoint that is already timing out."
          ] }
        ]
      },
      {
        h2: "Making heavy reads survive the timeout",
        blocks: [
          { p: "Some calls are simply too large for a gateway budget, and no amount of retrying changes that. The fix is to ask a smaller question." },
          { ol: [
            "Replace <code>getProgramAccounts</code> with a targeted call: <code>getTokenAccountsByOwner</code>, <code>getMultipleAccounts</code> for a known list, or an indexer for a query.",
            "Page long histories with a limit and a <code>before</code> cursor instead of asking for everything at once.",
            "Prefer one websocket subscription per account you watch over polling a list of addresses in a loop.",
            "Cache what does not change: a mint's decimals and authorities do not need re-reading on every page view."
          ] },
          { note: "A provider's timeout is a budget, not a fault. A call that takes 40 seconds to answer is a call that should be split, and splitting it usually cuts the total time as well." }
        ]
      },
      {
        h2: "What a 504 does not tell you",
        blocks: [
          { p: "It says nothing about the chain, the slot or your transaction. It also says nothing about the provider being unreliable in general: a proxy timeout during a congestion spike is the system working as designed, and the same endpoint may be perfectly fast an hour later." }
        ]
      }
    ],
    fix: {
      name: "Handle a Solana 504 in four steps",
      intro: "Look the signature up first, resend the same bytes while the blockhash lives, and make the heavy call smaller.",
      steps: [
        ["Look up the signature", "Call getSignatureStatuses with the signature generated before the send, using searchTransactionHistory when the answer is unknown. If it landed, stop — a retry would be a second transaction."],
        ["Resend identical bytes while the blockhash is valid", "A signature can execute once, so resending the same signed transaction to a healthy endpoint is safe. Do this with backoff and a second endpoint rather than a tight loop."],
        ["Rebuild only after expiry", "Once the blockhash window has passed with no status, the attempt cannot land. Rebuild with a fresh blockhash, re-quote the amounts and send once."],
        ["Shrink the call that timed out", "Replace getProgramAccounts with filtered or targeted calls, page long histories, and cache what does not change. A call that needs 40 seconds is a call to split."]
      ]
    },
    tools: [
      ["Glossary", "RPC endpoint, signature and blockhash defined, with what a transport failure can and cannot prove.", "/glossary/"],
      ["Priority fee panel", "What the network is charging when timeouts cluster, which usually explains why a send is waiting.", "/#scanPanel"],
      ["Wallet X-ray", "A wallet's recent sends, the quickest way to see whether a timed-out transaction eventually landed.", "/#scanPanel"],
      ["Guides", "The longer method for reading chain state when an endpoint is unreliable.", "/guides/"]
    ],
    faq: [
      ["What does a 504 Gateway Timeout from a Solana RPC mean?", "It is an HTTP status from the provider's edge, not a chain error: the proxy did not get a timely answer from the node behind it. No slot, program or instruction is named because the request never produced a chain answer, and the operation behind it may still have completed."],
      ["Did my transaction go through if I got a 504?", "Possibly. A send that times out at the proxy can be processed by a leader a moment later, so the signature has to be checked with getSignatureStatuses before anything is retried. If the status is confirmed, the transaction landed and a second send would be a second transaction."],
      ["How is 504 different from 429?", "429 means the provider counted your requests and refused more: slow down or use another key. 504 means your request was accepted and did not come back in time, which says nothing about how many requests you made and nothing about whether the transaction executed."],
      ["Which Solana calls most often time out?", "getProgramAccounts scans every account a program owns and is the usual offender, followed by heavy simulateTransaction calls, history reads without a limit, and sends during congestion. Filtering, paginating and caching remove most of them."]
    ],
    related: ["rpc-429-rate-limit", "transaction-not-confirmed", "send-transaction-error"]
  }
];

module.exports = { ERRORS3 };
