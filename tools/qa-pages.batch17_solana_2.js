#!/usr/bin/env node
/* =====================================================================
   Batch 17b (2026-12-20): the other ten Solana answers — Token-2022
   permanent delegate and non-transferable mints, RPC getProgramAccounts
   restrictions, WebSocket drops, durable nonce reuse, Ledger USB HID in
   Phantom, Backpack sessions, Jupiter DCA and Perps, and pump.fun
   comment moderation. Pages 11–20 of the fifty from 250 to 300.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 11 */
  {
    slug: "solana-token-2022-permanent-delegate-risk",
    group: "solana",
    date: "2026-12-20",
    tag: "Token-2022 · delegate",
    question: "What is a Token-2022 permanent delegate, and why is it a risk?",
    shortQ: "The permanent delegate extension gives one address the power to transfer or burn any holder's tokens forever, and the extension cannot be removed",
    title: "Token-2022 Permanent Delegate: What It Allows | AutoCat",
    desc: "A Token-2022 permanent delegate can move or burn tokens out of any holder's account without their signature. Unlike a normal delegate, it can never be revoked.",
    keywords: "token-2022 permanent delegate, permanent delegate risk, token 2022 permanentDelegate, solana token permanent delegate drain, spl token 2022 delegate, token-2022 extensions, permanent delegate remove",
    lede: "On a normal SPL token a holder approves a delegate for a fixed allowance and can revoke it. Token-2022 adds an extension called PermanentDelegate that flips that around: one address is written into the mint as a delegate for every token account of that mint, with no allowance and no expiry. The holder cannot revoke it and it cannot be removed from the mint after creation.",
    short: [
      { b: "It works on every holder at once.", t: "The mint's permanent delegate can transfer or burn tokens from any token account of that mint without the owner's signature — no approval needed." },
      { b: "It cannot be revoked.", t: "Once a mint is created with the extension, no instruction removes it; the only question is who holds the delegate address." },
      { b: "Read it before you buy.", t: "The extension is visible in the mint account: look for <code>permanentDelegate</code> in the parsed extensions and check the delegate address." }
    ],
    blocks: [
      {
        h: "Reading the extension from the mint account",
        p: [
          "A Token-2022 mint account lists its extensions in the <code>extensions</code> array of its parsed data. The PermanentDelegate extension names a single delegate address. If that address is a wallet or a program the issuer controls, the issuer can move or burn tokens out of any pool, vault or user account that holds the mint — including a liquidity pool's token account, which is how a token can be made effectively unsellable or drained.",
          "A program-controlled delegate (a PDA owned by the issuer's program) does not by itself prove malice: some regulated assets use it for clawbacks, and a program might restrict when it fires. But the power exists regardless of the issuer's promises, so read the address and ask what program or wallet controls it and whether any code or audit bounds it."
        ],
        code: {
          lines: [
            "const info = await connection.getParsedAccountInfo(mint);",
            "const data = info.value.data;",
            "// data.program is \"spl-token-2022\" when the mint is Token-2022",
            "console.log(data.program, data.parsed.info.extensions);",
            "",
            "// the entry looks like:",
            "// { extension: \"permanentDelegate\",",
            "//   state: { delegate: \"<address>\" } }",
            "",
            "// if the delegate is your own wallet, treat every holder as spendable",
            "// by that wallet; no holder approval can stop it"
          ]
        }
      },
      {
        h: "Permanent delegate against an ordinary delegate",
        table: {
          head: ["", "Ordinary delegate (Approve)", "Permanent delegate (Token-2022)"],
          rows: [
            ["Who sets it", "Each token account owner sets a delegate", "The mint, at creation"],
            ["Allowance", "Fixed amount, decreases as used", "Unlimited; no allowance field"],
            ["Scope", "One token account", "Every token account of that mint"],
            ["Revocable", "Yes, the owner can revoke any time", "No, the extension cannot be removed"],
            ["What it can do", "Transfer up to the allowance", "Transfer or burn from any holder"],
            ["Where it shows", "Approval list in the wallet", "Mint account extensions only"]
          ]
        },
        note: "A wallet's “revoke approvals” button does not touch a permanent delegate. The approval lives on the mint, not on the holder's token account."
      },
      {
        h: "What the risk means in practice",
        p: [
          "For a holder the risk is simple: the delegate can take your tokens, and the issuer can put the mint into a state where a DEX can never sell it. For a DEX or lending protocol the risk is larger: a permanent delegate can empty the pool's token vault, which turns every swap into a loss for the liquidity providers. Many aggregators and risk scanners flag a permanent delegate as a high-severity finding for that reason.",
          "Not every mint with the extension is a scam — a tokenized fund or a regulated stablecoin may need clawback. What you cannot do is assume the power will not be used. Treat the delegate address as the real owner of the tokens you hold, and size any position accordingly."
        ],
        ul: [
          "<b>Check the delegate's owner.</b> If the delegate is a wallet, the holder of its key can move every token at any time.",
          "<b>Check for a transfer hook too.</b> A permanent delegate plus a transfer hook program lets the issuer block sales as well as take tokens.",
          "<b>Compare with freeze authority.</b> A freeze authority blocks a single account's transfers; a permanent delegate empties the account. The two often appear together.",
          "<b>Watch for it in pool vaults.</b> A pool holding such a token can be drained without any swap; the pool's LP token holders carry that risk."
        ],
        warn: "A Token-2022 mint can carry PermanentDelegate from its first moment. If a launchpad minted it, the launchpad's creation instruction may have enabled it by default — check the mint rather than trusting the launchpad's description."
      }
    ],
    faq: [
      { q: "Can a Token-2022 permanent delegate be removed?", a: "No. Once the extension is on the mint it stays for the life of the mint; there is no instruction to delete it. Only the delegate address can choose not to use its power." },
      { q: "What can a permanent delegate do to my wallet?", a: "Transfer or burn any amount of the mint's tokens from any token account that holds it, without your signature. It cannot touch other tokens in the wallet, and it does not give access to your SOL." },
      { q: "How do I check if a token has a permanent delegate?", a: "Fetch the mint account with getAccountInfo in jsonParsed mode (or the Token-2022 extension list in an explorer). If the extensions array contains permanentDelegate, the state names the delegate address." },
      { q: "Is every token with a permanent delegate a scam?", a: "No. Some regulated or institutional tokens use the extension for clawbacks and recovery. The risk is real regardless: the delegate can move your tokens, so read the address and the issuer's code before holding it." },
      { q: "Does revoking approvals remove a permanent delegate?", a: "No. Revoking clears approvals on your own token accounts. The permanent delegate is part of the mint account and applies to every holder account without an approval." }
    ],
    links: [
      { h: "/glossary/permanent-delegate.html", t: "Permanent delegate, defined", d: "The Token-2022 extension that grants one address transfer and burn power over every holder's tokens." },
      { h: "/glossary/token-2022.html", t: "Token-2022, defined", d: "The SPL token program that adds extensions like permanent delegate, transfer hooks and transfer fees." },
      { h: "/guides/token-2022-freeze-authority-risks.html", t: "Token-2022 freeze authority risks", d: "How the other issuer-power extension works, and the checks that catch both before you buy." },
      { h: "/qa/solana-token-2022-transfer-fee-extension.html", t: "Token-2022 transfer fee extension", d: "Another Token-2022 extension that changes what a holder receives on every transfer." }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "solana-token-2022-non-transferable-soulbound",
    group: "solana",
    date: "2026-12-20",
    tag: "Token-2022 · non-transferable",
    question: "Why can't I send or sell a Token-2022 non-transferable token?",
    shortQ: "The Token-2022 non-transferable extension marks every token account of the mint as non-transferable, so transfers and DEX sales revert by design",
    title: "Token-2022 Non-Transferable: Why You Can't Send It | AutoCat",
    desc: "A Token-2022 mint with the NonTransferable extension cannot be transferred or sold; the tokens stay in the account they were sent to, like a soulbound token.",
    keywords: "token-2022 non-transferable, solana soulbound token, token-2022 cannot transfer, nonTransferable extension, spl token non-transferable error, soulbound nft solana, token-2022 transfer fails",
    lede: "The Token-2022 NonTransferable extension is designed for credentials, receipts and loyalty points that should stay with the wallet they were issued to. Every token account of such a mint is marked non-transferable, and the token program refuses any instruction that would move the tokens to another account. That is not a wallet bug or a missing approval — the mint itself says the tokens cannot move.",
    short: [
      { b: "The mint forbids transfers.", t: "The NonTransferable extension is set on the mint at creation; every token account of that mint inherits the restriction." },
      { b: "Selling on a DEX cannot work.", t: "A swap moves the token from your account to the pool's, which the token program rejects — so the token cannot be sold for SOL or anything else." },
      { b: "Minting and burning still work.", t: "The issuer's mint authority can issue more and a burn can destroy them, but the holder cannot send them to another wallet." }
    ],
    blocks: [
      {
        h: "How to confirm the token is non-transferable",
        p: [
          "Look at the token account or the mint with <code>getAccountInfo</code> in <code>jsonParsed</code> mode. A Token-2022 token account whose parsed extensions include <code>nonTransferable: {}</code> cannot be transferred. Some wallets show the token as a collectible or a badge, others hide it; neither changes the on-chain rule.",
          "A transfer attempt returns a Token-2022 custom error (dissected from the program log as a non-transferable / instruction-not-supported failure) rather than a slippage or insufficient-balance error. The transaction never reaches the DEX's own logic, which is why retrying with more slippage never helps."
        ],
        code: {
          lines: [
            "const acc = await connection.getParsedAccountInfo(ata);",
            "const info = acc.value.data.parsed.info;",
            "console.log(info.extensions);",
            "// [ { extension: \"nonTransferable\", state: {} } ]",
            "",
            "// a transfer instruction will be rejected by the token program:",
            "// the account is non-transferable; the DEX route cannot use it"
          ]
        }
      },
      {
        h: "What a holder can and cannot do",
        table: {
          head: ["Action", "Allowed", "Why"],
          rows: [
            ["Receive the token", "Yes", "A mint from the issuer to your token account is not a transfer between holders"],
            ["Send to another wallet", "No", "The extension blocks transfers of the token account"],
            ["Sell or swap on a DEX", "No", "A swap is a transfer into the pool's account; the program rejects it"],
            ["Deposit as collateral", "Usually no", "The protocol's transfer into its vault is a transfer"],
            ["Burn your tokens", "Yes", "Burning destroys supply; it does not move tokens"],
            ["Issuer minting more", "Yes", "The mint authority can mint to any account while it is active"]
          ]
        },
        note: "Because the tokens cannot be sold, a “market price” shown for them is meaningless. Some sites list a price from a tiny pool that was seeded before the restriction or from a different mint with the same symbol; that is not liquidity you can use."
      },
      {
        h: "If someone sent you one and you expected a sellable token",
        p: [
          "A non-transferable token arriving in your wallet is usually a credential, a receipt or an airdrop-style badge; sometimes it is a scam trying to get you to visit a claim site that asks for a signature. Check the mint's extensions and the issuer before doing anything with it. There is no approval to revoke and no “unlock” transaction a third party can sign — only the issuer's own program can decide what to do with the tokens.",
          "If you bought a token expecting to trade it and find this extension, the seller misdescribed the asset. A genuine Token-2022 project that wants a soulbound badge uses a separate mint from its tradable token for exactly this reason: the extension is per mint and cannot be turned off."
        ],
        ul: [
          "<b>Do not burn it for a “claim”.</b> A site that promises SOL or another token if you burn or approve a non-transferable token is usually a drainer.",
          "<b>The symbol is not the mint.</b> A tradable token can share the same name and ticker; compare the mint address with the issuer's official one.",
          "<b>Wallets may hide it.</b> A non-transferable token is harmless in your wallet; hiding it or leaving it alone changes nothing on chain.",
          "<b>Check the authority.</b> If the mint authority is still active, the issuer can keep minting more of a token you cannot sell."
        ]
      }
    ],
    faq: [
      { q: "Why does my Token-2022 transfer fail with a non-transferable error?", a: "The mint has the NonTransferable extension, which makes every token account of that mint refuse transfers. No wallet setting, approval or slippage change can move the tokens." },
      { q: "What is a soulbound token on Solana?", a: "A token that is bound to one wallet and cannot be transferred. On Solana the usual way to make one is a Token-2022 mint with the NonTransferable extension, or a compressed NFT with a permanent freeze." },
      { q: "Can the issuer turn off the non-transferable restriction?", a: "No. Like the other Token-2022 mint extensions it is fixed when the mint is created. The issuer can mint or burn, but it cannot make the existing accounts transferable." },
      { q: "Can I sell a non-transferable token on a DEX anyway?", a: "No. A DEX swap transfers your tokens into the pool's token account, and the token program rejects that transfer before the swap can execute. A pool that seems to trade it is trading a different mint with the same name." },
      { q: "How can I tell if a token is non-transferable before buying?", a: "Check the mint's parsed extensions for nonTransferable. Wallets and the Token-2022 audit tools show it as an extension on the mint; if it is there, the token cannot be sold." }
    ],
    links: [
      { h: "/errors/token-2022-non-transferable.html", t: "Token-2022 non-transferable error", d: "The program error a transfer returns when the mint carries the NonTransferable extension." },
      { h: "/glossary/token-2022.html", t: "Token-2022, defined", d: "How the newer SPL token program adds extensions per mint, including the ones that restrict transfers." },
      { h: "/qa/solana-token-2022-vs-spl-token-swap-fails.html", t: "Why a Token-2022 token fails to swap", d: "Other Token-2022 reasons a swap reverts, from missing accounts to transfer hooks and fees." },
      { h: "/qa/solana-token-2022-account-type-byte-165.html", t: "The Token-2022 account type byte", d: "How to read the account-type byte in a Token-2022 account and tell it apart from an SPL account." }
    ]
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "solana-rpc-getprogramaccounts-disabled",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · RPC",
    question: "Why does my Solana RPC return “getProgramAccounts is disabled”?",
    shortQ: "Many public and hosted Solana RPC providers disable or restrict getProgramAccounts because an unfiltered call can scan millions of accounts, so the method is refused",
    title: "Solana getProgramAccounts Disabled: Alternatives | AutoCat",
    desc: "getProgramAccounts is often disabled or capped by RPC providers. Use dataSlice and memcmp filters, getTokenAccountsByOwner, a DAS API or your own node instead.",
    keywords: "getprogramaccounts disabled solana, getprogramaccounts not supported, solana rpc getprogramaccounts error, getprogramaccounts alternative, gettokenaccountsbyowner, solana rpc -32601, das api getassetsbyowner",
    lede: "getProgramAccounts returns every account owned by a program. On a busy program that can be millions of accounts and hundreds of megabytes, which is why many RPC providers disable the method or refuse calls without tight filters. The error is the provider protecting itself, not a bug in your request — and there are several cheaper ways to get the same data.",
    short: [
      { b: "The method is expensive by design.", t: "An unfiltered getProgramAccounts on a large program scans its whole account set; free and hosted endpoints often disable it or return an error such as -32601 / “method not supported”." },
      { b: "Filters and slicing are the first fix.", t: "A call with <code>dataSlice</code> and <code>memcmp</code>/<code>dataSize</code> filters reads only matching accounts, and some providers allow those even when the full call is disabled." },
      { b: "Use a targeted RPC instead.", t: "<code>getTokenAccountsByOwner</code>, <code>getTokenLargestAccounts</code> or a DAS indexer (getAssetsByOwner) answer the same questions without scanning a whole program." }
    ],
    blocks: [
      {
        h: "What the error looks like",
        p: [
          "The provider may answer with JSON-RPC error <code>-32601 Method not found</code>, or with a message such as “getProgramAccounts is disabled” or “method is not available on this endpoint”. Some providers keep the method but cap the response or reject requests that lack filters. The usual trigger is asking for a whole program with no <code>dataSize</code> or <code>memcmp</code> filter, or asking with <code>encoding: base64</code> and getting megabytes back.",
          "A request that works on a local validator or devnet can fail on mainnet simply because the account set is larger than the provider's limit. Check the provider's documentation for its limits before assuming your query shape is wrong."
        ],
        code: {
          lines: [
            "// what fails on most hosted endpoints: no filter, full account data",
            "{ \"jsonrpc\": \"2.0\", \"id\": 1, \"method\": \"getProgramAccounts\",",
            "  \"params\": [\"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA\", { \"encoding\": \"base64\" }] }",
            "",
            "// cheaper: slice + filter to a single mint's token accounts",
            "{ \"method\": \"getProgramAccounts\",",
            "  \"params\": [\"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA\", {",
            "    \"encoding\": \"base64\",",
            "    \"dataSlice\": { \"offset\": 0, \"length\": 0 },",
            "    \"filters\": [",
            "      { \"dataSize\": 165 },",
            "      { \"memcmp\": { \"offset\": 0, \"bytes\": \"<mint address>\" } }",
            "    ]",
            "  }] }"
          ]
        }
      },
      {
        h: "The alternatives to a whole-program scan",
        table: {
          head: ["You want", "Method that works on a standard endpoint", "Note"],
          rows: [
            ["A wallet's token accounts", "getTokenAccountsByOwner(owner, { programId }, { jsonParsed })", "Run twice, once for the SPL token program and once for Token-2022"],
            ["The largest holders of a mint", "getTokenLargestAccounts(mint)", "Returns the top 20 token accounts, enough for concentration checks"],
            ["All accounts of a specific size/owner filter", "getProgramAccounts with dataSize + memcmp + dataSlice", "Some providers allow filtered calls only; ask for the fields you need"],
            ["Asset metadata and NFTs by owner", "A DAS indexer (getAssetsByOwner, getAssetsByGroup)", "Hosted providers implement the DAS API on top of an index, not raw scans"],
            ["Full program account history", "Run your own node or use a provider with an archive index", "For a large program this is the only complete route"]
          ]
        }
      },
      {
        h: "Paging and filtering without blowing the budget",
        p: [
          "If your provider allows filtered getProgramAccounts, keep each request narrow: a <code>dataSize</code> equal to the account type, one <code>memcmp</code> on the discriminator (Anchor's first eight bytes) or the owner mint, and a <code>dataSlice</code> that returns only the bytes you need. A response that asks for 10,000 accounts with full data is likely to be truncated or rejected; a loop over a filter that returns a few dozen is not.",
          "For token holders, <code>getTokenLargestAccounts</code> gives the top 20 accounts and <code>getTokenAccountsByOwner</code> answers per-wallet questions. For program-owned data such as an order book, the program's own instructions or a hosted index are the supported route. Switching to a provider that explicitly supports the method — or running a node if you need every account — is often simpler than trying to trick a restricted endpoint."
        ],
        ul: [
          "<b>Batch with JSON-RPC arrays.</b> Multiple getAccountInfo calls in one HTTP request reduce rate-limit pressure even when getProgramAccounts is off.",
          "<b>Use jsonParsed for token accounts.</b> The parsed form gives you mint, owner, amount and state without decoding bytes yourself.",
          "<b>Cache by slot.</b> Accounts change every slot; there is no point re-fetching within the same slot.",
          "<b>Handle 429 with backoff.</b> A provider that allows filtered calls also rate-limits them; Retry-After is the hint."
        ]
      }
    ],
    faq: [
      { q: "Why is getProgramAccounts disabled on my Solana RPC?", a: "An unfiltered call reads every account owned by a program, which can be gigabytes on a busy program. Free and hosted providers disable the method or only allow it with filters to keep the endpoint responsive for all users." },
      { q: "What can I use instead of getProgramAccounts?", a: "For a wallet's tokens use getTokenAccountsByOwner; for a mint's top holders use getTokenLargestAccounts; for metadata and NFTs use a DAS indexer; for program data use a provider that allows filtered calls or your own node." },
      { q: "Does adding dataSlice and memcmp make getProgramAccounts work?", a: "On some providers, yes — they allow filtered, sliced calls while refusing unfiltered ones. Keep the dataSize equal to the account type and the memcmp on the discriminator or mint, and ask only for the fields you need." },
      { q: "Is there a way to get all holders of a token without getProgramAccounts?", a: "Not exactly. getTokenLargestAccounts returns the top 20 token accounts, and an indexer (Solscan, a DAS provider, or Helius-style APIs) keeps a full holder list. A raw complete list needs a provider that allows the method or your own node." },
      { q: "What does JSON-RPC error -32601 mean here?", a: "It is “method not found”, which many providers return for getProgramAccounts when the method is disabled on that endpoint. It is not a syntax error in your JSON-RPC call." }
    ],
    links: [
      { h: "/qa/solana-getprogramaccounts-dataslice-memcmp.html", t: "How getProgramAccounts dataSlice and memcmp work", d: "The filter and slicing options that make a program account query small enough to be allowed." },
      { h: "/errors/json-rpc-method-not-found-32601.html", t: "JSON-RPC -32601 method not found", d: "What the error means on Solana RPC endpoints and how to tell a disabled method from a typo." },
      { h: "/errors/json-rpc-invalid-params-32602.html", t: "JSON-RPC -32602 invalid params", d: "The error a provider returns when a filter or encoding value is not accepted." },
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Solana RPC 429 rate-limit backoff", d: "How to pace repeated account queries so a provider does not throttle the whole client." }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "solana-websocket-subscription-dropped",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · WebSocket",
    question: "Why does my Solana WebSocket subscription keep dropping or go silent?",
    shortQ: "Solana RPC WebSocket connections are closed by idle timeouts and provider limits, so subscriptions need a heartbeat, a resubscribe and a reconnect with backoff",
    title: "Solana RPC Subscription Dropped: Reconnect and Resync | AutoCat",
    desc: "Solana WebSocket subscriptions drop when an idle connection closes, a provider hits a limit, or a node restarts. Resubscribe after reconnect and keep a heartbeat.",
    keywords: "solana websocket disconnect, solana accountSubscribe dropped, solana websocket subscription closed, solana ws keepalive, solana websocket reconnect resubscribe, solana rpc websocket timeout, anchor event listener stops",
    lede: "A Solana WebSocket subscription such as <code>accountSubscribe</code>, <code>logsSubscribe</code> or <code>signatureSubscribe</code> lives inside one long-lived TCP connection to an RPC provider. Providers close idle or long connections, rate-limit subscription counts, and restart nodes. When the socket closes, the subscription ids disappear with it — the client stops receiving updates silently unless it notices the close and subscribes again.",
    short: [
      { b: "The subscription dies with the socket.", t: "A subscription id is valid only on the WebSocket that created it; after a close or reconnect the old id means nothing and must be subscribed again." },
      { b: "Idle timeouts are normal.", t: "Many providers close a connection after a minute or so without traffic; a ping every 15–30 seconds keeps it alive." },
      { b: "Reconnect with backoff and resubscribe.", t: "On close, wait a growing delay, open a new socket, resubscribe every account or signature and resync with a getAccountInfo read so nothing missed is lost." }
    ],
    blocks: [
      {
        h: "Why the connection closes",
        table: {
          head: ["Cause", "How it shows", "What to do"],
          rows: [
            ["Idle timeout", "Close code 1000/1006 after a quiet minute", "Send a ping (or a lightweight JSON-RPC call) every 15–30 s"],
            ["Provider subscription cap", "Close or error when subscribing to many accounts", "Subscribe to fewer accounts, or use one program subscription with filters"],
            ["Rate limit", "429 or a close right after bursts of requests", "Back off with jitter; move heavy reads to HTTP polling"],
            ["Node restart or deploy", "Sudden 1006 close with no error frame", "Reconnect, resubscribe and re-read the state once with getAccountInfo"],
            ["Network change on the device", "Single silent drop on laptop sleep or Wi-Fi switch", "Reconnect on the browser 'online' event and on visibility change"],
            ["Too much data on one socket", "Slow processing, then a drop", "Subscribe per account or per program, not to every slot"]
          ]
        }
      },
      {
        h: "A reconnect-and-resubscribe loop",
        p: [
          "The pattern that survives drops is small: keep a map of what you are subscribed to and the subscription id the server returned; on <code>close</code> or an <code>error</code>, clear the ids, wait a backoff delay, reconnect and re-issue every subscription. When a subscription is re-established, do one <code>getAccountInfo</code> or <code>getSignatureStatuses</code> call to catch anything that changed while the socket was down.",
          "Do not assume the WebSocket will deliver every change. A subscription is a notification of the latest state, not a queue; if two changes happen while you are reconnecting you only need the current account data, which the one resync read gives you."
        ],
        code: {
          lines: [
            "const subs = new Map(); // key -> subscription id",
            "let ws, backoff = 500;",
            "",
            "function connect() {",
            "  ws = new WebSocket(RPC_WS);",
            "  ws.onopen = () => {",
            "    backoff = 500;",
            "    for (const [key, acc] of subs) subscribe(key, acc);",
            "  };",
            "  ws.onmessage = (ev) => {",
            "    const msg = JSON.parse(ev.data);",
            "    if (msg.id) onSubscribed(msg);",
            "  };",
            "  ws.onclose = () => {",
            "    setTimeout(connect, backoff);",
            "    backoff = Math.min(backoff * 2, 30000);",
            "  };",
            "  const ping = setInterval(() => {",
            "    if (ws.readyState === 1) ws.send(JSON.stringify({ jsonrpc: \"2.0\", id: 0, method: \"getVersion\" }));",
            "  }, 20000);",
            "  ws.addEventListener(\"close\", () => clearInterval(ping));",
            "}"
          ]
        }
      },
      {
        h: "Subscription methods and their limits",
        p: [
          "<code>accountSubscribe</code> watches one account, <code>logsSubscribe</code> watches a program's logs, <code>programSubscribe</code> watches every account a program owns, <code>signatureSubscribe</code> watches one signature and <code>slotSubscribe</code> / <code>blockSubscribe</code> stream slots and blocks. Program subscriptions can be very noisy for a busy program; filters on <code>programSubscribe</code> (memcmp on the account data) are supported by some providers but not all. A busy program is usually better watched through its transaction logs or an indexer.",
          "Also check the commitment level: a subscription at <code>processed</code> can notify you of a state that is later forked away, while <code>confirmed</code> or <code>finalized</code> is steadier but slower. Many client libraries default to a commitment that differs from the one you used for the HTTP read, which makes the two views disagree."
        ],
        ul: [
          "<b>Re-read after reconnect.</b> One getAccountInfo fills the gap the socket missed.",
          "<b>One socket per client.</b> Do not open a new WebSocket for every component; share a connection and its subscription map.",
          "<b>Remove subscriptions you no longer need.</b> Call accountUnsubscribe or just drop them from the map on close.",
          "<b>Keep a polling fallback.</b> For a critical balance or status, poll every few seconds when the socket is down."
        ]
      }
    ],
    faq: [
      { q: "Why does my Solana WebSocket stop receiving updates?", a: "The connection was closed — usually an idle timeout, a provider limit or a node restart — and the subscription ids died with the socket. The client must reconnect and subscribe again; the old subscription does not resume by itself." },
      { q: "How do I keep a Solana WebSocket connection alive?", a: "Send a lightweight message such as a ping or getVersion every 15–30 seconds so the provider does not treat the connection as idle. Handle close and error events and reconnect with exponential backoff." },
      { q: "Do subscription ids survive a reconnect?", a: "No. A subscription id belongs to the WebSocket connection that created it. After reconnecting you must call accountSubscribe, logsSubscribe and so on again and use the new ids the server returns." },
      { q: "Should I use accountSubscribe or programSubscribe?", a: "Use accountSubscribe for a small, known set of accounts. programSubscribe receives every account change the program owns; on a busy program that is a flood, and some providers limit or filter it, so an indexer or logs subscription is often better." },
      { q: "Why do I get updates for a state that later changes back?", a: "You may be subscribed at processed commitment, where a fork can still be reverted. Use confirmed or finalized commitment and make the HTTP reads use the same level." }
    ],
    links: [
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Solana RPC 429 rate-limit backoff", d: "How to batch and pace requests, and what Retry-After means on a public endpoint." },
      { h: "/errors/rpc-429-rate-limit.html", t: "Solana RPC 429 Too Many Requests", d: "What a free endpoint allows and when a WebSocket drop is really a rate limit." },
      { h: "/errors/solana-rpc-504-gateway-timeout.html", t: "Solana RPC 504 gateway timeout", d: "What a timeout on the HTTP side means for the socket and the data you were watching." },
      { h: "/qa/solana-commitment-processed-confirmed-finalized.html", t: "Processed, confirmed and finalized", d: "The three commitment levels and why a subscription and an HTTP read can disagree." }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "solana-durable-nonce-already-used",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · durable nonce",
    question: "Why does a durable nonce transaction fail with “nonce already used” or an expired blockhash?",
    shortQ: "Every durable nonce transaction advances the nonce account to a new value, so the old value can never be used twice and must be re-read before the next transaction",
    title: "Solana Durable Nonce Already Used: How It Works | AutoCat",
    desc: "A durable nonce is a one-time value stored in a nonce account. Using a transaction advances it, so reusing the old nonce fails; read the current value again before signing.",
    keywords: "durable nonce already used, solana nonce already used, advance nonce account, durable nonce expired, solana nonce account value, nonce already advanced, transaction expired nonce, offline transaction nonce",
    lede: "A durable nonce lets a Solana transaction be signed ahead of time and remain valid until it is submitted. Instead of a recent blockhash (which expires after about 150 blocks), the transaction carries the value stored in a nonce account and starts with an AdvanceNonceAccount instruction. The catch is that the instruction changes the stored value on every use, so a nonce you already spent is dead — and reusing it fails.",
    short: [
      { b: "Using the nonce changes it.", t: "The first instruction, AdvanceNonceAccount, sets the account to a new nonce derived from the previous one; the value you signed is no longer in the account." },
      { b: "Each nonce works once.", t: "A second transaction built from the same nonce account value fails because the account now holds a different value — the “nonce already used” state is exactly this mismatch." },
      { b: "Re-read, rebuild, re-sign.", t: "Call <code>getNonce</code> (or read the nonce account) to get the new value, rebuild the transaction with it as the recent blockhash and the advance instruction first, then sign again." }
    ],
    blocks: [
      {
        h: "How the nonce account check works",
        p: [
          "The nonce account is an ordinary System Program account holding an authority and a 32-byte nonce value. When a transaction includes <code>AdvanceNonceAccount</code> as its very first instruction and sets its recent blockhash to the stored nonce value, the runtime accepts it regardless of how old the blockhash would otherwise be. In the same step it writes a new value into the account.",
          "If the transaction's blockhash does not equal the account's current value, the runtime rejects it — the client sees “Blockhash not found” or a nonce-specific error. Sending an old signed transaction again after it landed (or after another transaction used the same nonce) is the most common way to hit it. There is no “undo”; the nonce is consumed."
        ],
        code: {
          lines: [
            "// read the current nonce value before you build anything",
            "const nonceAccount = await connection.getAccountInfo(nonceAddress);",
            "const nonceValue = nonceAccount.data.slice(40, 72); // in the state layout",
            "// or the helper: const { nonce } = await connection.getNonce(nonceAddress);",
            "",
            "const tx = new Transaction({ feePayer, recentBlockhash: nonce.toBase58() });",
            "tx.add(SystemProgram.nonceAdvance({",
            "  noncePubkey: nonceAddress,",
            "  authorizedPubkey: nonceAuthority,",
            "}));",
            "tx.add(/* your actual instruction(s) here */);",
            "// sign now; the transaction stays valid until submitted and used once"
          ]
        }
      },
      {
        h: "Why it failed for you",
        table: {
          head: ["Symptom", "Cause", "Fix"],
          rows: [
            ["“nonce already used” / blockhash not found after submit", "The nonce value was already consumed by an earlier transaction", "Fetch the current nonce and rebuild a new transaction"],
            ["AdvanceNonceAccount is not instruction 0", "Instruction order wrong, or a ComputeBudget instruction put first", "Put the nonce advance first; fund/ComputeBudget after it does not satisfy the runtime"],
            ["The authority did not sign", "Nonce authority missing from signers", "The nonce authority must be a signer even when it is not the fee payer"],
            ["Nonce account does not exist", "Wrong address or the account was closed", "Create the nonce account (SystemProgram.createNonceAccount) and fund its rent"],
            ["Works locally, fails on mainnet", "Local validator reset the nonce account or a different cluster", "Read the nonce account on the cluster you are submitting to"],
            ["Reused an offline-signed transaction", "The signed blob was broadcast twice", "Each signature uses one nonce; sign a new blob with the new value"]
          ]
        },
        note: "The nonce account keeps its rent-exempt SOL as long as it exists. Closing it (withdrawing its lamports) makes it unusable; create a new one if you need a durable nonce again."
      },
      {
        h: "When a durable nonce is worth its extra risk",
        p: [
          "A durable nonce is for transactions that must be signed offline or on a schedule: a cold-wallet approval carried to a connected device, a multisig signing session, an escrow release whose signature was collected last week. For an online wallet sending a swap, a recent blockhash is simpler and cheaper — one less account and one less instruction in every transaction.",
          "If you use one, treat the nonce value like a one-time code: read it right before building the transaction, do not reuse a saved value across retries, and store the transaction only until it lands. After it lands, the value is stale, and any scheduled job that reuses it will fail until it fetches the new one."
        ],
        ul: [
          "<b>Create with rent.</b> A nonce account needs the rent-exempt minimum for its 80-byte size; an unfunded one cannot store a value.",
          "<b>Authority is a signer.</b> It can differ from the fee payer, but it still has to sign the advance instruction.",
          "<b>One advance per transaction.</b> The runtime expects exactly one AdvanceNonceAccount and it has to be the first instruction.",
          "<b>Re-read after every send.</b> Even a failed send can have advanced the nonce if the transaction landed and reverted later; check the account before retrying."
        ]
      }
    ],
    faq: [
      { q: "Why does my durable nonce say it was already used?", a: "The nonce account's stored value changed when a transaction advanced it, so the old value no longer matches. A nonce is single-use: fetch the current value with getNonce and build a new transaction for the next send." },
      { q: "Where must the AdvanceNonceAccount instruction be?", a: "It must be the first instruction in the transaction. Any instruction ahead of it, including a ComputeBudget instruction, makes the runtime treat the transaction as an ordinary one and reject the nonce blockhash." },
      { q: "Can a nonce transaction be sent twice?", a: "No. The first landing advances the nonce; a duplicate broadcast is rejected as already processed or with a nonce mismatch. If you need a retry with a new fee, build a new transaction from the current nonce value." },
      { q: "How long is a durable nonce valid?", a: "The signed transaction has no block-height expiry, so it stays valid until the nonce account's value changes — either because this transaction landed or another transaction with the same nonce advanced it. Once the account moves on, the old transaction is dead." },
      { q: "Does a nonce account cost SOL?", a: "Yes. The account holds the rent-exempt deposit for its 80 bytes (a bit over 0.001 SOL at current rent), which is returned only if the account is closed after its authority withdraws it." }
    ],
    links: [
      { h: "/qa/solana-durable-nonce-first-instruction.html", t: "Why AdvanceNonceAccount must be first", d: "The instruction-order rule and how the runtime recognises a durable nonce transaction." },
      { h: "/errors/transaction-expired-nonce.html", t: "Transaction expired nonce", d: "The error a stale durable nonce produces and the state to check on the nonce account." },
      { h: "/errors/blockhash-not-found-expired.html", t: "Blockhash not found / expired", d: "The ordinary blockhash's 150-block lifetime, which a durable nonce exists to get around." },
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "Why a blockhash dies after 150 blocks", d: "How long a normal recent blockhash lives and why a saved transaction goes stale." }
    ]
  },

  /* ------------------------------------------------------------------ 16 */
  {
    slug: "solana-phantom-hardware-ledger-usb-hid",
    group: "solana",
    date: "2026-12-20",
    tag: "Phantom · Ledger",
    question: "Why won't Phantom detect my Ledger over USB (HID) on Chrome or Firefox?",
    shortQ: "Phantom talks to a Ledger through the browser's WebHID API, so it needs a Chromium browser, the Solana app open on the device and exclusive USB access",
    title: "Phantom Ledger Not Detected via USB HID: Fixes | AutoCat",
    desc: "Phantom uses WebHID to reach a Ledger. Use Chrome or Edge, open the Solana app on the Ledger, close Ledger Live, enable blind signing and use a data USB cable.",
    keywords: "phantom ledger not detected, phantom ledger usb hid, ledger solana phantom chrome, phantom connect ledger not working, ledger webhid phantom, phantom ledger blind signing, ledger live phantom conflict, solana ledger usb",
    lede: "Phantom connects to a Ledger hardware wallet through the browser's WebHID API rather than a USB bridge app. That gives the browser direct access to the device, but it also means every layer has to line up: a browser that implements WebHID, a device with the Solana app open, a USB cable that carries data, and no other application holding the device at the same time.",
    short: [
      { b: "WebHID is Chromium-only in practice.", t: "Chrome, Edge, Brave and other Chromium browsers expose WebHID. Firefox and Safari do not implement the API Phantom uses, so the “connect hardware wallet” step has no device to pick." },
      { b: "The Solana app must be open.", t: "The Ledger only speaks the Solana protocol while the Solana app is the active app on the device; a dashboard or another coin's app does not answer." },
      { b: "Ledger Live must let go.", t: "Ledger Live, the Ledger's own bridge or another tab that already holds the device can block Phantom; close them and reconnect." }
    ],
    blocks: [
      {
        h: "The checklist, in the order the connection is made",
        table: {
          head: ["Layer", "What has to be true", "What fails if not"],
          rows: [
            ["Browser", "A Chromium browser with WebHID (Chrome, Edge, Brave, Opera)", "No device picker or “not supported” in Phantom"],
            ["USB cable / port", "A data-capable cable, directly or through a powered hub", "Device charges but never appears in the picker"],
            ["Ledger device", "Unlocked with PIN; Solana app installed and open; device firmware and app up to date", "Picker shows the device, Phantom reports it cannot reach the app"],
            ["Blind signing", "Enabled in the Solana app settings (or whenever a transaction requires it)", "Connection succeeds but signing rejects non-trivial transactions"],
            ["Other software", "Ledger Live closed; no other tab or app holding the device", "Device busy / transport error"],
            ["Phantom", "Up to date; only one hardware account connected at a time", "Old account or wrong derivation path shown"]
          ]
        },
        note: "On Windows, the device driver must be the standard HID driver; a vendor utility or an older bridge can leave it in a state Chrome cannot see. Unplug and replug after closing Ledger Live."
      },
      {
        h: "Connecting and the account that appears",
        p: [
          "In Phantom choose “Connect hardware wallet” (the add-account flow), pick Ledger, and the browser shows the WebHID picker listing the device. After you approve, Phantom derives Solana accounts from the Ledger's seed using its standard derivation path (the same path Ledger Live uses for Solana, 44'/501'/0'/0' with the Ledger's own scheme). Ledger's Solana app supports several derivation schemes, so the account Phantom shows should match the one Ledger Live shows for the same device; if the addresses differ, check the scheme rather than sending funds to an unfamiliar address.",
          "Once connected, the hardware account behaves like any other Phantom account for receiving, but every transaction needs the device: Phantom sends the transaction payload to the Ledger, you review it on the device screen and approve with the device's buttons. If the transaction is complex or the Solana app does not recognise the instructions, it asks you to enable blind signing — which shows only a hash on the device screen."
        ],
        code: {
          lines: [
            "// what the browser needs (Chromium only): WebHID",
            "console.log(\"WebHID available:\", \"hid\" in navigator);",
            "if (navigator.hid) {",
            "  const devices = await navigator.hid.getDevices();",
            "  console.log(devices.map(d => d.productName));",
            "}",
            "",
            "// Phantom's connection is handled inside the wallet;",
            "// after connecting, the address Phantom shows should equal",
            "// the Solana account the same Ledger shows in Ledger Live."
          ]
        }
      },
      {
        h: "When the device shows up but signing fails",
        ul: [
          "<b>Solana app closed itself.</b> The Ledger returns to the dashboard after a timeout; reopen the Solana app and retry.",
          "<b>Blind signing off.</b> Turn it on in the Solana app settings for complex transactions; the device asks for it when it cannot parse an instruction.",
          "<b>Ledger Live open in the background.</b> Quit it fully (system tray on Windows), not just close the window.",
          "<b>Multiple tabs.</b> Close other Phantom-connected pages that might hold the device; reconnect from one tab.",
          "<b>Firmware or app version.</b> Update Ledger OS and the Solana app in Ledger Live, then re-enable blind signing if the update reset it.",
          "<b>Wrong account selected.</b> A hardware wallet can hold many accounts; Phantom may show account 0 while funds are on account 1 from the picker."
        ],
        warn: "Neither Phantom nor Ledger will ever ask for your 24-word recovery phrase on a website or in a chat. If “support” asks you to enter the phrase into Ledger Live or a site to “fix the connection”, it is a scam."
      }
    ],
    faq: [
      { q: "Does Phantom support Ledger on Firefox or Safari?", a: "Phantom connects to Ledger through WebHID, which is implemented in Chromium browsers (Chrome, Edge, Brave, Opera). Firefox and Safari do not provide WebHID, so the hardware-wallet flow cannot reach the device there." },
      { q: "Why does my Ledger show up in the browser but Phantom can't connect?", a: "Usually the Solana app is not open on the device, the device is locked, or Ledger Live still holds the USB interface. Unlock the Ledger, open the Solana app, quit Ledger Live completely and reconnect." },
      { q: "Why does Phantom ask me to enable blind signing on the Ledger?", a: "The Solana app can only show the details of instructions it can parse. A swap, a DEX instruction or a versioned transaction it does not recognise needs blind signing, where the device shows a hash instead of the full details. Enable it in the Solana app settings only when you trust the transaction." },
      { q: "Do Ledger Live and Phantom show the same Solana address?", a: "For the same derivation scheme, yes. Ledger's Solana app supports more than one derivation path; if the addresses differ, choose the path in Phantom that matches the Ledger Live account you already use." },
      { q: "Is the USB cable the problem?", a: "Often. A charge-only cable or a loose USB-C connection makes the device visible to power but not to the browser. Try the cable that came with the Ledger and a port directly on the computer, not a hub." }
    ],
    links: [
      { h: "/qa/solana-ledger-transport-error-device-not-found.html", t: "Ledger TransportError device not found", d: "The error Phantom or a dApp shows when the browser cannot open the Ledger's transport, and its usual causes." },
      { h: "/qa/solana-ledger-blind-signing-required.html", t: "Ledger blind signing required", d: "Why the Solana app asks for blind signing on some transactions and how the device screen differs." },
      { h: "/qa/crypto-hardware-wallet-contract-data-disabled.html", t: "Hardware wallet contract data disabled", d: "The same “blind signing / contract data” setting on the EVM side and what it means for a transaction." },
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What the device shows when it cannot parse a transaction, and the risk of approving a hash." }
    ]
  },

  /* ------------------------------------------------------------------ 17 */
  {
    slug: "solana-backpack-xft-session-error",
    group: "solana",
    date: "2026-12-20",
    tag: "Backpack · wallet",
    question: "Why does Backpack show an XFT session error or fail to sign in?",
    shortQ: "Backpack keeps a local session for its wallet, dApp connections and xNFT apps, and an XFT session error means that stored session no longer matches the extension's current state",
    title: "Backpack XFT Session Error: Reconnect and Reset | AutoCat",
    desc: "A Backpack XFT session error means the extension's saved session for a dApp or xNFT does not match the wallet. Unlock, reconnect the site, clear the site's permissions or restore.",
    keywords: "backpack xft session error, backpack wallet session error, backpack xntf error, backpack extension sign failed, backpack wallet not connecting, solana backpack login error, backpack reset wallet",
    lede: "Backpack is a Solana (and EVM) wallet that runs as a browser extension and as an app. Besides ordinary dApp connections it hosts xNFTs — “executable NFTs” that run as mini-apps inside the wallet — and it keeps a local session that ties the extension's keyring, the connected dApps and those apps together. An XFT/xNFT session error means that session state is out of step: the extension was updated or reset, the active account changed, or a dApp is holding the old session's public key.",
    short: [
      { b: "The session is local.", t: "Backpack stores its unlocked session in the extension; an update, a profile switch or clearing extension data makes the old session invalid." },
      { b: "The dApp holds the stale key.", t: "A connected site still remembers the previous public key or session token and its signature fails until it reconnects." },
      { b: "Reconnect, then refresh.", t: "Unlock Backpack, disconnect the site in the wallet's connections list, reconnect it, and reload the tab; only then restore the wallet if the prompt itself is broken." }
    ],
    blocks: [
      {
        h: "What is in a Backpack session",
        p: [
          "When you set up Backpack it creates a keyring protected by a password or biometrics and keeps it unlocked for the browser session. Each connected dApp receives a public key and, in some flows, a session approval; the xNFT app runtime inside Backpack keeps its own session to the app's backend. All of these are tied to the currently selected account and to the extension version.",
          "When the extension updates, restarts, or the active account switches, the stored session can reference a key the extension no longer serves. The dApp or app then gets a failure — often shown as an “XFT session” or session expired error — even though the wallet itself is healthy and holds your funds. Nothing on chain is wrong; the wallet is refusing to sign for a session it no longer recognises."
        ],
        table: {
          head: ["What happened", "What the error looks like", "Fix"],
          rows: [
            ["Extension updated or browser restarted", "Session expired; signing prompt never appears", "Unlock Backpack again, reconnect the dApp"],
            ["Active account switched", "dApp signs with the wrong address or rejects it", "Disconnect the site in Backpack, reconnect with the intended account"],
            ["Site's stored permission is old", "“Session error” right after clicking connect", "Remove the site's connection in Backpack → Connected sites, reload the page, connect again"],
            ["xNFT app backend rejects", "XFT app shows a session error inside Backpack", "Close and reopen the app; if it persists, the app's own backend session is expired"],
            ["Extension data cleared / profile reset", "Wallet opens empty or asks to restore", "Restore from your secret recovery phrase, then reconnect dApps one by one"],
            ["Wrong network selected", "App connects but calls fail", "Switch Backpack to the network the dApp expects (Solana mainnet, devnet, an EVM chain)"]
          ]
        }
      },
      {
        h: "Reconnect and reset, step by step",
        p: [
          "Start from the wallet side: open Backpack, unlock it, and look at the connected sites / apps list. Remove the connection for the site that is failing. Then reload the site's tab (not just the page component) and press connect again; the site will request a fresh session and the wallet will return the current account's key. This clears the stale dApp half of the mismatch.",
          "If the wallet's own interface shows the error when opening an xNFT app or the account list, check for an extension update and restart the browser. Backpack releases often fix session handling; an old extension can keep an invalid session across restarts. If the wallet asks to restore, use your recovery phrase — never enter it into the dApp that showed the error."
        ],
        code: {
          lines: [
            "// a dApp can only ask again — it cannot repair the wallet's session",
            "await window.backpack.disconnect();",
            "await window.backpack.connect();",
            "const publicKey = window.backpack.publicKey?.toString();",
            "console.log(\"connected as\", publicKey);",
            "",
            "// if the provider object is missing, the site loaded before the",
            "// extension re-injected it: reload the tab after unlocking Backpack"
          ]
        }
      },
      {
        h: "Protect the wallet while troubleshooting",
        ul: [
          "<b>Never re-enter the recovery phrase on a website.</b> Restoring happens inside the Backpack extension or app, not on a dApp's screen.",
          "<b>Check the extension id.</b> Install Backpack only from its official site or the Chrome Web Store listing; a clone extension can look identical and fail with session errors while harvesting keys.",
          "<b>Do not approve unknown transactions to “reconnect”.</b> A connect request should not ask for a signature; a “session fix” that requires signing a transfer is a drainer.",
          "<b>One dApp at a time.</b> Reconnect the site that failed and verify the address it shows matches the account in Backpack.",
          "<b>Keep a written backup.</b> If a browser profile reset wipes the extension, only the recovery phrase restores the wallet."
        ]
      }
    ],
    faq: [
      { q: "What is an XFT session error in Backpack?", a: "It is Backpack reporting that the stored session for an xNFT app or a connected dApp no longer matches the wallet's current state — after an update, an account switch or cleared extension data. Reconnecting the app or site gives it a fresh session." },
      { q: "Does a Backpack session error mean my funds are gone?", a: "No. The error is between the wallet's local session and the app or site; the keys and on-chain accounts are untouched. Unlock the wallet, disconnect and reconnect the site, and check the address on a block explorer if you want to be sure." },
      { q: "How do I reset a Backpack connection to a dApp?", a: "Open Backpack → connected sites (or apps), remove the site's connection, reload the site's tab, and connect again. The site then receives the current account's public key instead of the stale one." },
      { q: "Why does Backpack ask me to restore my wallet?", a: "The extension lost its local keyring — the browser profile was cleared, the extension was reinstalled, or its storage was reset. Restore from your recovery phrase inside the extension; never type the phrase into a website." },
      { q: "Can I use Backpack on Solana and EVM chains at the same time?", a: "Yes, Backpack supports Solana and EVM networks in one wallet. A dApp on the wrong network can look like a session error when it is really a network mismatch, so check which network is active in the wallet." }
    ],
    links: [
      { h: "/qa/solana-walletconnect-session-expired-qr.html", t: "WalletConnect session expired", d: "How a WalletConnect session expires and why the QR has to be scanned again." },
      { h: "/errors/wallet-sign-transaction-error.html", t: "Wallet sign transaction error", d: "What a wallet rejection looks like when the dApp receives a signing error instead of a signature." },
      { h: "/errors/wallet-not-ready-error.html", t: "Wallet not ready error", d: "The error a dApp gets when the wallet extension has not finished injecting or unlocking." },
      { h: "/qa/solana-phantom-connect-popup-not-opening.html", t: "Phantom connect popup not opening", d: "Another connection failure: the dApp calls connect but the wallet's approval window never appears." }
    ]
  },

  /* ------------------------------------------------------------------ 18 */
  {
    slug: "solana-jupiter-dca-order-skipped",
    group: "solana",
    date: "2026-12-20",
    tag: "Jupiter · DCA",
    question: "Why was my Jupiter DCA order skipped or not executed?",
    shortQ: "A Jupiter DCA cycle is skipped when the wallet lacks the input token at that moment, the order's price range excludes the current price, or slippage or fees cannot be met",
    title: "Jupiter DCA Order Skipped or Not Executing: Why | AutoCat",
    desc: "A Jupiter DCA order can skip a cycle when the input token balance is too low, the price is outside your limit range, the route cannot fill at your slippage, or fees are short.",
    keywords: "jupiter dca skipped, jupiter dca not executed, jupiter recurring order failed, jupiter dca order status, jupiter dca insufficient balance, jupiter dca price range, solana dca bot order skipped, jupiter limit order not filling",
    lede: "Jupiter's DCA (recurring) orders are executed by a keeper that tries to fill each cycle on schedule. Between cycles nobody touches your wallet: the input tokens stay in your account and the keeper can only spend what is there. A skipped cycle is therefore a condition at execution time — the balance, the price or the route — not a loss of the order itself.",
    short: [
      { b: "Balance is read at cycle time.", t: "If the wallet holds less than the cycle's input amount when the keeper tries to fill, that cycle is skipped and the order stays alive for the next one." },
      { b: "Optional price limits can exclude the market.", t: "A DCA order can be set with a minimum or maximum price; when the current price is outside that band the cycle is skipped rather than filled at a bad price." },
      { b: "Slippage and routes can fail.", t: "If no route can deliver at your slippage, or the output/input accounts are missing, the fill fails and the cycle is skipped." }
    ],
    blocks: [
      {
        h: "How a Jupiter DCA order runs",
        p: [
          "A DCA order records the input and output mints, the amount per cycle, the interval, the number of cycles and the wallet that funded it. The keeper is a program-side automation: on each due cycle it asks Jupiter's routing for a swap of that amount and, if the conditions pass, swaps from your token account into the output and updates the order's progress. The input stays in your wallet until the moment of the swap, which is why keeping the balance topped up matters.",
          "You can see every attempt on the order's page: filled cycles show the input and output amounts and the transaction, skipped cycles show no movement and the schedule simply advances. A pending order does not reserve tokens, so spending the same tokens elsewhere — a swap, a transfer or another DCA — will make the next cycle skip."
        ],
        table: {
          head: ["Why a cycle skips", "What you will see", "Fix"],
          rows: [
            ["Input token balance below the cycle amount", "Wallet balance is short at the cycle time; order still active", "Keep the wallet funded or lower the per-cycle amount / split into more cycles"],
            ["Price outside the order's min/max range", "Order active, market price outside the band", "Widen the range or remove the limit if you want to buy at any price"],
            ["No route or route impact over slippage", "Fill fails at execution; next cycle retries", "Increase the slippage setting for thin tokens, or use a smaller amount"],
            ["Output token account missing", "Transaction cannot credit output", "Open the output token account or let the app create it"],
            ["Not enough SOL for fees/rent", "Keeper transaction cannot pay fees", "Leave a small SOL buffer in the wallet"],
            ["Order exhausted or cancelled", "All cycles completed or status cancelled", "Create a new order; a completed order stops by design"]
          ]
        }
      },
      {
        h: "Checking an order on chain and in the app",
        p: [
          "The Jupiter DCA page lists your orders with their status, the next execution time and the per-cycle amounts. For a skipped cycle the most useful check is the wallet's token balance at the time: the keeper does not queue or lend the input. Reading the wallet's token account balance with <code>getTokenAccountBalance</code> shows what the keeper saw.",
          "If the token is new or thin, the route at a small size may be fine while the keeper's exact size is not; reducing the per-cycle amount or increasing the number of cycles usually fixes slippage failures. For a token with a transfer fee or a Token-2022 extension the swap can also fail on the transfer itself, which no slippage setting will fix."
        ],
        code: {
          lines: [
            "// what the keeper needs at each cycle: the input token balance",
            "const bal = await connection.getTokenAccountBalance(inputAta);",
            "console.log(\"uiAmount:\", bal.value.uiAmountString);",
            "",
            "// the order's cycle amount and interval are stored in the order;",
            "// keep at least: amountPerCycle * remainingCycles + a small buffer",
            "// in the wallet, and a few hundredths of SOL for fees and rent"
          ]
        }
      },
      {
        h: "Skipped is not cancelled",
        p: [
          "A skipped cycle leaves the order's remaining count unchanged — the keeper retries at the next interval — so a slow week of skips only delays the plan. If the order shows completed or cancelled, that is different: your wallet or the app sent a close/cancel instruction, or the cycle count reached zero. Cancelling refunds any rent held by the order account and leaves the tokens in your wallet.",
          "If you want more control over timing and price than a DCA order gives, a limit order is the other Jupiter tool: it waits for a price and fills once. A DCA order with a very narrow price band behaves like a series of limit orders and will skip most cycles in a trending market — widen the band or switch tools."
        ],
        ul: [
          "<b>Don't spend the DCA input.</b> Any transfer or swap of the same token lowers the balance the keeper sees.",
          "<b>Leave SOL for fees.</b> A wallet with the input token but zero SOL cannot pay the keeper's transaction fee.",
          "<b>Use the token's real decimals.</b> Set the cycle amount in UI units in the app; a raw amount from a script must apply the mint's decimals.",
          "<b>Watch Token-2022 tokens.</b> Transfer fees and hooks can make the fill fail even when the route exists."
        ]
      }
    ],
    faq: [
      { q: "Why did my Jupiter DCA order skip a cycle?", a: "Most often the wallet did not hold the cycle's input amount at the moment the keeper tried to fill. A price outside the order's min/max band, a route that exceeded slippage, a missing output account or too little SOL for fees can also skip a cycle." },
      { q: "Is my Jupiter DCA order cancelled if it skips?", a: "No. A skipped cycle leaves the order active and the remaining cycle count unchanged; the keeper tries again at the next interval. Only a completed order or a cancellation closes it." },
      { q: "How much input token should I keep for a DCA order?", a: "At least the per-cycle amount times the remaining cycles, plus a small buffer for any rounding. The input tokens stay in your wallet until each cycle fills, so you can add to the balance at any time." },
      { q: "Why does my DCA order fail on a new token?", a: "Thin liquidity at the exact cycle size can push the price impact past your slippage setting. Reducing the per-cycle amount and increasing the number of cycles spreads the same purchase across smaller fills." },
      { q: "What is the difference between a Jupiter DCA order and a limit order?", a: "A DCA order buys a set amount on a schedule until it runs out of cycles. A limit order waits for a chosen price and fills once. A DCA order with a narrow price range skips cycles whose price is outside that range." }
    ],
    links: [
      { h: "/qa/solana-jupiter-limit-order-not-filling.html", t: "Jupiter limit order not filling", d: "The one-shot price order and the conditions that keep it waiting, from price to token accounts." },
      { h: "/glossary/dollar-cost-averaging.html", t: "Dollar-cost averaging, defined", d: "What a recurring purchase averages out, and when a fixed schedule helps or hurts." },
      { h: "/errors/jupiter-no-route-found.html", t: "Jupiter: no route found", d: "What “no route” means and why a token with no pool cannot be swapped at any size." },
      { h: "/glossary/token-2022.html", t: "Token-2022, defined", d: "The token extensions that can make a swap fail on transfer even when a route exists." }
    ]
  },

  /* ------------------------------------------------------------------ 19 */
  {
    slug: "solana-jupiter-perps-liquidation-price",
    group: "solana",
    date: "2026-12-20",
    tag: "Jupiter · Perps",
    question: "How does Jupiter Perps calculate liquidation price and keep my position safe?",
    shortQ: "Jupiter Perps liquidates a position when its collateral falls below the maintenance margin that the size, entry price and fees imply, which sets the liquidation price",
    title: "Jupiter Perps Liquidation Price and Margin Formula | AutoCat",
    desc: "Jupiter Perps computes liquidation from collateral, position size, entry price and fees. A long's liquidation price sits below entry and a short's above, at the maintenance margin.",
    keywords: "jupiter perps liquidation price, jupiter perpetuals liquidation, jupiter perps margin, jupiter perps leverage liquidation, solana perps liquidation price, jupiter perps maintenance margin, jupiter perps formula",
    lede: "Jupiter Perps is a perpetual futures exchange on Solana backed by the JLP liquidity pool. A position has collateral, a size and an entry price; profit and loss accrue against the oracle price. Liquidation is not a fixed price you can read once forever — it moves with the collateral you add or remove, the fees you accrue and the maintenance margin requirement. Knowing the formula tells you how much room a position really has.",
    short: [
      { b: "Liquidation is a margin ratio.", t: "When the position's equity (collateral + unrealised PnL) falls below the maintenance margin for its size, a liquidator can close it." },
      { b: "Leverage is size ÷ collateral.", t: "A 10× position with $1,000 collateral controls $10,000 of exposure; a roughly 10% adverse move before fees eats the collateral." },
      { b: "Fees and funding shift the line.", t: "Opening and closing fees, borrow fees and price impact reduce the collateral and move the liquidation price closer to entry." }
    ],
    blocks: [
      {
        h: "The arithmetic behind the liquidation price",
        p: [
          "For a long, an approximate liquidation price is the entry price times (1 − 1/leverage + maintenance margin ratio). A 10× long at $100 with a 1% maintenance margin liquidates near $100 × (1 − 0.10 + 0.01) = $91. For a short the direction is reversed: entry × (1 + 1/leverage − maintenance margin). The exchange's own figure also accounts for fees and any price impact on the position, which is why the number in the app can sit slightly closer to entry than the hand calculation.",
          "Because the oracle price drives the PnL, the gap between the position's liquidation price and the oracle is what matters. Stale or wide oracle prices widen the effective distance, and a sharp wick can cross the line before the chart's shown price does — the chart is the pool's swap price, not the oracle."
        ],
        code: {
          lines: [
            "// rough liquidation price from collateral, size and entry",
            "function liqPriceLong(entry, sizeUsd, collateralUsd, maintenanceRatio = 0.01) {",
            "  const leverage = sizeUsd / collateralUsd;",
            "  return entry * (1 - 1 / leverage + maintenanceRatio);",
            "}",
            "function liqPriceShort(entry, sizeUsd, collateralUsd, maintenanceRatio = 0.01) {",
            "  const leverage = sizeUsd / collateralUsd;",
            "  return entry * (1 + 1 / leverage - maintenanceRatio);",
            "}",
            "",
            "// 10x long at 100 with 1% maintenance -> about 91.0 (before fees)",
            "console.log(liqPriceLong(100, 10_000, 1_000).toFixed(2));",
            "",
            "// adding collateral lowers leverage to 5x and moves liquidation away:",
            "// 100 * (1 - 0.20 + 0.01) = 81.00",
            "console.log(liqPriceLong(100, 10_000, 2_000).toFixed(2));"
          ]
        }
      },
      {
        h: "What moves the liquidation price after you open",
        table: {
          head: ["Action or event", "Effect on a long's liquidation price", "Why"],
          rows: [
            ["Add collateral", "Moves away from entry (lower)", "Leverage falls, 1/leverage shrinks"],
            ["Remove collateral", "Moves toward entry (higher)", "Leverage rises"],
            ["Increase position size at the same collateral", "Moves toward entry", "Leverage rises with size"],
            ["Accrue borrow / funding fee", "Moves slightly toward entry", "Fees reduce collateral over time"],
            ["Price impact on entry", "Moves toward entry immediately", "The fill price and fee reduce the effective collateral"],
            ["Partial close", "Depends on collateral kept", "Realised PnL and the remaining size change the ratio"]
          ]
        },
        note: "The maintenance margin ratio and fee rates are set by Jupiter Perps' pool parameters and can change. Use the liquidation price in the position panel as the reference and re-check it after adding or removing collateral."
      },
      {
        h: "Keeping a position away from liquidation",
        ul: [
          "<b>Use less leverage than you think you need.</b> At 10× a 10% move is the whole collateral; at 3× the same move is a third of it.",
          "<b>Add collateral before you are close.</b> Adding collateral once the price is near the line buys a little room at a worse average price than doing it earlier.",
          "<b>Set a stop, not only a liquidation.</b> A stop-loss order at a price above the liquidation price closes the position deliberately instead of paying the liquidation fee.",
          "<b>Watch borrow fees.</b> A position held for days or weeks pays borrow fees continuously; the liquidation price creeps toward entry the whole time.",
          "<b>Check the oracle, not the chart.</b> Perps settle on an oracle feed; the DEX chart of the same token can differ."
        ],
        warn: "A liquidation closes the position and charges a liquidation fee from the remaining collateral. It is not reversible and there is no appeal; the pool's balances are settled on chain."
      }
    ],
    faq: [
      { q: "How is liquidation price calculated on Jupiter Perps?", a: "For a long, approximately entry price × (1 − 1/leverage + maintenance margin); for a short, entry × (1 + 1/leverage − maintenance margin). Fees and price impact adjust the figure, so the app's number can sit closer to entry than the simple formula." },
      { q: "What leverage does liquidation happen at?", a: "There is no single number: liquidation happens when equity falls below the maintenance margin. Higher leverage means a smaller adverse move — roughly 1/leverage minus the maintenance margin — triggers it, before fees." },
      { q: "Can I avoid liquidation by adding collateral?", a: "Adding collateral lowers leverage and moves the liquidation price away from entry. It buys room but does not remove the risk if the price keeps moving against the position." },
      { q: "Does Jupiter Perps use the DEX price for liquidations?", a: "Jupiter Perps settles profit, loss and liquidations against its oracle price feeds, not the last DEX chart price. A wick on one DEX may not appear in the oracle, and vice versa." },
      { q: "What happens to my collateral when a position is liquidated?", a: "The liquidation closes the position and takes a liquidation fee from the remaining collateral; whatever is left after the loss and the fee is returned to your account. There is no compensation for the loss." }
    ],
    links: [
      { h: "/glossary/stop-loss.html", t: "Stop-loss, defined", d: "A deliberate exit above the liquidation price, and why it is cheaper than being liquidated." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "Why a large perp order fills at a worse price and takes a piece of the margin upfront." },
      { h: "/qa/crypto-aave-health-factor-liquidation-threshold.html", t: "Aave health factor and liquidation", d: "The same margin arithmetic in lending markets, with the health factor and liquidation threshold." },
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator, defined", d: "How the underlying spot prices on Solana are assembled from pools before a perp tracks them." }
    ]
  },

  /* ------------------------------------------------------------------ 20 */
  {
    slug: "solana-pumpfun-comment-thread-spam-hidden",
    group: "solana",
    date: "2026-12-20",
    tag: "pump.fun · community",
    question: "Why is my comment hidden or marked as spam on a pump.fun thread?",
    shortQ: "pump.fun's token comments are an off-chain service with automated spam filters and rate limits, so repeated text, links, fresh accounts or fast posting get hidden",
    title: "pump.fun Comment Hidden or Marked Spam: Why | AutoCat",
    desc: "Comments on pump.fun are moderated off chain. Repeated messages, links, wallet addresses, new accounts and high posting speed trigger hiding or rate limits.",
    keywords: "pumpfun comment hidden, pumpfun comment spam, pumpfun chat banned, pumpfun comment not showing, pumpfun comment cooldown, pumpfun comment rate limit, pumpfun comment moderation",
    lede: "The comment thread under a pump.fun token is not an on-chain program: it is a website service with its own accounts, moderation and rate limits. The token's trades are settled on Solana, but a comment is stored in pump.fun's database and screened before it is shown. That is why a comment can fail to appear while the trade it talks about went through perfectly.",
    short: [
      { b: "Comments are off chain.", t: "The thread lives on pump.fun's servers, tied to your pump.fun account or wallet login, and is filtered before display — nothing about it is written to Solana." },
      { b: "Automated filters hide repeats and links.", t: "Posting the same text across threads, pasting links, contract addresses or wallet addresses, or writing in all caps is typical spam-filter input." },
      { b: "New or fast accounts hit rate limits.", t: "A fresh account, or many comments in a short time, is throttled — the comment may silently not post or the composer shows a cooldown." }
    ],
    blocks: [
      {
        h: "What the filter reacts to",
        table: {
          head: ["Pattern", "Why it is filtered", "What to do instead"],
          rows: [
            ["Same comment on several tokens", "Copy-paste promotion across threads", "Write one relevant comment per token; do not broadcast the same text"],
            ["Links, shortened URLs, invite codes", "Spam and phishing are the main abuse", "Avoid links in comments; the token page has no need for an external link"],
            ["Wallet addresses and “DM me”", "Scam pattern (fake OTC, “send to recover”)", "Never share an address or ask for DMs in a thread"],
            ["All caps / repeated emojis / stretched letters", "Classic spam signal", "Plain sentence case reads better and is less likely to be hidden"],
            ["A new account posting fast", "Rate limit for low-trust accounts", "Slow down and post fewer, more substantial comments"],
            ["Reported by several users", "Community moderation puts it behind a filter", "Nothing to appeal in the thread; avoid whatever drew the reports"]
          ]
        }
      },
      {
        h: "Why it looks like the comment vanished",
        p: [
          "A hidden comment usually returns a normal-success response to the browser — the service accepts the request and decides not to display it, sometimes called shadow-hiding. You may still see your own comment in your session while other users do not, which is why “I can see it, nobody else can” is normal for a filtered post. Signing out or opening the thread in a private window shows what the public sees.",
          "A rate limit is different: the request is refused outright, often with a cooldown timer, and posting again too soon extends it. Wait the cooldown out rather than refreshing repeatedly; a burst of retries can look like a bot to the limiter and lengthen the hold."
        ],
        code: {
          lines: [
            "// the comment service is the website's own, not a Solana program.",
            "// Check the trade separately: a comment never changes the token's",
            "// accounts or balances. If the trade succeeded on chain, the",
            "// token state is unaffected by a hidden comment.",
            "",
            "// verify a trade with the transaction signature:",
            "const status = await connection.getSignatureStatuses([txSig]);",
            "console.log(status.value[0]);"
          ]
        }
      },
      {
        h: "Getting back to normal use",
        ul: [
          "<b>Wait the cooldown.</b> A timer on the composer is a rate limit, not a ban; it resets after the displayed time.",
          "<b>Check your account state.</b> If the pump.fun account was flagged, the profile or login screen says so; contact pump.fun's official support channel rather than a thread reply.",
          "<b>Change the message, not just the timing.</b> A filtered comment will often be filtered again; rephrase without links or repeated formatting.",
          "<b>Do not make a new account to bypass a limit.</b> Evasion tends to trigger a longer hold and can contravene the site's rules.",
          "<b>Remember what is on chain.</b> Hiding a comment does not affect the token or your holdings; a support “agent” in the thread promising otherwise is impersonating pump.fun."
        ],
        warn: "Anyone in a token thread offering to “unhide your comment”, “recover your pump.fun account” or asking for your seed phrase is impersonating pump.fun support. There is no paid unban path and no seed phrase is ever needed for a comment."
      }
    ],
    faq: [
      { q: "Why is my pump.fun comment not showing up?", a: "The comment service is off chain and runs spam filters. Repeated text, links, wallet addresses, an all-caps style, a new account or posting too quickly can hide a comment silently or trigger a rate-limit cooldown." },
      { q: "Does hiding a comment affect my token or my trade?", a: "No. Comments are stored on pump.fun's servers and never touch the Solana program. Your token balance and a trade's result depend only on the on-chain transaction." },
      { q: "How long does a pump.fun comment cooldown last?", a: "The composer shows the timer; it is usually short for a normal account and longer for a new account or repeated bursts. Refreshing or retrying during the cooldown can extend it." },
      { q: "Can I get a hidden comment restored?", a: "Usually not by asking in the thread — the filter decision is the site's. If you think your account was flagged by mistake, use pump.fun's official support page, never a reply or DM in the comments." },
      { q: "Why can I see my own comment when others can't?", a: "The site often shows your own comment to you while the filter hides it from the public. Opening the thread signed out or in a private window shows what everyone else sees." }
    ],
    links: [
      { h: "/glossary/pumpfun-king-of-the-hill.html", t: "pump.fun King of the Hill, defined", d: "The bonding-curve milestone that sends a pump.fun token toward Raydium migration." },
      { h: "/qa/pumpfun-bonding-curve-migration-paused.html", t: "pump.fun migration paused or stuck", d: "What happens to a token's move off the bonding curve when migration is paused or delayed." },
      { h: "/errors/pumpfun-transaction-failed.html", t: "pump.fun transaction failed", d: "The on-chain reasons a pump.fun buy or sell fails — a different problem from a hidden comment." },
      { h: "/glossary/bonding-curve.html", t: "Bonding curve, defined", d: "The pricing mechanism behind a pump.fun token before it graduates." }
    ]
  }
];
