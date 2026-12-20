#!/usr/bin/env node
/* =====================================================================
   Batch 15b (2026-12-20): answers sixteen to thirty — the MetaMask,
   Ethereum, DEX, exchange and Bitcoin error questions.

   Measured on 20 December 2026:
     - Ethereum and BSC public RPC calls (eth_call, eth_estimateGas,
       eth_chainId) from a public JSON-RPC endpoint: the USDC transfer
       revert with its 0x08c379a0 Error(string) payload, the
       "out of gas: gas required exceeds" answer at a 22,272 to 28,672
       gas cap, the -32003 "EVM error: OutOfFunds" from an empty sender,
       and the chain IDs of Ethereum (0x1), BNB Smart Chain (0x38),
       Arbitrum (0xa4b1), Optimism (0xa), Base (0x2105) and Avalanche
       C-Chain (0xa86a).
     - Token metadata through eth_call decimals() and symbol():
       Ethereum USDC (6), USDT (6), DAI (18) and Binance-Peg USDT on BSC
       (18).
     - Uniswap V2 router and PancakeSwap router eth_call with an expired
       deadline and a maximum amountOutMin both returned JSON-RPC code 3
       "execution reverted"; the reason strings quote the routers' own
       Solidity require lines.
     - mempool.space: 116,019 unconfirmed transactions / 43,888,551 vB,
       recommended fees fastest 3, half-hour 3, hour 1, economy 1,
       minimum 1 sat/vB, tip height 980,860, next difficulty -2.89%.
     - Tron getchainparameters: getEnergyFee 100 sun, getTransactionFee
       1,000 sun per byte, getFreeNetLimit 600 bandwidth, dynamic energy
       on; getnowblock number 89,018,439.
   Arbitrum's 45,818-block dispute window (about 6.4 days, roughly a
   seven-day withdrawal) and the manual Claim step come from the
   Arbitrum bridge documentation. Binance, OKX, Bybit and Coinbase
   pending/minimum-deposit statements come from their own help pages.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 16 */
  {
    slug: "crypto-metamask-execution-reverted",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · MetaMask",
    question: "What does “execution reverted” mean in MetaMask?",
    shortQ: "The contract rejected the call; the reason is in the revert data",
    title: "MetaMask “Execution Reverted”: Meaning and How to Read It | AutoCat",
    desc: "Execution reverted means the smart contract ran your call and rejected it with require or revert. The reason is in the error data, usually selectors 0x08c379a0 or 0x4e487b71.",
    keywords: "metamask execution reverted, execution reverted meaning, eth_call execution reverted, 0x08c379a0 error string, panic uint256 0x4e487b71, metamask swap failed execution reverted, erc20 transfer amount exceeds balance, uniswapv2router expired, transaction reverted gas",
    lede: "“Execution reverted” is the EVM's way of saying a contract checked a condition and refused to continue. The transaction was simulated against the current chain state and stopped at a require, a revert or a failing assertion; MetaMask shows the same short phrase whether the cause was an empty balance, a missing token approval, a price that moved or a deadline that passed. The real reason is attached to the error in a few bytes of revert data.",
    short: [
      { b: "It is the contract refusing, not MetaMask failing.", t: "Nodes return JSON-RPC code 3 (or -32000) with “execution reverted” when <code>eth_call</code> or <code>eth_estimateGas</code> hits a revert during simulation." },
      { b: "The reason is encoded after 0x08c379a0.", t: "A <code>require(cond, \"message\")</code> returns <code>Error(string)</code> starting with selector <code>0x08c379a0</code>; the UTF-8 text is a length-prefixed ABI string inside <code>error.data</code>." },
      { b: "Check balances, allowance, deadline and slippage first.", t: "The common causes are a token balance or approval that is too small, a swap whose price moved past slippage, a deadline that passed, or sending ETH value the sender does not have." }
    ],
    blocks: [
      {
        h: "The error a node really sends",
        p: [
          "On 20 December 2026 a public Ethereum RPC answered an <code>eth_call</code> of USDC <code>transfer</code> from an address with no USDC with the response below. MetaMask receives this object and reduces it to “execution reverted”; the message after the colon and the <code>data</code> field are what say why."
        ],
        code: {
          lines: [
            "// eth_call: USDC.transfer(0x...00aa, 0xffffffff) from an empty address",
            "to    0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48   (USDC, Ethereum)",
            "data  0xa9059cbb + address + amount",
            "",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"error\":{",
            "  \"code\": 3,",
            "  \"message\": \"execution reverted: ERC20: transfer amount exceeds balance\",",
            "  \"data\": \"0x08c379a00000000000000000000000000000000000000000000000000000000000000020",
            "           0000000000000000000000000000000000000000000000000000000000000026",
            "           45524332303a207472616e7366657220616d6f756e74206578636565647320",
            "           62616c616e636500000000000000000000000000000000000000000000000000\"",
            "}}"
          ]
        },
        after: [
          "The first four bytes of <code>data</code>, <code>08c379a0</code>, are the selector of <code>Error(string)</code>. The next word is the offset to the string, the word after that is its length (0x26 = 38 bytes), and the bytes after it are the text: “ERC20: transfer amount exceeds balance”. Newer Solidity contracts can use custom errors, whose four-byte selector is matched against the contract's ABI instead."
        ]
      },
      {
        h: "Reading the revert data yourself",
        code: {
          lines: [
            "function decodeRevert(data) {",
            "  if (!data || data === \"0x\") return \"revert with no message\";",
            "  const sel = data.slice(0, 10).toLowerCase();",
            "  if (sel === \"0x08c379a0\") {                // Error(string)",
            "    const hex = data.slice(10);",
            "    const offset = parseInt(hex.slice(0, 64), 16) * 2;",
            "    const length = parseInt(hex.slice(offset, offset + 64), 16);",
            "    const bytes = hex.slice(offset + 64, offset + 64 + length * 2).match(/../g) || [];",
            "    return new TextDecoder().decode(Uint8Array.from(bytes, b => parseInt(b, 16)));",
            "  }",
            "  if (sel === \"0x4e487b71\") {                // Panic(uint256)",
            "    const code = parseInt(data.slice(10, 74), 16);",
            "    return { 0x01: \"assert failed\", 0x11: \"arithmetic overflow\",",
            "             0x12: \"division by zero\", 0x32: \"array index out of bounds\" }[code]",
            "           || (\"panic 0x\" + code.toString(16));",
            "  }",
            "  return \"custom error \" + sel;             // match it against the ABI",
            "}",
            "",
            "// 0x08c379a0 ... 0x26 ... -> \"ERC20: transfer amount exceeds balance\""
          ]
        },
        note: "A wallet that shows only “execution reverted” has hidden this text. Etherscan's transaction page, Tenderly or a single <code>eth_call</code> in a terminal will show the decoded reason for the same call."
      },
      {
        h: "The causes behind the common messages",
        table: {
          head: ["Revert text", "What the contract checked", "Fix"],
          rows: [
            ["ERC20: transfer amount exceeds balance", "Token balance is smaller than the amount", "Send less or get more of the token"],
            ["ERC20: insufficient allowance / TRANSFER_FROM_FAILED / STF", "The router is not approved to spend enough", "Approve the token for the router, then swap again"],
            ["UniswapV2Router: EXPIRED", "Block timestamp is later than the deadline", "Refresh the quote and sign a fresh transaction promptly"],
            ["UniswapV2Router: INSUFFICIENT_OUTPUT_AMOUNT", "Price moved below the minimum output", "Re-quote, try a smaller amount; raise slippage only with care"],
            ["UniswapV2: K / K", "The AMM invariant check failed on a fee-on-transfer token", "Check the token's transfer fee or tax rules before swapping"],
            ["Empty data 0x", "revert() with no message, or assert failed", "Trace the call at that block to find the branch that stopped"]
          ]
        },
        after: [
          "A revert with no message is not a network error. It means the contract stopped without a reason string, or used a custom error the wallet does not know how to name. If the call succeeds at an older block and reverts at latest, state has changed — a pool was drained, a deadline passed, or your balance or allowance was spent by another transaction."
        ]
      },
      {
        h: "What it costs and what to do next",
        ol: [
          "<b>A simulation that reverts costs nothing.</b> If MetaMask refuses before sending because the gas estimate reverted, no transaction was broadcast and no fee was charged.",
          "<b>A mined transaction that reverted costs gas.</b> If it shows on the explorer with status 0, it was included in a block, its state changes were undone, and the sender paid the gas used. The value it tried to send never left.",
          "<b>Do not press retry unchanged.</b> A revert is deterministic for the same state and inputs; repeating the same call will fail the same way. Find the reason first.",
          "<b>Fix the precondition.</b> Approve the router, lower the amount, refresh the quote, keep enough native coin for value plus gas, or use a deadline of 10 to 20 minutes.",
          "<b>Simulate the corrected call</b> with <code>eth_call</code> before sending when you are testing from code."
        ],
        code: {
          lines: [
            "// simulate the same calldata through curl before sending",
            "curl -s https://ethereum-rpc.publicnode.com -X POST -H 'Content-Type: application/json' -d '",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_call\",",
            " \"params\":[{\"from\":\"0xYourAddress\",\"to\":\"0xContract\",\"data\":\"0x...\"},\"latest\"]}'",
            "",
            "// a result of \"0x\" means success with empty return data;",
            "// an \"error\" object with code 3 carries the revert data to decode"
          ]
        },
        warn: "A page that tells you to “fix execution reverted” by importing your wallet into a recovery site, signing a blind message or sending funds to unlock the contract is the scam, whatever error you started from. The reason for a revert is public data you can read with no wallet at all."
      }
    ],
    faq: [
      { q: "Does execution reverted mean my money is gone?", a: "No. If the transaction was only estimated and MetaMask refused it, nothing was sent and nothing was charged. If the transaction was mined and shows status 0 on the explorer, the value did not move — the sender paid only the gas used for the failed attempt. Nothing is transferred by a reverted transaction except the fee." },
      { q: "Why does MetaMask say execution reverted when I try to swap?", a: "The swap simulation hit a contract check. The most common ones are a token approval that is too small, a price that moved past the slippage limit, a transaction deadline that has already passed (often after waiting on the confirm screen), or not enough of the input token. Decode the revert reason to see which check failed." },
      { q: "What is the 0x08c379a0 in the error data?", a: "It is the four-byte function selector of Solidity's Error(string), used by require(condition, “message”) and revert(&quot;message&quot;). The rest of the data is the ABI-encoded string, so a standard decoder turns it back into the readable message the contract author wrote." },
      { q: "What is Panic 0x11?", a: "Panic(uint256), selector 0x4e487b71, is what the compiler inserts for conditions that are never supposed to happen: 0x11 is arithmetic overflow or underflow, 0x12 division by zero, 0x32 array index out of bounds. A panic is not a business rule; it usually means the contract received an input outside its intended range or hit a bug." },
      { q: "Why does a call revert for me but work for my friend?", a: "A call is simulated against the state of the sender's account and the current block. If your token balance or allowance is different, the value you send makes the balance fall short, or the block has moved past the deadline built into your quote, your copy reverts while theirs succeeds. Compare the inputs and the block rather than the accounts." }
    ],
    links: [
      { h: "/qa/crypto-metamask-gas-estimation-failed.html", t: "Why MetaMask says Gas estimation failed", d: "The same simulation error arrives through eth_estimateGas; how MetaMask reports it and what to check." },
      { h: "/qa/crypto-uniswapv2router-expired-deadline.html", t: "UniswapV2Router: EXPIRED", d: "One frequent revert reason explained: the swap was mined after its deadline." },
      { h: "/qa/crypto-pancakeswap-insufficient-output-amount.html", t: "PancakeSwap INSUFFICIENT_OUTPUT_AMOUNT", d: "The slippage revert on BNB Smart Chain: why the minimum output was not reached." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Call eth_call with curl", d: "Send a JSON-RPC body from a terminal and read the error data without a wallet." }
    ]
  },

  /* ------------------------------------------------------------------ 17 */
  {
    slug: "crypto-metamask-gas-estimation-failed",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · MetaMask",
    question: "Why does MetaMask say “Gas estimation failed”?",
    shortQ: "The transaction simulation failed, so MetaMask cannot size the gas limit",
    title: "MetaMask “Gas Estimation Failed”: Causes and Fixes | AutoCat",
    desc: "MetaMask calls eth_estimateGas before showing the confirmation. If the call reverts or the sender cannot cover value plus fee, estimation fails and the transaction is not sent.",
    keywords: "metamask gas estimation failed, eth_estimateGas fails, cannot estimate gas transaction may fail, gas estimation failed metamask fix, metamask error -32003 OutOfFunds, metamask insufficient funds gas, unpredictable gas limit ethers, metamask gas limit fallback",
    lede: "Before MetaMask shows you a confirmation screen, it asks the node to simulate the transaction with <code>eth_estimateGas</code>. The node runs the call, measures the gas it would use and returns a number. If the call would fail — a revert, a missing approval, not enough of the native coin — the estimate comes back as an error and MetaMask tells you gas estimation failed.",
    short: [
      { b: "Estimation is a simulation, not a fee quote.", t: "MetaMask needs the gas limit the simulation returns; when the call would revert, the node returns an error instead of a number." },
      { b: "An empty gas balance looks like a failed estimate.", t: "A sender with no ETH cannot cover value plus fee; on 20 December 2026 a public Ethereum RPC answered <code>eth_estimateGas</code> from an empty address with <code>-32003 EVM error: OutOfFunds</code>." },
      { b: "Do not force a manual gas limit to get past it.", t: "Setting a limit by hand lets the transaction be sent even though the simulation failed; it is mined, reverts, and you pay the gas." }
    ],
    blocks: [
      {
        h: "What MetaMask asks the node",
        p: [
          "For a plain send MetaMask can assume 21,000 gas; for a token transfer or a contract call it asks <code>eth_estimateGas</code> with the <code>from</code>, <code>to</code>, <code>value</code> and <code>data</code> it is about to send. The node executes the call against the latest block and returns a gas number, or an error if the call would not succeed. MetaMask shows “Gas estimation failed” when that error comes back."
        ],
        code: {
          lines: [
            "// 20 Dec 2026, public Ethereum JSON-RPC:",
            "eth_estimateGas { from: 0x...00aa (empty), to: 0x...00bb, value: 1 ETH }",
            "-> { \"code\": -32003, \"message\": \"EVM error: OutOfFunds\" }",
            "",
            "// the same failure appears with different wording by client and version:",
            "// geth      \"insufficient funds for transfer\"",
            "// geth      \"gas required exceeds allowance (0)\"",
            "// estimate  reverts -> \"execution reverted\" with revert data",
            "// ethers.js \"cannot estimate gas; transaction may fail or may require manual gas limit\"",
            "//           (code: UNPREDICTABLE_GAS_LIMIT)",
            "",
            "// a successful estimate returns a hex quantity:",
            "eth_estimateGas { from: 0x..., to: 0xA0b8..., data: 0xa9059cbb... } -> \"0xd6d8\" (55,000 gas)"
          ]
        },
        note: "MetaMask's history shows why the warning is worded the way it is: when estimation failed, older versions fell back to the block gas limit, which made the fee preview look enormous. The fallback was a placeholder, not the real cost."
      },
      {
        h: "Why the simulation fails",
        table: {
          head: ["Cause", "What the estimate returns", "Fix"],
          rows: [
            ["Sender has too little native coin for value + fee", "insufficient funds / EVM error: OutOfFunds", "Add ETH, BNB, POL or the chain's gas coin on that same network"],
            ["Transaction would revert (balance, allowance, slippage, deadline)", "execution reverted with data", "Decode the reason and fix the precondition"],
            ["Token approval is missing or too low", "execution reverted: STF / TRANSFER_FROM_FAILED", "Approve the router for the token, then retry the swap"],
            ["`from` is not set or is the zero address", "revert on an access check", "Call from the account that owns the tokens"],
            ["RPC node is down or rate-limited", "timeout or 429", "Switch RPC or retry after a moment"],
            ["Contract is genuinely broken or paused", "revert with no message or a custom error", "Use the project's official interface; a manual gas limit will not fix it"]
          ]
        }
      },
      {
        h: "How to get past it properly",
        ol: [
          "<b>Read the error text or data.</b> If the RPC returned “execution reverted” with data, decode it (Error(string) 0x08c379a0 or a custom error); the contract is telling you which check failed.",
          "<b>Check the balance of the gas coin on this network.</b> ETH on Ethereum, Arbitrum, Base or Optimism; BNB on BNB Smart Chain; POL on Polygon; AVAX on Avalanche. A token balance does not pay gas.",
          "<b>Check the transaction inputs.</b> The amount, the recipient, the deadline and the slippage. Refresh the dApp so it quotes again.",
          "<b>Check the token approval.</b> If you are swapping an ERC-20 for the first time, the approval transaction must confirm before the swap estimate will succeed.",
          "<b>Retry on a healthy RPC.</b> A rate-limited or lagging node can fail the estimate for no reason in the transaction; switching to another endpoint often clears it.",
          "<b>Set a manual gas limit only when you know better than the simulation.</b> For example, a call that succeeds in Remix but reverts in an estimator because of a block-dependent check; if the simulation really failed, a manual limit just pays for a failed transaction."
        ],
        warn: "A dApp that says “gas estimation failed — increase your gas limit” is asking you to override the one check standing between you and a reverted, fee-consuming transaction. Read the revert reason first; do not approve a transaction whose simulation fails for an unknown reason."
      },
      {
        h: "Estimating from code",
        p: [
          "When you are calling a contract from a script, the same call can be made directly. ethers wraps the failure in <code>UNPREDICTABLE_GAS_LIMIT</code>, but the underlying JSON-RPC error is preserved in the error object and the revert data is in <code>error.data</code>."
        ],
        code: {
          lines: [
            "// ethers v6: surface the underlying reason instead of the generic message",
            "try {",
            "  const gas = await contract.transfer.estimateGas(to, amount);",
            "} catch (err) {",
            "  const data = err?.data?.data || err?.info?.error?.data;",
            "  console.log(decodeRevert(data));   // \"ERC20: transfer amount exceeds balance\"",
            "}",
            "",
            "// viem: simulate first, it decodes custom errors",
            "try {",
            "  await publicClient.simulateContract({ address, abi, functionName, args, account });",
            "} catch (err) { console.log(err.shortMessage, err.cause); }",
            "",
            "// plain curl, no library:",
            "// eth_call with the sentinel gas 0xffffffff and decode error.data"
          ]
        },
        note: "A gas estimate is not a guarantee, because it is measured on one block and the transaction may be included in a later one. That is why wallets add a buffer; the estimated number is a limit, not the amount you will pay — unused gas is refunded."
      }
    ],
    faq: [
      { q: "Does gas estimation failed mean the transaction was sent?", a: "No. MetaMask estimates before the confirmation screen; when estimation fails the transaction is not broadcast and nothing is charged. The warning tells you the simulation could not complete, so a manual gas limit is the only way to force a send — and a transaction that would have reverted will still revert on-chain and consume the gas." },
      { q: "Why does estimation fail when my token balance looks fine?", a: "Gas is paid in the network's native coin, and the estimate checks value plus the maximum possible fee against that balance. A wallet holding USDC but no ETH, BNB or POL cannot cover the fee. It can also fail because the call would revert — a missing approval or a slippage check — which has nothing to do with the balance." },
      { q: "What is ethers' UNPREDICTABLE_GAS_LIMIT error?", a: "It is the ethers.js error code when contract.estimateGas() fails, with the message “cannot estimate gas; transaction may fail or may require manual gas limit”. The JSON-RPC error it received is attached to the error object, so you can decode its data or read its message to find the real reason." },
      { q: "Can I just enter a higher gas limit to fix it?", a: "Only when you know the simulation fails for a block-dependent reason and the transaction will succeed on-chain. Raising the limit does not change the contract's checks; if the call really reverts, the transaction is mined, fails, and you pay for all the gas you set. Fix the precondition instead." },
      { q: "What is the -32003 EVM error: OutOfFunds response?", a: "It is one RPC provider's wording for a sender that cannot pay the value plus the fee. Geth returns “insufficient funds for transfer” or “insufficient funds for gas * price + value”; both mean the account's balance of the chain's native coin is too low for this transaction on this network." }
    ],
    links: [
      { h: "/qa/crypto-metamask-execution-reverted.html", t: "What “execution reverted” means", d: "How to decode the revert reason that makes gas estimation fail." },
      { h: "/qa/crypto-metamask-insufficient-funds-for-gas.html", t: "Insufficient funds for gas * price + value", d: "Which native coin each chain needs and why holding a token is not enough." },
      { h: "/qa/crypto-ethereum-transaction-out-of-gas.html", t: "Transaction failed with Out of Gas", d: "What happens when a transaction is mined with a gas limit that is too low." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Send eth_estimateGas with curl", d: "Call the estimator directly from a terminal to see the raw error the wallet hides." }
    ]
  },

  /* ------------------------------------------------------------------ 18 */
  {
    slug: "crypto-metamask-insufficient-funds-for-gas",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · MetaMask",
    question: "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
    shortQ: "The wallet needs the chain's native coin for the maximum fee plus the value sent",
    title: "“Insufficient Funds for Gas * Price + Value” Fix in MetaMask | AutoCat",
    desc: "MetaMask shows this when the balance of the network's native coin is below gas limit × max fee per gas plus the value sent. Tokens do not pay gas.",
    keywords: "insufficient funds for gas price plus value, metamask insufficient funds, not enough bnb for gas, not enough pol polygon gas, metamask confirm greyed out, insufficient funds for gas * price + value meaning, metamask gas station pay gas with token, native token gas chain",
    lede: "Ethereum-style networks charge every transaction in their own coin, and the wallet checks the bill before sending against the worst case: the gas limit multiplied by the maximum fee per gas, plus whatever value the transaction carries. If the balance of that chain's native coin is smaller than that sum, MetaMask refuses with geth's exact sentence: insufficient funds for gas * price + value.",
    short: [
      { b: "Only the chain's own coin pays gas.", t: "ETH on Ethereum, Arbitrum, Base and Optimism; BNB on BNB Smart Chain; POL on Polygon; AVAX on Avalanche. A USDT or USDC balance does not cover the fee." },
      { b: "The check uses the maximum fee, not the likely one.", t: "The wallet reserves gas limit × max fee per gas plus value; the unused part of the gas limit is refunded after the transaction, but it must be in the balance at the start." },
      { b: "Sending the whole balance leaves nothing for the fee.", t: "Press Max only if the wallet subtracts the fee; otherwise send a little less than the balance, or top up a few dollars of the native coin on that same network." }
    ],
    blocks: [
      {
        h: "The sentence is a formula",
        p: [
          "Geth, the reference Ethereum client, rejects a transaction in its pool with <code>insufficient funds for gas * price + value</code> when the sender's balance is less than <code>gasLimit × maxFeePerGas + value</code>. For a legacy transaction the price is <code>gasPrice</code>; for an EIP-1559 transaction it is <code>maxFeePerGas</code>. The estimate you see on screen is what you will probably pay; the check is against the ceiling."
        ],
        code: {
          lines: [
            "// example: a plain ETH transfer of 0.10 ETH at 10 gwei max fee",
            "gasLimit      21,000",
            "maxFeePerGas  10 gwei = 0.00000001 ETH",
            "max fee       21,000 x 10 gwei = 0.00021 ETH",
            "value         0.10 ETH",
            "required      0.10021 ETH",
            "",
            "// if the balance is 0.1001 ETH -> \"insufficient funds for gas * price + value\"",
            "",
            "// the same error from a public RPC on 20 Dec 2026 (MetaMask reads it as insufficient funds):",
            "eth_estimateGas { from: empty, to: 0x...00bb, value: 1 ETH }",
            "-> { \"code\": -32003, \"message\": \"EVM error: OutOfFunds\" }"
          ]
        },
        note: "A token transfer also needs the native coin: calling an ERC-20 contract costs gas just like a plain send, and the contract then moves the token. Holding $500 of USDC with 0 ETH cannot send the USDC."
      },
      {
        h: "Which coin each network asks for",
        table: {
          head: ["Network", "Chain ID", "Gas coin", "Where a token is stuck without it"],
          rows: [
            ["Ethereum Mainnet", "1 (0x1)", "ETH", "ERC-20 tokens on mainnet"],
            ["BNB Smart Chain", "56 (0x38)", "BNB", "BEP-20 USDT, USDC, CAKE"],
            ["Polygon PoS", "137 (0x89)", "POL (formerly MATIC)", "POL chain USDC, USDT"],
            ["Arbitrum One", "42161 (0xa4b1)", "ETH on Arbitrum", "Arbitrum USDC, ARB"],
            ["OP Mainnet", "10 (0xa)", "ETH on Optimism", "Optimism tokens"],
            ["Base", "8453 (0x2105)", "ETH on Base", "Base USDC, memecoins"],
            ["Avalanche C-Chain", "43114 (0xa86a)", "AVAX", "AVAX C-Chain tokens"]
          ]
        },
        after: [
          "The chain IDs above were read with <code>eth_chainId</code> on 20 December 2026 (Polygon's is the long-standing 137). ETH on Arbitrum, ETH on Base and ETH on Ethereum show the same ticker and the same 0x address, but they are separate balances: ETH on mainnet cannot pay a Base transaction until it is bridged or withdrawn to Base."
        ]
      },
      {
        h: "Fixing it without losing the funds",
        ol: [
          "<b>Withdraw a little of the native coin from an exchange directly to the right network.</b> On the withdraw screen, choose the network the token lives on: ETH on Base, ETH on Arbitrum, BNB on BNB Smart Chain, POL on Polygon. A withdrawal of the wrong network will not show up where you need it.",
          "<b>Or receive it from another wallet you control</b> that already holds that coin on that network; an internal transfer on the same chain is cheap.",
          "<b>Send a little less of the token or ETH.</b> If the balance is just below the required total, reducing the value brings value plus the maximum fee under the balance.",
          "<b>Look for a pay-gas-with-token option.</b> MetaMask's help centre says on Ethereum Mainnet and BNB Smart Chain it can offer to pay the network fee in another token; where it is not offered for your chain or transfer, the native coin is still required.",
          "<b>Do not send the whole balance with Max unless you leave the fee.</b> Pressing Max on the native coin can leave exactly zero for gas; send a round amount and leave a few cents' worth of the coin behind."
        ],
        warn: "A stranger or “gas faucet” in a DM offering to send you ETH or BNB for free, or a token airdrop whose name says “claim gas”, is after your wallet. Social-engineered gas help usually ends with a request to connect and sign. Get the gas coin from an exchange or a wallet you already own."
      },
      {
        h: "When it still fails after you top up",
        ul: [
          "<b>You sent the coin on the wrong network.</b> Check the token's network badge and the balance on the explorer for that exact chain; ETH received on Ethereum does not appear on Base.",
          "<b>A pending transaction is holding your balance.</b> A stuck transaction from the same address can reserve its value and cost until it is confirmed, replaced or dropped.",
          "<b>The fee spiked after the estimate.</b> On Ethereum mainnet congestion can push the base fee; a transaction queued at too low a max fee waits.",
          "<b>The token itself blocks transfers.</b> Some scam tokens have paused or blocked transfers; no amount of gas will make them move."
        ],
        code: {
          lines: [
            "// check the balance of the gas coin on the network you are actually on",
            "curl -s https://ethereum-rpc.publicnode.com -X POST -H 'Content-Type: application/json' -d '",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_getBalance\",",
            " \"params\":[\"0xYourAddress\",\"latest\"]}'",
            "// -> \"0x16345785d8a0000\"  (hex wei; divide by 1e18 for ETH)",
            "",
            "// and confirm which chain the RPC answers:",
            "eth_chainId -> \"0x1\" Ethereum, \"0x38\" BNB Smart Chain, \"0x2105\" Base"
          ]
        }
      }
    ],
    faq: [
      { q: "Why does MetaMask say insufficient funds when I have money in tokens?", a: "Because the network fee must be paid in the chain's native coin: ETH on Ethereum and its Layer 2s, BNB on BNB Smart Chain, POL on Polygon. A token is a separate contract balance and cannot pay the fee in an ordinary transaction. Add a few dollars of the native coin on the same network." },
      { q: "What does the asterisk in “gas * price + value” mean?", a: "It is multiplication. Geth multiplies the gas limit by the gas price (or max fee per gas for EIP-1559) and adds the value being sent, then compares that total with the sender's balance. The message is the formula, not a warning about an unknown fee." },
      { q: "Why is the required balance higher than the fee I see?", a: "The check uses the maximum fee — gas limit × max fee per gas — before the transaction runs. The leftover gas limit is refunded after mining, so the actual charge is usually lower. But the wallet must be able to cover the worst case at submission time." },
      { q: "I have ETH in MetaMask but it still says insufficient funds on Polygon or Base — why?", a: "ETH on Ethereum, ETH on Base and ETH on Arbitrum are separate balances with the same ticker and the same 0x address. A transaction on Polygon needs POL on Polygon, and a transaction on Base needs ETH on Base. Switch to the network your ETH is on or move some to the network you need." },
      { q: "Can I pay gas with USDC or USDT instead of ETH?", a: "In some cases. MetaMask's help centre says that on Ethereum Mainnet and BNB Smart Chain it can offer to pay the network fee with another token you hold, and eligibility changes by chain, token and transaction type. When the option is not shown at confirmation, the transaction needs the chain's native coin." }
    ],
    links: [
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "The same tokens on another chain, the 0x addresses they live at, and what can be brought back." },
      { h: "/qa/crypto-metamask-gas-estimation-failed.html", t: "Why MetaMask says Gas estimation failed", d: "How an empty gas balance and a reverting call both surface as a failed estimate." },
      { h: "/qa/crypto-metamask-token-not-showing-import.html", t: "Adding a token that is not showing in MetaMask", d: "Import a token by contract address on the right network, with the verified USDC and USDT contracts." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How an asset moves between chains and why the same ticker is a different balance on each one." }
    ]
  },

  /* ------------------------------------------------------------------ 19 */
  {
    slug: "crypto-metamask-unrecognized-chain-id",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · MetaMask",
    question: "How do I fix “Unrecognized chain ID” in MetaMask?",
    shortQ: "The network is not added to MetaMask, or its chain ID does not match its RPC",
    title: "MetaMask “Unrecognized Chain ID” Error: How to Fix It | AutoCat",
    desc: "Unrecognized chain ID (code 4902) means MetaMask has no network with that chain ID. Add the network or make its chain ID match the RPC URL, in hex or decimal.",
    keywords: "metamask unrecognized chain id, metamask chain id error, metamask 4902 unrecognized chain ID, metamask add network chain id does not match rpc, metamask could not fetch chain id, wallet_addEthereumChain, chain id 0x38 56, metamask custom network",
    lede: "Every EVM network is identified by a number, its chain ID, and MetaMask only talks to networks it has added with that number. When a dApp asks it to switch to a chain it has never seen, or when you type an ID into the Add network form that does not match what the RPC actually reports, MetaMask answers “Unrecognized chain ID”. There are two different causes behind that phrase, and they are fixed in different places.",
    short: [
      { b: "Code 4902 means the network is not added yet.", t: "A dApp calling <code>wallet_switchEthereumChain</code> for a chain missing from MetaMask gets error 4902, “Unrecognized chain ID … Try adding the chain using wallet_addEthereumChain first.”" },
      { b: "During Add network, the ID must match the RPC.", t: "If the number you enter differs from what <code>eth_chainId</code> on that RPC URL returns, MetaMask refuses: “The RPC URL you have entered returned a different chain ID …”." },
      { b: "Chain IDs are the same number in decimal or hex.", t: "BNB Smart Chain is 56 = <code>0x38</code>, Polygon 137 = <code>0x89</code>, Arbitrum One 42161 = <code>0xa4b1</code>, Base 8453 = <code>0x2105</code>." }
    ],
    blocks: [
      {
        h: "Two errors, one phrase",
        table: {
          head: ["Where you see it", "Full message (MetaMask wording)", "Meaning"],
          rows: [
            ["A dApp tries to switch your network", "Unrecognized chain ID \"0x38\". Try adding the chain using wallet_addEthereumChain first.", "That chain is not in MetaMask yet; add it as a custom network"],
            ["You add a custom network by hand", "The RPC URL you have entered returned a different chain ID (102021). Please update the Chain ID to match the RPC URL of the network you are trying to add.", "Your number and the RPC's <code>eth_chainId</code> disagree"],
            ["RPC URL cannot be reached", "Could not fetch chain ID. Is your RPC URL correct?", "Wrong URL, HTTPS not supported or the server is down"],
            ["A site fails to add a network", "Unrecognized chain ID / 4902", "The site did not call wallet_addEthereumChain, or the chain was removed from MetaMask"]
          ]
        },
        after: [
          "The error code 4902 is the standard EIP-3326 code for “unrecognized chain ID”: the wallet does not have the requested chain configured. MetaMask's developer documentation lists 4902 as “Unrecognized chain ID — the chain isn't added to the wallet. Add it with wallet_addEthereumChain, or pass chainConfiguration to switchChain.”"
        ]
      },
      {
        h: "Chain IDs you might be trying to add",
        p: [
          "These IDs were read with <code>eth_chainId</code> from each network's public RPC on 20 December 2026. The hex form is what MetaMask stores and what dApps send; the decimal is the same number."
        ],
        table: {
          head: ["Network", "Decimal", "Hex", "Gas coin"],
          rows: [
            ["Ethereum Mainnet", "1", "<code>0x1</code>", "ETH"],
            ["BNB Smart Chain", "56", "<code>0x38</code>", "BNB"],
            ["Polygon PoS", "137", "<code>0x89</code>", "POL"],
            ["Arbitrum One", "42161", "<code>0xa4b1</code>", "ETH"],
            ["OP Mainnet", "10", "<code>0xa</code>", "ETH"],
            ["Base", "8453", "<code>0x2105</code>", "ETH"],
            ["Avalanche C-Chain", "43114", "<code>0xa86a</code>", "AVAX"]
          ]
        },
        note: "Solana is not an EVM chain and has no chain ID of this kind; MetaMask's Solana support is separate and does not use wallet_switchEthereumChain. A 0x chain ID for Solana is a scam."
      },
      {
        h: "Adding a network the right way",
        ol: [
          "<b>Open Settings → Networks → Add a network → Add a custom network</b> (the labels shift slightly between versions). Give it the network's name from its official docs.",
          "<b>Paste its RPC URL</b> from the network's official documentation, not from a dApp or a search ad.",
          "<b>Enter the chain ID</b> in decimal or 0x hex, then the currency symbol (BNB, POL, ETH) and optionally the block explorer URL.",
          "<b>Save and switch</b> to the network. If MetaMask refuses the ID, check the number against the table above and test the RPC yourself.",
          "<b>If a dApp is the one complaining,</b> reload it after adding the chain; the dApp should now get a successful switch instead of 4902."
        ],
        code: {
          lines: [
            "// what MetaMask checks when you press Save:",
            "curl -s https://bsc-rpc.publicnode.com -X POST -H 'Content-Type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_chainId\",\"params\":[]}'",
            "// {\"jsonrpc\":\"2.0\",\"result\":\"0x38\",\"id\":1}   -> 0x38 = 56 (BNB Smart Chain)",
            "",
            "// compare:",
            "// Ethereum    https://ethereum-rpc.publicnode.com  -> 0x1",
            "// Arbitrum    https://arb1.arbitrum.io/rpc        -> 0xa4b1",
            "// Optimism    https://mainnet.optimism.io         -> 0xa",
            "// Base        https://mainnet.base.org            -> 0x2105",
            "// Avalanche   https://api.avax.network/ext/bc/C/rpc -> 0xa86a",
            "",
            "// decimal to hex in a terminal: printf '0x%x\\n' 56  -> 0x38"
          ]
        }
      },
      {
        h: "If a dApp asks for a chain you do not want",
        ul: [
          "<b>Check what the site is asking to switch to.</b> MetaMask shows the chain name in the prompt. A site that wants an obscure custom RPC for a well-known chain (for example asking you to add “Ethereum” with a strange chain ID 1337 or 31337) may be trying to route you through its own node.",
          "<b>Match the chain ID to official documentation.</b> If the network says its chain ID is 56, a site offering 56.1 or 0x38 with a different RPC is not the real chain.",
          "<b>Reject a switch you did not initiate.</b> A network switch is reversible, but the wrong RPC can show fake balances and feed you altered transactions.",
          "<b>For a local development chain,</b> Hardhat uses 31337, not 1337; the old localhost network in MetaMask expects 1337 on localhost:8545, which is why localhost sent with 31337 produces an unrecognized chain ID error."
        ],
        warn: "Anyone can name a custom network “USDC” or “Mainnet” and give it any chain ID and RPC. Adding a network does not put funds there: only the chain ID and the official RPC make it the real network."
      }
    ],
    faq: [
      { q: "What does “Unrecognized chain ID” mean in MetaMask?", a: "MetaMask has no network configured with the chain ID the dApp asked to switch to (EIP-3326 error 4902), or the chain ID you typed in the Add network form does not match what the RPC URL reports. Add the network with its official chain ID and RPC, or correct the number." },
      { q: "How do I add a network in MetaMask manually?", a: "Open Settings → Networks → Add a network → Add a custom network. Enter the network name, the RPC URL from the network's official documentation, its chain ID (decimal or 0x hex), the currency symbol and optionally an explorer URL, then save and switch to it." },
      { q: "Why does MetaMask say the RPC URL returned a different chain ID?", a: "The number in the Chain ID field is not what eth_chainId answers on that RPC. Either the RPC belongs to another network, the chain ID has a typo, or the endpoint is a proxy that reports a different chain. Call eth_chainId on the URL and match the number exactly." },
      { q: "What is chain ID 0x38?", a: "Hex 0x38 is decimal 56, BNB Smart Chain. Its gas coin is BNB. The common EVM chain IDs are 0x1 (Ethereum, 1), 0x38 (BNB Smart Chain, 56), 0x89 (Polygon, 137), 0xa4b1 (Arbitrum One, 42161), 0xa (OP Mainnet, 10), 0x2105 (Base, 8453) and 0xa86a (Avalanche C-Chain, 43114)." },
      { q: "Why does Hardhat on localhost give an unrecognized chain ID error?", a: "Hardhat's default chain ID is 31337, while MetaMask's built-in localhost:8545 network expects 1337 on localhost. Either configure Hardhat to use chainId 1337 and rerun, or add a separate custom network with chain ID 31337 and the Hardhat RPC URL." }
    ],
    links: [
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "Chain IDs for the EVM networks and what switching to the right chain reveals about a token sent there." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "Why the same 0x address holds separate balances on each chain and how assets move between them." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Check an RPC's chain ID with curl", d: "The one-line eth_chainId request that tells you what chain an RPC URL really serves." },
      { h: "/qa/crypto-metamask-insufficient-funds-for-gas.html", t: "Insufficient funds for gas * price + value", d: "Once the right network is added, the gas coin that network needs and where to top it up." }
    ]
  },

  /* ------------------------------------------------------------------ 20 */
  {
    slug: "crypto-metamask-token-not-showing-import",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · MetaMask",
    question: "How do I add a token to MetaMask that isn't showing?",
    shortQ: "Switch to the token's network and import its contract in Manage Tokens",
    title: "Add a Missing Token to MetaMask by Contract Address | AutoCat",
    desc: "MetaMask shows tokens per network. Switch to the chain the token is on, then Manage tokens → Add custom token → paste the contract. USDC on Ethereum is 6 decimals.",
    keywords: "metamask token not showing, add custom token metamask, import token metamask contract address, metamask manage tokens, metamask usdc contract address, metamask usdt contract address, metamask wrong decimals token, metamask token balance zero, metamask autodetect tokens",
    lede: "A token balance is not stored in MetaMask; it is a contract on one chain, and MetaMask reads it only for the network you have selected. When a token you received does not appear, the fix is almost always one of three things: you are on another network, the token was never auto-detected, or the contract you are importing is the wrong one. Pasting the contract address into Manage tokens fixes the first two and exposes the third.",
    short: [
      { b: "Switch to the network the token is on first.", t: "MetaMask reads token contracts only on the selected chain; your 0x address is the same everywhere, but a balance on Base or BNB Smart Chain does not appear on Ethereum." },
      { b: "Import it by contract address.", t: "Tokens tab → three-dot menu → Manage tokens → Add custom token → paste the contract, check the symbol and decimals MetaMask fills in, then Import." },
      { b: "Read the contract from the issuer, not a search result.", t: "Ethereum USDC is <code>0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48</code> with 6 decimals; USDT is <code>0xdAC17F958D2ee523a2206206994597C13D831ec7</code>, also 6 decimals." }
    ],
    blocks: [
      {
        h: "How to import a token, step by step",
        ol: [
          "<b>Switch MetaMask to the network the token was sent on.</b> If it is not in the network list yet, add it first with its chain ID and RPC.",
          "<b>Look for it in the token list.</b> MetaMask's auto-detection adds many tokens; if it is missing, refresh from the token tab's menu.",
          "<b>Open the Tokens tab and its three-dot menu → Manage tokens.</b> In the mobile app, expand the tokens section and tap “+”. Search by name, or choose “Add custom token”.",
          "<b>Paste the contract address.</b> MetaMask calls the contract's <code>decimals()</code> and <code>symbol()</code> and fills them in. Check they match the issuer's page before pressing Next → Import.",
          "<b>Still zero?</b> If the row appears with 0, the token contract is right but has no balance at your address on this network. Check the transaction on the explorer for the network it was actually sent on."
        ],
        code: {
          lines: [
            "// what MetaMask's token lookup reads from the contract, measured 20 Dec 2026",
            "// eth_call 0x313ce567 -> decimals()",
            "// eth_call 0x95d89b41 -> symbol()",
            "// eth_call 0x18160ddd -> totalSupply()",
            "",
            "Ethereum USDC  0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48  symbol USDC  decimals 6",
            "Ethereum USDT  0xdAC17F958D2ee523a2206206994597C13D831ec7  symbol USDT  decimals 6",
            "Ethereum DAI   0x6B175474E89094C44Da98b954EedeAC495271d0F  symbol DAI   decimals 18",
            "BSC USDT (Binance-Peg) 0x55d398326f99059fF775485246999027B3197955 symbol USDT decimals 18"
          ]
        },
        note: "The same ticker has different decimals on different chains: native USDT is 6 decimals on Ethereum, while Binance-Peg USDT on BNB Smart Chain uses 18. If the import screen fills in a number that does not match the issuer's table, you are importing the wrong contract."
      },
      {
        h: "Why the token is not showing",
        table: {
          head: ["Cause", "How to tell", "Fix"],
          rows: [
            ["Wrong network selected", "The explorer for the sending chain shows the transfer; the receiving network's explorer does not", "Switch MetaMask to the chain that actually received the token"],
            ["Not auto-detected", "Balance is on the explorer, token list does not have it", "Manage tokens → Add custom token with the verified contract"],
            ["Wrong contract imported", "Symbol or decimals differ from the issuer's page", "Remove the token and re-import the issuer's official contract"],
            ["Wrong decimals typed", "A huge or tiny balance is shown", "Remove the token and re-import; MetaMask reads decimals from the contract"],
            ["Token hidden", "It is in the list but toggled off", "Turn it back on in Manage tokens"],
            ["Transfer never arrived", "No incoming transaction on any network's explorer", "Ask the sender; the transfer may have gone to another address or chain"]
          ]
        }
      },
      {
        h: "Native and bridged tokens are different contracts",
        p: [
          "The USDC and USDT most people expect are the issuer's native contracts: Circle's USDC and Tether's USDT on Ethereum. Bridges also bring wrapped versions to other chains, with different addresses. Importing the bridged version while you hold the native token, or importing Ethereum's address while MetaMask is on Base, produces a token row with a zero balance and no error. The contract is the identity; the name is only a label."
        ],
        table: {
          head: ["Token", "Ethereum contract", "Decimals", "Note"],
          rows: [
            ["USDC (native)", "<code>0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48</code>", "6", "Circle-issued"],
            ["USDT (native)", "<code>0xdAC17F958D2ee523a2206206994597C13D831ec7</code>", "6", "Tether-issued"],
            ["BSC Binance-Peg USDT", "<code>0x55d398326f99059fF775485246999027B3197955</code>", "18", "Only on BNB Smart Chain"],
            ["DAI", "<code>0x6B175474E89094C44Da98b954EedeAC495271d0F</code>", "18", "18 decimals, not 6"]
          ]
        },
        after: [
          "Another way to trigger the import is <code>wallet_watchAsset</code>: an explorer page or a listing site can ask MetaMask to add a token. Treat that prompt the same way — only approve it after you have matched the contract address yourself, because a malicious site can ask to add a fake USDC."
        ]
      },
      {
        h: "Check the token without importing it",
        code: {
          lines: [
            "// read a token's symbol and decimals straight from the chain",
            "curl -s https://ethereum-rpc.publicnode.com -X POST -H 'Content-Type: application/json' -d '",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_call\",",
            " \"params\":[{\"to\":\"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48\",\"data\":\"0x313ce567\"},\"latest\"]}'",
            "// -> \"0x000...0006\"   decimals = 6",
            "",
            "// symbol(): selector 0x95d89b41 -> ABI string \"USDC\"",
            "",
            "// and your balance of it:",
            "// eth_call balanceOf(address) selector 0x70a08231 + your address -> raw units",
            "// raw 1500000 with 6 decimals = 1.50 USDC"
          ]
        },
        warn: "Never import a contract that was sent to you in a chat, an airdrop or a “support” message. A fake token can show a large balance and a price, and ask you to approve or swap it to “convert” — the approval is the theft. Verify the contract on the issuer's own site or a block explorer first."
      }
    ],
    faq: [
      { q: "Why is my token not showing in MetaMask after a transfer?", a: "MetaMask shows tokens per network and does not always detect new ones automatically. Switch to the network the token was sent on, check the transfer on that network's explorer, then import the token's contract with Manage tokens → Add custom token. If the explorer has no transfer to your address, the token was sent elsewhere." },
      { q: "How do I add a custom token to MetaMask?", a: "Open the Tokens tab, click the three-dot menu, choose Manage tokens, then Add custom token. Paste the contract address; MetaMask fills in the symbol and decimals from the contract. Check them against the issuer's official page, then press Next → Import." },
      { q: "What is the USDC contract address for MetaMask?", a: "On Ethereum Mainnet, native USDC is 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48 with 6 decimals. Other chains have different contracts: never reuse the Ethereum address on Base, Arbitrum or Polygon. Always confirm on the network you are actually using." },
      { q: "Why does my token show a huge or tiny balance in MetaMask?", a: "The imported contract has different decimals from the real token. MetaMask multiplies the raw integer balance by 10 to the power of the contract's decimals; a real 18-decimal token imported with 6 decimals reads as a trillion times too large. Remove the token and import the issuer's correct contract; the on-chain balance never changed." },
      { q: "Can MetaMask show a fake token?", a: "Yes. Anyone can create a token with any name, symbol and logo. Importing the wrong contract shows that copy's balance, which may be zero or a huge fake amount. Only the contract address you paste decides which token MetaMask reads, so paste only addresses from the issuer's official site." }
    ],
    links: [
      { h: "/glossary/token-decimals.html", t: "Token decimals, defined", d: "How raw token integers become readable balances and why the wrong decimals shows a wildly wrong amount." },
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "Native and bridged USDT contracts on Ethereum, BNB Smart Chain, Tron and Solana, and where a wrong-chain send actually lands." },
      { h: "/qa/solana-usdc-usdt-official-mint-address.html", t: "Official USDC and USDT mint addresses on Solana", d: "The SPL equivalents: USDC EPjFWdd5…TDt1v and USDT Es9vMFrza…BenwNYB, both 6 decimals." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "Why bridged and native tokens are different contracts at different addresses on each chain." }
    ]
  },

  /* ------------------------------------------------------------------ 21 */
  {
    slug: "crypto-ethereum-transaction-out-of-gas",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · Ethereum",
    question: "Why did my Ethereum transaction fail with “Out of Gas”?",
    shortQ: "The gas limit was too low; the EVM reverted and charged all of it",
    title: "Ethereum Transaction Failed “Out of Gas”: Cause and Fix | AutoCat",
    desc: "Out of Gas means the transaction ran out of its gas limit mid-execution. All state changes revert and the full gas limit is charged. A plain ETH transfer needs 21,000 gas.",
    keywords: "ethereum out of gas error, transaction failed out of gas, etherscan out of gas, metamask out of gas fix, gas limit too low ethereum, 21000 gas transfer, eip-1559 unused gas refund, out of gas vs reverted",
    lede: "Gas is the fuel a transaction is given before it starts. If the code runs out before it finishes, the EVM stops, undoes every change the transaction made, and keeps the entire fuel supply it was handed. Etherscan labels the result “Out of Gas” — the value never moved, but the fee was charged for the computation that ran until the tank was empty.",
    short: [
      { b: "Out of Gas is a failed execution with the whole limit charged.", t: "The EVM consumed the gas limit before finishing; state changes are reverted, no value is sent, and the fee is the gas limit multiplied by the effective gas price." },
      { b: "A plain ETH transfer costs exactly 21,000 gas.", t: "Contract calls cost more — token transfers and swaps often use 50,000 to 300,000 or more; the wallet's estimate is what sets the limit." },
      { b: "The fix is a higher gas limit, not a higher gas price.", t: "Raising the price only pays more per unit; the gas limit is the amount of work the transaction is allowed to do." }
    ],
    blocks: [
      {
        h: "What the node says when the tank runs dry",
        p: [
          "On 20 December 2026 a public Ethereum RPC was asked to simulate an ERC-20 <code>transfer</code> — a contract call that needs far more than 21,000 gas — with gas capped at three low limits. Each time the node answered with the same shape, naming the cap that was too small:"
        ],
        code: {
          lines: [
            "eth_call USDC.transfer(0x...00aa, 0xffffffff) with a gas cap",
            "  gas 0x5700 (22,272)  -> { \"code\": -32003, \"message\": \"out of gas: gas required exceeds: 22272\" }",
            "  gas 0x6000 (24,576)  -> { \"code\": -32003, \"message\": \"out of gas: gas required exceeds: 24576\" }",
            "  gas 0x7000 (28,672)  -> { \"code\": -32003, \"message\": \"out of gas: gas required exceeds: 28672\" }",
            "",
            "// the same call with the wallet's estimate succeeds (about 55,000 gas)",
            "// a native ETH transfer needs exactly 21,000 (0x5208)"
          ]
        },
        note: "A call that runs out of gas in simulation (eth_estimateGas or eth_call) costs nothing because nothing was sent. Only a mined transaction that runs out of gas charges its sender."
      },
      {
        h: "Why the whole limit is charged",
        p: [
          "Before execution the sender reserves gas equal to the transaction's gas limit. The EVM burns gas for every operation; if it finishes early, the unused part is refunded. If it runs out, there is no unused part to return and the state changes are rolled back. The result on the explorer is a failed transaction whose “Gas Used” equals the limit. EIP-1559 did not change this rule about the limit; it only changed how the price per unit is set (a base fee plus a priority fee, capped by <code>maxFeePerGas</code>)."
        ],
        table: {
          head: ["Transaction", "Typical gas used", "Why the limit matters"],
          rows: [
            ["Plain ETH transfer", "21,000", "23,000 is plenty; below 21,000 is rejected before it runs"],
            ["ERC-20 transfer", "about 45,000–65,000", "A 21,000 limit fails at once"],
            ["ERC-20 approve", "about 45,000–50,000", "First-time approvals can be slightly higher"],
            ["DEX swap", "100,000–300,000+", "Depends on the route; the estimate adds a buffer"],
            ["Mint or contract deploy", "varies widely", "Use the wallet estimate; look at similar past transactions"]
          ]
        },
        after: [
          "Out of Gas is different from “Reverted”. A revert stops on purpose (a failed require) and returns the remaining gas; Out of Gas burns all of it because the transaction hit the limit before stopping. Both undo the state changes and both still charge the gas that was spent."
        ]
      },
      {
        h: "Why the limit was too low",
        ul: [
          "<b>You set it by hand.</b> Manual gas limits entered in Advanced gas controls, or a gas limit hard-coded by a site, are the most common cause.",
          "<b>The contract's path took a longer branch.</b> A swap that found a new pool, a mint to a fresh address, or a contract whose storage writes increased can need more gas than the estimate for the usual path.",
          "<b>The estimate was made on another state.</b> Between the estimate and the block the transaction landed in, the code changed or the pool state changed and the call needed more operations.",
          "<b>A loop inside the contract.</b> Misconfigured or malicious contracts can consume gas until it runs out for every user; a higher limit does not make them succeed.",
          "<b>The transaction was built with a 21,000 limit for a token transfer.</b> A dApp or script that assumes a plain transfer will fail on any contract call."
        ]
      },
      {
        h: "How to fix it and resend",
        ol: [
          "<b>Let the wallet estimate.</b> Restore “Estimated” in MetaMask's gas controls (edit the gas limit only via advanced controls or the site's own button).",
          "<b>If you must set it, leave a buffer.</b> Take the gas used by a similar successful transaction on the same contract and add 20–50%; MetaMask's own confirmation lets you raise the limit in Advanced gas controls.",
          "<b>Do not just raise the gas price.</b> Gas price does not change the limit; it only changes what each unit costs.",
          "<b>Confirm nothing else is blocking it.</b> If the simulation reason is a revert, the transaction will fail again at any limit; fix the precondition first.",
          "<b>Resubmit as a new transaction.</b> A mined “Out of Gas” transaction is finished and failed; it cannot be retried — send a new one with the higher limit (same nonce only if replacing a transaction still pending)."
        ],
        code: {
          lines: [
            "// read what a similar transaction used, then set a limit above it",
            "eth_getTransactionReceipt(txHash) -> { status: \"0x0\", gasUsed: \"0x......\" }",
            "// status 0x0 = failed on-chain; gasUsed is what you paid for",
            "",
            "// ethers v6: estimate and add a buffer before overriding",
            "const est = await contract.transfer.estimateGas(to, amount);",
            "const gasLimit = est * 120n / 100n;      // +20%",
            "await contract.transfer.send(to, amount, { gasLimit });",
            "",
            "// MetaMask: edit the gas limit only for a transaction you know succeeds;",
            "// the fee preview uses the limit, but the charge is gasUsed, not the limit."
          ]
        },
        warn: "A site that keeps telling you to raise your gas limit after a failed transaction may be pushing you to pay for repeated failures. If the underlying reason is a revert or a blocked token, more gas will not fix it."
      }
    ],
    faq: [
      { q: "Do I lose my ETH when a transaction fails with Out of Gas?", a: "You lose the gas fee, not the value you were sending. The transaction's state changes are reverted, so the ETH or tokens it tried to move stay where they were. On Etherscan the value does not leave the sender's address, but the gas fee for the failed computation is deducted from the sender's ETH." },
      { q: "What is the difference between Out of Gas and Reverted?", a: "A revert is the contract stopping on purpose (a failed require) and refunding the gas left over. Out of Gas means the transaction used up its entire gas limit before it could finish, so no gas is left to refund. Both revert state changes and both charge the gas used." },
      { q: "How much gas does a basic ETH transfer need?", a: "Exactly 21,000 gas. A limit below 21,000 is rejected as invalid before execution; a limit of 21,000 succeeds with nothing wasted. Any contract call — a token transfer, an approval or a swap — needs more and should be estimated." },
      { q: "Why did my token transfer with a 21,000 gas limit fail?", a: "Moving an ERC-20 token is a call to the token contract, not a plain transfer to a person, and the contract uses about 45,000 to 65,000 gas to update balances and emit an event. A 21,000 limit runs out immediately; use the wallet's estimate or a limit of 100,000 for a simple ERC-20 transfer." },
      { q: "Does EIP-1559 refund unused gas?", a: "Yes. The unused gas limit is refunded: you pay gas used × the effective gas price, capped by maxFeePerGas, and the difference between max fee and base fee plus tip is returned. When the transaction runs out of gas, though, gas used equals the full limit, so there is nothing to refund." }
    ],
    links: [
      { h: "/qa/crypto-metamask-execution-reverted.html", t: "What “execution reverted” means", d: "The other failed-transaction label: a contract check that stopped on purpose, with a reason you can decode." },
      { h: "/qa/crypto-metamask-gas-estimation-failed.html", t: "Why MetaMask says Gas estimation failed", d: "How the wallet sizes the gas limit and why a failed estimate prevents sending." },
      { h: "/qa/crypto-metamask-insufficient-funds-for-gas.html", t: "Insufficient funds for gas * price + value", d: "The balance must cover the full gas limit times the maximum fee before the transaction is accepted." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Read a receipt with curl", d: "eth_getTransactionReceipt returns status and gasUsed, the two fields that separate failed from out of gas." }
    ]
  },

  /* ------------------------------------------------------------------ 22 */
  {
    slug: "crypto-uniswapv2router-expired-deadline",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · Uniswap",
    question: "Why does Uniswap say “UniswapV2Router: EXPIRED”?",
    shortQ: "The swap's deadline timestamp passed before the transaction was mined",
    title: "“UniswapV2Router: EXPIRED” — Deadline Error Explained | AutoCat",
    desc: "Uniswap V2 router swaps take a deadline in Unix seconds. If block.timestamp is past it when the swap is mined, the router reverts with EXPIRED. Refresh the quote and resubmit.",
    keywords: "uniswapv2router expired, uniswap expired error, uniswap transaction deadline, uniswap swap deadline expired, pancake router expired, metamask uniswap transaction deadline fix, solidity deadline block.timestamp, uniswap deadline milliseconds",
    lede: "Every Uniswap V2 router swap carries a deadline: a Unix timestamp after which the trade is no longer allowed to execute. The router checks it on-chain, at the moment the transaction is included in a block, not when you pressed the button. If the transaction waited too long, or the deadline was built wrong, the router rejects the whole swap with one line of Solidity: require(deadline >= block.timestamp, 'UniswapV2Router: EXPIRED').",
    short: [
      { b: "The check happens at mining time.", t: "The router's <code>ensure(deadline)</code> modifier compares your deadline with <code>block.timestamp</code>; a transaction that sat in the mempool past its deadline is refused even at a perfect price." },
      { b: "Deadlines are in seconds, not milliseconds.", t: "A JavaScript <code>Date.now()</code> value is milliseconds; pass it without <code>/ 1000</code> and the deadline is tens of thousands of years out — which disables the protection instead of causing this error." },
      { b: "The fix is a fresh transaction.", t: "Refresh the quote in the swap page, sign it promptly, and leave a deadline of 10–20 minutes on a congested chain; the old transaction is dead and the tokens are still in your wallet." }
    ],
    blocks: [
      {
        h: "The line of code behind the message",
        p: [
          "UniswapV2Router02 is open source. Every swap function carries <code>ensure(deadline)</code>:"
        ],
        code: {
          lines: [
            "// contracts/UniswapV2Router02.sol (Uniswap v2-periphery)",
            "modifier ensure(uint deadline) {",
            "    require(deadline >= block.timestamp, 'UniswapV2Router: EXPIRED');",
            "    _;",
            "}",
            "",
            "function swapExactETHForTokens(",
            "    uint amountOutMin,",
            "    address[] calldata path,",
            "    address to,",
            "    uint deadline",
            ") external virtual override payable ensure(deadline) returns (uint[] memory amounts)",
            "",
            "// the Ethereum mainnet router: 0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D"
          ]
        },
        after: [
          "On 20 December 2026 a public Ethereum RPC simulating <code>swapExactETHForTokens</code> on that router with the deadline set to 1 (January 1970) returned JSON-RPC code 3, “execution reverted” — the router stopped before touching any pool, as the require line says."
        ]
      },
      {
        h: "Why the deadline passed",
        ul: [
          "<b>You thought about it too long.</b> The swap quote is built when the page shows it; minutes spent reading the wallet confirmation eat into the deadline.",
          "<b>The network was busy.</b> The transaction waited in the mempool behind higher-fee transactions until the block timestamp went past the deadline. A too-low priority fee is the usual cause on mainnet.",
          "<b>The site set a very short deadline.</b> Some front ends default to a few minutes; a congested chain can make that too short.",
          "<b>The clock is wrong.</b> A laptop or VM whose clock is several minutes behind produces swaps that are dead on arrival.",
          "<b>You are coding it yourself.</b> A deadline built from <code>Date.now()</code> without dividing by 1000, from a wrong timezone, or left as 0 or 1 produces exactly this. Setting <code>type(uint256).max</code> or <code>block.timestamp</code> removes the protection entirely — not a fix."
        ],
        table: {
          head: ["Router or fork", "The same failure is worded", "Note"],
          rows: [
            ["Uniswap V2 Router02", "UniswapV2Router: EXPIRED", "require in the ensure modifier"],
            ["Uniswap V3 / Universal Router", "Transaction too old", "Deadline is the last field of the command parameters"],
            ["PancakeSwap (BSC)", "PancakeRouter: EXPIRED", "Same modifier pattern as V2"],
            ["SushiSwap / forks", "SushiSwapRouter: EXPIRED (fork wording)", "Each fork names itself in the message"]
          ]
        }
      },
      {
        h: "Fixing it from the website",
        ol: [
          "<b>Refresh the swap page</b> so it builds a new transaction with a fresh quote and a new deadline.",
          "<b>Check the deadline setting</b> in the swap's settings (a gear or cog icon); a deadline of 10 to 20 minutes is a common choice on Ethereum mainnet and L2s alike. A deadline that is too long leaves you open to being held by a validator until the price suits them.",
          "<b>Raise the priority fee</b> one step (MetaMask: Advanced or “Fast”/“Aggressive” on the confirm screen) so the transaction lands in the next block rather than waiting minutes.",
          "<b>Clear any stuck transaction</b> from the same account first: a new swap cannot be mined ahead of a pending nonce, and will simply wait until it too expires.",
          "<b>Sign promptly.</b> Do not leave a swap confirmation open while you do something else; the deadline is counting from when the quote was built."
        ],
        code: {
          lines: [
            "// in a script (ethers v6), the deadline in seconds, 20 minutes ahead",
            "const deadline = Math.floor(Date.now() / 1000) + 20 * 60;",
            "await router.swapExactETHForTokens(amountOutMin, path, to, deadline, { value });",
            "",
            "// wrong: Date.now() + 1200000 is in milliseconds -> year ~58,000",
            "// block.timestamp is seconds; the node compares seconds with seconds",
            "",
            "// read the transaction after it fails: the deadline is the last argument",
            "// in the calldata; compare it with the block timestamp on the explorer"
          ]
        },
        note: "A failed swap does not take your tokens: the router reverted before the transfer, so only the network fee for the failed attempt was spent. The tokens remain in your wallet and can be swapped again."
      },
      {
        h: "If you are the one writing the swap",
        ul: [
          "<b>Use seconds everywhere:</b> <code>Math.floor(Date.now() / 1000) + 1200</code> in JavaScript; <code>time.Now().Add(20 * time.Minute).Unix()</code> in Go.",
          "<b>Do not set an unlimited deadline in production.</b> It turns an expired swap into one that can be held and sandwiched at any time; 10–20 minutes is the usual compromise.",
          "<b>Quote fresh before sending.</b> A quote older than 15–30 seconds on a fast market is likely to be off; the swap may then fail with <code>INSUFFICIENT_OUTPUT_AMOUNT</code> instead of EXPIRED.",
          "<b>Check the block before guessing.</b> The deadline is compared with the block the transaction was mined in, not the block when you built it."
        ],
        warn: "Never copy a transaction or approve a contract just because a page says it will fix your failed swap. Use the official Uniswap interface or your own script; the router address above is the only Uniswap V2 router on Ethereum mainnet."
      }
    ],
    faq: [
      { q: "Why does Uniswap say UniswapV2Router: EXPIRED?", a: "The swap transaction was included in a block whose timestamp is later than the deadline the swap was signed with. The router's ensure modifier reverts before any swap happens. Refresh the quote and submit a new swap with a fresh deadline and, if the chain is busy, a higher priority fee." },
      { q: "Did I lose my tokens or ETH?", a: "No. The router reverts with the swap undone; the tokens stay in your wallet. The only cost is the network fee for the failed transaction (gas used at the effective gas price), because it was mined. If you see the failed transaction on the explorer, it was included and charged only for the attempt." },
      { q: "What should I set the transaction deadline to?", a: "A short window such as 10 to 20 minutes is typical. Too short and a busy chain expires it; too long (or unlimited) lets a validator or searcher hold the transaction and execute it at a worse price. The setting is the gear icon in Uniswap's swap box." },
      { q: "Why did my own swap script get EXPIRED on the first run?", a: "Check the units: the deadline must be in Unix seconds, and JavaScript's Date.now() returns milliseconds. A deadline derived from a wrong clock, or one set to 0 or 1, also expires immediately. Use Math.floor(Date.now() / 1000) + 1200 and keep the machine clock in sync." },
      { q: "Is “Transaction too old” the same error on Uniswap V3?", a: "Yes, it is the same check on a different router. Uniswap V3's router and the Universal Router call the parameter a deadline too, but the revert text is “Transaction too old”. PancakeSwap forks on BNB Smart Chain say “PancakeRouter: EXPIRED”. The fix is the same: re-quote, fresh deadline, faster inclusion." }
    ],
    links: [
      { h: "/dev/slippage-calculator.html", t: "Slippage and minimum received calculator", d: "Work out the amountOutMin for a swap so the next revert is not INSUFFICIENT_OUTPUT_AMOUNT." },
      { h: "/qa/crypto-pancakeswap-insufficient-output-amount.html", t: "PancakeSwap INSUFFICIENT_OUTPUT_AMOUNT", d: "The other router revert: the price moved past the slippage limit before the swap landed." },
      { h: "/qa/crypto-metamask-execution-reverted.html", t: "What “execution reverted” means", d: "How MetaMask reports this revert and how to decode the reason string from error.data." },
      { h: "/dev/timestamp-converter.html", t: "Convert a timestamp to seconds and date", d: "Check a deadline or a block timestamp in Unix seconds before comparing them." }
    ]
  },

  /* ------------------------------------------------------------------ 23 */
  {
    slug: "crypto-pancakeswap-insufficient-output-amount",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · PancakeSwap",
    question: "Why does PancakeSwap say INSUFFICIENT_OUTPUT_AMOUNT?",
    shortQ: "The price moved or liquidity is thin; the output fell below your minimum",
    title: "PancakeSwap INSUFFICIENT_OUTPUT_AMOUNT: Meaning and Fix | AutoCat",
    desc: "PancakeSwap returns INSUFFICIENT_OUTPUT_AMOUNT when the pool would give you less than your amountOutMin. Refresh the quote, trade smaller, or adjust slippage slightly.",
    keywords: "pancakeswap insufficient output amount, pancakerouter insufficient_output_amount, pancakeswap swap failed slippage, pancakeswap slippage tolerance low liquidity, pancake insufficient a amount, pancakeswap transaction cannot succeed, bsc swap revert, amountOutMin slippage",
    lede: "PancakeSwap V2's router does not send you whatever the pool happens to give. It computes how many output tokens the trade should return at the current reserves and refuses to execute if that number is lower than the minimum you signed for. INSUFFICIENT_OUTPUT_AMOUNT means the pool's price moved, or your trade is big against thin liquidity, so the output is now below amountOutMin.",
    short: [
      { b: "Your minimum output was not reached.", t: "The router checks <code>require(amounts[last] >= amountOutMin, 'PancakeRouter: INSUFFICIENT_OUTPUT_AMOUNT')</code>; the pool's current output for your input is smaller than the minimum you accepted." },
      { b: "Low liquidity or a moving price is the usual cause.", t: "PancakeSwap's own troubleshooting page says the slippage tolerance is too low or liquidity is too low, and suggests refreshing, trading a smaller amount or raising slippage a little." },
      { b: "A stale quote fails the same way.", t: "A quote fetched more than about 15–30 seconds before the transaction lands is often already out of date; refresh the page before signing." }
    ],
    blocks: [
      {
        h: "What amountOutMin is",
        p: [
          "When you press Swap, the interface takes the quoted output and multiplies it by (1 − your slippage tolerance). For a 1% tolerance on a quote of 1,000 tokens, amountOutMin is 990. That number goes into the transaction as a parameter; the router refuses to accept less. The check fails when the pool's reserves have changed between the quote and the block your transaction lands in — because someone else traded first, because the token is volatile, or because your own trade is large relative to the pool."
        ],
        code: {
          lines: [
            "// PancakeSwap V2 router on BNB Smart Chain",
            "// 0x10ED43C718714eb63d5aA57B78B54704E256024E   (chain ID 56 / 0x38)",
            "function swapExactETHForTokens(uint amountOutMin, address[] calldata path,",
            "    address to, uint256 deadline) external virtual override payable ensure(deadline) {",
            "    amounts = PancakeLibrary.getAmountsOut(factory, msg.value, path);",
            "    require(amounts[amounts.length - 1] >= amountOutMin,",
            "            'PancakeRouter: INSUFFICIENT_OUTPUT_AMOUNT');",
            "    ...",
            "}",
            "",
            "amountOutMin = quoteOut x (1 - slippageTolerance)",
            "// 1% on a quote of 1,000 -> min 990; below 990 the whole swap reverts"
          ]
        },
        after: [
          "On 20 December 2026 a public BSC RPC simulating this function on the PancakeSwap router with amountOutMin set to the maximum uint256 value returned JSON-RPC code 3, “execution reverted” — the require line failing before any token moved."
        ]
      },
      {
        h: "Why the quote moved",
        ul: [
          "<b>Price movement between quote and block.</b> On a busy memecoin or a new pair, seconds matter; the quote you saw on screen is not the quote the block uses.",
          "<b>Large trade against small liquidity.</b> A trade that is a big fraction of the pool moves the price against itself; the router uses the same constant-product formula for the check, and the output can fall below your minimum.",
          "<b>Sandwich or front-running.</b> A searcher sees your pending swap and trades ahead of it to move the price, leaving your transaction at the worse output; tighter slippage is what stops it, not lets it through.",
          "<b>Fee-on-transfer or tax token.</b> Tokens that take a fee on each transfer need the router's SupportingFeeOnTransferTokens function; the plain function's calculated output is short by the tax.",
          "<b>The token cannot be sold.</b> PancakeSwap's help page warns that a scam token may be impossible to sell; the router error is the symptom, not the cure."
        ],
        table: {
          head: ["PancakeSwap router text", "What failed", "Usual fix"],
          rows: [
            ["PancakeRouter: INSUFFICIENT_OUTPUT_AMOUNT", "Output below amountOutMin", "Refresh quote, smaller trade, modest slippage increase"],
            ["PancakeRouter: EXPIRED", "Deadline passed before mining", "Submit a fresh transaction with a new deadline"],
            ["PancakeRouter: EXCESSIVE_INPUT_AMOUNT", "Exact-output swap needs more input than your max", "Refresh quote or raise the input cap"],
            ["PancakeRouter: INSUFFICIENT_A_AMOUNT / INSUFFICIENT_B_AMOUNT", "Adding or removing liquidity with too little of a token", "Refresh, adjust amounts or slippage slightly"],
            ["Pancake: TRANSFER_FAILED / STF", "A token transfer or approval failed", "Approve the router; check the token's transfer rules"]
          ]
        }
      },
      {
        h: "Fixing it without inviting a sandwich",
        ol: [
          "<b>Refresh the page and trade again</b> so the quote and amountOutMin are built from the current reserves.",
          "<b>Try a smaller amount</b> first; it both reduces price impact and tests whether the pool is liquid enough.",
          "<b>Raise slippage a little, not a lot.</b> PancakeSwap's page suggests increasing the tolerance in the settings icon a little and trying again; large slippage settings are what let a sandwich extract value from you.",
          "<b>Use fewer decimal places on the amount</b> if the token's math is noisy, as the troubleshooting page suggests.",
          "<b>Wait a few minutes</b> during launch volatility; the price settles and the quote matches the block again.",
          "<b>Check the token before retrying.</b> If a token can only be bought, no slippage setting will let you sell it."
        ],
        code: {
          lines: [
            "// compute your own minimum before you sign (no wallet needed)",
            "const quoteOut = 1_000_000n;      // from the quote, raw units",
            "const slippageBps = 100n;          // 1.00%",
            "const amountOutMin = quoteOut * (10_000n - slippageBps) / 10_000n;   // 990,000",
            "",
            "// in the transaction, amountOutMin is the first argument of",
            "// swapExactETHForTokens / swapExactTokensForTokens;",
            "// compare it with the quote at the block the transaction lands in",
            "",
            "// simulate before sending with eth_call on BSC (chain 0x38):",
            "//   a revert with PancakeRouter: INSUFFICIENT_OUTPUT_AMOUNT means",
            "//   the current block's output is already below your minimum"
          ]
        },
        warn: "Do not solve this by setting slippage to 50% or “unlimited”. A high tolerance does not create liquidity; it tells the pool you will accept almost any price, which is exactly what a sandwich bot is waiting for. Raise it in small steps and only for a token you trust."
      },
      {
        h: "When a fresh quote still is not enough",
        p: [
          "If the error repeats with a fresh quote at a modest slippage setting, the problem is usually the token rather than the trade. These are the cases where no slippage setting will make the swap succeed:"
        ],
        ul: [
          "<b>Fee-on-transfer or tax tokens.</b> A token that takes a cut on every transfer needs the router's <code>swapExactTokensForTokensSupportingFeeOnTransferTokens</code> (or the ETH equivalent), which measures the balance actually received instead of trusting the quoted amount. The plain function computes amounts without the tax and falls short.",
          "<b>A token that cannot be sold.</b> PancakeSwap's troubleshooting page warns that a scam token may be unsellable; if sells fail for every setting while buys worked, treat the position as lost rather than raising slippage into a sandwich.",
          "<b>Liquidity removed or very thin.</b> If the pool's reserves are tiny, even a small trade moves the price past any reasonable tolerance. Check the pair's liquidity on the explorer or in the swap preview's price impact before retrying.",
          "<b>A wrong token contract.</b> Two tokens can share a ticker; the one with liquidity is not always the one you bought. Confirm the contract you are swapping is the one you hold."
        ]
      }
    ],
    faq: [
      { q: "What does INSUFFICIENT_OUTPUT_AMOUNT mean on PancakeSwap?", a: "The swap's output at the pool's current reserves is less than the minimum amount you accepted (amountOutMin = quote × (1 − slippage tolerance)). The router reverts the whole swap. The usual cause is price movement or low liquidity; the tokens stay in your wallet and only the gas for the failed transaction is spent." },
      { q: "Will increasing slippage fix INSUFFICIENT_OUTPUT_AMOUNT?", a: "It can, because it lowers amountOutMin, so a small price move no longer fails the check. PancakeSwap's own help page suggests raising it a little. But if the pool is thin or the token cannot be sold, no slippage will help, and a very high tolerance invites sandwich attacks." },
      { q: "Why did the swap fail when I did not change anything?", a: "A quote is a snapshot. Between the page quoting the swap and the block mining your transaction, other trades change the pool's reserves. On a volatile pair that can happen in seconds. Refresh the quote and sign a fresh transaction, and raise the priority fee so it lands sooner." },
      { q: "What is the difference between INSUFFICIENT_OUTPUT_AMOUNT and EXCESSIVE_INPUT_AMOUNT?", a: "INSUFFICIENT_OUTPUT_AMOUNT guards an exact-input swap (fixed amount in, minimum out). EXCESSIVE_INPUT_AMOUNT guards an exact-output swap (fixed amount out, maximum in) when the pool would require more input than your maximum. Both are slippage checks failing; fix by refreshing the quote and adjusting slippage carefully." },
      { q: "Why does PancakeSwap also show INSUFFICIENT_A_AMOUNT or INSUFFICIENT_B_AMOUNT?", a: "Those appear when adding or removing liquidity, not when swapping: one side of the pair would be deposited below the minimum you set. Refresh the page, adjust the amounts or raise slippage slightly, and try again." }
    ],
    links: [
      { h: "/dev/slippage-calculator.html", t: "Slippage and minimum received calculator", d: "Turn a quote and a slippage percentage into the amountOutMin the router will check." },
      { h: "/qa/crypto-uniswapv2router-expired-deadline.html", t: "UniswapV2Router: EXPIRED", d: "The other frequent router revert: the swap was mined after its deadline." },
      { h: "/guides/calculate-amm-slippage-before-selling.html", t: "Calculate AMM slippage before selling", d: "Estimate how much a trade moves a constant-product pool before you send it." },
      { h: "/qa/solana-phantom-cant-send-or-sell-token.html", t: "Why you can't send or sell a token", d: "The token-side reasons a swap fails for good, such as a freeze or a honeypot." }
    ]
  },

  /* ------------------------------------------------------------------ 24 */
  {
    slug: "crypto-binance-withdrawal-network-congestion",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · exchanges",
    question: "Why does Binance say network congestion and pause withdrawals?",
    shortQ: "Exchanges suspend a coin or network when the chain is busy, upgrading or short",
    title: "Binance “Network Congestion” and Suspended Withdrawals Explained | AutoCat",
    desc: "Binance can pause deposits or withdrawals for a coin when the network is congested, upgrading, forking or out of hot-wallet balance. Check the status page and wait to resume.",
    keywords: "binance network congestion, binance withdrawal suspended, binance deposit suspended, binance deposit withdrawal status page, binance maintenance withdrawal, binance withdrawal pending, network congestion crypto exchange, binance wallet maintenance",
    lede: "“Network congestion” on Binance does not mean your account has a problem. It means the exchange has paused deposits or withdrawals for one coin or one network, usually because the blockchain is busy, being upgraded, or because the exchange's wallet side needs attention. The delay is at the venue's door, not in your wallet or your transaction.",
    short: [
      { b: "It is a per-coin, per-network pause.", t: "Binance's Deposit &amp; Withdrawal Status page lists deposit status and withdrawal status separately for each coin; one can be normal while the other is suspended." },
      { b: "Congestion is only one of the reasons.", t: "Binance's help centre also names software or hardware upgrades, hard forks and insufficient hot-wallet balances in its wallet-maintenance article." },
      { b: "Do not switch networks to get around it.", t: "A withdrawal to a network the receiving venue does not support is not credited there; wait for the notice to clear or use a route both sides support." }
    ],
    blocks: [
      {
        h: "Where Binance says it, and how to read it",
        p: [
          "Binance shows a suspension notice on the deposit or withdraw screen for that coin, in the app and on the website, and on its public Deposit &amp; Withdrawal Status page. The status page is a table with one row per coin and two status columns — Deposit Status and Withdrawal Status — plus a “Last updated” time and a filter for abnormal networks only. On 2026 help pages, wording such as “Partial Withdrawal Suspended” means at least one network for that coin is paused; the coin-level row does not say which one, so open the coin and select the network to read its notice."
        ],
        table: {
          head: ["What you see", "What it means", "What to do"],
          rows: [
            ["Deposit Normal / Withdrawal Suspended", "You can deposit but cannot withdraw this coin now", "Wait for the withdrawal column to return to normal"],
            ["Deposit Suspended / Withdrawal Normal", "Deposits are paused; do not send from another venue to it", "Hold the transfer until the notice clears"],
            ["Both Suspended", "Wallet maintenance or an upgrade; trading usually stays open", "Use the Set Reminder button on the notice, or check back"],
            ["Processing / Pending", "Your withdrawal was accepted and is being sent or confirmed", "Check the TXID on the explorer"],
            ["Completed but not credited", "Binance sent it; the receiving venue has not credited", "Contact the receiving venue with the TXID"]
          ]
        },
        note: "Deposits and withdrawals are two different switches. A coin can accept deposits while withdrawals are suspended, and the other way round; the sending side's withdraw status and the receiving side's deposit status are two different pages."
      },
      {
        h: "Why Binance pauses a network",
        ul: [
          "<b>Network congestion.</b> The chain is slow or expensive, confirmations are backing up, and the exchange pauses to avoid sending into a jam. Withdrawals resume when the network settles.",
          "<b>Wallet maintenance or a software upgrade.</b> Binance's wallet-maintenance article lists software and hardware upgrades and a maintenance window, often about an hour for a node update; trading stays open while transfers for that network pause.",
          "<b>A hard fork or a token swap.</b> A chain upgrade can require a snapshot; the announcement gives a cut-off time and reopening conditions.",
          "<b>Insufficient hot-wallet balance.</b> The exchange's online wallet can run low temporarily and it pauses payouts until it is replenished.",
          "<b>“No longer supported” is different.</b> A notice that a network no longer accepts deposits has a cut-off time; coins sent after it may not be credited. Read the notice body, not the headline."
        ]
      },
      {
        h: "If you already sent a deposit during a suspension",
        ol: [
          "<b>Check the chain first.</b> Take the TXID to a block explorer for the network you actually sent on: does the transaction show Success, to the right address, in the right token?",
          "<b>Note the confirmations.</b> A successful transfer that is still unconfirmed has not reached the exchange yet; the suspension tells you nothing about whether it confirmed.",
          "<b>Then check the status page.</b> If deposits are suspended, the exchange says it credits the deposit when the wallet comes back; Binance's help pages do not promise an exact time, so keep the record and check your deposit history once the column returns to Normal.",
          "<b>If it is normal and still not credited</b> after the required confirmations, open a ticket with the deposit TXID and the network. Use the exchange's own self-service recovery tool if it has one for deposits that did not arrive."
        ],
        warn: "Support for a suspended deposit will never send you a DM first or ask for your password or 2FA code. Scammers watch “Binance withdrawal suspended” searches; use the official app's Support button, not a phone number or handle from a comment."
      },
      {
        h: "If your withdrawal has not left Binance",
        p: [
          "A withdrawal that is still in Processing or waiting has not been broadcast; when the suspension lifts, the queue is released and the withdrawal goes out. Cancelling the withdrawal while it is pending returns the funds to your spot wallet, and you can send later to the same address when the network reopens. If the status says Completed, the exchange is done; the remaining wait is the blockchain and the receiving platform."
        ],
        code: {
          lines: [
            "// how to tell where a pending transfer is stuck",
            "1) Binance history: Processing  -> Binance has not sent it yet",
            "                     Completed   -> sent; copy the TXID",
            "2) Explorer for the sending chain: paste the TXID",
            "     Not Found        -> not broadcast yet (exchange side)",
            "     Pending / 0 conf -> in the mempool; network confirmation pending",
            "     Success (conf N) -> chain is done; receiving venue's turn",
            "3) Receiving venue: check its deposit page / status page",
            "     Deposit status Normal -> should credit after its confirmations",
            "     Deposit Suspended     -> wait for maintenance to end",
            "",
            "// Node check if you have the TXID and RPC access:",
            "// Solana: getSignatureStatuses([sig], { searchTransactionHistory: true })",
            "// EVM:    eth_getTransactionReceipt(txHash)"
          ]
        }
      }
    ],
    faq: [
      { q: "What does network congestion mean on Binance?", a: "It means Binance has paused or slowed deposits or withdrawals for a particular coin or network because the blockchain is busy or being maintained. It is not a problem with your account. Check the Deposit &amp; Withdrawal Status page for that coin and network and wait for its status to return to Normal." },
      { q: "Why can I deposit but not withdraw on Binance?", a: "Deposit status and withdrawal status are separate controls for each coin. One side can be paused while the other is open, for example while the hot wallet is being replenished or during a partial maintenance. The status page shows both columns; open the coin's network to read the actual notice." },
      { q: "My withdrawal was already sent during a maintenance — is it lost?", a: "Check the TXID on the network's explorer. If it shows Success to the right address and token, the chain delivered it; the receiving venue credits it when its own deposit status is open. If the explorer does not find the TXID, Binance had not broadcast it and the withdrawal is still being processed or cancelled." },
      { q: "Should I just use another network to withdraw faster?", a: "Only if the receiving address supports that network. Many exchanges pause one network (for example Tron) while another (BNB Smart Chain) is open, but the destination exchange or wallet must accept the coin on that network; sending USDT on a network the receiver does not list is not credited. Read the receiving side's deposit page first." },
      { q: "How long does binance wallet maintenance take?", a: "Binance's wallet-maintenance notices give an expected duration when they can, often about an hour for a routine upgrade, and say transfers reopen when the network is stable. It can run longer. The notice's “Set Reminder” sends you a notification when deposits and withdrawals are back." }
    ],
    links: [
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Deposit arrived without its memo or tag", d: "The memo or tag field exchanges require for shared deposit addresses and what happens when it is omitted." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Deposit below the exchange minimum", d: "Why a small deposit is not credited and why the exchange usually cannot return it." },
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "What happens when the wrong network is used and which cases can still be recovered." },
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "When the congestion is on the chain itself and how RBF or CPFP can push a transaction through." }
    ]
  },

  /* ------------------------------------------------------------------ 25 */
  {
    slug: "crypto-exchange-minimum-deposit-not-credited",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · exchanges",
    question: "What happens if my deposit is below the exchange minimum?",
    shortQ: "Deposits under the per-coin minimum are not credited, and usually cannot be refunded",
    title: "Exchange Deposit Below Minimum: Not Credited, Not Refunded | AutoCat",
    desc: "Exchanges set a minimum deposit per coin and network. A deposit below it is not credited, and Binance, OKX and Bybit say the funds cannot be retrieved or refunded.",
    keywords: "binance minimum deposit, deposit below minimum not credited, exchange minimum deposit amount, binance deposit not credited, okx minimum deposit, bybit minimum deposit, crypto deposit too small, deposit below minimum refund",
    lede: "Every exchange publishes a minimum deposit for each coin and each network, and the blockchain does not enforce it. You can send 0.00001 BTC to a deposit address and it will confirm. The exchange's wallet simply will not credit an amount under its minimum, and the help pages of the large exchanges are blunt about what comes next: the deposit is usually not credited and not returned.",
    short: [
      { b: "The minimum is per coin and per network.", t: "It is shown on the deposit page (or its Details panel) before you copy the address and changes from time to time; the same exchange can have different minimums for USDT on Tron and on BNB Smart Chain." },
      { b: "Below the minimum is not credited.", t: "Binance's help pages list minimum amount among the reasons a deposit is not credited; OKX says a below-minimum deposit cannot be processed or refunded, and Bybit says it is neither credited nor refunded." },
      { b: "Recovery is not guaranteed.", t: "You can open a ticket with the TXID, but the exchange's policy decides; the sender exchange cannot reverse a confirmed chain transfer." }
    ],
    blocks: [
      {
        h: "Why the chain accepted a deposit the exchange ignores",
        p: [
          "A deposit address is just an address. If the transaction pays the network fee and carries the right token, the blockchain confirms it whether the amount is $10,000 or $0.10. The minimum is an accounting rule at the exchange: crediting tiny deposits would cost more in processing and risk than the funds are worth. So the exchange sees the transaction in its wallet and deliberately leaves it uncredited."
        ],
        table: {
          head: ["Exchange", "What its help pages say about a below-minimum deposit"],
          rows: [
            ["Binance", "Deposits under the minimum amount are not credited; Binance says they cannot be retrieved"],
            ["OKX", "A deposit below the minimum cannot be processed or refunded"],
            ["Bybit", "A below-minimum deposit is neither credited nor refunded"],
            ["Most others", "The same pattern: the deposit page states a minimum and the credit rule"]
          ]
        },
        after: [
          "The minimum is not the same as the withdrawal minimum or the withdrawal fee. A withdrawal might have a minimum of 5 USDT and a fee of 1 USDT while the deposit minimum on the same network is lower or higher; read the deposit page's own number before sending."
        ]
      },
      {
        h: "Other reasons a deposit is not credited",
        table: {
          head: ["Reason", "What the exchange sees", "What you can do"],
          rows: [
            ["Below the minimum deposit", "Amount under the published minimum", "Open a ticket with the TXID; outcome depends on policy"],
            ["Confirmations not reached", "Transaction exists but is short of the required count", "Wait; Binance's BTC example requires at least 2 confirmations while the network counts 1"],
            ["Wrong network or unsupported token", "A token the exchange does not list on that address", "Support recovery request; may be charged a fee"],
            ["Missing or wrong memo/tag", "A deposit to a shared address without its identifier", "Support can usually credit it manually for a fee"],
            ["Deposit suspended (maintenance)", "The wallet is paused", "Wait for the notice to clear; it is credited when the wallet returns"],
            ["Sent to a contract or the wrong address", "Not the exchange's deposit address at all", "The exchange cannot recover it; contact the address owner"]
          ]
        }
      },
      {
        h: "What to do if it already happened",
        ol: [
          "<b>Find the TXID and the network.</b> From the sending wallet or exchange history; the explorer for that network shows whether the transaction succeeded and to which address.",
          "<b>Stop sending more.</b> A second small deposit does not push the first over the minimum; it is another uncredited deposit.",
          "<b>Open a ticket with the receiving exchange,</b> not the sender: the funds sit in the receiving exchange's wallet, and only that exchange can move them. Include the TXID, the coin and network, the amount and the time.",
          "<b>Use the exchange's self-service deposit-recovery tool</b> if it lists the case (late credit, wrong memo); those tools handle the common situations without a ticket.",
          "<b>Keep the record.</b> The transaction is on-chain and public; you lose nothing by waiting for the review, and the exchange can credit it at its discretion even if its help page is negative."
        ],
        warn: "A “recovery expert” who promises to retrieve a below-minimum deposit for an upfront fee is a scam. Exchanges do not use Telegram agents or WhatsApp numbers for deposit recovery, and the only people who can move the funds from the exchange's wallet are the exchange's own team through its official support."
      },
      {
        h: "Avoiding it next time",
        ul: [
          "<b>Read the deposit page before copying the address.</b> The minimum and the required confirmations are printed there, often under a Details or Network Info panel.",
          "<b>Check the network's minimum for the token you are sending,</b> not just the token's ticker; USDT on Tron and USDT on BNB Smart Chain have separate rules.",
          "<b>Send a test transfer first</b> when the amount is large or the route is new; exchanges recommend a small test deposit and verifying it before the rest.",
          "<b>Remember that the minimum applies per transaction.</b> Three deposits each under the minimum are three uncredited deposits, not one deposit above it."
        ],
        code: {
          lines: [
            "// before sending, confirm the deposit page says the network is open",
            "// and read its minimum and confirmation requirement:",
            "//  Coin: USDT   Network: BNB Smart Chain    Minimum deposit: shown on page",
            "//  Confirmations required: shown on page",
            "",
            "// after sending, verify on the chain:",
            "// EVM:    eth_getTransactionReceipt(txHash) -> status 0x1",
            "// Solana: getTransaction(sig, { maxSupportedTransactionVersion: 0 })",
            "// BTC:    mempool.space/tx/TXID -> confirmations count",
            "",
            "// compare the amount with the minimum the deposit page states"
          ]
        }
      }
    ],
    faq: [
      { q: "Will Binance credit a deposit below the minimum?", a: "No. Binance's help pages say deposits under the minimum amount are not credited and cannot be retrieved. The transaction is on the blockchain, but the exchange's system will not add it to your balance. You can still open a support ticket with the TXID; the outcome is at Binance's discretion." },
      { q: "Can I get a below-minimum deposit refunded?", a: "Usually not. OKX says a deposit below the minimum cannot be processed or refunded, and Bybit says it is neither credited nor refunded. Because the blockchain transaction is irreversible, the exchange controls the wallet where the funds sit; only its support team could decide to make an exception." },
      { q: "Where do I find the minimum deposit amount?", a: "On the deposit page for that coin and network, usually in a Details panel next to the address, before you send anything. The minimum is different for each coin and each network and can change, so check it at the time of the transfer rather than relying on an old screenshot." },
      { q: "I sent less than the minimum by mistake — should I send more to make up the difference?", a: "No. The minimum applies to each individual deposit transaction; a second deposit is evaluated on its own. Sending more only puts more funds into the same uncredited state. Contact the receiving exchange's support with the original TXID instead." },
      { q: "Does the sender's exchange refund a below-minimum deposit?", a: "No. Once the transaction is confirmed on the blockchain the sender exchange has no control over it; the funds are in the receiving exchange's wallet. Binance's own help page says it cannot reverse a withdrawal that went wrong at the other side, so the receiving exchange is the only one that can act." }
    ],
    links: [
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Deposit arrived without its memo or tag", d: "The other deposit field that stops a credit: shared addresses and the memo or tag the exchange expects." },
      { h: "/qa/crypto-binance-withdrawal-network-congestion.html", t: "Binance network congestion and suspended withdrawals", d: "How to read the Deposit &amp; Withdrawal Status page and what a suspension means for a transfer already sent." },
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "When the deposit goes to the right address on the wrong chain, and which of those cases can be recovered." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "Why a deposit address on one chain is not an address on another, and how bridges change that." }
    ]
  },

  /* ------------------------------------------------------------------ 26 */
  {
    slug: "crypto-coinbase-withdrawal-pending",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · exchanges",
    question: "Why is my Coinbase withdrawal still pending?",
    shortQ: "Pending means not yet confirmed, held, or not broadcast for a Coinbase-side reason",
    title: "Coinbase Withdrawal Pending or Delayed: What It Means | AutoCat",
    desc: "A Coinbase withdrawal stays Pending until the network confirms it. Network sync loss, low fees, volume, account holds or a missing transaction hash each point to a different place to look.",
    keywords: "coinbase withdrawal pending, coinbase withdrawal delayed, coinbase pending transaction, coinbase withdrawal not showing, coinbase available balance hold, coinbase crypto send pending, coinbase withdrawal processing time, coinbase security hold",
    lede: "Coinbase labels a withdrawal Pending until the blockchain has confirmed it — and that single word covers several different situations. The transaction may be waiting in the network, waiting for confirmations, waiting for a Coinbase security or balance hold, or not broadcast at all. The transaction hash is the quickest way to tell which one you are in.",
    short: [
      { b: "Find the transaction hash first.", t: "Open the pending transaction and choose View on block explorer. If a TXID exists and confirmations are rising, the chain is delivering it; if there is no TXID, the wait is inside Coinbase." },
      { b: "Coinbase lists several network-side causes.", t: "Its pending-transactions help page names insufficient network confirmations, network sync loss (usually under an hour), low fees on small transactions, high network volume and attempts to spend still-pending assets." },
      { b: "Holds are separate from the network.", t: "Crypto bought with cash that is on hold or a deposit hold cannot be sent until the hold lifts; Coinbase says it shows the date by email and support cannot shorten it." }
    ],
    blocks: [
      {
        h: "The causes Coinbase's own help page lists",
        table: {
          head: ["Cause", "What it means", "What to do"],
          rows: [
            ["Insufficient network confirmations", "The transaction is on-chain but short of Coinbase's confirmation requirement", "For a deposit: wait, tracking confirmations on the explorer"],
            ["Network sync loss or rejection", "Coinbase briefly lost connection to the network; help page says usually under an hour", "Check status.coinbase.com; wait"],
            ["Insufficient fees for small transactions", "Low miner fee means the transaction is not confirmed", "Usually wait; the sender's wallet or exchange set the fee"],
            ["Attempting to spend pending assets", "The funds being sent have not finished confirming from an earlier deposit or purchase", "Wait until the balance is available"],
            ["High network volume", "More transactions than block space", "Wait; track on the explorer"],
            ["Double-spend protection", "Two transactions spending the same assets; one will never confirm", "Check the transaction status; one should complete"],
            ["Lightning Network invoice", "Stays pending 72 hours or until the sender completes it", "Ask the sender to pay the invoice"]
          ]
        },
        note: "The table above is about crypto sends and deposits between coins and wallets. Pending purchases and bank deposits (fiat) have their own page and timings in Coinbase's help centre."
      },
      {
        h: "Where a withdrawal is stuck, by what you see",
        table: {
          head: ["What the app shows", "What it suggests", "Next step"],
          rows: [
            ["Pending, with a TXID and confirmations rising", "In the network; waiting for confirmations", "Wait; the arriving venue credits after its own confirmations"],
            ["Pending, with a TXID stuck at 0 confirmations", "Low fee or congestion", "Check the explorer's fee estimate; the network may drop it"],
            ["Pending, no TXID yet", "Coinbase has not broadcast it: processing, review or a hold", "Check email and the app for a hold message; contact Coinbase support through the app"],
            ["Send button disabled, “not available to send”", "Funds are on a hold or the account has a temporary restriction", "Read the message and the hold date; support cannot reduce a hold"],
            ["Account or verification review", "Coinbase has paused transfers", "Wait for the review email; do not respond to people contacting you first"]
          ]
        }
      },
      {
        h: "Holds on the balance that look like withdrawal problems",
        p: [
          "Coinbase's available-balance help page explains that cash deposits and crypto bought with on-hold cash may be held for a while. While the hold is active, crypto purchased with that money can be sold or traded on Coinbase, but it cannot be sent to another wallet. Hold periods depend on account history, payment activity and transaction history; an email states when the assets will be available, and holds typically expire by 11:59 PM PT on the date listed. Some send restrictions can remain even after a hold ends; the app shows a message when that happens."
        ],
        warn: "Coinbase Support cannot reduce a hold period and will not ask for your password, 2FA codes or recovery phrase. Anyone on social media, Telegram or a phone call claiming to be Coinbase support and asking for account access is a scam."
      },
      {
        h: "Checking a pending withdrawal step by step",
        ol: [
          "<b>Open the transaction in the app or on coinbase.com</b> and tap View on block explorer. Note whether a transaction hash is shown.",
          "<b>Paste the hash into the explorer for the network you sent on</b> (Bitcoin mempool.space, Etherscan, Solscan, and so on). Read its status and confirmation count.",
          "<b>If it is confirmed but the recipient has not credited it,</b> the network is done; send the recipient the TXID. An exchange credits after its own required confirmations.",
          "<b>If there is no hash,</b> the withdrawal is on Coinbase's side: check the email for a hold or review notice, check status.coinbase.com for an incident, and contact support from inside the app.",
          "<b>Do not send a second withdrawal</b> for the same amount while the first is pending; wait until the first is resolved or cancelled, or you may send twice if both go through."
        ],
        code: {
          lines: [
            "// what a confirmed vs unconfirmed withdrawal looks like on the explorer",
            "// Bitcoin (mempool.space): txid -> status confirmed / unconfirmed, fee rate sat/vB",
            "// EVM (Etherscan / eth_getTransactionReceipt): status 0x1 = success, 0x0 = failed",
            "// Solana (Solscan / getSignatureStatuses): confirmationStatus finalized",
            "",
            "// Coinbase credits a deposit only after the network confirms it;",
            "// a withdrawal shown as Completed means Coinbase has sent it,",
            "// Pending means the chain has not finished confirming it."
          ]
        },
        note: "For transfers sent to a phone number or email address, Coinbase's pending-transactions page says the funds stay pending until the recipient accepts, and are returned to the sender if not accepted within 30 days."
      }
    ],
    faq: [
      { q: "How long does a Coinbase withdrawal stay pending?", a: "A network send usually completes once the blockchain confirms it, which can take minutes to tens of minutes depending on the network. Coinbase's pending page notes that a network sync delay is usually under an hour. If a transaction has no TXID and is still pending after that, the cause is a hold, review or Coinbase-side processing rather than the network." },
      { q: "Why does Coinbase say my funds are not available to send?", a: "A hold on the balance that bought the crypto, or an account restriction. Coinbase says crypto bought with cash that is on hold can be traded or sold but not sent until the hold lifts, and an email gives the date. Coinbase Support cannot reduce that hold." },
      { q: "My Coinbase withdrawal has a transaction hash but the recipient has not credited it — whose problem is it?", a: "The blockchain's part is finished once the transaction is confirmed, so the wait is at the recipient. Give the recipient the TXID; if it is another exchange, it credits after its own required confirmations. If it is a personal wallet, check that the address and network are the ones you meant." },
      { q: "Can I cancel a pending Coinbase withdrawal?", a: "A withdrawal that has not been broadcast can sometimes be cancelled from the transaction's details, returning the funds to your balance. Once it is sent to the network it cannot be recalled. For sends to a phone number or email address, the pending transaction can be cancelled in the app and the funds return." },
      { q: "Is it safe to use a “Coinbase support” account on X or Telegram?", a: "No. Coinbase's own help pages say support cannot shorten holds and legitimate staff reach you through the app or verified channels. Accounts replying to complaints on social media are scammers asking for account access, a seed phrase, or a “verification” payment." }
    ],
    links: [
      { h: "/qa/crypto-binance-withdrawal-network-congestion.html", t: "Binance network congestion and suspended withdrawals", d: "How exchanges announce a paused network and how to read the status page while a withdrawal is processing." },
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "If the TXID exists but confirmations stay at zero, low fee rate and RBF or CPFP are the next step." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Deposit below the exchange minimum", d: "Why a small deposit is not credited at the receiving exchange even after the network confirms it." },
      { h: "/qa/crypto-trc20-usdt-transfer-out-of-energy.html", t: "TRC-20 USDT transfer failed with OUT_OF_ENERGY", d: "A failed Tron transfer consumes energy and never sends; how to check it and resend." }
    ]
  },

  /* ------------------------------------------------------------------ 27 */
  {
    slug: "crypto-bitcoin-transaction-stuck-unconfirmed",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · Bitcoin",
    question: "Why is my Bitcoin transaction still unconfirmed, and how do I unstick it?",
    shortQ: "Its fee rate is below what miners are taking; use RBF or CPFP to raise it",
    title: "Bitcoin Transaction Stuck Unconfirmed: RBF, CPFP and Fees | AutoCat",
    desc: "A Bitcoin transaction stays unconfirmed while its sat/vB fee is below the current mempool rate. Speed it up with replace-by-fee if you are the sender, or CPFP if you hold an output.",
    keywords: "bitcoin transaction stuck unconfirmed, bitcoin pending transaction, btc stuck mempool, replace by fee RBF, child pays for parent CPFP, bumpfee bitcoin, mempool.space fee, bitcoin low fee stuck, accelerate bitcoin transaction",
    lede: "Bitcoin has no “confirm now” button. Miners choose transactions by fee rate in satoshis per virtual byte, and a transaction paying less than the current going rate waits in the mempool — sometimes for hours, sometimes until a node drops it. On 20 December 2026 the mempool held 116,019 unconfirmed transactions and mempool.space recommended 3 sat/vB for the next block while 1 sat/vB was the economy rate.",
    short: [
      { b: "A stuck transaction is not lost; it is waiting.", t: "It sits in the mempool until a miner includes it. Check its fee rate against the current recommended rate on mempool.space." },
      { b: "If you sent it, replace it with a higher fee.", t: "Replace-by-fee (RBF) spends the same inputs in a new transaction paying more; the replacement gets a new TXID and the old transaction disappears from mempools." },
      { b: "If you received it, use CPFP.", t: "Child-pays-for-parent spends an output of the unconfirmed transaction with a high fee, so mining the child becomes profitable only together with the parent." }
    ],
    blocks: [
      {
        h: "The mempool on 20 December 2026",
        p: [
          "Fees are set by supply and demand for block space. This is the live state read from mempool.space on the day these pages were checked, with the tip of the chain at height 980,860:"
        ],
        table: {
          head: ["Measure", "Value on 20 Dec 2026"],
          rows: [
            ["Recommended fee, fastest block", "3 sat/vB"],
            ["Recommended fee, half-hour", "3 sat/vB"],
            ["Recommended fee, hour", "1 sat/vB"],
            ["Economy / minimum", "1 sat/vB"],
            ["Unconfirmed transactions", "116,019"],
            ["Mempool size", "43,888,551 vB"],
            ["Total fees waiting", "10,560,908 sats"],
            ["Next difficulty adjustment", "-2.89% in 932 blocks (average block time 618 s)"]
          ]
        },
        after: [
          "A fee recommendation is a snapshot. When the mempool is busy, 1 sat/vB transactions can wait a long time; when it is quiet, near-minimum fees confirm quickly. Compare your transaction's fee rate with the live recommendation on mempool.space, not with a number from a guide."
        ]
      },
      {
        h: "Replace-by-fee: you are the sender",
        p: [
          "RBF lets you broadcast a new transaction that spends at least one of the same inputs and pays a higher fee. Nodes that accept it drop the original, and miners see only the replacement. Since Bitcoin Core 28.0 (October 2024) full RBF is the default, so the old rule that a transaction had to “signal” replaceability by setting an input's sequence number below <code>0xfffffffe</code> no longer limits who can be replaced. What still holds is that the replacement must pay more in absolute fee, pay for its own relay bandwidth, and improve the fee rate."
        ],
        table: {
          head: ["Wallet", "RBF control", "What to enter"],
          rows: [
            ["Electrum", "Increase fee", "A higher fee rate; check the new total"],
            ["Sparrow", "Increase Fee", "A rate; Sparrow shows the package rate before signing"],
            ["Bitcoin Core", "bumpfee (or Increase transaction fee)", "fee_rate in sat/vB since version 0.21"],
            ["BlueWallet", "Speed Up", "A rate from its fee screen"],
            ["Trezor Suite", "Bump fee", "A rate; confirm on the device"],
            ["Ledger Live", "Speed up", "Its suggestion; compare the total with the mempool rate"]
          ]
        },
        note: "The replacement has a new TXID. If you already sent the old TXID to a recipient or an exchange, send the new one. RBF needs the keys behind the original inputs, so only the sender can do it — and a transaction an exchange or another service signed can only be bumped by that service."
      },
      {
        h: "Child-pays-for-parent: you hold an output",
        p: [
          "CPFP leaves the stuck transaction alone and spends one of its outputs — your change, or the payment itself if you are the receiver — in a new transaction paying a high fee. Miners evaluate the parent and child as a package by their combined fee over their combined virtual size; if that looks good, they include both in the same block. CPFP is available to whoever can spend an output, which often means the receiver rather than the sender."
        ],
        code: {
          lines: [
            "// packages are judged by combined fee rate",
            "parent: 141 vB, fee 21 sats  (0.15 sat/vB)  -> stuck",
            "child:  110 vB, fee 356 sats (3.2 sat/vB)",
            "package: 251 vB, fee 377 sats = 1.50 sat/vB -> attractive",
            "",
            "// CPFP child fee = target x (parent vB + child vB) - parent fee",
            "// 1.5 x (141 + 110) - 21 = 356 sats",
            "",
            "// CPFP costs more than RBF at the same target because the child",
            "// pays for its own virtual bytes too; use RBF when you can."
          ]
        },
        after: [
          "The child cannot confirm before its parent, so a miner that wants the child has to take the parent as well. The parent must be in the miner's mempool; a transaction that was already evicted or never propagated cannot be rescued by a child alone."
        ]
      },
      {
        h: "If neither applies",
        ul: [
          "<b>Wait.</b> If the fee is near the minimum and the mempool is calm, the transaction may still confirm. A transaction paying below the minimum relay fee (1 sat/vB is the usual floor) may never be relayed at all.",
          "<b>Check whether it is still in the mempool.</b> Paste the TXID into mempool.space. If it is not found, a node may have dropped it; some wallets rebroadcast automatically. Rebroadcasting the same bytes is safe — a transaction cannot be confirmed twice.",
          "<b>An exchange-sent withdrawal</b> cannot be RBF'd by you. Contact the exchange; some offer a fee-bump service, others will tell you to wait.",
          "<b>Accelerators are third-party services.</b> Some mining pools accept paid transaction accelerators; read the terms and never send funds to a “miner” who contacts you directly.",
          "<b>Do not double-spend to the same recipient casually.</b> A second payment with a different input can both confirm, leaving you paying twice; use the wallet's RBF button, which spends the same inputs."
        ],
        warn: "A message or website promising to “fix your stuck Bitcoin” for an upfront fee, or asking for your seed phrase to “resubmit” it, is a scam. Only the keys that signed the original transaction can replace it, and your wallet already has them."
      }
    ],
    faq: [
      { q: "How long can a Bitcoin transaction stay unconfirmed?", a: "There is no fixed limit. A transaction with a competitive fee rate usually confirms in the next few blocks (about 10 minutes each); one paying below the going rate can wait hours or days, and below the minimum relay fee it may never propagate. On 20 December 2026 mempool.space suggested 3 sat/vB for the next block, with 1 sat/vB as the economy rate." },
      { q: "What is replace-by-fee (RBF)?", a: "Broadcasting a new transaction that spends the same inputs as the stuck one and pays a higher fee, which replaces the original in nodes' mempools. The old TXID stops existing and the new one is what confirms. Only the sender can replace a transaction, and wallets such as Electrum, Sparrow, Bitcoin Core and BlueWallet offer an Increase fee or Speed Up button for it." },
      { q: "What is CPFP and when can I use it?", a: "Child-pays-for-parent: you spend an output of the unconfirmed transaction in a new transaction with a high fee, so miners include parent and child together at a combined fee rate that is attractive. Whoever can spend an output can do it — often the receiver. CPFP costs more than RBF at the same fee target because the child pays for its own bytes." },
      { q: "My transaction has no confirmations and the exchange will not credit it. What do I do?", a: "Check the TXID on mempool.space and compare its fee rate with the recommended rate. If you sent it from your own wallet, use RBF to bump the fee; if someone else sent it to you, ask the sender to bump it, or — if you hold the output — use CPFP. An exchange withdrawal can only be bumped by the exchange." },
      { q: "What does it mean if the TXID is not found on mempool.space?", a: "No reachable node is broadcasting it: it may have been dropped because the fee was too low, never relayed, or the node you are looking through is missing it. Ask your wallet to rebroadcast the same transaction, or open the wallet on another node. Rebroadcasting the same bytes cannot double-spend because the transaction keeps the same inputs and TXID." }
    ],
    links: [
      { h: "/qa/crypto-coinbase-withdrawal-pending.html", t: "Coinbase withdrawal still pending", d: "How to tell a Coinbase hold from a network confirmation wait using the transaction hash." },
      { h: "/qa/crypto-binance-withdrawal-network-congestion.html", t: "Binance network congestion and suspended withdrawals", d: "When the exchange has paused the network before the transaction is even broadcast." },
      { h: "/dev/timestamp-converter.html", t: "Convert transaction timestamps", d: "Compare a transaction's time with block times and the fee recommendations you read." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Query a Bitcoin API with curl", d: "Read the mempool fee recommendations and transaction status from a terminal." }
    ]
  },

  /* ------------------------------------------------------------------ 28 */
  {
    slug: "crypto-trc20-usdt-transfer-out-of-energy",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · Tron",
    question: "Why did my TRC-20 USDT transfer fail with OUT_OF_ENERGY?",
    shortQ: "A Tron contract call needs energy; when it runs short, TRX is burned or it fails",
    title: "Tron USDT Transfer “OUT_OF_ENERGY”: Energy, Bandwidth and TRX | AutoCat",
    desc: "TRC-20 USDT runs on Tron's smart-contract energy. A transfer needs roughly 65,000 to 131,000 energy; without enough, TRX is burned or the transfer fails with OUT_OF_ENERGY.",
    keywords: "tron out of energy, trc20 usdt transfer failed, usdt trx out_of_energy, tron energy bandwidth, tron free bandwidth 600, tron energy fee 100 sun, tron usdt stuck pending, tronscan out of energy, tron transaction expired 60 seconds",
    lede: "Sending USDT on Tron is not a plain coin transfer; it is a call to the Tether contract, and Tron charges smart-contract work in energy rather than TRX. An ordinary account gets a small free bandwidth allowance but no free energy. If the sending address has no staked or delegated energy, the network burns TRX to cover the work — and if the address does not hold enough TRX, the contract runs out partway and the transfer is marked OUT_OF_ENERGY.",
    short: [
      { b: "USDT on Tron is a smart-contract call.", t: "Every TRC-20 transfer consumes energy, roughly 65,000 if the recipient already holds USDT and about 131,000 if its USDT balance is zero; TRX itself is only the fee coin." },
      { b: "Without energy, TRX is burned at 100 sun per unit.", t: "Mainnet chain parameters on 20 December 2026 showed <code>getEnergyFee</code> 100 sun, so 65,000 energy costs about 6.5 TRX and 131,000 about 13.1 TRX when paid by burning." },
      { b: "No TRX means OUT_OF_ENERGY, and the consumed energy is still gone.", t: "A transfer that fails halfway keeps the energy or TRX already consumed; keep TRX on the address or stake or rent energy before sending." }
    ],
    blocks: [
      {
        h: "The chain parameters, read on 20 December 2026",
        p: [
          "Tron exposes its fee parameters through <code>wallet/getchainparameters</code>. These are the values a public Tron node returned; the block number was 89,018,439."
        ],
        table: {
          head: ["Parameter", "Value", "What it means"],
          rows: [
            ["getEnergyFee", "100 sun per energy", "1 TRX = 1,000,000 sun, so 65,000 energy ≈ 6.5 TRX"],
            ["getTransactionFee", "1,000 sun per byte", "Bandwidth after the free allowance: ≈ 0.35 TRX for a 350-byte USDT transfer"],
            ["getFreeNetLimit", "600 bandwidth", "Free per account, recovering over a rolling 24 hours — no free energy"],
            ["getAllowDynamicEnergy", "1 (on)", "The energy a busy contract needs can be adjusted by the dynamic energy model"],
            ["getTotalEnergyCurrentLimit", "180,000,000,000", "Network-wide energy allocated to stakers"]
          ]
        },
        after: [
          "Energy and bandwidth both recover gradually over 24 hours rather than at midnight. Bandwidth covers transaction size; energy covers the virtual machine instructions in the contract call. A native TRX transfer needs bandwidth but no energy; a TRC-20 USDT transfer needs both."
        ]
      },
      {
        h: "How much energy a USDT transfer takes",
        table: {
          head: ["Recipient", "Energy needed", "Cost by burning TRX at 100 sun/energy"],
          rows: [
            ["Already holds USDT (balance above zero)", "about 65,000", "about 6.5 TRX"],
            ["Holds no USDT right now", "about 131,000", "about 13.1 TRX"],
            ["Extra bandwidth beyond the free 600", "about 345 bytes", "about 0.35 TRX"]
          ]
        },
        after: [
          "The amount of USDT does not change the energy: sending 1 USDT and sending 10,000 USDT cost the same. What changes it is the recipient's state — an address whose USDT balance is zero needs a new balance slot written, which roughly doubles the energy. An address that held USDT months ago but is at zero today is priced at the higher tier. Energy can also be staked or delegated by another account; rented energy from a third-party service is common, with its own trust and fee."
        ]
      },
      {
        h: "What OUT_OF_ENERGY actually did",
        ol: [
          "<b>Open the transaction on TronScan</b> (tronscan.org) with its TXID. A FAILED result with OUT_OF_ENERGY means the contract ran out of energy mid-execution; the energy consumed up to the failure is still charged.",
          "<b>Check the sender's resources</b> on TronScan or with <code>wallet/getaccountresource</code>: EnergyLimit minus EnergyUsed is what is available now, and BandwidthLimit minus BandwidthUsed is the bandwidth.",
          "<b>Check the sender's TRX balance.</b> Without energy, the wallet burns TRX up to the transaction's fee limit. If the balance or the fee limit is too low, the transfer stops partway.",
          "<b>Keep TRX on the address.</b> Around 15–30 TRX covers a one-time USDT transfer by burning plus bandwidth, and covers a second attempt if the recipient's balance tier changes.",
          "<b>Or stake TRX for energy / use a delegating service</b> if you transfer often; staked energy recovers over 24 hours, rented energy arrives within seconds of a block (3 seconds)."
        ],
        code: {
          lines: [
            "// check an address's resources without a wallet",
            "GET https://api.trongrid.io/wallet/getaccountresource?address=YOUR_T_ADDRESS&visible=true",
            "// EnergyLimit - EnergyUsed  -> energy available now",
            "// NetLimit    - NetUsed     -> bandwidth available",
            "",
            "// check the fee parameters",
            "POST https://api.trongrid.io/wallet/getchainparameters",
            "// getEnergyFee 100 (sun), getTransactionFee 1000 (sun), getFreeNetLimit 600",
            "",
            "// USDT TRC-20 contract: TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t (decimals 6)",
            "// cost of 65,000 energy at 100 sun = 6,500,000 sun = 6.5 TRX"
          ]
        },
        warn: "A USDT transfer that shows “pending” in the wallet for several minutes has usually expired, not queued. Tron transactions carry an expiration time, 60 seconds by default; if it is not included in a block by then the network drops it, and a dropped transaction costs no energy, bandwidth or TRX. Look it up on TronScan before retrying."
      },
      {
        h: "Why a transfer fails even when the wallet shows TRX",
        ul: [
          "<b>The fee limit is too low.</b> The wallet caps how much TRX a smart-contract call may burn; if the cap is below the energy shortfall, the call cannot pay and fails even with enough TRX in the account.",
          "<b>Dynamic energy.</b> With <code>getAllowDynamicEnergy</code> on, a contract that is being called heavily can require more energy per call than the usual estimate; the chain parameters include a threshold, an increase factor and a maximum factor.",
          "<b>Bandwidth used up for the day.</b> The account's free 600 bandwidth recovers slowly over 24 hours; after heavy use, a transfer may need staked bandwidth or burn about 0.35 TRX.",
          "<b>The recipient's slot state.</b> A zero-balance recipient costs about twice the energy; a transfer that worked yesterday can fail today with the same TRX because the recipient's USDT balance went to zero.",
          "<b>Retrying burns more.</b> Each failed attempt consumes what it used; repeating it without adding TRX or energy drains the balance and fails again."
        ]
      }
    ],
    faq: [
      { q: "Why do I get OUT_OF_ENERGY when I have USDT?", a: "USDT cannot pay for the Tron network's work. A TRC-20 transfer is a contract call paid in energy or, if you have none, in burned TRX. If the sender's address has neither enough energy nor enough TRX (within the fee limit), the call runs out of energy partway and fails; the USDT stays where it was." },
      { q: "How much TRX do I need to send USDT on Tron?", a: "Without staked or delegated energy, a transfer burns about 6.5 TRX if the recipient already holds USDT and about 13.1 TRX if the recipient's USDT balance is zero, at the 100 sun per energy rate read on 20 December 2026. Keeping 15–30 TRX on the address covers a transfer and some margin for bandwidth. The exact need varies with the recipient's state and the network's dynamic energy." },
      { q: "What is the difference between bandwidth and energy on Tron?", a: "Bandwidth pays for the size of the transaction on the chain; every activated account gets 600 free bandwidth per day and stakes or burns TRX for more. Energy pays for the virtual machine instructions in a smart-contract call; there is no free energy allowance, so it comes from staked or delegated TRX or from burning TRX." },
      { q: "My Tron USDT transfer is pending for 10 minutes — will it go through?", a: "Almost certainly not. A Tron transaction expires 60 seconds after it is built by default. If it is not in a block by then it is dropped and costs nothing. Look it up on TronScan: Not Found or an old pending entry means it expired; build a new transfer in the wallet after checking your energy and TRX." },
      { q: "Does renting energy or staking TRX save TRX on USDT transfers?", a: "Yes, if you transfer often. Staking TRX for energy gives you an allowance that recovers over 24 hours, and delegating services rent energy for a fee so the transfer does not burn 6.5 or 13.1 TRX. For a single transfer, simply keeping enough TRX is simpler; for regular transfers the staked or rented energy is cheaper." }
    ],
    links: [
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "Tron's USDT contract TR7NHqje…Lj6t and what happens when TRC-20 USDT goes to another chain." },
      { h: "/qa/solana-phantom-transaction-dropped-unconfirmed.html", t: "Phantom transaction dropped or unconfirmed", d: "The same “pending then gone” behaviour on Solana: an expired blockhash and why nothing was charged." },
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Deposit arrived without its memo or tag", d: "Exchanges that share one deposit address require a memo or tag; what to do when it was left out." },
      { h: "/glossary/token-decimals.html", t: "Token decimals, defined", d: "USDT uses 6 decimals on Tron, Ethereum and Solana, and 18 on BNB Smart Chain — why raw units matter." }
    ]
  },

  /* ------------------------------------------------------------------ 29 */
  {
    slug: "crypto-arbitrum-withdrawal-7-days-challenge-period",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · Arbitrum",
    question: "Why does an Arbitrum withdrawal to Ethereum take about 7 days?",
    shortQ: "Optimistic rollups wait out a 45,818-block challenge period, then you must press Claim",
    title: "Why an Arbitrum Withdrawal Takes 7 Days (and How to Claim) | AutoCat",
    desc: "An Arbitrum One withdrawal waits through a 45,818-block dispute window — about 6.4 days, roughly 7 days with batching — and then needs a separate Claim transaction on Ethereum.",
    keywords: "arbitrum withdrawal 7 days, arbitrum withdrawal challenge period, arbitrum bridge withdrawal pending, arbitrum claim funds ethereum, arbitrum 45818 blocks 6.4 days, optimistic rollup challenge period, arbitrum withdrawal not arrived, fast bridge arbitrum",
    lede: "Arbitrum is an optimistic rollup: it posts transactions to Ethereum without proving each one is valid, and gives the network a window to challenge a fraudulent claim. That window is the wait. A withdrawal from Arbitrum One to Ethereum cannot be paid out until its batch is in an assertion that has survived the challenge period — 45,818 Ethereum blocks, about 6.4 days — which with posting and confirmation time makes the usual answer “about seven days”.",
    short: [
      { b: "The wait is the security window.", t: "Arbitrum's bridge shows a countdown of 7 to 8 days because an assertion covering your withdrawal must pass a 45,818-block (≈6.4 day) challenge period on Ethereum." },
      { b: "After the countdown, you must Claim.", t: "Confirmation makes funds claimable; it does not deliver them. In the Arbitrum Bridge's Transactions tab, press Claim and pay an Ethereum transaction fee to release the ETH or tokens." },
      { b: "Fast bridges skip the wait with a different trust model.", t: "Third-party liquidity bridges pay out from their own liquidity in minutes for a fee; the official bridge cannot cancel a withdrawal once initiated." }
    ],
    blocks: [
      {
        h: "The stages a withdrawal passes through",
        p: [
          "Arbitrum's documentation describes every withdrawal — an ETH withdrawal, a token bridge withdrawal or a raw <code>ArbSys.sendTxToL1</code> call — as the same child-to-parent message moving through five stages:"
        ],
        table: {
          head: ["Stage", "What happens on-chain", "Typical time"],
          rows: [
            ["1. Initiated", "The L2 transaction calls ArbSys and emits L2ToL1Tx with the withdrawal position", "The moment you confirm on Arbitrum"],
            ["2. Batched", "The sequencer posts the batch to Ethereum", "Usually minutes (longer if L1 is congested)"],
            ["3. Asserted", "A validator includes your block in an assertion on the Rollup contract", "Usually within the hour"],
            ["4. Confirmed", "The challenge period passes; the assertion is confirmed and the send root is in the outbox", "45,818 Ethereum blocks ≈ 6.4 days after the assertion"],
            ["5. Executed", "You call Claim / Outbox.executeTransaction on Ethereum; funds are released", "Your transaction, minutes after stage 4"]
          ]
        },
        after: [
          "That is why the common estimate is “about 7 days”: 6.4 days of challenge window plus batch and assertion time plus the L1 claim. A withdrawal can sit Confirmed indefinitely if nobody executes it — the bridge UI's Claim button is how a normal user does it."
        ]
      },
      {
        h: "Why the number is 45,818 blocks, not 7 days",
        p: [
          "The challenge period is configured in Ethereum blocks, not hours. Arbitrum One's dispute window is 45,818 blocks, which at around 12 seconds per Ethereum block is about 6.4 days; the bridge UI simply rounds the countdown to 7–8 days to allow for variation. After a dispute, the delay can be longer: a contested assertion resolves through the challenge machinery and adds a grace period (about 14,400 blocks ≈ 48 hours in the Arbitrum One configuration) before the winner is confirmed."
        ],
        code: {
          lines: [
            "// Arbitrum One → Ethereum withdrawal timeline (docs, 2026)",
            "dispute window   45,818 L1 blocks  x ~12 s ≈ 549,816 s ≈ 6.36 days",
            "batch posting    minutes",
            "assertion        usually within an hour",
            "confirmation     ~15 minutes after the window",
            "claim            one L1 transaction, needs ETH on Ethereum",
            "",
            "// Arbitrum Nova uses the same 45,818-block window:",
            "// AnyTrust changes data availability, not the challenge period",
            "",
            "// an L3 settling on Arbitrum One needs two legs:",
            "// L3 → L2 (≈6.4 days), then L2 → L1 (≈6.4 days) ≈ two weeks worst case"
          ]
        },
        note: "A withdrawal is split into an L2 part that is final immediately on Arbitrum and an L1 part that is not. Your funds are not lost on Arbitrum; they are represented by a message waiting in the L1 outbox."
      },
      {
        h: "How to claim your funds",
        ol: [
          "<b>Open the official Arbitrum Bridge</b> (bridge.arbitrum.io) with the wallet that made the withdrawal.",
          "<b>Click your profile at the top right → Transactions.</b> Find the withdrawal; a completed countdown has a Claim button.",
          "<b>Press Claim and confirm in your wallet.</b> This is a transaction on Ethereum, so you need ETH on Ethereum for its gas; Arbitrum ETH cannot pay for it.",
          "<b>If the withdrawal is not in the list,</b> search for it by its L2 transaction hash in the bridge transaction history. This happens when the withdrawal came from a smart-contract wallet, or from an address you do not control on Ethereum.",
          "<b>Once claimed,</b> the ETH or tokens appear at the destination address on Ethereum. The withdrawal cannot be cancelled after it starts; there is no faster path on the official bridge."
        ],
        code: {
          lines: [
            "// minimal mental model for troubleshooting",
            "L2 tx hash       -> Arbitrum explorer, immediate success on L2",
            "L1 claim tx      -> Etherscan, appears only after you press Claim",
            "",
            "// if claim countdown finished but Claim is greyed out:",
            "//   check the wallet is on Ethereum mainnet with ETH for gas",
            "// if it says not found in the new bridge UI:",
            "//   look it up by the L2 transaction hash",
            "",
            "// SDK statuses for programmatic monitoring:",
            "// UNCONFIRMED -> CONFIRMED (claimable) -> EXECUTED (claimed)"
          ]
        },
        warn: "No “Arbitrum support” agent needs your seed phrase or will ask you to “sync” a wallet to release a pending withdrawal. The claim is signed by your own wallet on the official bridge; anything else is a phishing site."
      },
      {
        h: "Faster alternatives and their cost",
        ul: [
          "<b>Third-party fast bridges</b> (Hop, Across, Stargate and others) fill the withdrawal from their own liquidity on Ethereum or another chain in minutes, for a fee. They are separate protocols with their own smart contracts and trust assumptions — the Arbitrum docs warn to do your own research before using them.",
          "<b>Chains with fast withdrawals</b> rely on a validator committee's unanimous confirmation instead of the challenge period; that is an added trust assumption, mostly used where a data-availability committee already exists.",
          "<b>A shorter challenge period</b> is configurable by a chain operator, but shrinks the window in which fraud can be caught — it weakens the security model, which is why Arbitrum One keeps a long window.",
          "<b>Withdrawing to another chain</b> through a bridge protocol may be faster or slower depending on that protocol's own security; the official Arbitrum bridge only goes to Ethereum, where it waits out the challenge period."
        ]
      }
    ],
    faq: [
      { q: "Why does Arbitrum make me wait 7 days for a withdrawal?", a: "Arbitrum is an optimistic rollup: its transactions are posted to Ethereum without being proven individually, and anyone has a window to challenge a fraudulent assertion. An Arbitrum One withdrawal must wait for the assertion containing it to pass that challenge period — 45,818 Ethereum blocks, about 6.4 days — plus a little posting and confirmation time, so the bridge shows a 7 to 8 day countdown." },
      { q: "How do I claim my Arbitrum withdrawal after 7 days?", a: "Open bridge.arbitrum.io with the wallet that withdrew, click your profile at the top right → Transactions, find the withdrawal with a finished countdown, and press Claim. Confirm the Ethereum transaction in your wallet; you need ETH on Ethereum to pay its gas. The funds arrive at your Ethereum address." },
      { q: "My withdrawal is not showing in the Arbitrum bridge — where is it?", a: "Search for it by its L2 transaction hash in the bridge transaction history. The bridge can miss withdrawals from smart-contract wallets or from addresses you do not control on Ethereum. The L2 transaction on the Arbitrum explorer is the starting point; the claim is an Ethereum transaction you execute later." },
      { q: "Can I cancel an Arbitrum withdrawal or speed up the official bridge?", a: "No. Arbitrum's documentation says a withdrawal cannot be cancelled after you start it, and the official bridge has no way to skip the challenge period. Only a third-party fast bridge, which pays from its own liquidity under its own trust and fee terms, can deliver faster." },
      { q: "Why is my Arbitrum withdrawal taking longer than 7 days?", a: "The challenge period is 45,818 blocks, about 6.4 days, and then batch posting, assertion creation and confirmation add time; if an assertion is challenged, the wait extends by the resolution and a grace period of about 48 hours. And if the countdown has finished, remember the withdrawal is claimable but not delivered until you press Claim on Ethereum." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How assets move between chains, the lock-and-mint and liquidity models, and where the trust sits." },
      { h: "/qa/crypto-metamask-insufficient-funds-for-gas.html", t: "Insufficient funds for gas * price + value", d: "The claim is an Ethereum transaction: it needs ETH on Ethereum, not the ETH sitting on Arbitrum." },
      { h: "/qa/crypto-binance-withdrawal-network-congestion.html", t: "Binance network congestion and suspended withdrawals", d: "Exchange-side withdrawal pauses and how they differ from a chain's own finality wait." },
      { h: "/qa/crypto-sent-wrong-address-recovery.html", t: "Sent crypto to the wrong address", d: "What is recoverable when a withdrawal goes to the wrong address rather than just taking a week." }
    ]
  },

  /* ------------------------------------------------------------------ 30 */
  {
    slug: "crypto-sent-wrong-address-recovery",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · transfers",
    question: "I sent crypto to the wrong address — can it be recovered?",
    shortQ: "It depends on who controls the address; a chain transaction itself cannot be reversed",
    title: "Sent Crypto to the Wrong Address: What Can Be Recovered | AutoCat",
    desc: "A confirmed transfer cannot be reversed. Recovery depends on the destination: your own wallet on another chain is fixable, an exchange address needs its support, and a contract is usually lost.",
    keywords: "sent crypto to wrong address, sent crypto wrong address recover, crypto sent wrong address refund, sent usdt wrong address, sent bitcoin wrong address can i get it back, address poisoning crypto, sent to contract address recover, binance wrong address recovery",
    lede: "A blockchain transfer is a signed instruction that the network accepts and cannot undo. Sending to the wrong address is therefore not an error the network can fix — it is a payment to whoever controls that address. Whether anything can be recovered depends entirely on which kind of address you sent to, and the first job is to find that out from the transaction itself.",
    short: [
      { b: "The chain cannot reverse a confirmed transfer.", t: "The sender's exchange, the network and the receiving exchange all say the same: recovery means whoever controls the receiving address signs a new transaction to send the funds back." },
      { b: "Your own address on another chain is recoverable.", t: "If you sent to a wallet you own but on a different EVM network, the same key controls that 0x address on the chain you used; add the network and the token contract to see it." },
      { b: "An exchange, a contract or a burn address is up to its owner.", t: "An exchange deposit address is fixed by exchange support; a smart contract can return funds only if it has a function to; a burn address has no key and nothing can come back." }
    ],
    blocks: [
      {
        h: "First, identify where it actually went",
        ol: [
          "<b>Get the transaction ID (TXID / hash)</b> from the sending wallet or exchange's history, and the network the transfer used.",
          "<b>Open the TXID on that network's explorer.</b> Read the destination address, the token contract and whether the transaction succeeded; a transaction that is pending or dropped has not gone anywhere yet.",
          "<b>Check the destination's type:</b> a personal wallet address, an exchange deposit address, a smart contract, a burn address, or an address with no history.",
          "<b>Check the transaction's call data.</b> For a token transfer, the token contract and the recipient are inside the transfer call; a transfer of the wrong token to the right address is a different problem from the right token to the wrong address."
        ],
        code: {
          lines: [
            "// for an ERC-20 transfer, the transaction input shows the token contract and recipient",
            "// tx.to       = token contract (e.g. USDT 0xdAC17F958D2ee523a2206206994597C13D831ec7)",
            "// input starts 0xa9059cbb + 32-byte padded recipient + amount",
            "// eth_getTransactionReceipt(txHash) -> status 0x1 = executed, cannot be undone",
            "",
            "// for a Solana transfer, the transaction lists the token accounts;",
            "// the destination owner is the account whose address you pasted",
            "",
            "// helper: decode a transaction's recipient yourself before calling support"
          ]
        },
        note: "Do not paste your seed phrase or private key into any “recovery” page to identify the address. Everything above is readable from public block explorers with the TXID alone."
      },
      {
        h: "What is recoverable, by the kind of destination",
        table: {
          head: ["Destination", "Can it be recovered?", "How"],
          rows: [
            ["Your own wallet, another EVM chain", "Usually yes", "Switch the wallet to the chain you sent on, add the token contract there, and send; the same key controls the same 0x address"],
            ["Another person's personal wallet", "Only if they agree to return it", "Contact them if you know them; otherwise treat it as gone"],
            ["An exchange's deposit address", "Possible, at the exchange's discretion", "Open a ticket with the receiving exchange, with the TXID, coin, network, amount"],
            ["A smart-contract address", "Rarely", "Only if the contract has a sweep or recover function; contact the project; most do not"],
            ["A DEX router or pool contract", "Almost never", "Uniswap says routers are not designed to hold crypto; funds sent there can be taken by other transactions or are lost"],
            ["A burn address or dead address", "No", "No one holds a private key for it; nothing can be signed to move the funds"],
            ["An address that never existed", "Practically lost", "On EVM a valid 0x address can be used by whoever has its key, but you cannot find them; on Solana a fresh address is only created when funded"]
          ]
        },
        warn: "A confirmed transfer cannot be cancelled by the sender's exchange either. Binance's help pages state they cannot reverse a transfer to an address not owned by them. If someone you sent to is willing to return the funds, that return is a new transaction from them to you."
      },
      {
        h: "Working with the receiving exchange",
        ul: [
          "<b>Contact the receiving exchange, not the sending one.</b> The funds sit at an address the receiving exchange controls; only its team can move them. The sender's exchange only broadcast your transaction.",
          "<b>Give a complete ticket the first time:</b> TXID, the coin and network, the exact amount, the timestamp, the address you used, and the address you meant to use. Say which address you sent to instead.",
          "<b>Ask whether a recovery fee applies and get it in writing.</b> Exchanges that help often charge a flat or percentage recovery fee and require identity verification matching the account.",
          "<b>Use the official support channel in the exchange's app or website.</b> It will not open a chat with you first from Twitter, Telegram or a phone number.",
          "<b>Wait for the review.</b> It can take days; there is no way to make the blockchain part faster because the blockchain part is already finished."
        ],
        note: "If the wrong address is itself an exchange address that belongs to someone else (a stranger who happened to receive it), the exchange will not reveal its customer or move funds at your request. If the address is on a different network from the token, the exchange may be able to recover it for a fee — the same situation as the wrong-network page."
      },
      {
        h: "Address poisoning and the safer habit",
        p: [
          "A common trick is to send a tiny amount from an address that looks almost like the one in your transaction history — the same first and last few characters, often generated from a key the attacker controls. If you copy the “recent recipient” from your history without checking the middle characters, your next payment goes to the attacker. This is address poisoning, and it is why the full address is the only thing worth comparing."
        ],
        ol: [
          "<b>Verify the whole address</b> against the source you first received it from (the exchange's deposit page, the invoice, the person's signed message), not from your wallet's recent activity list.",
          "<b>Use a small test transfer</b> for a new address or a large amount, and confirm receipt before sending the rest.",
          "<b>On EVM addresses, check the EIP-55 checksum</b> — capitalisation encodes a checksum, so a mixed-case address with one wrong character is usually invalid; a Solana address has no checksum, so compare more characters.",
          "<b>Don't trust a new address that appears in your history</b> with a zero-value or dust transaction; ignore incoming dust and delete suspicious contacts."
        ],
        code: {
          lines: [
            "// compare addresses from the ORIGINAL source, not from transaction history",
            "// EVM example (EIP-55 checksum: capital letters matter)",
            "// 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48   USDC contract, checksummed",
            "// a single wrong character changes the checksum capitalisation -> invalid",
            "",
            "// Solana addresses have NO checksum: read the whole string",
            "// EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v  (USDC mint)",
            "// one changed base58 character is still a valid 32-byte address"
          ]
        }
      }
    ],
    faq: [
      { q: "Can I get my crypto back if I sent it to the wrong address?", a: "Only if whoever controls the receiving address sends it back. A confirmed blockchain transaction cannot be reversed by you, the network or either exchange. If the address is your own on another network, you can move it yourself; if it is an exchange's deposit address, contact that exchange's support; a contract or burn address usually means the funds are lost." },
      { q: "I sent USDT to the wrong address on the same network — what now?", a: "Find the TXID and check the destination. If it is another exchange's deposit address, open a ticket there with the TXID; exchanges can sometimes recover wrong-address deposits for a fee. If it is a private wallet, only the owner can return it. If it is a smart contract or burn address, recovery is very unlikely. Never pay a “recovery expert” upfront." },
      { q: "I sent crypto to my own wallet on the wrong network — is that the same as a wrong address?", a: "No, and it is the more recoverable case. The same private key controls the same 0x address on Ethereum, BNB Smart Chain, Polygon, Arbitrum and other EVM chains, so the funds are at your address on the chain you actually used. Switch the wallet to that network, add the token contract, and send them to the right place — the wrong-network page walks through it." },
      { q: "Can an exchange recover funds sent to its address in error?", a: "Sometimes. The exchange controls the wallet, so its support team can move the funds if it chooses to; many charge a recovery fee and require verification. It is not an obligation and the answer can be no. Contact the receiving exchange, not the sending one, and never use a support contact that approached you first." },
      { q: "What is address poisoning?", a: "An attacker sends a tiny transaction from an address that starts and ends with the same characters as an address you use, hoping you will copy it from your wallet's recent history. If you paste the lookalike instead of the real recipient, your payment goes to the attacker. Always compare the full address with the original source and send a small test first." }
    ],
    links: [
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "The recoverable cousin of a wrong-address send: the funds sit at your address on another chain." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "How lookalike addresses get into your transaction history and how to read them." },
      { h: "/guides/solana-scam-patterns-address-poisoning-airdrops.html", t: "Scam patterns: address poisoning and airdrops", d: "The lookalike-address and airdrop traps on Solana and the checks that catch them." },
      { h: "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html", t: "Why an Arbitrum withdrawal takes 7 days", d: "The other kind of “where is my transfer”: not lost, just waiting out a rollup challenge period and a Claim." }
    ]
  }
];
