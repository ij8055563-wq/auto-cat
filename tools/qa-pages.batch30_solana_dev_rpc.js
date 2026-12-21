#!/usr/bin/env node
/* =====================================================================
   Batch 30 (2026-12-21): one hundred crypto answers — Solana
   developer and RPC operations: getSupply/getVoteAccounts/getBlock family,
   subscriptions, transaction building, compute budget, address lookup
   tables, PDAs and Anchor account lifecycle, testing and toolchain errors,
   and Helius/Solscan data APIs.
   Wired into qa-pages.data.js (1100 -> 1200).

   Slugs use the single prefix crypto-soldev-*, disjoint from the main 1100
   live answers and the sibling staged batches. Schema matches
   tools/qa-pages.batch21_crypto_2.js, batch23, batch24 and batch29.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-soldev-token-accounts-by-delegate",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "What is getTokenAccountsByDelegate used for on Solana?",
    "shortQ": "getTokenAccountsByDelegate returns every token account where a given address is an approved delegate, together with the delegated amount. Wallets use getTokenAccountsByOwner for balances they control; this method answers the opposite question — which accounts a delegate is allowed to move tokens from.",
    "title": "Solana getTokenAccountsByDelegate: Delegated Token Accounts | AutoCat",
    "desc": "getTokenAccountsByDelegate lists token accounts where an address is an approved SPL Token or Token-2022 delegate, with the mint, owner and delegated amount.",
    "keywords": "getTokenAccountsByDelegate, solana delegate token account, spl token approve delegate, token-2022 delegate rpc, solana rpc token accounts",
    "lede": "An SPL token account can name a delegate with an allowance, and that delegate can transfer or burn up to the approved amount. getTokenAccountsByDelegate takes the delegate's public key and returns the accounts it has been approved on. It is the query a wallet or a security scanner runs to find every token account an address can spend from without owning, and it pairs naturally with getTokenAccountsByOwner.",
    "short": [
      {
        "b": "It filters by delegate, not owner.",
        "t": "The first parameter is the delegate address, and each returned account includes its owner, mint and delegatedAmount."
      },
      {
        "b": "A filter is required.",
        "t": "Pass either a mint address or a token program ID such as the SPL Token program, not both."
      },
      {
        "b": "Use it to audit approvals.",
        "t": "A delegate can move tokens up to its allowance, so listing every account a delegate controls is a first step in reviewing or revoking approvals."
      }
    ],
    "blocks": [
      {
        "h": "What the method returns",
        "p": [
          "The request takes the delegate's public key, a filter object, and an optional config with commitment and encoding. The filter must contain either <code>mint</code> (to look at one token) or <code>programId</code> (to look at one token program). The response mirrors getTokenAccountsByOwner: a context slot and a list of accounts, each with its pubkey and account data.",
          "With <code>encoding: \"jsonParsed\"</code> the RPC decodes the SPL Token account for you. The parsed info shows <code>owner</code>, <code>mint</code>, <code>state</code>, <code>tokenAmount</code> and a <code>delegate</code> object containing the delegate's address and <code>delegatedAmount</code>. An account appears in the result only when its delegate field matches the address you asked about."
        ],
        "code": {
          "lines": [
            "const res = await connection.getParsedTokenAccountsByDelegate(",
            "  delegatePubkey,",
            "  { programId: TOKEN_PROGRAM_ID }",
            ");",
            "for (const { pubkey, account } of res.value) {",
            "  const info = account.data.parsed.info;",
            "  console.log(pubkey.toBase58(), info.mint, info.owner, info.delegatedAmount);",
            "}"
          ]
        }
      },
      {
        "h": "Delegate allowance vs ownership",
        "p": [
          "The account's <code>owner</code> is the wallet that holds the tokens; the <code>delegate</code> is a separate address granted an allowance by an Approve instruction. The delegate can transfer up to <code>delegatedAmount</code> and cannot change the owner or close the account. A delegate allowance of zero simply removes the delegate from the account."
        ],
        "table": {
          "head": [
            "Field",
            "Who it names",
            "What it can do"
          ],
          "rows": [
            [
              "owner",
              "The wallet that owns the token account",
              "Transfer, approve, freeze (if issuer), close"
            ],
            [
              "delegate",
              "An address approved with an allowance",
              "Transfer or burn up to delegatedAmount"
            ],
            [
              "closeAuthority",
              "Address allowed to close the account",
              "Close and reclaim rent only"
            ]
          ]
        }
      },
      {
        "h": "Why a wallet or scanner calls it",
        "p": [
          "Token approvals on Solana are less visible than on EVM chains because each approval lives inside a token account rather than in a separate approval mapping. A wallet that wants to show \"connected apps and approvals\" or a scanner checking a drained wallet will call getTokenAccountsByDelegate for every delegate it knows about, or call getTokenAccountsByOwner and read the delegate field from each account. The owner-side query is usually cheaper because it returns all accounts in two calls, one per token program."
        ],
        "ul": [
          "<b>Revoking.</b> Build an Approve instruction with amount 0 for the affected token account to clear the delegate.",
          "<b>Token-2022.</b> Query the Token-2022 program ID separately; an account owned by one program never appears under the other.",
          "<b>RPC limits.</b> The call is tied to the delegate index, so very busy addresses may return many accounts; use the mint filter to narrow it."
        ]
      },
      {
        "h": "Common mistakes",
        "p": [
          "Sending neither <code>mint</code> nor <code>programId</code> returns an invalid params error. Passing both is also rejected. If you pass a wallet address expecting your own balances, you will get an empty list — that address is an owner, not a delegate. Use getTokenAccountsByOwner for that, and remember to run the same query against the Token-2022 program ID as well as the classic SPL Token program."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does getTokenAccountsByDelegate include accounts with a zero allowance?",
        "a": "No. Once an account's delegated amount is reduced to zero, the delegate is cleared and the account no longer matches the delegate filter."
      },
      {
        "q": "Can one address be a delegate on many token accounts?",
        "a": "Yes. A single delegate can be approved on any number of accounts, across many mints, so the method can return a long list for a popular program or bot."
      },
      {
        "q": "Is there a limit on how many accounts it returns?",
        "a": "The RPC returns every matching account in one response, so the practical limit is the response size and the provider's payload cap rather than a fixed row count."
      },
      {
        "q": "How do I find approvals for a wallet whose accounts I own?",
        "a": "Call getTokenAccountsByOwner with jsonParsed encoding and inspect the delegate field of each token account, then revoke the ones you did not intend to grant."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-approve-delegate-revoke.html",
        "t": "Approve or revoke an SPL token delegate",
        "d": "The Approve instruction behind every delegate allowance, and how revoking works."
      },
      {
        "h": "/qa/solana-two-calls-token-accounts-both-programs.html",
        "t": "Why listing token accounts takes two calls",
        "d": "The SPL Token program and Token-2022 keep separate account sets."
      },
      {
        "h": "/errors/token-error-0x4-owner-mismatch.html",
        "t": "Token error 0x4 owner mismatch",
        "d": "What happens when a delegate or signer is not the expected authority."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getsupply-noncirculating-accounts",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "What do total, circulating and nonCirculating in Solana getSupply mean?",
    "shortQ": "getSupply reports the total SOL supply in lamports, splits it into circulating and nonCirculating, and lists the accounts counted as non-circulating. Circulating plus nonCirculating equals total; the split is a view the RPC node computes from a maintained list of foundation and unlock accounts.",
    "title": "Solana getSupply: Total, Circulating and Non-Circulating | AutoCat",
    "desc": "Solana getSupply returns total, circulating and nonCirculating SOL plus the non-circulating account list. Here is what each field counts and how to read it.",
    "keywords": "solana getSupply, circulating supply solana, nonCirculatingAccounts, solana total supply lamports, solana rpc supply",
    "lede": "Solana has no separate supply contract; the RPC's getSupply method adds up all lamports on the cluster. It returns three numbers and a list: <code>total</code>, <code>circulating</code>, <code>nonCirculating</code>, and <code>nonCirculatingAccounts</code>. The first is simply the sum of lamports in every account, while the other two depend on an account list that validators maintain for locked or foundation-held tokens.",
    "short": [
      {
        "b": "Total is every lamport on chain.",
        "t": "total equals the sum of all account balances, including rent-exempt deposits and non-circulating accounts."
      },
      {
        "b": "The split is a policy view.",
        "t": "nonCirculating counts accounts on a validator-maintained list such as lockups and foundation accounts; the list comes back in nonCirculatingAccounts."
      },
      {
        "b": "Values are lamports.",
        "t": "Divide by 1,000,000,000 for SOL; all three fields are u64 integer strings in JSON."
      }
    ],
    "blocks": [
      {
        "h": "The four fields of the response",
        "p": [
          "The response value has <code>total</code>, <code>circulating</code>, <code>nonCirculating</code> and <code>nonCirculatingAccounts</code>. The first three are 64-bit lamport counts serialized as JSON numbers or strings depending on your client. The account list contains the public keys of every account the node treats as non-circulating at that slot, and the RPC computes the two subtotals from that list."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning",
            "How it is derived"
          ],
          "rows": [
            [
              "total",
              "All lamports on the cluster",
              "Sum of every account balance"
            ],
            [
              "circulating",
              "Lamports outside the non-circulating set",
              "total minus nonCirculating"
            ],
            [
              "nonCirculating",
              "Lamports in listed lockup or foundation accounts",
              "Sum of balances of nonCirculatingAccounts"
            ],
            [
              "nonCirculatingAccounts",
              "Addresses counted as non-circulating",
              "Maintained list returned by the node"
            ]
          ]
        }
      },
      {
        "h": "How to call it",
        "p": [
          "Pass only an optional config with a commitment level. There is no filter parameter; the node returns the whole supply for the cluster it serves. The context slot tells you which bank the numbers came from, so compare supplies at the same commitment."
        ],
        "code": {
          "lines": [
            "const supply = await connection.getSupply({ commitment: \"finalized\" });",
            "const v = supply.value;",
            "console.log(\"total SOL\", Number(v.total) / 1e9);",
            "console.log(\"circulating SOL\", Number(v.circulating) / 1e9);",
            "console.log(\"non-circulating accounts\", v.nonCirculatingAccounts.length);"
          ]
        }
      },
      {
        "h": "What the numbers do not tell you",
        "p": [
          "The split is not a consensus rule. A validator starts from a configured list and updates it from observed transactions and known foundation accounts, so two RPC providers can report slightly different circulating figures. The list is also not a complete map of vesting: tokens in personal wallets, exchange balances or newly created accounts are all part of circulating supply, whether or not their owners consider them locked."
        ],
        "ul": [
          "<b>Not token supply.</b> For an SPL token use getTokenSupply with the mint address; getSupply is SOL only.",
          "<b>Not market cap.</b> Multiply circulating by a price you choose; the RPC does not know prices.",
          "<b>Rent deposits are inside total.</b> Lamports locked as rent-exempt reserves are still part of total supply."
        ]
      },
      {
        "h": "Related supply questions",
        "p": [
          "If you need token supply by owner, the token program answers through getTokenSupply and getTokenAccountBalance. If you are checking inflation or staking, combine getSupply with getInflationRate and getEpochInfo to see how supply has grown over an epoch. Note also that <code>total</code> rises as inflation rewards are credited at epoch boundaries, so a figure sampled just before and just after an epoch can differ."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does circulating supply differ between RPC providers?",
        "a": "The non-circulating account list is maintained per validator from configuration and observed accounts, so providers can disagree slightly on which addresses count."
      },
      {
        "q": "Is getSupply the same as an SPL token's total supply?",
        "a": "No. getSupply reports the native SOL supply on the cluster; for a token mint call getTokenSupply with the mint address."
      },
      {
        "q": "Are lamports held in rent-exempt reserves part of circulating supply?",
        "a": "Yes, unless the account itself is on the non-circulating list, rent deposits sit inside the circulating balance of their owning account."
      },
      {
        "q": "What unit are the returned values in?",
        "a": "Lamports. One SOL is 1,000,000,000 lamports, and the JSON-RPC returns u64 values that may arrive as numbers or strings in different SDKs."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getbalance-mint-lamports-not-supply.html",
        "t": "getBalance on a mint returns lamports",
        "d": "Why reading a mint with getBalance gives its lamport balance, not its token supply."
      },
      {
        "h": "/qa/solana-mint-account-82-byte-layout.html",
        "t": "Where supply lives in a mint account",
        "d": "The 82-byte SPL mint layout and the offset of its supply field."
      },
      {
        "h": "/qa/crypto-soldev-getinflationreward-epoch-staker.html",
        "t": "Staking rewards for an epoch",
        "d": "How inflation adds lamports to stake accounts at epoch boundaries."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getvoteaccounts-delinquent-current",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Validators",
    "question": "How do I read current and delinquent validators from getVoteAccounts?",
    "shortQ": "getVoteAccounts returns two arrays, current and delinquent, each holding vote accounts with their node identity, activated stake, commission, last vote and epoch credits. A validator moves to delinquent when its vote account stops voting within the expected window, and that is the list to check before delegating or debugging a node.",
    "title": "Solana getVoteAccounts: Current vs Delinquent Validators | AutoCat",
    "desc": "getVoteAccounts separates Solana validators into current and delinquent lists and reports stake, commission, lastVote and epoch credits for each vote account.",
    "keywords": "solana getVoteAccounts, delinquent validators solana, vote account stake, epochCredits, validator commission rpc, solana vote pubkey",
    "lede": "Stake delegated to a validator follows its vote account, so the vote account is the record that matters most to a delegator. getVoteAccounts returns every vote account on the cluster in two buckets: <code>current</code>, for validators that are actively voting, and <code>delinquent</code>, for those that have not voted recently enough. Each entry carries the stake, commission, last vote slot and epoch credits you need to judge a validator.",
    "short": [
      {
        "b": "Two arrays, one call.",
        "t": "current lists voting validators and delinquent lists those that stalled; both use the same entry shape."
      },
      {
        "b": "voted stake is what counts.",
        "t": "activatedStake shows the lamports delegated to that vote account; commission is the percentage the validator keeps from rewards."
      },
      {
        "b": "Check lastVote and epochCredits.",
        "t": "A stale lastVote or a flat credits curve is how you spot a validator that has fallen behind."
      }
    ],
    "blocks": [
      {
        "h": "Fields in each vote account entry",
        "p": [
          "Each entry describes one vote account. <code>votePubkey</code> is the vote account address you delegate to, while <code>nodePubkey</code> is the validator's identity key. Stake shown is <code>activatedStake</code> in lamports; <code>commission</code> is a percentage from 0 to 100. <code>lastVote</code> is the most recent slot the validator voted on, and <code>epochCredits</code> is a list of [epoch, credits, previous credits] triples."
        ],
        "table": {
          "head": [
            "Field",
            "What it tells you"
          ],
          "rows": [
            [
              "votePubkey",
              "The vote account address delegators point their stake at"
            ],
            [
              "nodePubkey",
              "The validator identity key (the node's hot key)"
            ],
            [
              "activatedStake",
              "Active stake delegated to this vote account, in lamports"
            ],
            [
              "commission",
              "Percentage of rewards the validator keeps, 0 to 100"
            ],
            [
              "lastVote",
              "Slot of the most recent vote, useful for spotting stale validators"
            ],
            [
              "epochCredits",
              "Vote credits accumulated per epoch"
            ],
            [
              "epochVoteAccount",
              "Whether the vote account is eligible to vote this epoch"
            ],
            [
              "rootSlot",
              "Last rooted slot reported by the vote account"
            ]
          ]
        }
      },
      {
        "h": "Calling the method with filters",
        "p": [
          "The optional config accepts <code>votePubkey</code> (one or more vote account addresses) and <code>keepUnstakedDelinquents</code>, which keeps delinquent accounts that no longer have stake in the delinquent list. Without filters, the response can be a few megabytes on mainnet because it covers around a thousand validators."
        ],
        "code": {
          "lines": [
            "const { current, delinquent } = await connection.getVoteAccounts();",
            "const top = current.sort((a, b) => Number(b.activatedStake) - Number(a.activatedStake)).slice(0, 10);",
            "for (const v of top) {",
            "  console.log(v.votePubkey, Number(v.activatedStake) / 1e9, \"SOL\", v.commission + \"%\");",
            "}",
            "console.log(\"delinquent:\", delinquent.length);"
          ]
        }
      },
      {
        "h": "Why a validator turns delinquent",
        "p": [
          "A vote account becomes delinquent when it stops submitting valid votes for longer than the cluster tolerates. Common causes are a crashed or overloaded node, a missed snapshot, a broken gossip connection, clock drift, or an identity key replaced without moving the vote account. While a validator is delinquent it earns little or no staking reward, and delegators' stake remains delegated to the same vote account until they move it."
        ],
        "ul": [
          "<b>No slashing.</b> Solana does not slash delegated stake for downtime, so a delinquent validator costs rewards, not principal.",
          "<b>Rewards resume.</b> Once the validator votes again it returns to the current list and accrues credits.",
          "<b>Delegation stays.</b> Stake does not automatically move; you must deactivate and redelegate to leave."
        ]
      },
      {
        "h": "How delegators use the two lists",
        "p": [
          "For choosing a validator, filter the current list by activated stake, commission and recent credits, then look at uptime history rather than a single snapshot. Before unstaking in a hurry, check whether your validator simply dropped into the delinquent list because of a short outage. For node operators, the quickest health check is whether your votePubkey appears in current with a recent lastVote; a jump to delinquent usually means the vote transaction is failing, for example because the vote account ran low on lamports or the identity key no longer matches."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between nodePubkey and votePubkey?",
        "a": "nodePubkey is the validator's identity key used to sign votes and run the node, while votePubkey is the separate vote account that holds delegated stake and records votes."
      },
      {
        "q": "Does a delinquent validator lose my delegated SOL?",
        "a": "No. Solana does not slash stake for downtime. A delinquent validator misses rewards while it is offline, and your stake stays delegated until you move it."
      },
      {
        "q": "How recent is lastVote expected to be?",
        "a": "A healthy validator votes nearly every slot within the current epoch, so a lastVote many slots behind the current slot is a strong sign the node is not voting."
      },
      {
        "q": "Why does the response include validators with no stake?",
        "a": "By default the delinquent list keeps some unlocked accounts depending on keepUnstakedDelinquents and your filters; pass votePubkey filters when you only need specific accounts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "How to choose a Solana validator",
        "d": "The stake, commission and uptime checks that matter when delegating."
      },
      {
        "h": "/qa/solana-validator-vote-account-closed-stake.html",
        "t": "What happens when a vote account closes",
        "d": "Why delegated stake gets deactivated when the validator shuts down its vote account."
      },
      {
        "h": "/qa/crypto-soldefi-vote-credits-epoch-explained.html",
        "t": "Vote credits and epoch credits",
        "d": "How the credits in getVoteAccounts translate into validator reward weight."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getclusternodes-sockets-fields",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Network",
    "question": "What do the gossip, tpu and rpc sockets in getClusterNodes mean?",
    "shortQ": "getClusterNodes lists the cluster's validators with the network socket each one advertises: gossip for peer discovery, tpu (and tpuQuic) for receiving transactions, rpc for JSON-RPC, and pubsub for WebSocket subscriptions. Reading those fields shows how a transaction reaches a validator and which entry points a client can use.",
    "title": "Solana getClusterNodes: Gossip, TPU and RPC Sockets | AutoCat",
    "desc": "getClusterNodes explains the sockets a Solana validator advertises: gossip for discovery, TPU for transactions, RPC for reads and pubsub for WebSocket subscriptions.",
    "keywords": "solana getClusterNodes, gossip port 8001, tpu port 8003, tpuQuic, rpc port 8899, pubsub 8900, validator contact info",
    "lede": "A Solana validator is not one service but several endpoints running on the same server. The cluster's peer-to-peer layer discovers validators over gossip, clients submit transactions to the TPU (transaction processing unit), and read traffic goes to JSON-RPC or pubsub. getClusterNodes returns every node's identity and its advertised <code>gossip</code>, <code>tpu</code>, <code>tpuQuic</code>, <code>rpc</code> and <code>pubsub</code> addresses, plus version and feature information.",
    "short": [
      {
        "b": "Each socket has one job.",
        "t": "gossip spreads peer and epoch info, TPU accepts transactions, RPC answers reads, and pubsub pushes subscriptions."
      },
      {
        "b": "Not every node exposes all ports.",
        "t": "Validators often keep rpc and pubsub private, so those fields may be null."
      },
      {
        "b": "Socket addresses are strings.",
        "t": "Addresses come back as host:port strings, for example 203.0.113.5:8001, with an empty string or null when absent."
      }
    ],
    "blocks": [
      {
        "h": "The socket fields and what they carry",
        "p": [
          "Each row identifies a validator by <code>pubkey</code> and reports the endpoints it announced in gossip. The gossip port is how the node hears about peers, the current epoch schedule and other validators' contact info. The TPU handles raw transaction packets, with QUIC as the newer transport alongside the classic UDP TPU port."
        ],
        "table": {
          "head": [
            "Field",
            "Purpose",
            "Typical mainnet convention"
          ],
          "rows": [
            [
              "gossip",
              "Peer discovery and cluster metadata (CRDS)",
              "8001"
            ],
            [
              "tpu",
              "Transaction ingest over UDP",
              "8003"
            ],
            [
              "tpuQuic",
              "Transaction ingest over QUIC (stream) and QUIC forwarding",
              "8009"
            ],
            [
              "rpc",
              "JSON-RPC for reads and sendTransaction",
              "8899"
            ],
            [
              "pubsub",
              "WebSocket subscriptions",
              "8900"
            ],
            [
              "version",
              "Validator client version string",
              "agave / jito-solana version"
            ],
            [
              "featureSet",
              "Feature set ID reported by the node",
              "Hex feature set identifier"
            ],
            [
              "shredVersion",
              "Shred version used to tag network packets",
              "Changed on major upgrades"
            ]
          ]
        }
      },
      {
        "h": "Example response",
        "p": [
          "The method takes no parameters and returns a list. Filling in addresses is not guaranteed: a validator behind a firewall may report only gossip and TPU, leaving <code>rpc</code> or <code>pubsub</code> null. Treat a missing address as private, not as a broken peer."
        ],
        "code": {
          "lines": [
            "[",
            "  {",
            "    \"pubkey\": \"ValidatorIdentityPubkey1111111111111111111111\",",
            "    \"gossip\": \"203.0.113.5:8001\",",
            "    \"tpu\": \"203.0.113.5:8003\",",
            "    \"tpuQuic\": \"203.0.113.5:8009\",",
            "    \"rpc\": null,",
            "    \"pubsub\": null,",
            "    \"version\": \"2.x.x\",",
            "    \"featureSet\": 1234567890,",
            "    \"shredVersion\": 5000",
            "  }",
            "]"
          ]
        }
      },
      {
        "h": "How transactions actually reach the cluster",
        "p": [
          "A client does not broadcast to all validators. It fetches a recent blockhash, signs a transaction, and sends it to an RPC's sendTransaction or directly to a leader's TPU. The RPC node forwards the packet to the current leader over TPU; if the transaction arrives before the leader's slot it has a chance to land in that block. That is why staked validators with leader slots, not the RPC provider, decide whether a transaction gets included."
        ],
        "ul": [
          "<b>WebSocket clients</b> connect to the pubsub socket, not the RPC port.",
          "<b>Stake-weighted gossip</b> keeps contact info fresh; a node that stops gossip eventually stops being routed leader slots.",
          "<b>Shred and feature values</b> let operators verify that peers are on a compatible software version after an upgrade."
        ]
      },
      {
        "h": "What you can learn from the list",
        "p": [
          "Operators use getClusterNodes to confirm their own node is visible to peers and to check whether its TPU ports are exposed. Researchers count reachable RPC endpoints, though most production nodes keep RPC private. If you are debugging why transactions take a while to land, compare the current slot's leader from getSlotLeaders with the list, and prefer sending to an RPC close to that leader. A node listed in gossip but missing from getVoteAccounts's current list is a validator that is not voting."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why are rpc and pubsub null for most validators?",
        "a": "Operators commonly leave the JSON-RPC and WebSocket ports closed or bound to localhost and expose only gossip and TPU, so the gossip contact info reports null for those fields."
      },
      {
        "q": "What is tpuQuic used for?",
        "a": "It is the QUIC-based transaction ingest endpoint introduced to replace the UDP TPU path, handling streams of transaction packets with congestion control."
      },
      {
        "q": "Does getClusterNodes show only validators?",
        "a": "It shows the peers known through gossip, which are mostly validators but can also include other node types that participate in gossip."
      },
      {
        "q": "How do I tell which validator is the leader right now?",
        "a": "Call getSlotLeaders with the current slot and a small limit; it returns the node identities scheduled to produce the next slots."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "getSlot vs getBlockHeight",
        "d": "How slot numbers relate to the blocks validators produce."
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "Node is behind or stale slot",
        "d": "What a lagging RPC says about the node's health."
      },
      {
        "h": "/errors/node-is-behind.html",
        "t": "Node is behind",
        "d": "The RPC error returned when a node cannot serve fresh state."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getepochschedule-warmup-slots",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Epochs",
    "question": "How do Solana epoch warmup slots work in getEpochSchedule?",
    "shortQ": "getEpochSchedule returns slotsPerEpoch (432,000), leaderScheduleSlotOffset, and the warmup settings. Warmup describes the cluster's startup phase when epochs doubled from small lengths up to 432,000 slots; on mainnet warmup is over, so firstNormalEpoch and firstNormalSlot are historical markers.",
    "title": "Solana getEpochSchedule: Warmup and Slots Per Epoch | AutoCat",
    "desc": "Solana getEpochSchedule returns slotsPerEpoch, leaderScheduleSlotOffset, the warmup flag, firstNormalEpoch and firstNormalSlot, and explains how epochs are numbered.",
    "keywords": "solana getEpochSchedule, solana epoch warmup, slotsPerEpoch 432000, firstNormalEpoch, leaderScheduleSlotOffset, solana epoch schedule",
    "lede": "Epochs are the clock that drives staking rewards, leader schedules and vote credits on Solana. getEpochSchedule returns the parameters of that clock: how many slots are in an epoch, how far ahead the leader schedule is published, and the leftover warmup fields from the network's early days. The numbers do not change at runtime, so calling it once and caching the result is enough.",
    "short": [
      {
        "b": "432,000 slots per epoch.",
        "t": "Mainnet epochs last 432,000 slots, roughly two days at 400 ms per slot; slotsPerEpoch reports that figure."
      },
      {
        "b": "Leader schedule runs ahead.",
        "t": "leaderScheduleSlotOffset is 432,000, meaning each epoch's leader schedule becomes available one epoch earlier."
      },
      {
        "b": "Warmup is historical.",
        "t": "Mainnet started with warmup=true, doubling epoch lengths from tiny values until they reached 432,000 slots; today warmup is false."
      }
    ],
    "blocks": [
      {
        "h": "Fields of getEpochSchedule",
        "p": [
          "The method takes no parameters and returns a small JSON object. <code>slotsPerEpoch</code> is the length of a normal epoch, <code>leaderScheduleSlotOffset</code> is how many slots before an epoch its leader schedule is known, and <code>warmup</code> says whether early epochs use a doubling schedule. <code>firstNormalEpoch</code> and <code>firstNormalSlot</code> mark the first epoch and slot at full length."
        ],
        "code": {
          "lines": [
            "const schedule = await connection.getEpochSchedule();",
            "console.log(schedule.slotsPerEpoch);          // 432000",
            "console.log(schedule.leaderScheduleSlotOffset); // 432000",
            "console.log(schedule.warmup);                 // false on mainnet",
            "console.log(schedule.firstNormalEpoch, schedule.firstNormalSlot);"
          ]
        }
      },
      {
        "h": "How warmup worked",
        "p": [
          "Warmup was a bootstrapping feature for a young cluster. The first epochs were short, growing by doubling until they hit 432,000 slots. Short early epochs let stakers rotate quickly and kept leader schedules manageable while the network was small. Positions in the warmup schedule follow the same doubling rule, which is why old devnet and test chains can show very different epoch numbers from mainnet."
        ],
        "table": {
          "head": [
            "Field",
            "Mainnet value",
            "What it decides"
          ],
          "rows": [
            [
              "slotsPerEpoch",
              "432,000",
              "When rewards and vote credits reset per epoch"
            ],
            [
              "leaderScheduleSlotOffset",
              "432,000",
              "How far ahead leaders for an epoch are known"
            ],
            [
              "warmup",
              "false",
              "Whether the early doubling schedule is still active"
            ],
            [
              "firstNormalEpoch",
              "0 on mainnet",
              "First epoch at full length"
            ],
            [
              "firstNormalSlot",
              "0 on mainnet",
              "First slot at full length"
            ]
          ]
        }
      },
      {
        "h": "Working with slots, epochs and timestamps",
        "p": [
          "getEpochInfo combines the schedule with the current position: epoch, slotIndex, slotsInEpoch, absoluteSlot and blockHeight. To convert a timestamp to a slot or an epoch, remember that block time is not exact — slots can be skipped and block timestamps come from the leader — so treat any slot-to-time estimate as approximate. To convert an epoch to its first slot, multiply the epoch number by slotsPerEpoch and add firstNormalSlot when warmup is false."
        ],
        "ul": [
          "<b>Rewards</b> are paid at the start of the epoch after <code>slotsInEpoch</code> reaches its end.",
          "<b>Stake activation</b> is measured in epochs, not clock hours.",
          "<b>Leader schedule</b> for epoch N is available during epoch N-1 when the offset equals the epoch length."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long is one Solana epoch in time?",
        "a": "About two days: 432,000 slots at roughly 400 milliseconds per slot, though stalled slots can make it slightly longer."
      },
      {
        "q": "Why is firstNormalEpoch zero on mainnet?",
        "a": "Mainnet began after the warmup design was settled, so its first epoch was already at the full 432,000-slot length and the first normal epoch is epoch zero."
      },
      {
        "q": "Does the epoch schedule change when validators upgrade?",
        "a": "No. slotsPerEpoch and the leader schedule offset are consensus parameters; client upgrades do not alter them through a scheduled hard fork."
      },
      {
        "q": "What is the difference between epoch and slotIndex?",
        "a": "getEpochInfo reports both: epoch is the integer counter, and slotIndex is how far into that epoch the current slot sits, from zero to slotsInEpoch."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-epochinfo-slotindex-432000.html",
        "t": "Reading slotIndex from getEpochInfo",
        "d": "How to compute where you are inside the current 432,000-slot epoch."
      },
      {
        "h": "/qa/solana-getleaderschedule-432000-assignments.html",
        "t": "The 432,000-entry leader schedule",
        "d": "Why getLeaderSchedule returns one leader assignment per slot in the epoch."
      },
      {
        "h": "/qa/solana-staking-apy-rewards-payout.html",
        "t": "When Solana staking rewards pay out",
        "d": "How the epoch boundary triggers reward credits."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getinflationrate-initial-annual",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Inflation",
    "question": "How do I read Solana's current inflation rate from RPC?",
    "shortQ": "Call getInflationRate to get the cluster's annual inflation rate for an epoch, split into total, validator and foundation shares. The values are fractions of current supply per year; multiply by total supply to estimate how many SOL are created in that epoch.",
    "title": "Solana getInflationRate: Current Annual Inflation | AutoCat",
    "desc": "Solana getInflationRate returns the epoch's annual inflation rate and its validator and foundation shares. Here is how to read it and turn it into SOL per epoch.",
    "keywords": "solana getInflationRate, solana inflation rate, solana annual inflation, solana foundation inflation share, solana staking yield",
    "lede": "Solana's inflation is set by a schedule, not by miners or a vote each epoch. The network started at an annual rate near 8% and reduces it by 15% per year until it reaches the long-term rate of 1.5%. <code>getInflationRate</code> reports the rate that applies to the current epoch, along with the validator and foundation portions, so you can convert it into the SOL created per epoch and compare it with staking yield.",
    "short": [
      {
        "b": "It is a yearly fraction.",
        "t": "total is the annual inflation rate as a decimal fraction, for example 0.015 means 1.5% per year."
      },
      {
        "b": "Two shares split it.",
        "t": "validator is the share that goes to stakers and validators, and foundation is the share paid to the Solana Foundation."
      },
      {
        "b": "Read it per epoch.",
        "t": "The response includes the epoch number so you know which epoch the rate applies to."
      }
    ],
    "blocks": [
      {
        "h": "The four fields",
        "p": [
          "The RPC returns a single object. Rates are fractions of the total supply per year, not percentages, so multiply by 100 to display them. Because the schedule only steps down once per year, the values stay constant for many epochs before changing."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "total",
              "Annual inflation rate as a fraction of total supply"
            ],
            [
              "validator",
              "Portion routed to validators and delegators"
            ],
            [
              "foundation",
              "Portion routed to the Solana Foundation"
            ],
            [
              "epoch",
              "The epoch for which these rates apply"
            ]
          ]
        },
        "code": {
          "lines": [
            "const info = await connection.getInflationRate();",
            "console.log(info.epoch, info.total * 100 + \"% per year\");",
            "console.log(\"validator share\", info.validator * 100, \"foundation\", info.foundation * 100);",
            "// SOL created per epoch (approximate)",
            "const supply = await connection.getSupply();",
            "const perEpoch = Number(supply.value.total) / 1e9 * info.total / (365 / 2);"
          ]
        }
      },
      {
        "h": "From rate to SOL per epoch",
        "p": [
          "The inflation rate is annual, so an epoch of about two days receives roughly 2/365 of the annual amount. Multiply total supply in SOL by the annual rate, then scale by the epoch length in years. The actual amount credited to stake accounts also depends on how much stake is active and how many votes each validator earns, so use this figure for supply estimates rather than as a promise of your staking yield."
        ]
      },
      {
        "h": "Related inflation RPC methods",
        "p": [
          "Three methods describe inflation: getInflationRate returns the current epoch's rates, getInflationGovernor returns the schedule parameters such as initial rate, terminal rate, taper and foundation share, and getInflationReward returns the actual lamports credited to specific stake addresses for a given epoch. Use the governor when you want to model future years, and the reward call when you want real numbers."
        ],
        "ul": [
          "<b>getInflationGovernor</b> shows the long-term terminal rate and the yearly taper that move inflation down.",
          "<b>getInflationReward</b> answers, for a given stake account, how much was credited in an epoch.",
          "<b>getSupply</b> gives the total supply you multiply the rate by."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Solana's long-term inflation rate?",
        "a": "The schedule tapers yearly from its initial rate down to a terminal rate of 1.5% per year, after which it stays constant."
      },
      {
        "q": "Is the foundation share included in staking APY?",
        "a": "No. The validator share is what is distributed to validators and stakers; the foundation share supports the foundation's work and does not accrue to delegators."
      },
      {
        "q": "Does the rate change every epoch?",
        "a": "No. The schedule steps down once per year when the annual boundary passes, so the same rate applies across many consecutive epochs."
      },
      {
        "q": "Why does getInflationRate not tell me my exact reward?",
        "a": "Your reward depends on your stake's share of the active stake that earned vote credits in that epoch, so read the actual amount with getInflationReward."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-staking-apy-rewards-payout.html",
        "t": "Solana staking APY and payouts",
        "d": "How inflation and vote credits translate into the APY you see."
      },
      {
        "h": "/qa/crypto-soldev-getsupply-noncirculating-accounts.html",
        "t": "Reading total supply with getSupply",
        "d": "The supply figure you multiply by the inflation rate."
      },
      {
        "h": "/qa/crypto-soldefi-stake-account-epoch-rewards-claim.html",
        "t": "Do staking rewards need claiming?",
        "d": "Where the inflation rewards land on a delegated stake account."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getinflationreward-epoch-staker",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Staking",
    "question": "How do I check a stake account's reward for an epoch?",
    "shortQ": "Call getInflationReward with one or more stake account addresses and an epoch number. It returns the reward amount in lamports, the effective slot, the post-reward balance and the validator commission for each address, and returns null for accounts that were not delegated or earned nothing in that epoch.",
    "title": "Solana getInflationReward: Epoch Staking Rewards | AutoCat",
    "desc": "getInflationReward returns the staking reward a stake account earned in an epoch: amount in lamports, effectiveSlot, postBalance and commission.",
    "keywords": "solana getInflationReward, stake account reward epoch, solana staking reward amount, effectiveSlot, postBalance, stake account commission",
    "lede": "Staking rewards on Solana are credited automatically at the first slot of each epoch; there is no claim transaction. To see how much a given stake account earned, <code>getInflationReward</code> takes a list of stake addresses and an epoch and returns the credit for each. The response also shows the slot the reward was applied at and the balance right after it, which is handy for reconciliations and for checking a validator's history.",
    "short": [
      {
        "b": "Automatic credits, no claim.",
        "t": "Rewards are added to the stake account's lamports at the epoch boundary without any transaction from you."
      },
      {
        "b": "Ask by address and epoch.",
        "t": "Pass stake account addresses and an epoch; entries can be null when an account was inactive or earned nothing."
      },
      {
        "b": "Amounts are lamports.",
        "t": "Each entry includes amount, effectiveSlot, postBalance and the commission the validator took."
      }
    ],
    "blocks": [
      {
        "h": "Fields returned per stake account",
        "p": [
          "The response is an array aligned with the input addresses: index 0 belongs to the first address, and so on. A <code>null</code> entry means the account did not earn a reward in that epoch — for example it was not delegated to a vote account, was activating, or its validator was delinquent."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "epoch",
              "The epoch the reward is for"
            ],
            [
              "effectiveSlot",
              "First slot of the epoch when the reward was applied"
            ],
            [
              "amount",
              "Reward credited, in lamports"
            ],
            [
              "postBalance",
              "Stake account balance right after the credit"
            ],
            [
              "commission",
              "Validator commission percentage applied to the reward"
            ]
          ]
        },
        "code": {
          "lines": [
            "const rewards = await connection.getInflationReward([stakeAccountPubkey], someEpoch);",
            "const r = rewards[0];",
            "if (r) {",
            "  console.log(Number(r.amount) / 1e9, \"SOL\", \"at slot\", r.effectiveSlot, \"commission\", r.commission);",
            "} else {",
            "  console.log(\"no reward for that epoch\");",
            "}"
          ]
        }
      },
      {
        "h": "Choosing the epoch argument",
        "p": [
          "Epoch numbers come from getEpochInfo. The current epoch's rewards have not been paid until it ends, so ask for a completed epoch. If you omit the epoch, the RPC uses the current epoch and many entries come back null. Batch a few dozen stake addresses per call rather than hundreds; the method accepts an array and returns one entry per address."
        ]
      },
      {
        "h": "Why a reward can be lower than expected",
        "p": [
          "Four things reduce an epoch's credit: a validator commission above zero, downtime or missed votes, a stake account that was still activating during part of the epoch, and the validator's share of the overall vote credits, which determines how many reward points it earned. Even a fully active stake account earns slightly different amounts from epoch to epoch because the active stake and inflation rate drift."
        ],
        "ul": [
          "<b>Commission</b> is deducted before the staker's share, so a 10% commission removes a tenth of the reward.",
          "<b>Activation</b> warms up over one epoch, so the first partial epoch pays less.",
          "<b>Delinquency</b> removes rewards for the epochs the validator was not voting."
        ]
      },
      {
        "h": "Reconciling your staking history",
        "p": [
          "Loop over the past N epochs and call getInflationReward for each of your stake accounts to build a full reward history in lamports. Compare the sum with the change in the account's balance shown by getAccountInfo, remembering that deposits, splits and withdrawals also change the balance. For tax or accounting records, exporting both the reward amounts and the effective slots gives an auditable timeline of when each credit happened."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to claim Solana staking rewards?",
        "a": "No. Inflation rewards are credited directly to the delegated stake account's lamports at the start of each epoch; there is no reward claim instruction."
      },
      {
        "q": "Why is my getInflationReward entry null?",
        "a": "The account earned nothing that epoch: it may have been activating, not delegated, its validator was delinquent, or you asked about the current epoch before it ended."
      },
      {
        "q": "Does getInflationReward show the commission the validator kept?",
        "a": "Yes. The commission field reports the validator's percentage, and the amount field is the net lamports credited to the stake account after that commission."
      },
      {
        "q": "Can I query several stake accounts in one call?",
        "a": "Yes. Pass an array of stake account addresses and the response gives one entry per address in the same order."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-account-epoch-rewards-claim.html",
        "t": "Staking rewards need no claim",
        "d": "Where rewards land and why no transaction is required."
      },
      {
        "h": "/qa/solana-staking-apy-rewards-payout.html",
        "t": "How staking APY is calculated",
        "d": "The inflation, active stake and commission behind your yield."
      },
      {
        "h": "/qa/crypto-soldev-getinflationrate-initial-annual.html",
        "t": "Reading the inflation rate",
        "d": "The annual rate that funds the rewards in each epoch."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getblockproduction-leader-slots",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Validators",
    "question": "What does Solana getBlockProduction return for a validator?",
    "shortQ": "getBlockProduction reports, per validator identity, how many leader slots it was assigned in a slot range and how many blocks it actually produced. Comparing leaderSlots with blocksProduced shows whether a validator is skipping its own slots and when a streak of missed blocks began.",
    "title": "Solana getBlockProduction: Produced and Skipped Slots | AutoCat",
    "desc": "getBlockProduction returns leaderSlots and blocksProduced per validator identity for a slot range, so you can see skipped slots and validator uptime.",
    "keywords": "solana getBlockProduction, leaderSlots, blocksProduced, validator skipped slots, block production rpc, solana validator uptime",
    "lede": "Every epoch each validator receives a schedule of leader slots in which it is expected to produce a block. <code>getBlockProduction</code> reports, for each identity, how many slots it was assigned and how many blocks it actually produced during a range. If the two numbers are equal the validator kept its schedule; a gap means the node was down, late or failed to build a block for those slots.",
    "short": [
      {
        "b": "Two numbers per identity.",
        "t": "leaderSlots is the assigned count and blocksProduced is how many blocks the validator actually produced."
      },
      {
        "b": "Use a slot range.",
        "t": "Pass firstSlot and lastSlot in the range config to measure one epoch or a few hundred slots."
      },
      {
        "b": "Identity is the node key.",
        "t": "Results are keyed by the validator identity pubkey, not the vote account address."
      }
    ],
    "blocks": [
      {
        "h": "Response structure",
        "p": [
          "The value has a <code>byIdentity</code> map and a <code>range</code> object. Each key in byIdentity is a validator identity pubkey and its array is <code>[leaderSlots, blocksProduced]</code>. The range tells you which first and last slots the server actually covered, which may be wider or narrower than your request."
        ],
        "code": {
          "lines": [
            "const info = await connection.getEpochInfo();",
            "const start = info.absoluteSlot - 1000;",
            "const res = await connection.getBlockProduction({",
            "  range: { firstSlot: start, lastSlot: start + 200 }",
            "});",
            "const rows = Object.entries(res.value.byIdentity)",
            "  .map(([id, [leader, produced]]) => ({ id, leader, produced }));",
            "console.log(res.value.range, rows.length);"
          ]
        }
      },
      {
        "h": "Reading a gap between slots and blocks",
        "p": [
          "A validator can legitimately miss a leader slot if the cluster skips that slot, if two forks compete and another block wins, or if the node was simply offline. A small gap in a busy range is normal. A long run where leaderSlots stays high and blocksProduced stays zero points to a node problem: crashed process, full disk, lost vote or identity mismatch."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely cause"
          ],
          "rows": [
            [
              "leaderSlots = blocksProduced",
              "Normal, validator is producing every assigned block"
            ],
            [
              "A few missing slots",
              "Slot skipped cluster-wide or a slower block production round"
            ],
            [
              "Most or all slots missing",
              "Node down, overloaded, or misconfigured identity or ports"
            ],
            [
              "No entry for the identity",
              "No leader slots assigned in that range"
            ]
          ]
        }
      },
      {
        "h": "How to compare with getSlotLeaders",
        "p": [
          "getSlotLeaders returns the scheduled leaders for a short window into the future; getBlockProduction tells you what happened after the fact. For uptime monitoring, call getBlockProduction once per epoch with the full epoch range and compute the ratio per identity, then cross-check with getVoteAccounts to see whether the same validator was voting. A validator can produce blocks and still slip into the delinquent list briefly if votes lag, so checking both is more reliable than either alone."
        ],
        "ul": [
          "<b>Full-epoch range</b> starts at epoch × slotsPerEpoch and ends 432,000 slots later.",
          "<b>Identity key</b> comes from the cluster's node list via getClusterNodes and matches the vote account's nodePubkey.",
          "<b>Identity vs vote account</b> stake is reported under the vote account, production under the identity."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is leaderSlots the same as the number of blocks the validator produced?",
        "a": "No. Slots can be skipped by the cluster or a competing fork can win, so blocksProduced is usually a little lower than leaderSlots even for a healthy validator."
      },
      {
        "q": "Is the result grouped by vote account or identity?",
        "a": "By validator identity pubkey. The vote account has a nodePubkey field that points to the same identity, which is how you join the two datasets."
      },
      {
        "q": "Can I query a past epoch?",
        "a": "Yes, as long as the RPC still has block history for the range you ask for; older ranges may fail for an RPC with limited history."
      },
      {
        "q": "Why is my validator missing from byIdentity?",
        "a": "An identity only appears if it had at least one leader slot in the requested range; validators without a slot in that window are omitted."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-getvoteaccounts-delinquent-current.html",
        "t": "Current and delinquent validators",
        "d": "How to check whether the same validator is voting."
      },
      {
        "h": "/qa/solana-getleaderschedule-432000-assignments.html",
        "t": "The leader schedule for an epoch",
        "d": "Where the leaderSlots counts come from."
      },
      {
        "h": "/qa/solana-validator-vote-account-closed-stake.html",
        "t": "When a validator closes its vote account",
        "d": "What happens to delegators when a node shuts down."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getblocks-skipped-slot-gaps",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why does getBlocks skip numbers in its slot list?",
    "shortQ": "getBlocks returns only slots that hold a confirmed block, and some slot numbers are skipped because the leader did not produce a block for them. The gaps are not an RPC error; they map to skipped slots in the leader schedule. To page safely, pass the last returned slot plus one as the next start.",
    "title": "Solana getBlocks: Why Skipped Slots Are Missing | AutoCat",
    "desc": "getBlocks lists confirmed block slots and omits skipped ones. Gaps are normal, caused by leaders missing their slot, and you should page by last slot plus one.",
    "keywords": "solana getBlocks, skipped slots, getBlocksWithLimit, slot gap solana, block not available, solana rpc blocks",
    "lede": "Slot numbers on Solana increase by one every 400 ms regardless of whether a block is produced. When the scheduled leader is late or the cluster skips the slot, no block exists for that number, and getBlocks omits it from the returned array. That makes the list sparse: a range of 1,000 slots might contain 990 numbers. Understanding the gaps keeps pagination and indexers from misreading the list as missing data.",
    "short": [
      {
        "b": "Gaps are skipped slots.",
        "t": "A slot without a produced block has no entry, so getBlocks returns a sorted list that can jump by more than one."
      },
      {
        "b": "End is exclusive.",
        "t": "The range end slot is not included; pass the next start explicitly."
      },
      {
        "b": "Use last slot plus one.",
        "t": "When paging, set the next start to the highest returned slot plus one, not to the count of results added to start."
      }
    ],
    "blocks": [
      {
        "h": "How getBlocks delimits its range",
        "p": [
          "The method takes a start slot and an end slot, and both are checked against the node's ledger. The end is exclusive. <code>getBlocksWithLimit</code> lets you ask for at most N slots starting at a given slot, which is easier when you want bounded pages. If the range covers slots the node no longer retains, you get an error instead of a partial list."
        ],
        "code": {
          "lines": [
            "let start = 300000000;",
            "const end = start + 1000;",
            "const slots = await connection.getBlocks(start, end);",
            "console.log(slots.length, \"blocks in\", end - start, \"slots\");",
            "// page forward without skipping",
            "start = slots.length ? slots[slots.length - 1] + 1 : end;"
          ]
        }
      },
      {
        "h": "Why slots get skipped",
        "p": [
          "Each slot has a scheduled leader. A block is missing when that leader fails to produce one in time, when the cluster forks and the winning fork chooses another block, or when the slot is deliberately skipped because of a fork reset or cluster maintenance. Long streaks of skipped slots usually point to a validator outage; isolated gaps are routine on a global network."
        ],
        "table": {
          "head": [
            "Observation",
            "Interpretation"
          ],
          "rows": [
            [
              "Occasional missing slot",
              "Normal: leader missed its round or fork lost"
            ],
            [
              "Consecutive missing slots",
              "Leader offline or a cluster-level fork event"
            ],
            [
              "Every slot before a point missing",
              "Node's ledger starts later; try an earlier slot than the node's minimum"
            ],
            [
              "getBlocks throws for old slots",
              "RPC no longer keeps that block history"
            ]
          ]
        }
      },
      {
        "h": "Use getBlock only on returned slots",
        "p": [
          "Passing a skipped slot directly to getBlock returns a block-not-available error. The safe pattern is to call getBlocks first and then getBlock for each returned slot. Remember also to pass <code>maxSupportedTransactionVersion: 0</code> to getBlock when the block might contain versioned transactions, and pick a transaction detail level that fits your needs: <code>signatures</code> is cheap, <code>full</code> includes transactions and metadata."
        ],
        "ul": [
          "<b>Block time</b> for a skipped slot is missing too; getBlockTime returns null or -32007 for slots without a block.",
          "<b>Block height</b> counts only produced blocks, so it rises slower than slot numbers.",
          "<b>History limits</b> differ by RPC provider; an indexer should record the last slot it processed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are missing slot numbers a bug in my code?",
        "a": "No. getBlocks only returns slots containing a confirmed block, so gaps are expected whenever the cluster skipped a slot."
      },
      {
        "q": "What does block not available for slot mean?",
        "a": "You asked getBlock for a slot that has no block, often because it was skipped or because your node has not yet received or does not retain that block."
      },
      {
        "q": "How is getBlocksWithLimit different?",
        "a": "It takes a start slot and a limit on how many slots to scan, returning at most that many blocks; it is convenient for bounded backfill loops."
      },
      {
        "q": "Should I count results in slots or blocks?",
        "a": "The returned numbers are slots that contain blocks. Use their count for block counts and their min and max for slot coverage."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getblocktime-null-vs-skipped-slot.html",
        "t": "getBlockTime null and skipped slots",
        "d": "Why a skipped slot has no block time."
      },
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "getSlot vs getBlockHeight",
        "d": "How skipped slots make slot numbers outrun block height."
      },
      {
        "h": "/errors/block-not-available-for-slot-32004.html",
        "t": "Block not available for slot",
        "d": "The RPC error returned when a block is missing or pruned."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getblock-maxsupportedtransactionversion",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why does getBlock fail with unsupported transaction version?",
    "shortQ": "Since version-0 transactions (which use address lookup tables) became common, getBlock only returns legacy transactions by default. Pass maxSupportedTransactionVersion: 0 in the config to have the RPC decode versioned transactions; otherwise the call fails with an unsupported transaction version error when the block contains one.",
    "title": "Solana getBlock: maxSupportedTransactionVersion for v0 | AutoCat",
    "desc": "getBlock fails with unsupported transaction version when a block contains a v0 transaction. Set maxSupportedTransactionVersion: 0 (and a commitment) to return it.",
    "keywords": "solana getBlock maxSupportedTransactionVersion, unsupported transaction version, versioned transaction getBlock, solana rpc v0 transaction, block contains v0",
    "lede": "Versioned transactions changed how Solana packs accounts: a version-0 message can reference addresses stored in an on-chain lookup table instead of listing every key inline. That makes the transaction encoding different from the legacy message, so <code>getBlock</code> and <code>getTransaction</code> refuse to decode blocks containing one unless the caller states the highest version it understands. The fix is a single config field, <code>maxSupportedTransactionVersion: 0</code>.",
    "short": [
      {
        "b": "The default supports legacy only.",
        "t": "Without the setting, the RPC only decodes legacy transactions and errors when it meets a versioned one."
      },
      {
        "b": "Pass maxSupportedTransactionVersion: 0.",
        "t": "This tells the RPC to decode version-0 transactions that include lookup-table accounts."
      },
      {
        "b": "Add the same setting to getTransaction.",
        "t": "A single transaction lookup needs the same option or it returns null for a v0 transaction."
      }
    ],
    "blocks": [
      {
        "h": "The failing call and the fixed call",
        "p": [
          "The error usually reads \"Failed to get block: unsupported transaction version (6) found in block\" or a similar message mentioning the version number. The version value in the message is an internal encoding detail; the supported maximum you can pass is 0. Supply the option and the same call succeeds."
        ],
        "code": {
          "lines": [
            "// fails when the block contains a v0 transaction",
            "await connection.getBlock(slot, { commitment: \"confirmed\" });",
            "",
            "// works: opt in to version 0",
            "const block = await connection.getBlock(slot, {",
            "  commitment: \"confirmed\",",
            "  maxSupportedTransactionVersion: 0,",
            "  transactionDetails: \"signatures\"",
            "});"
          ]
        }
      },
      {
        "h": "Where else the option is needed",
        "p": [
          "Every RPC that returns transaction messages takes the same argument: getBlock, getTransaction, getParsedTransaction and similar helpers. <code>getSignaturesForAddress</code> does not need it because it returns no message body. WebSocket helpers such as onLogs and onSignature also do not decode messages, but when you then fetch the transaction you need the option again."
        ],
        "table": {
          "head": [
            "Method",
            "Needs maxSupportedTransactionVersion"
          ],
          "rows": [
            [
              "getBlock",
              "Yes, when transactionDetails is full or accounts"
            ],
            [
              "getTransaction / getParsedTransaction",
              "Yes, to decode v0 transactions"
            ],
            [
              "getSignaturesForAddress",
              "No, returns signatures only"
            ],
            [
              "onLogs / onSignature websocket",
              "No, notifications carry logs or status"
            ]
          ]
        }
      },
      {
        "h": "Why the block seemed fine yesterday",
        "p": [
          "A block only triggers the error if it includes a versioned transaction. Early in the rollout most transactions were legacy, so old code worked until a block happened to include a v0 transaction. Today most programs and wallets produce v0 transactions, so the option is effectively mandatory for any block reader. Add it now to every block and transaction query instead of catching the error per request."
        ],
        "ul": [
          "<b>Lookup table keys</b> show up in the loaded addresses section of the message, not in accountKeys.",
          "<b>Version 0 is the only versioned version currently in wide use</b>; pass 0 and leave the rest to the RPC.",
          "<b>Older SDKs</b> may ignore unknown options; upgrade @solana/web3.js if the option has no effect."
        ]
      }
    ],
    "faq": [
      {
        "q": "What value should maxSupportedTransactionVersion be?",
        "a": "Zero. It tells the RPC that version-0 transactions are acceptable; legacy transactions are already supported and no higher version is current."
      },
      {
        "q": "Is the version number 6 in the error something I should pass?",
        "a": "No. The number in the error message is the internal wire version encoded in the message header, not the value for this config option."
      },
      {
        "q": "Do I need this for getTransaction as well?",
        "a": "Yes. getTransaction returns null for a versioned transaction unless maxSupportedTransactionVersion is set."
      },
      {
        "q": "What happens if a future version appears?",
        "a": "The RPC will reject it again with an unsupported version error until a client version that understands it is deployed and you raise the option."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-versioned-transaction-v0-address-lookup-table.html",
        "t": "Why v0 needs an address lookup table",
        "d": "How versioned messages reference accounts stored on-chain."
      },
      {
        "h": "/qa/solana-v0-loaded-addresses-index-mapping.html",
        "t": "Loaded addresses in a v0 message",
        "d": "How to map lookup-table indices to account keys."
      },
      {
        "h": "/errors/unsupported-transaction-version-32015.html",
        "t": "Unsupported transaction version",
        "d": "The error returned when a node meets a message version it cannot decode."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getblock-rewards-priority-fees",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Blocks",
    "question": "How do I read a block's fee and staking rewards from getBlock?",
    "shortQ": "getBlock returns a rewards array next to the transactions. Each row names an account, the lamports credited, the post balance, a rewardType such as fee, rent, voting or staking, and sometimes a commission. Filter by rewardType to separate the block producer's fee income from staking and vote rewards.",
    "title": "Solana getBlock Rewards: Fees, Rent and Staking | AutoCat",
    "desc": "The rewards array in Solana getBlock lists fee, rent, voting and staking credits per account with lamports, postBalance, rewardType and commission.",
    "keywords": "solana getBlock rewards, rewardType fee, rewardType staking, solana block rewards array, solana priority fee block reward, getBlock rewardType",
    "lede": "Besides transactions, every Solana block records who was paid in that slot. The <code>rewards</code> array of <code>getBlock</code> lists those credits: the block producer's fee income, any rent, vote account commissions and staking inflation paid at epoch boundaries. Each entry is small, so reading the rewards array is much cheaper than parsing the full transaction list.",
    "short": [
      {
        "b": "One row per rewarded account.",
        "t": "Every entry has pubkey, lamports, postBalance and rewardType; commission appears on staking rows when a validator took a cut."
      },
      {
        "b": "rewardType tells you the source.",
        "t": "fee goes to the block producer, voting and staking relate to vote and stake accounts, and rent covers rent-related credits."
      },
      {
        "b": "Request the block with rewards.",
        "t": "Rewards are included by default; use transactionDetails: \"none\" if you only want rewards and block metadata."
      }
    ],
    "blocks": [
      {
        "h": "Fields in a rewards entry",
        "p": [
          "Each reward row is a credit to one account in lamports. <code>postBalance</code> is the account balance after the credit, and <code>commission</code> is present on staking rewards to show the validator's percentage. The <code>pubkey</code> is the vote account for voting and staking rows and the leader identity for fee rows."
        ],
        "table": {
          "head": [
            "rewardType",
            "Account",
            "What it represents"
          ],
          "rows": [
            [
              "fee",
              "Block producer identity",
              "Transaction fees collected in the slot, including priority fees"
            ],
            [
              "rent",
              "Various",
              "Rent-related credits (rare, since rent collection is disabled)"
            ],
            [
              "voting",
              "Vote account",
              "Vote commission credited to the validator"
            ],
            [
              "staking",
              "Stake accounts",
              "Inflation rewards credited at the epoch boundary"
            ]
          ]
        }
      },
      {
        "h": "Reading the rewards cheaply",
        "p": [
          "If you only care about rewards, ask for no transaction detail. The block still includes the rewards array and header information, and the response stays small."
        ],
        "code": {
          "lines": [
            "const block = await connection.getBlock(slot, {",
            "  commitment: \"confirmed\",",
            "  transactionDetails: \"none\",",
            "  rewards: true,",
            "  maxSupportedTransactionVersion: 0",
            "});",
            "const fees = block.rewards.filter(r => r.rewardType === \"fee\");",
            "console.log(fees.map(r => [r.pubkey, Number(r.lamports) / 1e9]));"
          ]
        }
      },
      {
        "h": "Why most blocks only show fee rewards",
        "p": [
          "Staking and voting rewards are credited once per epoch, in the first blocks of the new epoch, so the rewards array of an ordinary block typically holds only the fee rows for the leader. Priority fees under SIMD-0096 go entirely to the validator, which is why fee rows can be large on busy slots. To measure a validator's income over time, sum the fee rows by identity across many blocks rather than looking at one."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are priority fees included in the fee reward row?",
        "a": "Yes. Since SIMD-0096 the full priority fee goes to the block producer, so the fee reward row in getBlock includes both base fees and priority fees collected in that slot."
      },
      {
        "q": "Why does a block have no staking reward rows?",
        "a": "Staking inflation is credited at epoch boundaries. Ordinary blocks inside an epoch usually carry only the fee row for the block producer."
      },
      {
        "q": "What does the commission field mean on a reward row?",
        "a": "It is the validator's commission percentage on a staking reward, showing how much of the reward the validator kept before crediting the stake account."
      },
      {
        "q": "Can I request rewards without transactions?",
        "a": "Yes. Set transactionDetails to none and rewards to true to get the rewards array and block metadata with a much smaller response."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-priority-fee-to-validator-simd-0096.html",
        "t": "Who receives the Solana priority fee",
        "d": "How SIMD-0096 sends priority fees to the block producer."
      },
      {
        "h": "/qa/crypto-soldev-getblock-maxsupportedtransactionversion.html",
        "t": "Passing maxSupportedTransactionVersion",
        "d": "Why getBlock needs the option once blocks include v0 transactions."
      },
      {
        "h": "/qa/solana-epochinfo-slotindex-432000.html",
        "t": "Where you are in the epoch",
        "d": "Finding the epoch boundary blocks where staking rewards appear."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getblockcommitment-confirmation-counts",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Blocks",
    "question": "What does getBlockCommitment return for a recent slot?",
    "shortQ": "getBlockCommitment reports the stake that has voted on a block at each vote lockout depth. On a TowerBFT cluster it returns an array of lamport stakes and totalStake; on an Alpenglow cluster, which mainnet and devnet run as of 2026, it returns commitment: null and totalStake: 0 for every slot, so use confirmationStatus or finalized commitment instead.",
    "title": "Solana getBlockCommitment: Confirmation Stake Counts | AutoCat",
    "desc": "getBlockCommitment returns stake voted per lockout depth on TowerBFT, but on Alpenglow clusters it returns null and zero. Check finality with getSignatureStatuses instead.",
    "keywords": "solana getBlockCommitment, block commitment null alpenglow, towerbft lockout, totalStake, solana block finality rpc",
    "lede": "Before Alpenglow, Solana's TowerBFT consensus let validators vote to lock out competing forks, and <code>getBlockCommitment</code> exposed how much stake had voted for a slot at each lockout depth. That made it a way to estimate how close a block was to finality. With Alpenglow active on mainnet and devnet the method is kept for compatibility but no longer carries data: it returns <code>commitment: null</code> with <code>totalStake: 0</code>.",
    "short": [
      {
        "b": "Under Alpenglow it is empty.",
        "t": "On mainnet and devnet today, commitment is null and totalStake is 0 for every slot."
      },
      {
        "b": "On TowerBFT it showed lockout stake.",
        "t": "The commitment array listed the stake that voted at each lockout depth, and totalStake was the active stake of the epoch."
      },
      {
        "b": "Use status or commitment instead.",
        "t": "For finality, check confirmationStatus from getSignatureStatuses or query state at finalized commitment."
      }
    ],
    "blocks": [
      {
        "h": "Response shape in both eras",
        "p": [
          "The method takes a slot number and returns an object with <code>commitment</code> and <code>totalStake</code>. On TowerBFT, <code>commitment</code> was an array (or null if the slot was not yet voted) where each position was stake at a lockout depth, and <code>totalStake</code> was the cluster's active stake. On Alpenglow both fields are always <code>null</code> and <code>0</code>, so code that divides by totalStake will fail with a zero or NaN."
        ],
        "code": {
          "lines": [
            "const res = await connection.getBlockCommitment(slot);",
            "console.log(res); // { commitment: null, totalStake: 0 } on Alpenglow",
            "",
            "// finality check that still works",
            "const st = await connection.getSignatureStatuses([sig], { searchTransactionHistory: true });",
            "console.log(st.value[0]?.confirmationStatus); // confirmed | finalized"
          ]
        }
      },
      {
        "h": "How the TowerBFT fields were meant to be read",
        "p": [
          "On TowerBFT, each validator's vote carries a lockout that grows after every confirmation. The array indexed by lockout depth showed how much stake had locked that slot for that many confirmations. Higher depths meant more stake was committed to the fork containing the slot, which is why clients could treat a block as increasingly safe before finalization.",
          "<b>Note:</b> Alpenglow replaced the lockout mechanism, so these numbers are no longer produced on clusters that run it."
        ]
      },
      {
        "h": "What to call instead",
        "p": [
          "Finality is still observable through commitment levels and statuses. A transaction's <code>confirmationStatus</code> moves from confirmed to finalized once a supermajority of stake has rooted it, and any RPC read at <code>commitment: \"finalized\"</code> reflects only rooted state. For a block-level view, call getBlock with finalized commitment or compare your slot with the rooted slot reported by validators' vote accounts in getVoteAccounts."
        ],
        "ul": [
          "<b>Transaction finality:</b> getSignatureStatuses with searchTransactionHistory.",
          "<b>State finality:</b> pass commitment: \"finalized\" to account and program reads.",
          "<b>Rooted slot:</b> the rootSlot field in getVoteAccounts entries."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does getBlockCommitment return null for a very recent slot?",
        "a": "Either the slot has not been voted on yet on a TowerBFT cluster, or the cluster runs Alpenglow where the method always returns null."
      },
      {
        "q": "Is commit null plus totalStake 0 an error?",
        "a": "No. That is the normal response under Alpenglow and does not indicate a broken RPC or a failed block."
      },
      {
        "q": "How do I check whether a block is final now?",
        "a": "Read the transaction status via getSignatureStatuses and look for confirmationStatus finalized, or query state with finalized commitment."
      },
      {
        "q": "Does Alpenglow change confirmation status values?",
        "a": "The confirmed and finalized statuses still exist for clients; what changed is the lockout-based commitment depth that getBlockCommitment used to report."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "Processed, confirmed and finalized",
        "d": "The commitment levels that replace lockout-depth checks."
      },
      {
        "h": "/qa/crypto-soldev-getsignaturestatuses-history-null.html",
        "t": "getSignatureStatuses and old transactions",
        "d": "How to read confirmation status for a signature."
      },
      {
        "h": "/qa/solana-getblocktime-null-vs-skipped-slot.html",
        "t": "getBlockTime null values",
        "d": "Another block query behaviour for old or skipped slots."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getsignaturestatuses-history-null",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why does getSignatureStatuses return null for an old transaction?",
    "shortQ": "By default getSignatureStatuses only searches the node's recent status cache, so a signature older than that window comes back null even though the transaction landed. Pass searchTransactionHistory: true to make the node look in its transaction history; if the RPC does not keep old history you may still get null.",
    "title": "Solana getSignatureStatuses: searchTransactionHistory | AutoCat",
    "desc": "getSignatureStatuses returns null for old signatures unless you set searchTransactionHistory: true, and even then the RPC must retain transaction history.",
    "keywords": "getSignatureStatuses null, searchTransactionHistory, solana signature status null old transaction, getSignatureStatuses confirmation, solana rpc status cache",
    "lede": "When you send a Solana transaction you get a signature and then poll <code>getSignatureStatuses</code> to see whether it confirmed. For a fresh transaction that works. For a signature from hours or days ago, the same call can return <code>null</code> because the node answers from a short-lived status cache unless told otherwise. Knowing the difference between \"not found\" and \"not searched\" avoids false alarms in dashboards and reconciliation scripts.",
    "short": [
      {
        "b": "The default window is short.",
        "t": "Without the flag the node checks only recent status entries, so older signatures return null."
      },
      {
        "b": "Opt in to history search.",
        "t": "Pass { searchTransactionHistory: true } to make the RPC look up older transactions it still stores."
      },
      {
        "b": "Null does not always mean failed.",
        "t": "It can mean the node no longer has the record, the node is not an archive, or the transaction was never seen."
      }
    ],
    "blocks": [
      {
        "h": "The call and the flag",
        "p": [
          "The method takes an array of signatures and an optional config. The returned <code>statuses</code> array is aligned with the input: a status object with <code>slot</code>, <code>confirmations</code>, <code>err</code>, <code>confirmationStatus</code> and <code>status</code>, or <code>null</code> when no record was found. Setting <code>searchTransactionHistory</code> widens the search to the transaction history the operator retains."
        ],
        "code": {
          "lines": [
            "const res = await connection.getSignatureStatuses([signature], {",
            "  searchTransactionHistory: true",
            "});",
            "const s = res.value[0];",
            "if (!s) console.log(\"not found in this node's history\");",
            "else console.log(s.confirmationStatus, s.err);"
          ]
        }
      },
      {
        "h": "Why older signatures disappear",
        "p": [
          "Solana nodes keep a compact status cache for recent slots so clients can confirm quickly, and they prune old transaction data depending on how the node is configured. A standard RPC may keep only a few days or less of block and transaction history. An archive-style RPC or a provider with transaction history keeps more, which is why the same old signature can be null on one endpoint and valid on another.",
          "<b>Note:</b> Even with the flag set, a provider that does not store old transactions cannot answer for them."
        ]
      },
      {
        "h": "Reliable confirmation pattern",
        "p": [
          "For a transaction you just sent, poll getSignatureStatuses without the history flag while it is fresh, check for <code>err</code> and <code>confirmationStatus</code>, and stop when it reaches your target commitment or when the blockhash expires. Only add the history flag when you are reconciling something older, such as a deposit from yesterday or a record imported from another system."
        ],
        "ul": [
          "<b>err is null</b> means the transaction succeeded on chain; a non-null err object describes the instruction that failed.",
          "<b>confirmationStatus</b> moves from processed to confirmed to finalized.",
          "<b>If null persists</b> after the blockhash expires, the transaction did not land; rebuild and resend with a new blockhash."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does getSignatureStatuses returning null mean my transaction failed?",
        "a": "Not necessarily. It means this RPC has no status record for that signature in the range it searched; the transaction may be old, on an endpoint without history, or never landed."
      },
      {
        "q": "Should I always set searchTransactionHistory to true?",
        "a": "No. The flag is slower and relies on retained history, so use it only for older signatures and keep the default for fresh confirmations."
      },
      {
        "q": "What does the status field contain?",
        "a": "It is the low-level confirmation result such as Confirmed or Finalized, while err carries the transaction error if the transaction failed."
      },
      {
        "q": "Where do I get the full transaction details after finding a status?",
        "a": "Call getTransaction with the signature and maxSupportedTransactionVersion: 0 on an RPC that retains block history."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Confirmed but getTransaction is null",
        "d": "Why status and transaction lookups can disagree."
      },
      {
        "h": "/qa/crypto-soldev-getblockcommitment-confirmation-counts.html",
        "t": "Commitment levels and confirmation counts",
        "d": "How commitment levels relate to confirmation depth."
      },
      {
        "h": "/errors/transaction-history-not-available-32011.html",
        "t": "Transaction history not available",
        "d": "The RPC error for a node that has pruned history."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getfeeformessage-fee-calc",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Fees",
    "question": "How do I calculate a transaction fee from a compiled message?",
    "shortQ": "Call getFeeForMessage with the base64-encoded compiled message. The RPC returns the fee in lamports for that message against the current fee schedule, or null if the blockhash in the message is no longer valid. It includes the base signature fee and any priority fee already set in the ComputeBudget instruction.",
    "title": "Solana getFeeForMessage: Fee Before You Send | AutoCat",
    "desc": "getFeeForMessage takes a compiled Solana message as base64 and returns the lamport fee, including priority fees, or null when the blockhash is invalid.",
    "keywords": "solana getFeeForMessage, calculate solana fee, priority fee estimate message, base64 message fee, solana fee before sending",
    "lede": "The fee for a Solana transaction is decided by the message, not the network at send time: 5,000 lamports per signature plus the priority fee computed from the compute unit limit and price encoded in the transaction. <code>getFeeForMessage</code> evaluates a compiled message and returns that total in lamports. It is the right way for a wallet or bot to show the exact fee before the user signs.",
    "short": [
      {
        "b": "Send the compiled message.",
        "t": "Take message.serialize(), encode it as base64, and pass it as the first parameter."
      },
      {
        "b": "Fee comes back in lamports.",
        "t": "The result includes base signature fees and the priority fee from any ComputeBudget instructions in the message."
      },
      {
        "b": "Null means stale blockhash.",
        "t": "If the message's recent blockhash is expired, the RPC returns a null value instead of a number."
      }
    ],
    "blocks": [
      {
        "h": "Calling it from web3.js",
        "p": [
          "Build and compile a message with a fresh blockhash, serialize it, and pass it to the method. The response is a context and a <code>value</code> that is a lamport count or null. You can do this before signing, because the fee does not depend on signatures — only on the message contents and the fee schedule."
        ],
        "code": {
          "lines": [
            "const { blockhash } = await connection.getLatestBlockhash();",
            "msg.recentBlockhash = blockhash;",
            "msg.feePayer = payer.publicKey;",
            "const fee = await connection.getFeeForMessage(msg.compileMessage());",
            "console.log(\"fee in lamports\", fee.value); // e.g. 5000 + priority"
          ]
        }
      },
      {
        "h": "How the number is built",
        "p": [
          "A legacy or versioned transaction pays 5,000 lamports for each required signature. On top of that, if the transaction carries a ComputeBudget setComputeUnitPrice instruction, the priority fee is the compute unit limit multiplied by the price in micro-lamports per unit, divided by one million and rounded up. If there is no compute budget instruction the priority fee is zero."
        ],
        "table": {
          "head": [
            "Component",
            "Formula"
          ],
          "rows": [
            [
              "Base fee",
              "5,000 lamports × number of signatures"
            ],
            [
              "Priority fee",
              "ceil(computeUnitLimit × microLamportsPerCU / 1,000,000)"
            ],
            [
              "Default compute unit limit",
              "200,000 per instruction if not set explicitly"
            ],
            [
              "Total",
              "Base fee + priority fee"
            ]
          ]
        }
      },
      {
        "h": "When it returns null or surprises you",
        "p": [
          "A null value almost always means the message carries an expired blockhash; rebuild the message with getLatestBlockhash and try again. A fee larger than you expected usually means a stale high compute unit limit or a high priority price was left in the message. If you set the compute unit limit too low, the fee drops but the transaction may run out of compute units, so estimate compute usage first and price accordingly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does getFeeForMessage need a signed transaction?",
        "a": "No. It only needs the compiled message, so you can call it before signing to show the exact fee in your wallet or bot interface."
      },
      {
        "q": "Why is the fee exactly 5,000 lamports?",
        "a": "The base fee is 5,000 lamports per signature, and with no ComputeBudget priority price the total fee equals that base amount."
      },
      {
        "q": "Why does it return null?",
        "a": "The message's recent blockhash is no longer valid on the cluster; fetch a new blockhash and rebuild the message before asking again."
      },
      {
        "q": "Does the fee change once the transaction lands?",
        "a": "Only if the message changes. The priority fee is charged on the compute unit limit in the message even if the transaction uses fewer units."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-priority-fee-cu-limit-explained.html",
        "t": "How the priority fee is calculated",
        "d": "Why the compute unit limit and price decide the fee."
      },
      {
        "h": "/qa/solana-base-fee-5000-lamports-signature.html",
        "t": "Why the base fee is 5,000 lamports",
        "d": "What each signature costs in a Solana transaction."
      },
      {
        "h": "/qa/crypto-soldev-setcomputeunitprice-units.html",
        "t": "setComputeUnitPrice units",
        "d": "Is the price in lamports or micro-lamports?"
      }
    ]
  },
  {
    "slug": "crypto-soldev-isblockhashvalid-before-send",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "How do I check whether a blockhash is still valid before sending?",
    "shortQ": "Call isBlockhashValid with the blockhash and a commitment, then check the returned boolean. A blockhash in a transaction stays usable for about 150 blocks after the slot it was fetched, roughly a minute or two, so check before you resend an old transaction or build a transaction from a cached blockhash.",
    "title": "Solana isBlockhashValid: Check Before You Send | AutoCat",
    "desc": "isBlockhashValid tells you whether a Solana blockhash can still be used in a transaction. Check it before resending or using a cached blockhash to avoid BlockhashNotFound.",
    "keywords": "isBlockhashValid, solana blockhash valid, blockhash not found, solana transaction expired blockhash, blockhash lifetime 150 blocks",
    "lede": "Every Solana transaction names a recent blockhash, and the cluster accepts it only while that blockhash is still recent — about 150 blocks after the slot it was fetched for. <code>isBlockhashValid</code> answers one question: can a transaction carrying this hash still land right now? It is the cheapest guard before resending a stuck transaction or signing a transaction built minutes earlier.",
    "short": [
      {
        "b": "One boolean answer.",
        "t": "The method returns true when nodes would still accept a transaction carrying that blockhash at the given commitment."
      },
      {
        "b": "It takes blockhash and commitment.",
        "t": "Pass the base58 blockhash string and optionally a config with commitment."
      },
      {
        "b": "It does not confirm a transaction.",
        "t": "A true result only means the hash is fresh; the transaction still has to be received and executed."
      }
    ],
    "blocks": [
      {
        "h": "Calling isBlockhashValid",
        "p": [
          "Pass the blockhash returned by getLatestBlockhash and a config object. The response has a context slot and a boolean value. Check it right before sending, because the result can flip from true to false within a slot or two as the window closes."
        ],
        "code": {
          "lines": [
            "const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash(\"confirmed\");",
            "const valid = await connection.isBlockhashValid(blockhash, { commitment: \"confirmed\" });",
            "console.log(valid.value); // true",
            "// later, before a resend:",
            "const again = await connection.isBlockhashValid(blockhash, { commitment: \"confirmed\" });",
            "if (!again.value) { /* rebuild with a fresh blockhash */ }"
          ]
        }
      },
      {
        "h": "How long a blockhash lives",
        "p": [
          "A blockhash is tied to the slot in which it was produced. The cluster keeps hashes valid for roughly 150 slots beyond that, which at 400 ms per slot is about 60 seconds and can stretch longer if slots are slow. getLatestBlockhash also returns <code>lastValidBlockHeight</code>, the block height after which the hash will be rejected. Checking block height against that number is a local alternative that avoids an RPC round trip."
        ],
        "table": {
          "head": [
            "Check",
            "Where it lives",
            "When to use"
          ],
          "rows": [
            [
              "isBlockhashValid",
              "RPC call",
              "Right before sending or re-signing an old transaction"
            ],
            [
              "lastValidBlockHeight",
              "getLatestBlockhash response",
              "Local polling without an extra RPC call"
            ],
            [
              "block height from getBlockHeight",
              "RPC call",
              "Compare against lastValidBlockHeight to detect expiry"
            ]
          ]
        }
      },
      {
        "h": "What to do when it returns false",
        "p": [
          "If the blockhash is no longer valid, do not send the same signed bytes again — the cluster will reject them with BlockhashNotFound. Fetch a new blockhash, rebuild the transaction with the same instructions, and sign again. For a transaction that might already have landed, check its signature status first; resending a rebuilt transaction after the original landed would repeat the action, so make your instructions idempotent or verify status before rebuilding."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long is a Solana blockhash valid?",
        "a": "Roughly 150 blocks from the slot that produced it, about a minute to two minutes, and the node reports the exact cutoff as lastValidBlockHeight."
      },
      {
        "q": "Does isBlockhashValid cost an RPC call?",
        "a": "Yes, it is a normal RPC request, so for tight loops compare getBlockHeight with lastValidBlockHeight locally instead."
      },
      {
        "q": "What error do I get if I send an expired blockhash?",
        "a": "A transaction simulation error containing BlockhashNotFound, or a TransactionExpiredBlockheightExceededError in web3.js after its confirmation loop times out."
      },
      {
        "q": "If it returns true, is my transaction guaranteed to land?",
        "a": "No. It only says the blockhash is still fresh; landing also depends on fees, compute limits, and whether a leader receives the transaction in time."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-blockhash-not-found-150-blocks.html",
        "t": "Why BlockhashNotFound happens after a minute",
        "d": "The 150-block lifetime and how to avoid the error."
      },
      {
        "h": "/errors/blockhash-not-found-expired.html",
        "t": "Blockhash not found or expired",
        "d": "What the RPC error means and how to recover from it."
      },
      {
        "h": "/qa/crypto-soldev-solana-block-height-expired-retry.html",
        "t": "Block height expired and retry",
        "d": "Retrying when a transaction expires before confirmation."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getgenesishash-cluster-check",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why check getGenesisHash when connecting to an RPC endpoint?",
    "shortQ": "getGenesisHash returns a fixed identifier for the cluster behind an RPC endpoint: one hash for mainnet-beta, another for devnet and testnet. Comparing it with the expected value is the simplest way to confirm that a user-configured or provider-supplied endpoint is actually the cluster you think it is before signing or sending anything.",
    "title": "Solana getGenesisHash: Verify You Are on Mainnet | AutoCat",
    "desc": "getGenesisHash returns a constant per Solana cluster. Check it against the mainnet, devnet or testnet hash to confirm an RPC endpoint is the network you expect.",
    "keywords": "solana getGenesisHash, mainnet genesis hash, devnet genesis hash, verify solana rpc cluster, solana custom rpc wrong network",
    "lede": "Every Solana cluster starts from a genesis block, and the hash of that block is a constant identifier. <code>getGenesisHash</code> returns it as a base58 string, and it cannot be changed or spoofed by a normal node. Wallets and tools call it once when an endpoint is added to confirm whether it is mainnet-beta, devnet or testnet, which prevents signing a mainnet transaction on a test cluster or vice versa.",
    "short": [
      {
        "b": "One fixed hash per cluster.",
        "t": "Mainnet-beta, devnet and testnet each have a permanent genesis hash; local test validators have their own."
      },
      {
        "b": "Call it once per endpoint.",
        "t": "Store the result when the user configures a custom RPC and show the cluster name in the UI."
      },
      {
        "b": "It is not a chain ID.",
        "t": "Solana has no numeric chain ID; the genesis hash is the equivalent guard against wrong-network mistakes."
      }
    ],
    "blocks": [
      {
        "h": "Known cluster hashes",
        "p": [
          "The method takes no parameters and returns a string. Compare it exactly; a single character difference means a different cluster or a local validator. The mainnet, devnet and testnet hashes below have been stable since launch."
        ],
        "table": {
          "head": [
            "Cluster",
            "getGenesisHash value"
          ],
          "rows": [
            [
              "mainnet-beta",
              "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d"
            ],
            [
              "devnet",
              "EtWTRABZaYq6iMfeYKouRu166VU2xqa1wcaWoxPkrZBG"
            ],
            [
              "testnet",
              "4uhcVJyU9pJkvQyS88uRDiswHXSCkY3zQawwpjk2NsNY"
            ]
          ]
        },
        "code": {
          "lines": [
            "const GENESIS = {",
            "  \"5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d\": \"mainnet\",",
            "  \"EtWTRABZaYq6iMfeYKouRu166VU2xqa1wcaWoxPkrZBG\": \"devnet\",",
            "  \"4uhcVJyU9pJkvQyS88uRDiswHXSCkY3zQawwpjk2NsNY\": \"testnet\"",
            "};",
            "const hash = await connection.getGenesisHash();",
            "console.log(GENESIS[hash] || \"local or unknown cluster\");"
          ]
        }
      },
      {
        "h": "Where a wrong-cluster check saves you",
        "p": [
          "Custom RPC endpoints are a common source of confusion. A user pastes a devnet URL from a tutorial and wonders why balances are missing; a tool defaults to a test endpoint and a transaction never reaches mainnet. A local or test validator also has its own genesis hash, so any hash not in the known table should be treated as a test cluster until identified. Checking at connect time is cheap and catches the problem before a signature exists."
        ],
        "ul": [
          "<b>Wallets</b> can label the active cluster from the hash instead of trusting the URL.",
          "<b>Backends</b> can refuse to send mainnet transactions to an endpoint whose hash is not mainnet.",
          "<b>Explorers</b> use the genesis hash to link a transaction to the right cluster page."
        ]
      },
      {
        "h": "Related cluster checks",
        "p": [
          "getGenesisHash is paired with getVersion and getHealth when a client validates an endpoint. None of these prove who runs the server — a malicious RPC can see and delay your transactions, though it cannot forge signatures — but they do prove which chain state it serves. For the cluster's current state, follow up with getEpochInfo and getVersion."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Solana mainnet genesis hash?",
        "a": "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d, the constant returned by getGenesisHash on mainnet-beta endpoints."
      },
      {
        "q": "Does a local test validator have a genesis hash?",
        "a": "Yes, each solana-test-validator ledger gets its own genesis hash that will not match mainnet, devnet or testnet."
      },
      {
        "q": "Can an RPC lie about its genesis hash?",
        "a": "An RPC could return any string, so treat the check as a configuration guard against mistakes, not as cryptographic proof of the server's honesty."
      },
      {
        "q": "Is there a chain ID like Ethereum on Solana?",
        "a": "No. Solana identifies clusters by genesis hash; use getGenesisHash where you would check a chain ID on an EVM network."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-phantom-add-custom-rpc.html",
        "t": "Adding a custom RPC in Phantom",
        "d": "What a user enters when pointing a wallet at another endpoint."
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "Checking whether an RPC is behind",
        "d": "Another health check for an endpoint before trusting its data."
      },
      {
        "h": "/qa/solana-phantom-change-network-devnet.html",
        "t": "Switching Phantom to devnet",
        "d": "Why balances disappear when a wallet changes cluster."
      }
    ]
  },
  {
    "slug": "crypto-soldev-gethealth-getversion-node-check",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "What does a healthy Solana RPC answer to getHealth and getVersion?",
    "shortQ": "getHealth returns the string \"ok\" when the node considers itself healthy, and a JSON-RPC error when it is behind or cannot serve. getVersion returns the client version, such as solana-core and the feature set, which lets you check compatibility before relying on newer RPC methods or features.",
    "title": "Solana getHealth and getVersion: Node Check | AutoCat",
    "desc": "getHealth returns ok when a Solana RPC is synced and healthy, and getVersion reports the node client and feature set for compatibility checks.",
    "keywords": "solana getHealth ok, solana getVersion solana-core feature-set, solana rpc health check, node is unhealthy, solana rpc version",
    "lede": "Before sending reads or transactions through an endpoint, clients usually probe two methods. <code>getHealth</code> answers whether the node is healthy and synced enough to serve, returning the string <code>ok</code> or an error object. <code>getVersion</code> reports the software version and feature set, so a dApp can tell whether the node is on an Agave or other client build that supports the methods it plans to call.",
    "short": [
      {
        "b": "Healthy means \"ok\".",
        "t": "A synced node returns the plain string ok from getHealth; an unhealthy one returns a JSON-RPC error such as node is unhealthy."
      },
      {
        "b": "getVersion reports the client.",
        "t": "The result includes solana-core (validator version) and feature-set for the node."
      },
      {
        "b": "Probe once, then monitor.",
        "t": "Liveness probes need getHealth; version checks are for diagnosing feature support and upgrade levels."
      }
    ],
    "blocks": [
      {
        "h": "What each method returns",
        "p": [
          "<code>getHealth</code> takes no parameters. On a healthy node the result is the string <code>\"ok\"</code>. When the node is behind the cluster or has a problem, the RPC returns an error with the message <code>Node is unhealthy</code> or <code>Node is behind</code>, which lets load balancers and monitors pull the endpoint out of rotation. <code>getVersion</code> returns an object with <code>solana-core</code> and <code>feature-set</code>."
        ],
        "code": {
          "lines": [
            "const health = await connection.getHealth(); // \"ok\"",
            "const version = await connection.getVersion();",
            "console.log(version); // { \"solana-core\": \"2.x.x\", \"feature-set\": 1234567890 }",
            "// simple endpoint probe",
            "async function probe(conn) {",
            "  try { return (await conn.getHealth()) === \"ok\"; }",
            "  catch { return false; }",
            "}"
          ]
        }
      },
      {
        "h": "Why health checks matter for load balancers",
        "p": [
          "A lagging node still answers many RPC calls with old state, which is worse than an outage because clients cannot tell data is stale. Health checks are the signal operators use to remove a node from the pool. For your own clients, combine getHealth with the context slot returned by reads: if the slot is far behind the cluster's current slot from another endpoint, the node is lagging even if it still says ok."
        ],
        "table": {
          "head": [
            "Probe",
            "Healthy result",
            "Unhealthy signal"
          ],
          "rows": [
            [
              "getHealth",
              "\"ok\"",
              "JSON-RPC error: Node is unhealthy or Node is behind"
            ],
            [
              "getVersion",
              "solana-core and feature-set fields",
              "Timeout or connection error"
            ],
            [
              "getSlot compared across endpoints",
              "Slots within a few slots of each other",
              "One endpoint trails by many slots"
            ]
          ]
        }
      },
      {
        "h": "Using getVersion for feature checks",
        "p": [
          "Feature sets let a client see which cluster features the node recognises, and the version string helps when a new RPC method or option is required. If you rely on a recent method or a field that only newer clients return, check the version at startup and show a clear message rather than failing later with an unknown field. Remember that getVersion reports the node software, not the RPC provider's add-on features such as enhanced APIs or DAS, which live at different URLs."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does getHealth return on a healthy node?",
        "a": "The plain string ok. Any JSON-RPC error from the method means the node considers itself unhealthy or behind."
      },
      {
        "q": "What fields does getVersion return?",
        "a": "It returns solana-core, the validator software version, and feature-set, the feature set id the node is running with."
      },
      {
        "q": "Does getHealth check WebSocket or add-on APIs?",
        "a": "No. It only reports the JSON-RPC node's own health; test WebSocket or provider-specific endpoints separately."
      },
      {
        "q": "Can a healthy node still return stale data?",
        "a": "A node can briefly lag while still reporting ok, so compare the context slot of your reads with the cluster before trusting critical balances."
      }
    ],
    "links": [
      {
        "h": "/errors/node-is-behind.html",
        "t": "Node is behind",
        "d": "The RPC error returned by a lagging node."
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "What a stale slot means",
        "d": "How a behind node affects the data it returns."
      },
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "Slot versus block height",
        "d": "Two numbers to compare when checking node freshness."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getfirstavailableblock-min-ledger",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "What are getFirstAvailableBlock and minimumLedgerSlot for?",
    "shortQ": "getFirstAvailableBlock returns the lowest slot for which this node can serve a block, and minimumLedgerSlot returns the lowest slot present in the node's ledger. They tell you the bottom edge of the node's history so an indexer or backfill job does not request slots the node already pruned.",
    "title": "Solana getFirstAvailableBlock and minimumLedgerSlot | AutoCat",
    "desc": "getFirstAvailableBlock reports the oldest slot the node can serve as a block, and minimumLedgerSlot reports the oldest slot in its ledger, so backfills know where history begins.",
    "keywords": "solana getFirstAvailableBlock, minimumLedgerSlot, oldest block avaiable solana rpc, pruned block history solana, backfill solana blocks",
    "lede": "A Solana RPC node does not keep every block since genesis. Most nodes prune old block data, and providers vary widely in how much they retain. Two small RPC methods expose the bottom of that range: <code>getFirstAvailableBlock</code> gives the first slot with a block the node can serve, and <code>minimumLedgerSlot</code> gives the lowest slot present in the ledger. Both take no parameters and return a single slot number.",
    "short": [
      {
        "b": "They mark the oldest available slot.",
        "t": "Ask them once at the start of a backfill to learn how far back this endpoint can answer."
      },
      {
        "b": "They can differ.",
        "t": "minimumLedgerSlot is a ledger-level bound that can include slots without blocks; getFirstAvailableBlock is the oldest servable block."
      },
      {
        "b": "They do not mean full history.",
        "t": "A node can keep blocks from that slot but still not keep every transaction or an index of all signatures."
      }
    ],
    "blocks": [
      {
        "h": "Calling both methods",
        "p": [
          "Neither method takes parameters. If you ask getBlock for a slot lower than getFirstAvailableBlock, the RPC answers with a block-not-available or slot-was-skipped error depending on the node. Use the returned slot as the lower bound when planning a backfill from the oldest available block up to the chain tip."
        ],
        "code": {
          "lines": [
            "const first = await connection.getFirstAvailableBlock(); // number or bigint",
            "const rpc = new Connection(url);",
            "const minSlot = await rpc._rpcRequest(\"minimumLedgerSlot\", []);",
            "console.log(\"first block\", first, \"min ledger slot\", minSlot.result);",
            "// backfill from here upward",
            "for (let s = Math.max(first, minSlot.result); s < first + 100; s++) { /* getBlocks / getBlock */ }"
          ]
        }
      },
      {
        "h": "How they guide a backfill",
        "p": [
          "When you build an indexer, record the slot you reached last and resume from there. At startup, query the node's available range: if your saved slot is older than getFirstAvailableBlock, the node cannot fill the gap, so switch to an archive endpoint or a data provider that keeps historical blocks and signatures. The gap size also tells you how much history you need to store yourself to be self-sufficient."
        ],
        "table": {
          "head": [
            "Method",
            "What it measures",
            "Typical use"
          ],
          "rows": [
            [
              "getFirstAvailableBlock",
              "Oldest slot this node can serve a block for",
              "Choose a backfill start slot"
            ],
            [
              "minimumLedgerSlot",
              "Lowest slot retained in the ledger",
              "Check ledger bounds before low-slot queries"
            ],
            [
              "getBlocks",
              "Slots with blocks in a requested range",
              "Verify actual availability in a range"
            ]
          ]
        }
      },
      {
        "h": "Why history depth differs by endpoint",
        "p": [
          "Standard RPC nodes keep only a limited window of blocks and signatures because storage is expensive. Archive RPCs, indexers and providers with historical APIs keep much more. If you need a specific old block or transaction, check getFirstAvailableBlock first so you know whether to ask this node or another source. The same idea applies to signature history: an old signature may return null on a pruned RPC while an archive endpoint still has it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does getFirstAvailableBlock return?",
        "a": "The lowest slot for which the node can serve a block through getBlock. Any lower slot would fail or be unavailable from that node."
      },
      {
        "q": "Why do getFirstAvailableBlock and minimumLedgerSlot differ?",
        "a": "minimumLedgerSlot is the lowest slot in the ledger, which can include slots without blocks; getFirstAvailableBlock is the oldest slot that actually has a servable block."
      },
      {
        "q": "Does a node with a low first block keep full history?",
        "a": "Not necessarily. It may still prune transaction details or not index every signature, so check specific methods for the slot you need."
      },
      {
        "q": "How do I get older blocks for an indexer?",
        "a": "Use an archive RPC or a historical data provider; standard nodes prune older blocks and cannot serve them."
      }
    ],
    "links": [
      {
        "h": "/errors/block-not-available-for-slot-32004.html",
        "t": "Block not available for slot",
        "d": "The error returned when asking for a slot this node cannot serve."
      },
      {
        "h": "/qa/crypto-soldev-getsignaturestatuses-history-null.html",
        "t": "Why old signature statuses are null",
        "d": "How pruned history affects signature lookups."
      },
      {
        "h": "/qa/crypto-soldev-getblocks-skipped-slot-gaps.html",
        "t": "getBlocks and skipped slots",
        "d": "How to page through available blocks without hitting gaps."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getslotleaders-upcoming-leaders",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Validators",
    "question": "How do I get the upcoming block producers with getSlotLeaders?",
    "shortQ": "Call getSlotLeaders with a start slot and a limit from 1 to 5,000. It returns the validator identity pubkeys scheduled to produce each consecutive slot in order. The node keeps leader schedules for only ten epochs (next, current and eight before), so a start slot outside that range returns an invalid slot range error.",
    "title": "Solana getSlotLeaders: Upcoming Slot Producers | AutoCat",
    "desc": "getSlotLeaders returns the validator identity scheduled for each slot in a range of up to 5,000 slots, as long as the schedule epoch is within the node's ten-epoch window.",
    "keywords": "solana getSlotLeaders, upcoming slot leader, leader schedule rpc, solana slot leader limit 5000, leader schedule epochs 10, getSlotLeader",
    "lede": "Only the validator assigned to a given slot can produce its block. <code>getSlotLeaders</code> returns that assignment for a contiguous range: an array of validator identity pubkeys, one per slot in order. Bots and wallets use it to see who will produce the next few slots, to time transaction submission, or to contact the right validator. It is the short-range companion to <code>getLeaderSchedule</code>, which returns a whole epoch.",
    "short": [
      {
        "b": "Start slot and limit.",
        "t": "Pass the first slot and how many consecutive slots you want, from 1 to 5,000."
      },
      {
        "b": "One identity per slot.",
        "t": "The result is an array of validator identity pubkeys in slot order; the same leader can appear many times in a row."
      },
      {
        "b": "Ten epochs of schedule are kept.",
        "t": "A start slot outside the current epoch, next epoch and eight earlier epochs fails with an invalid slot range error."
      }
    ],
    "blocks": [
      {
        "h": "Calling getSlotLeaders",
        "p": [
          "Get a recent slot from getSlot, then ask for the next leaders. Each position in the returned array corresponds to startSlot plus its index. The result entries are validator identities, the same key shown as <code>nodePubkey</code> in getVoteAccounts, not vote account addresses."
        ],
        "code": {
          "lines": [
            "const slot = await connection.getSlot();",
            "const leaders = await connection.getSlotLeaders(slot, 10);",
            "leaders.forEach((id, i) => console.log(\"slot\", slot + i, \"leader\", id.toBase58()));",
            "const currentLeader = await connection.getSlotLeader();",
            "console.log(\"current\", currentLeader);"
          ]
        }
      },
      {
        "h": "Limits and errors to expect",
        "p": [
          "The allowed limit range is 1 to 5,000 slots. A start slot in an epoch that the node no longer keeps returns JSON-RPC error -32602 with a message that the leader schedule for that epoch is unavailable. This is common with hard-coded example slots from tutorials: they age out after about two and a half weeks. Always read a recent slot first and use it as the start."
        ],
        "table": {
          "head": [
            "Parameter",
            "Rule"
          ],
          "rows": [
            [
              "start slot",
              "Required u64; must fall within the ten-epoch schedule window"
            ],
            [
              "limit",
              "Required u64; allowed range 1 to 5,000"
            ],
            [
              "result",
              "Array of identity pubkeys, one per consecutive slot"
            ],
            [
              "-32602 error",
              "Leader schedule for the slot's epoch is unavailable"
            ]
          ]
        }
      },
      {
        "h": "How clients use the schedule",
        "p": [
          "A typical use is to see whether your transaction's destination leader is close to its slot. If a long rotation is ending and the next leader is the one your RPC is nearest to, submitting a little later can land faster. Another use is sending a Jito bundle or direct TPU packet to the leader for the next slot. Remember that schedules list the assigned leaders only; if the assigned validator is offline the slot can be skipped and the next leader produces the next block."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the maximum limit for getSlotLeaders?",
        "a": "5,000 slots. The minimum is 1, and the call returns one validator identity per consecutive slot."
      },
      {
        "q": "Why do I get an invalid slot range error?",
        "a": "The start slot's epoch is outside the ten epochs of leader schedules a node keeps: the next epoch, the current one, and eight previous ones."
      },
      {
        "q": "Are the returned keys vote accounts?",
        "a": "No. They are validator identity pubkeys, the same values as nodePubkey in getVoteAccounts, not vote account addresses."
      },
      {
        "q": "How is getSlotLeader different?",
        "a": "getSlotLeader returns a single identity for the current slot, while getSlotLeaders returns one identity for each slot in a range."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getleaderschedule-432000-assignments.html",
        "t": "The full-epoch leader schedule",
        "d": "How getLeaderSchedule returns assignments for all 432,000 slots of an epoch."
      },
      {
        "h": "/qa/crypto-soldev-getclusternodes-sockets-fields.html",
        "t": "Cluster node sockets",
        "d": "Finding the identity keys and network addresses of validators."
      },
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "Slots and block height",
        "d": "Why a scheduled leader slot can still produce no block."
      }
    ]
  },
  {
    "slug": "crypto-soldev-gettransactioncount-block-count",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "What does getTransactionCount count on Solana?",
    "shortQ": "getTransactionCount returns the cumulative number of transactions the ledger has processed up to the node's current point. It is a running total from genesis, not a per-block count and not a rate; take the difference between two samples to measure how many transactions landed over an interval.",
    "title": "Solana getTransactionCount: Cumulative Transaction Count | AutoCat",
    "desc": "Solana getTransactionCount returns the running total of transactions processed in the ledger. Subtract two samples to get the number of transactions in an interval.",
    "keywords": "solana getTransactionCount, cumulative transactions solana, solana transaction count rpc, transactions per second solana, ledger transaction total",
    "lede": "Solana's ledger keeps a cumulative count of transactions processed since genesis, exposed as <code>getTransactionCount</code>. The number is large and only grows. On its own it cannot tell you throughput; the useful measurement is the difference between two calls, divided by the slots or seconds between them. Knowing that it is cumulative and ledger-wide prevents the classic mistake of reading it as the transaction count of the current block.",
    "short": [
      {
        "b": "It is a running total.",
        "t": "The value starts at zero at genesis and counts every processed transaction, including failed ones that were included on chain."
      },
      {
        "b": "Difference gives activity.",
        "t": "Subtract a sample taken a few seconds earlier to count transactions in that interval."
      },
      {
        "b": "It is not per epoch or per block.",
        "t": "For block contents use getBlock; for rate limits and fees use priority fee and block metrics."
      }
    ],
    "blocks": [
      {
        "h": "Measuring transactions per second",
        "p": [
          "Take a sample of the count and the current slot, wait a short interval, and take another. The difference in count divided by the difference in slots (or by elapsed seconds) gives an average rate. Because line is only an average across the interval, short spikes need small intervals and repeated samples."
        ],
        "code": {
          "lines": [
            "const c1 = await connection.getTransactionCount();",
            "const s1 = await connection.getSlot();",
            "await new Promise(r => setTimeout(r, 10000));",
            "const c2 = await connection.getTransactionCount();",
            "const s2 = await connection.getSlot();",
            "console.log(\"tx per slot\", (c2 - c1) / (s2 - s1));",
            "console.log(\"tx per second (approx)\", (c2 - c1) / 10);"
          ]
        }
      },
      {
        "h": "What counts as a transaction",
        "p": [
          "The ledger count includes every transaction that was executed in a block, including failed transactions and votes, and excludes transactions that were rejected before execution. It is cumulative per cluster: devnet and testnet have their own totals, and a local validator starts near zero and grows with your own test traffic. The number is reported by the node serving the call, so a lagging node's count is slightly behind."
        ],
        "table": {
          "head": [
            "Question",
            "Use"
          ],
          "rows": [
            [
              "How busy is the network now?",
              "Difference in getTransactionCount over time"
            ],
            [
              "What is in this block?",
              "getBlock with transaction details"
            ],
            [
              "What did this program do today?",
              "getSignaturesForAddress on the program or getTransactionsForAddress"
            ],
            [
              "How many transactions per second?",
              "Count delta divided by time or slot delta"
            ]
          ]
        }
      },
      {
        "h": "Caveats when reading the number",
        "p": [
          "The value is a u64 and can exceed the safe integer range for common JSON parsers only in the far future, but JavaScript numbers handle the current value exactly enough for subtraction. Two quick calls to different RPC providers can show different counts because one node is a few slots behind. Always read the counter and the slot from the same endpoint to keep the pair consistent."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is getTransactionCount per second or cumulative?",
        "a": "It is cumulative from genesis. Divide the difference between two samples by the elapsed time to get transactions per second."
      },
      {
        "q": "Do failed transactions count?",
        "a": "Yes. Transactions included in a block that fail during execution are still processed by the ledger and included in the running total."
      },
      {
        "q": "Why does the number differ between RPC providers?",
        "a": "Each node reports the count up to the slot it has processed, so a node that is slightly behind returns a slightly lower number."
      },
      {
        "q": "Does it count votes?",
        "a": "Yes. Vote transactions are normal transactions on Solana and are included in the ledger's cumulative transaction count."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-failed-transaction-census.html",
        "t": "How many Solana transactions fail",
        "d": "Failed transactions that are included on chain."
      },
      {
        "h": "/qa/crypto-soldev-getblocks-skipped-slot-gaps.html",
        "t": "getBlocks and slot gaps",
        "d": "How to read block-by-block counts when slots are skipped."
      },
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "Slot vs block height",
        "d": "Why the slot counter grows faster than block height."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getparsedtransaction-token-balances",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why do parsed token balances differ from raw getTransaction amounts?",
    "shortQ": "With jsonParsed encoding the RPC adds preTokenBalances and postTokenBalances with mint, owner and uiTokenAmount already decoded. Raw encoding has only SOL preBalances and postBalances in lamports, so token movements must be derived by decoding token instructions or fetching the token accounts yourself.",
    "title": "Parsed vs Raw Solana Transaction Token Balances | AutoCat",
    "desc": "jsonParsed getTransaction adds preTokenBalances and postTokenBalances with decimals and UI amounts; raw responses only show lamport balances and require manual decoding.",
    "keywords": "solana getTransaction jsonParsed token balances, preTokenBalances postTokenBalances, uiTokenAmount, solana transaction raw encoding, getParsedTransaction",
    "lede": "A Solana transaction's raw metadata records only lamport changes for accounts. Token balances are separate: an SPL token balance lives in the token account's data, not in the system lamports. The RPC can do that bookkeeping for you when you ask for <code>jsonParsed</code> encoding, which is why a parsed transaction shows token balances while the raw response seems to omit them.",
    "short": [
      {
        "b": "Parsed adds token balance rows.",
        "t": "preTokenBalances and postTokenBalances list owner, mint, programId and uiTokenAmount with decimals already applied."
      },
      {
        "b": "Raw shows lamports only.",
        "t": "Without parsing you see preBalances and postBalances for SOL plus instructions, logs and loaded addresses."
      },
      {
        "b": "Decimals come from the mint.",
        "t": "uiAmount and uiAmountString are computed using each mint's decimals, which is why the same integer can look different across tokens."
      }
    ],
    "blocks": [
      {
        "h": "What each encoding gives you",
        "p": [
          "Raw <code>json</code> or <code>base64</code> transactions give you <code>meta.preBalances</code> and <code>meta.postBalances</code>, which are lamport balances for all account keys including the fee payer. Token movement appears only as instruction data and account list entries. Parsed transactions keep all of that and add the token balance arrays, decoded instructions and a flattened account list."
        ],
        "table": {
          "head": [
            "Field",
            "Raw encoding",
            "jsonParsed encoding"
          ],
          "rows": [
            [
              "preBalances / postBalances",
              "Lamports for each account",
              "Lamports for each account"
            ],
            [
              "preTokenBalances / postTokenBalances",
              "Not present",
              "Mint, owner, programId, uiTokenAmount per token account"
            ],
            [
              "Instructions",
              "Program ID + raw data",
              "Decoded when the program is recognised"
            ],
            [
              "Loaded addresses",
              "Separate list for v0",
              "Merged into the account list"
            ]
          ]
        }
      },
      {
        "h": "Reading parsed token balances",
        "p": [
          "Fetch a transaction with <code>encoding: \"jsonParsed\"</code> and <code>maxSupportedTransactionVersion: 0</code>. Compare entries with the same <code>accountIndex</code> in pre and post arrays to see how each token account changed. A missing post entry for an account that was closed shows as absent rather than zero."
        ],
        "code": {
          "lines": [
            "const tx = await connection.getParsedTransaction(sig, {",
            "  maxSupportedTransactionVersion: 0,",
            "  commitment: \"confirmed\"",
            "});",
            "const pre = tx.meta.preTokenBalances || [];",
            "const post = tx.meta.postTokenBalances || [];",
            "console.log(post.map(b => b.uiTokenAmount.uiAmountString, b.mint, b.owner));"
          ]
        }
      },
      {
        "h": "Why amounts can still disagree with a wallet",
        "p": [
          "A parsed transaction only shows the accounts the transaction touched, and it shows every one of them, including pool vaults, fee accounts and accounts that are not yours. A wallet showing only your portfolio filters by owner. Token-2022 transfer fees can also make the received ui amount lower than the sent amount, and if a transaction is wrapped in an inner instruction, the token balance rows still include it. When parsed output is unavailable for a Token-2022 account with an unusual extension, fall back to reading the token account directly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does getParsedTransaction cost more than getTransaction?",
        "a": "It is the same underlying lookup with decoding added; the RPC payload is larger because parsed structures repeat mint and owner fields."
      },
      {
        "q": "Why are there token balances for accounts I do not own?",
        "a": "The transaction touched those accounts, such as a DEX pool vault or a fee account, so their pre and post token balances are included."
      },
      {
        "q": "Why do preBalances and postBalances not show my token change?",
        "a": "Those arrays are lamport balances for SOL only. Token amounts live in preTokenBalances and postTokenBalances or in the token account data itself."
      },
      {
        "q": "Do parsed token balances include inner instruction transfers?",
        "a": "Yes. They reflect the account state before and after the whole transaction, including transfers made from inner CPI instructions."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getaccountinfo-base64-zstd-vs-jsonparsed.html",
        "t": "base64+zstd vs jsonParsed accounts",
        "d": "How account encoding choices work for the same data."
      },
      {
        "h": "/qa/solana-token-amount-decimals-uiamount.html",
        "t": "Why token balances are huge integers",
        "d": "Raw token amounts versus decimals and uiAmount."
      },
      {
        "h": "/qa/crypto-soldev-gettransaction-meta-err-failed.html",
        "t": "Reading meta.err on failed transactions",
        "d": "The other important part of a getTransaction response."
      }
    ]
  },
  {
    "slug": "crypto-soldev-mincontextslot-stale-reads",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "What does minContextSlot do in a Solana RPC request?",
    "shortQ": "minContextSlot tells the RPC not to serve a read until its bank is at least at that slot, or wait for it. It prevents reading stale state right after a transaction confirmed at slot X: pass the slot you saw confirmed as minContextSlot and the node answers from a bank at least that new. If the node cannot reach the slot it returns an error.",
    "title": "Solana minContextSlot: Avoid Stale Account Reads | AutoCat",
    "desc": "minContextSlot makes a Solana RPC wait until it has processed at least that slot before answering, preventing stale reads after a confirmed transaction. Learn when to set it.",
    "keywords": "solana minContextSlot, solana stale read, context slot rpc, minimum context slot not reached, read your writes solana, getAccountInfo minContextSlot",
    "lede": "After a transaction confirms you want to read the new balance, but the RPC you call next may be a slot behind the node that confirmed it. Instead of sleeping and retrying, pass <code>minContextSlot</code> in the request config. The node compares its current bank slot to that minimum and either answers from a state at or after it, or holds the request until it catches up. Load-balanced endpoints depend on this option to avoid stale reads.",
    "short": [
      {
        "b": "It sets a slot floor for reads.",
        "t": "The node will not answer from a bank older than minContextSlot."
      },
      {
        "b": "Pass the confirmation slot.",
        "t": "Use the slot returned with the transaction status or signature as the minimum for the follow-up read."
      },
      {
        "b": "Too high returns an error.",
        "t": "If the node cannot reach that slot within its wait, you get JSON-RPC error -32016 Minimum context slot has not been reached."
      }
    ],
    "blocks": [
      {
        "h": "How it is passed",
        "p": [
          "Any read that returns a context slot accepts a config object with <code>minContextSlot</code>: getAccountInfo, getBalance, getTokenAccountBalance, getProgramAccounts, simulateTransaction and others. You are asserting that any state you receive must reflect at least slot N."
        ],
        "code": {
          "lines": [
            "// after sendTransaction + confirmation returned slot 325000100",
            "const balance = await connection.getBalance(pubkey, {",
            "  minContextSlot: confirmedSlot,",
            "  commitment: \"confirmed\"",
            "});",
            "// the response context.slot is >= confirmedSlot"
          ]
        }
      },
      {
        "h": "Where it matters most",
        "p": [
          "Load-balanced RPC pools route consecutive requests to different nodes. A transaction might land through node A at slot N, while your follow-up getTokenAccountBalance goes to node B that is still at N-2. minContextSlot removes that race by refusing the older state. It matters for swaps followed by balance reads, deposit crediting, and any time you need read-your-writes consistency."
        ],
        "table": {
          "head": [
            "Situation",
            "Use minContextSlot?"
          ],
          "rows": [
            [
              "Balance after your own confirmed transaction",
              "Yes, pass the confirmation slot"
            ],
            [
              "Displaying a portfolio that can lag one slot",
              "Optional"
            ],
            [
              "Transaction simulation before signing",
              "Yes, so the simulation sees your latest state"
            ],
            [
              "Querying historical state at an old slot",
              "No, use an archive and a slot-specific call"
            ]
          ]
        }
      },
      {
        "h": "When the node is too far behind",
        "p": [
          "If the node's bank has not reached the requested slot within the server's wait, the RPC returns error <code>-32016</code> with the message that the minimum context slot has not been reached. That is different from a stale answer: it means this endpoint could not satisfy your freshness requirement, so retry against another endpoint or after a short delay. Keep minContextSlot no higher than the last slot you actually saw confirmed to avoid ordering errors."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does minContextSlot actually do?",
        "a": "It sets a lower bound on the slot state the RPC may answer from, so the node waits for or refuses stale banks below that slot."
      },
      {
        "q": "Which methods accept minContextSlot?",
        "a": "Most read methods that return a context slot, including getAccountInfo, getBalance, getProgramAccounts, getTokenAccountsByOwner and simulateTransaction."
      },
      {
        "q": "What error appears if the slot is not reached?",
        "a": "JSON-RPC error -32016 with a message like Minimum context slot has not been reached, meaning the node could not catch up in time."
      },
      {
        "q": "Is minContextSlot the same as commitment?",
        "a": "No. Commitment chooses how finalized the answer must be, while minContextSlot sets how fresh the node's bank must be in absolute slot terms."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "getSlot versus getBlockHeight",
        "d": "Slot and block height differences behind stale reads."
      },
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "Processed, confirmed and finalized",
        "d": "How commitment and slot freshness work together."
      },
      {
        "h": "/qa/crypto-soldev-solana-transaction-status-poll-pattern.html",
        "t": "Solana transaction status polling",
        "d": "Polling patterns that avoid stale or null status reads."
      }
    ]
  },
  {
    "slug": "crypto-soldev-unitsconsumed-compute-used",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Compute",
    "question": "How do I read unitsConsumed to see compute units used?",
    "shortQ": "simulateTransaction returns unitsConsumed in its result value, and a landed transaction reports the same figure as meta.computeUnitsConsumed. Each inner instruction can also report compute units. Use these numbers to set a tight setComputeUnitLimit instead of leaving the default, which reduces the priority fee you pay.",
    "title": "Solana unitsConsumed: Compute Units Actually Used | AutoCat",
    "desc": "Solana reports the compute units a transaction used as unitsConsumed in simulateTransaction and computeUnitsConsumed in getTransaction meta, inner instructions included.",
    "keywords": "solana unitsConsumed, computeUnitsConsumed, simulateTransaction units, solana compute unit limit, setComputeUnitLimit estimate, solana inner instruction compute",
    "lede": "Every Solana instruction has a compute unit budget, and a transaction pays its priority fee on the limit written into the transaction, not on the units it actually used. That makes measuring usage valuable: <code>simulateTransaction</code> returns <code>unitsConsumed</code> before you send, and a confirmed transaction's metadata carries <code>computeUnitsConsumed</code>. Set the limit close to that number and your fee drops without hurting success.",
    "short": [
      {
        "b": "Simulation gives unitsConsumed.",
        "t": "The value field of simulateTransaction includes unitsConsumed for the whole transaction."
      },
      {
        "b": "Landed transactions show computeUnitsConsumed.",
        "t": "meta.computeUnitsConsumed in getTransaction reports the same total."
      },
      {
        "b": "Use it to set the limit.",
        "t": "Add a small margin over the simulated number and put it in a ComputeBudget setComputeUnitLimit instruction."
      }
    ],
    "blocks": [
      {
        "h": "Reading the numbers from simulation and from the chain",
        "p": [
          "Simulate the signed or unsigned transaction with <code>sigVerify: false</code> and <code>replaceRecentBlockhash: true</code> if the blockhash is stale. The value object includes <code>err</code>, <code>logs</code>, <code>accounts</code> and <code>unitsConsumed</code>. After sending, fetch the transaction and read <code>meta.computeUnitsConsumed</code>; inner instruction entries also carry their own compute unit counts for detailed profiling."
        ],
        "code": {
          "lines": [
            "const sim = await connection.simulateTransaction(tx, { sigVerify: false, replaceRecentBlockhash: true });",
            "console.log(sim.value.err, sim.value.unitsConsumed);",
            "",
            "const landed = await connection.getTransaction(sig, { maxSupportedTransactionVersion: 0 });",
            "console.log(landed.meta.computeUnitsConsumed);"
          ]
        }
      },
      {
        "h": "Default budget versus an explicit limit",
        "p": [
          "Without a setComputeUnitLimit instruction, each top-level instruction is given a default budget (200,000 units is the common default per instruction). Many swaps use far fewer, so the priority fee, which is priced on the total limit, is inflated. The table shows the effect at a fixed price per unit."
        ],
        "table": {
          "head": [
            "Compute unit limit",
            "Price (micro-lamports per CU)",
            "Priority fee in lamports"
          ],
          "rows": [
            [
              "1,400,000 (typical default cap)",
              "1,000",
              "1,400"
            ],
            [
              "200,000",
              "1,000",
              "200"
            ],
            [
              "120,000 (measured swap)",
              "1,000",
              "120"
            ]
          ]
        }
      },
      {
        "h": "Choosing a safe margin",
        "p": [
          "Compute usage can vary with account state, so do not set the limit to the bare simulated number. A common practice is to add 10 to 20 percent, or roughly 1.1x to 1.2x, then verify with another simulation against fresh state. If a transaction fails with compute budget exceeded, compare meta.computeUnitsConsumed with your limit before raising it; an out-of-compute failure means the program stopped early and may need a slightly higher limit or fewer operations."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where do I find unitsConsumed after a transaction lands?",
        "a": "In the getTransaction response under meta.computeUnitsConsumed, or per inner instruction inside meta.innerInstructions."
      },
      {
        "q": "Does a lower compute unit limit reduce my fee?",
        "a": "Yes. The priority fee is the compute unit limit multiplied by the price, so a limit close to actual usage lowers the fee at the same price."
      },
      {
        "q": "Why does simulation report different compute units than the landed transaction?",
        "a": "Account state and branch paths can differ between simulation and execution, so usage can shift slightly; leave a margin above the simulated figure."
      },
      {
        "q": "What happens if the limit is too low?",
        "a": "The transaction fails with compute budget exceeded and the program may not finish; it still costs the base fee and any priority fee charged before failing."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-priority-fee-cu-limit-explained.html",
        "t": "Priority fee and compute unit limit",
        "d": "How the limit multiplies with the price to set your fee."
      },
      {
        "h": "/qa/solana-compute-unit-limit-exceeded.html",
        "t": "Exceeded maximum computation units",
        "d": "What happens when the limit is too low."
      },
      {
        "h": "/qa/crypto-soldev-setcomputeunitprice-units.html",
        "t": "setComputeUnitPrice units",
        "d": "The micro-lamport unit used in the price formula."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getrecentblockhash-deprecated",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why is getRecentBlockhash deprecated in @solana/web3.js?",
    "shortQ": "getRecentBlockhash returned a blockhash plus a legacy fee calculator that no longer reflects Solana fees. It was deprecated in favor of getLatestBlockhash, which returns the blockhash together with lastValidBlockHeight so a client can tell when the hash expires. Use getLatestBlockhash everywhere instead.",
    "title": "Solana getRecentBlockhash Deprecated: Use getLatestBlockhash | AutoCat",
    "desc": "getRecentBlockhash is deprecated because its fee calculator is obsolete. getLatestBlockhash returns a blockhash and lastValidBlockHeight, the two values transaction expiry needs.",
    "keywords": "getRecentBlockhash deprecated, getLatestBlockhash, solana lastValidBlockHeight, web3.js blockhash expiry, solana fee calculator removed",
    "lede": "Older Solana examples call <code>connection.getRecentBlockhash()</code>, which returns a blockhash and a fee calculator. The fee calculator assumed the old flat fee model, so its numbers stopped meaning anything once priority fees became the norm, and the method was deprecated. Its replacement, <code>getLatestBlockhash</code>, returns the blockhash and a <code>lastValidBlockHeight</code> that clients can compare with block height to know when a transaction has expired.",
    "short": [
      {
        "b": "The fee calculator is gone.",
        "t": "Recent blockhash used to include a fee calculator for a legacy fee model; fees are now set in ComputeBudget instructions."
      },
      {
        "b": "Use getLatestBlockhash.",
        "t": "It returns a blockhash plus lastValidBlockHeight from a chosen commitment."
      },
      {
        "b": "Store lastValidBlockHeight.",
        "t": "Pass it to confirmTransaction or compare it with getBlockHeight to stop resending expired transactions."
      }
    ],
    "blocks": [
      {
        "h": "The old call versus the new one",
        "p": [
          "The replacement is a drop-in for block retrieval, and it takes a commitment. The result contains <code>blockhash</code> and <code>lastValidBlockHeight</code>. The blockhash is used in the message; the block height tells you when the cluster will stop accepting it, which is what confirmation loops need to exit cleanly."
        ],
        "code": {
          "lines": [
            "// deprecated",
            "// const { blockhash } = await connection.getRecentBlockhash();",
            "",
            "const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash(\"confirmed\");",
            "tx.recentBlockhash = blockhash;",
            "tx.feePayer = payer.publicKey;",
            "tx.sign(payer);",
            "await connection.confirmTransaction({ signature, blockhash, lastValidBlockHeight }, \"confirmed\");"
          ]
        }
      },
      {
        "h": "Why the fee calculator was removed",
        "p": [
          "Solana originally charged a flat fee per signature and the fee calculator exposed that constant, along with a lamports-per-signature estimate. Today the fee has two parts: the 5,000-lamport base fee per signature and a priority fee determined by the compute unit limit and price in the transaction. There is no single fee per signature to calculate ahead of the message, so the field was misleading."
        ],
        "table": {
          "head": [
            "Old API",
            "New API",
            "Difference"
          ],
          "rows": [
            [
              "getRecentBlockhash()",
              "getLatestBlockhash(commitment)",
              "No fee calculator; adds lastValidBlockHeight"
            ],
            [
              "blockhash only",
              "blockhash + lastValidBlockHeight",
              "Lets clients detect expiry without guessing"
            ],
            [
              "Fee calculator feeCalculator",
              "getFeeForMessage(message)",
              "Exact fee now comes from the compiled message"
            ]
          ]
        }
      },
      {
        "h": "Migrating existing code",
        "p": [
          "Search for <code>getRecentBlockhash</code> and <code>feeCalculator</code>. Replace the call with <code>getLatestBlockhash</code> and pass both returned values into <code>confirmTransaction</code> where supported. If you display a fee before signing, call <code>getFeeForMessage</code> on the compiled message instead of reading a calculator. Some SDKs now type the old method as deprecated or omit it entirely, so removing it also fixes build warnings."
        ]
      }
    ],
    "faq": [
      {
        "q": "What replaced getRecentBlockhash?",
        "a": "getLatestBlockhash. It returns the blockhash and lastValidBlockHeight, and takes an optional commitment level."
      },
      {
        "q": "Why was the fee calculator wrong?",
        "a": "It described the old flat fee model; today's fee includes priority fees from the message's ComputeBudget instructions, so no single calculator value is accurate."
      },
      {
        "q": "What is lastValidBlockHeight used for?",
        "a": "It is the block height after which the blockhash expires; confirmation loops compare it with getBlockHeight to stop resending an expired transaction."
      },
      {
        "q": "Is getLatestBlockhash commitment-specific?",
        "a": "Yes. Pass processed, confirmed or finalized; the returned blockhash and expiry come from the node's state at that commitment."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-solana-block-height-expired-retry.html",
        "t": "Block height expired and retry",
        "d": "Handling expiry with block height and last valid block height."
      },
      {
        "h": "/qa/solana-blockhash-not-found-150-blocks.html",
        "t": "BlockhashNotFound after a minute",
        "d": "What happens when you reuse an expired blockhash."
      },
      {
        "h": "/qa/crypto-soldev-getfeeformessage-fee-calc.html",
        "t": "Fee from a compiled message",
        "d": "The replacement for the old fee calculator."
      }
    ]
  },
  {
    "slug": "crypto-soldev-public-rpc-rate-limit-403",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why does api.mainnet-beta.solana.com rate-limit or block requests?",
    "shortQ": "api.mainnet-beta.solana.com is a shared public endpoint with no API key, so it applies per-IP rate limits and blocks abusive traffic with HTTP 429 or 403. It is meant for testing and light reads, not production traffic. For apps, use a dedicated provider with an API key, or run your own RPC node.",
    "title": "Solana Public RPC: Rate Limits and 403 Blocks | AutoCat",
    "desc": "api.mainnet-beta.solana.com is a free shared Solana endpoint subject to rate limits and 403 blocks. Here is why requests fail and what to use in production instead.",
    "keywords": "api.mainnet-beta.solana.com rate limit, solana public rpc 429, solana rpc 403 forbidden, solana public rpc blocked, free solana rpc endpoint",
    "lede": "The default Solana endpoint many tutorials use is a public good: one host shared by every client without an API key. It cannot serve production polling, websocket subscriptions and transaction spam from thousands of users at once, so it enforces per-IP limits and will return 429 Too Many Requests or 403 Forbidden when traffic is abusive. Switching to a dedicated provider or your own node is the fix.",
    "short": [
      {
        "b": "It is a shared endpoint.",
        "t": "No API key means limits are applied per IP address, and heavy callers are throttled or blocked."
      },
      {
        "b": "429 and 403 are expected.",
        "t": "Bursts, batch calls and aggressive polling trigger rate limits; blocks usually follow repeated abuse."
      },
      {
        "b": "Use a dedicated provider for apps.",
        "t": "Providers issue per-project keys with higher quotas, websockets and add-ons such as DAS or enhanced APIs."
      }
    ],
    "blocks": [
      {
        "h": "What hits the limit first",
        "p": [
          "Public endpoints are most sensitive to high-frequency polling, large getProgramAccounts scans, repeated transaction simulations and long-lived websocket subscriptions. A wallet refreshing every few seconds across several devices behind one office NAT can drain the same IP quota. Retrying immediately in a tight loop makes the block worse rather than better."
        ],
        "table": {
          "head": [
            "Symptom",
            "HTTP status",
            "Likely cause"
          ],
          "rows": [
            [
              "Rate limit",
              "429",
              "Too many requests per second from the IP or project"
            ],
            [
              "Forbidden",
              "403",
              "Abuse block, region restriction or disallowed method"
            ],
            [
              "Timeout",
              "504",
              "Node overloaded or request too heavy such as unfiltered getProgramAccounts"
            ],
            [
              "Slow or stale reads",
              "200",
              "Public node under load or behind the tip"
            ]
          ]
        }
      },
      {
        "h": "Fixing a client that hits the public RPC",
        "p": [
          "First, switch the connection URL to a provider endpoint with your own key or to a node you run. Then add backoff for 429 responses: wait, retry with jitter, and reduce polling frequency. Cache results that do not change every slot, use commitment levels that fit the task, and replace getProgramAccounts scans with indexed APIs when possible."
        ],
        "code": {
          "lines": [
            "const connection = new Connection(process.env.SOLANA_RPC_URL, {",
            "  commitment: \"confirmed\",",
            "  disableRetryOnRateLimit: false",
            "});",
            "// on 429, read Retry-After if present and back off with jitter",
            "// public default: https://api.mainnet-beta.solana.com (devnet: api.devnet.solana.com)"
          ]
        }
      },
      {
        "h": "Free alternatives and when they are enough",
        "p": [
          "Public endpoints remain fine for learning, one-off scripts and low-volume demos. Several providers also offer free tiers with an API key and modest request quotas, which are a better default for a small app. Anything with real users, websocket subscriptions or transaction sending needs a paid tier or self-hosted node, because a single IP-level limit of a shared pool can take your whole service offline at once."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I get 403 from api.mainnet-beta.solana.com?",
        "a": "The public endpoint blocks traffic it considers abusive, such as high-volume retries, disallowed methods or traffic that violated its rate limits repeatedly."
      },
      {
        "q": "Is the public RPC good enough for production?",
        "a": "No. It is shared, rate-limited per IP and offers no SLA; production apps use a keyed provider or a self-hosted node."
      },
      {
        "q": "What should replace api.mainnet-beta.solana.com?",
        "a": "A provider endpoint with your own API key, or your own validator RPC, chosen for the methods and history depth you need."
      },
      {
        "q": "Does a 429 mean my transaction was rejected?",
        "a": "No. A rate limit on an RPC call says nothing about on-chain state; check the transaction signature status before resending."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "The rate-limit error from Solana RPC endpoints."
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "Batching reads without hitting 429",
        "d": "How to pace and batch account reads."
      },
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "Why an RPC endpoint blocks a request with 403."
      }
    ]
  },
  {
    "slug": "crypto-soldev-logssubscribe-mentions-wallet",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · WebSocket",
    "question": "How do I watch a wallet's swaps with logsSubscribe and mentions?",
    "shortQ": "Call logsSubscribe over the WebSocket with a filter object whose mentions array holds the wallet address. The RPC then pushes a notification with signature, slot, err and the program logs for any transaction mentioning that address, which you can parse for swap programs and token transfers. It is a coarse filter, so expect to decode logs yourself.",
    "title": "Solana logsSubscribe: Watch a Wallet's Swaps | AutoCat",
    "desc": "logsSubscribe with a mentions filter pushes logs for every Solana transaction that mentions an address, including swaps. Parse program invocations and errors to follow a wallet live.",
    "keywords": "solana logsSubscribe mentions, watch solana wallet swaps websocket, logsNotification, solana websocket filter, solana copy trade logs",
    "lede": "The <code>logsSubscribe</code> WebSocket method pushes the log lines of matching transactions as they are processed. With a <code>mentions</code> filter it matches transactions whose account list includes an address, which is the starting point for watching a wallet's swaps, deposits or program calls in real time. The notifications are logs rather than parsed token deltas, so your client turns log lines into actions.",
    "short": [
      {
        "b": "Mentions filter matches account keys.",
        "t": "A transaction that touches the address in any instruction, including as a token account owner, triggers a notification."
      },
      {
        "b": "Notifications carry logs and err.",
        "t": "Each logsNotification includes signature, slot, err and the log lines emitted by each program."
      },
      {
        "b": "Decode logs for swap details.",
        "t": "Look for program IDs such as Jupiter, Raydium or Orca in Program invoke lines, then read token balance changes with getTransaction."
      }
    ],
    "blocks": [
      {
        "h": "Subscribing with a mentions filter",
        "p": [
          "Send <code>logsSubscribe</code> with a filter of <code>{ mentions: [address] }</code>. Without a filter the subscription receives every transaction on the network, which no public endpoint will tolerate. Keep the returned subscription ID so you can call logsUnsubscribe when done."
        ],
        "code": {
          "lines": [
            "const ws = new WebSocket(\"wss://your-rpc.example\");",
            "ws.onopen = () => ws.send(JSON.stringify({",
            "  jsonrpc: \"2.0\", id: 1, method: \"logsSubscribe\",",
            "  params: [{ mentions: [walletAddress] }, { commitment: \"confirmed\" }]",
            "}));",
            "ws.onmessage = (m) => {",
            "  const msg = JSON.parse(m.data);",
            "  if (msg.method === \"logsNotification\") {",
            "    const { signature, err, logs, slot } = msg.params.result.value;",
            "    console.log(slot, signature, err, logs.length);",
            "  }",
            "};"
          ]
        }
      },
      {
        "h": "Turning logs into swap events",
        "p": [
          "The log lines follow a predictable pattern: <code>Program &lt;id&gt; invoke [1]</code> marks the start of a top-level instruction, nested calls increment the depth, and <code>Program &lt;id&gt; success</code> marks completion. A swap usually shows a Jupiter or DEX program ID and token program lines. Logs do not include amounts directly, so after a match fetch the transaction with getParsedTransaction to read preTokenBalances and postTokenBalances."
        ],
        "table": {
          "head": [
            "Log pattern",
            "Meaning"
          ],
          "rows": [
            [
              "Program &lt;id&gt; invoke [1]",
              "A top-level instruction started for that program"
            ],
            [
              "Program &lt;id&gt; invoke [2]",
              "An inner CPI call from the current instruction"
            ],
            [
              "Program &lt;id&gt; consumed ... of ...",
              "Compute units used by that invocation"
            ],
            [
              "Program &lt;id&gt; failed: ...",
              "The instruction failed with the shown error"
            ],
            [
              "Program &lt;id&gt; success",
              "The invocation completed successfully"
            ]
          ]
        }
      },
      {
        "h": "Limits and reliability tips",
        "p": [
          "A mention filter is broad: the address appears in every transaction your wallet touches, including failed ones. Check the <code>err</code> field to skip failures. Websocket connections drop occasionally, so reconnect, re-subscribe and backfill missed signatures with getSignaturesForAddress before processing live notifications. For high-volume copy trading, dedicated transaction streams from paid providers are more efficient than logsSubscribe on a shared endpoint."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does logsSubscribe mentions match token accounts owned by the wallet?",
        "a": "It matches transactions that mention the exact address in their account list. Token accounts have their own addresses, so subscribe to those too if you need them."
      },
      {
        "q": "Can I subscribe to all transactions on the network?",
        "a": "Technically the all filter exists, but real-time all-traffic subscriptions are heavy and generally disabled or rate-limited on shared RPC endpoints."
      },
      {
        "q": "Do logs contain the swap amount?",
        "a": "No. Logs show program calls and messages; token amounts come from preTokenBalances and postTokenBalances in the transaction metadata."
      },
      {
        "q": "What happens to my subscription if the connection drops?",
        "a": "The subscription is lost with the connection. Reconnect, call logsSubscribe again and backfill the signatures you missed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-websocket-subscription-dropped.html",
        "t": "WebSocket subscriptions dropping",
        "d": "Why Solana websocket subscriptions go silent and how to reconnect."
      },
      {
        "h": "/qa/solana-copy-trade-follow-wallet-realtime.html",
        "t": "Copy-trading a Solana wallet in real time",
        "d": "Watching a wallet's trades and acting on new signatures."
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "Paging signatures for a wallet",
        "d": "Backfilling transactions missed during a disconnect."
      }
    ]
  },
  {
    "slug": "crypto-soldev-accountsubscribe-token-balance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · WebSocket",
    "question": "Why does accountSubscribe fire on every token balance change?",
    "shortQ": "accountSubscribe watches one account's data and fires whenever its lamports, owner or data change. An SPL token balance is stored inside the token account's data, so any transfer, fee or mint touching that account rewrites the data and triggers a notification with the new bytes.",
    "title": "Solana accountSubscribe: Live Token Account Updates | AutoCat",
    "desc": "accountSubscribe pushes a notification whenever an account's lamports, owner or data change. For token accounts that means every balance change, delivered as raw base64 data.",
    "keywords": "solana accountSubscribe, accountNotification, watch spl token balance websocket, solana token account subscription, accountSubscribe base64",
    "lede": "There is no special \"balance subscription\" for SPL tokens on Solana. Instead, <code>accountSubscribe</code> watches a specific account and pushes its new state when it changes. Because a token account holds its balance in its data bytes, every transfer in or out fires a notification. You get the whole account payload and decode the balance yourself, usually with jsonParsed encoding or by reading the amount field at its known offset.",
    "short": [
      {
        "b": "Watch the token account, not the wallet.",
        "t": "SOL is held by the wallet account; an SPL balance lives in the associated token account, which has its own address."
      },
      {
        "b": "Every balance change fires.",
        "t": "Transfers, mints and burns rewrite the token account data, so each one produces a notification."
      },
      {
        "b": "Decode the notification payload.",
        "t": "With jsonParsed encoding the notification includes parsed info with the new amount and decimals."
      }
    ],
    "blocks": [
      {
        "h": "Subscribing to a token account",
        "p": [
          "Call <code>accountSubscribe</code> with the token account address and an encoding such as <code>jsonParsed</code>. The notification value includes <code>data</code>, <code>lamports</code>, <code>owner</code>, <code>executable</code> and <code>rentEpoch</code>. Compare the parsed <code>info.tokenAmount.amount</code> with the previous value to see the delta."
        ],
        "code": {
          "lines": [
            "ws.send(JSON.stringify({",
            "  jsonrpc: \"2.0\", id: 2, method: \"accountSubscribe\",",
            "  params: [tokenAccountAddress, { encoding: \"jsonParsed\", commitment: \"confirmed\" }]",
            "}));",
            "// on accountNotification:",
            "const info = msg.params.result.value.data.parsed.info;",
            "console.log(info.tokenAmount.amount, info.tokenAmount.uiAmountString);"
          ]
        }
      },
      {
        "h": "What fires and what does not",
        "p": [
          "Any write that changes the token account's data or lamports triggers it: an incoming transfer, an outgoing transfer, an approve that changes the delegate, a freeze, a burn, a close. A related account changing does not trigger it — if a wallet receives SOL, watch the wallet account; if it receives USDC, watch the USDC token account. When in doubt, derive the associated token account address for the wallet and mint and subscribe to that."
        ],
        "table": {
          "head": [
            "What you want to watch",
            "Account to subscribe"
          ],
          "rows": [
            [
              "SOL balance of a wallet",
              "The wallet's own address"
            ],
            [
              "USDC balance of a wallet",
              "The wallet's USDC associated token account"
            ],
            [
              "New token account created",
              "Watch the wallet or use logsSubscribe for ATA creation"
            ],
            [
              "Account closed",
              "A notification showing the account closed or data emptied"
            ]
          ]
        }
      },
      {
        "h": "Reliability and cost",
        "p": [
          "Each notification is a full account snapshot, not a delta, and busy token accounts such as DEX vaults can generate a notification every slot. Subscribing to a handful of personal accounts is cheap; subscribing to a busy pool vault is not. Like every websocket method, accountSubscribe is tied to the connection and lost on disconnect, so reconnect and compare with a fresh getAccountInfo after reconnecting to catch changes missed in between."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I subscribe to a wallet address and get its token balances?",
        "a": "No. accountSubscribe watches one account. A wallet address holds SOL; each token balance lives in that token's associated token account."
      },
      {
        "q": "Does it send deltas or full balances?",
        "a": "It sends the full account data and lamports after each change, so you calculate the difference from the previous notification."
      },
      {
        "q": "What encoding should I use for accountSubscribe?",
        "a": "jsonParsed is easiest for standard SPL and Token-2022 accounts; base64 works when you decode the account layout yourself."
      },
      {
        "q": "Do I get a notification for failed transactions?",
        "a": "No. A failed transaction does not change account state, so accountSubscribe only fires when state actually changes."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-phantom-balance-not-updating.html",
        "t": "Phantom balance not updating",
        "d": "Why a wallet can show a stale balance even after a confirmed change."
      },
      {
        "h": "/qa/solana-websocket-subscription-dropped.html",
        "t": "WebSocket subscription drops",
        "d": "Keeping account subscriptions alive across network drops."
      },
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "The 165-byte token account layout",
        "d": "Where the balance sits if you decode the raw account bytes."
      }
    ]
  },
  {
    "slug": "crypto-soldev-signaturesubscribe-never-fires",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · WebSocket",
    "question": "Why does signatureSubscribe never fire for a dropped transaction?",
    "shortQ": "signatureSubscribe pushes a notification only when the cluster confirms the signature or sees it fail. If the transaction is dropped before landing or its blockhash expires, nothing is confirmed, so no notification arrives. Always race the subscription against a timeout or lastValidBlockHeight check instead of waiting forever.",
    "title": "Solana signatureSubscribe: When Confirmation Never Arrives | AutoCat",
    "desc": "signatureSubscribe only notifies when a signature is confirmed or fails. A dropped transaction or expired blockhash produces no notification, so you need a timeout and retry path.",
    "keywords": "solana signatureSubscribe never fires, signatureNotification, solana transaction dropped websocket, confirm transaction timeout, signatureSubscribe lastValidBlockHeight",
    "lede": "After sending a transaction, the fastest way to learn it landed is a <code>signatureSubscribe</code> websocket subscription on its signature. It pushes a notification the moment the cluster confirms or rejects that signature. The catch is the silent case: if the transaction never reaches a leader or its blockhash expires, there is nothing to confirm, and the subscription simply stays quiet. Production confirmation code therefore combines the subscription with a deadline.",
    "short": [
      {
        "b": "It only fires on a result.",
        "t": "A notification arrives when the signature is confirmed or fails; dropped transactions produce none."
      },
      {
        "b": "Set a deadline.",
        "t": "Race the subscription against lastValidBlockHeight or a timeout, then check status and rebuild if needed."
      },
      {
        "b": "Blockhash expiry is the natural deadline.",
        "t": "Once the block height passes lastValidBlockHeight, the transaction can never land and you can stop waiting."
      }
    ],
    "blocks": [
      {
        "h": "How signatureSubscribe works",
        "p": [
          "Send the signature with an optional commitment and the RPC replies with a subscription ID. Later a <code>signatureNotification</code> arrives with <code>err</code> and the context slot. The value's err field is null for success or contains the transaction error. One shot is enough: once notified, the subscription ends."
        ],
        "code": {
          "lines": [
            "const subId = await connection.onSignature(sig, (result, ctx) => {",
            "  console.log(\"landed at slot\", ctx.slot, \"err\", result.err);",
            "}, \"confirmed\");",
            "",
            "// race against block height expiry",
            "const deadline = await waitUntilBlockHeight(connection, lastValidBlockHeight);",
            "if (!deadline) {",
            "  const st = await connection.getSignatureStatuses([sig], { searchTransactionHistory: true });",
            "  if (!st.value[0]) { /* expired: fetch new blockhash and rebuild */ }",
            "}"
          ]
        }
      },
      {
        "h": "Why a transaction gets dropped",
        "p": [
          "A transaction is dropped or never lands when its priority fee is too low for congestion, when it arrives after the current leader's slot, when its compute limit is too low so leaders skip it, or simply when the RPC's forwarding path is overloaded. None of these produce a notification, because from the cluster's point of view the signature never existed in a block."
        ],
        "table": {
          "head": [
            "Outcome",
            "signatureNotification",
            "What to do"
          ],
          "rows": [
            [
              "Confirmed success",
              "Fires with err null",
              "Done"
            ],
            [
              "Landed but failed",
              "Fires with err object",
              "Read error, maybe retry with fixed params"
            ],
            [
              "Dropped or too low fee",
              "Never fires",
              "Raise priority fee, resend before expiry"
            ],
            [
              "Blockhash expired",
              "Never fires",
              "Fetch new blockhash, rebuild and re-sign"
            ]
          ]
        }
      },
      {
        "h": "A safe confirmation loop",
        "p": [
          "Use the subscription for speed and a polling or block-height check for certainty. Keep the same signed transaction bytes and resend them periodically until either the notification arrives or the block height passes lastValidBlockHeight. Resending identical bytes cannot double-spend because the signature is the same. Only after expiry should you rebuild with a new blockhash, and before rebuilding check getSignatureStatuses in case the original landed late."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my signatureSubscribe callback never run?",
        "a": "The transaction did not land before its blockhash expired or was dropped before confirmation, so the cluster never produced a notification for that signature."
      },
      {
        "q": "Does signatureSubscribe work on the current commitment?",
        "a": "It notifies when the signature reaches the commitment you pass, such as confirmed or finalized; without a parameter it uses the connection default."
      },
      {
        "q": "Can I resend the same transaction while subscribed?",
        "a": "Yes. Resending identical signed bytes keeps the same signature, so the subscription still fires if any copy lands and there is no double spend risk."
      },
      {
        "q": "What should I do after the blockhash expires?",
        "a": "Check getSignatureStatuses once, and if the signature is still unknown, fetch a new blockhash, rebuild the transaction and sign it again."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-phantom-transaction-dropped-unconfirmed.html",
        "t": "Transaction may have been dropped",
        "d": "What a dropped Solana transaction means and whether funds moved."
      },
      {
        "h": "/qa/crypto-soldev-isblockhashvalid-before-send.html",
        "t": "Checking blockhash validity",
        "d": "How to confirm the hash is still fresh before resending."
      },
      {
        "h": "/qa/crypto-soldev-getblockcommitment-confirmation-counts.html",
        "t": "Commitment levels and confirmation counts",
        "d": "Confirmation depth and commitment for Solana transactions."
      }
    ]
  },
  {
    "slug": "crypto-soldev-slotsubscribe-vs-rootsubscribe",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · WebSocket",
    "question": "What is the difference between slotSubscribe and rootSubscribe?",
    "shortQ": "slotSubscribe notifies you as each new slot is processed, including slots that may later be skipped or reorganized. rootSubscribe notifies only when a slot becomes rooted, meaning a supermajority has voted for it and it is final. Use slotSubscribe for live timing and rootSubscribe for finality.",
    "title": "Solana slotSubscribe vs rootSubscribe Explained | AutoCat",
    "desc": "slotSubscribe pushes every processed slot while rootSubscribe pushes only finalized rooted slots. Learn which one fits live trading, indexing and confirmation logic.",
    "keywords": "solana slotSubscribe, rootSubscribe, slotNotification, rootNotification, solana websocket finalized slot, solana processed vs rooted slot",
    "lede": "Two Solana websocket subscriptions track time in different ways. <code>slotSubscribe</code> pushes a notification for every slot the node processes, roughly every 400 milliseconds, which is useful for live timers and dashboards. <code>rootSubscribe</code> pushes a notification when a slot becomes rooted — finalized by supermajority vote — which is what an indexer or accounting job needs before treating data as settled.",
    "short": [
      {
        "b": "slotSubscribe is processed, not final.",
        "t": "Each slotNotification carries the slot number as soon as the node processes it; forks can still reorganize that slot."
      },
      {
        "b": "rootSubscribe is finalized.",
        "t": "Each rootNotification carries a slot that has been rooted, and everything before it is final."
      },
      {
        "b": "Pick by need.",
        "t": "Live timing and UI clocks use slotSubscribe; confirmations, indexing and accounting use rootSubscribe or finalized commitment."
      }
    ],
    "blocks": [
      {
        "h": "Subscribing to both",
        "p": [
          "Neither method takes parameters beyond an optional cursor for rootSubscribe (the last root you already processed, so you do not miss or repeat roots). Each notification is small: a slot number. Connections still drop, so re-subscribe on reconnect and reconcile with getSlot or getBlockHeight."
        ],
        "code": {
          "lines": [
            "ws.send(JSON.stringify({ jsonrpc: \"2.0\", id: 3, method: \"slotSubscribe\" }));",
            "ws.send(JSON.stringify({ jsonrpc: \"2.0\", id: 4, method: \"rootSubscribe\" }));",
            "// notifications",
            "// { method: \"slotNotification\", params: { result: { parent, root, slot } } }",
            "// { method: \"rootNotification\", params: { result: 325000999 } }"
          ]
        }
      },
      {
        "h": "What each notification tells you",
        "p": [
          "A slotNotification carries the new slot, its parent and the current root. A rootNotification carries a single rooted slot number. Root lags behind the tip by a few seconds to tens of seconds depending on network conditions, because validators must vote and reach a supermajority before a slot roots."
        ],
        "table": {
          "head": [
            "Subscription",
            "Fires on",
            "Final?",
            "Typical use"
          ],
          "rows": [
            [
              "slotSubscribe",
              "Every processed slot",
              "No, may be skipped or reorganized",
              "Live timers, dashboards, latency displays"
            ],
            [
              "rootSubscribe",
              "Newly rooted slot",
              "Yes, finalized",
              "Indexers, accounting, deposit crediting"
            ],
            [
              "signatureSubscribe",
              "Signature confirmed or failed",
              "At chosen commitment",
              "Confirm a specific transaction"
            ]
          ]
        }
      },
      {
        "h": "Why confirming on a slot is risky",
        "p": [
          "A transaction included in a processed slot can still disappear if that slot ends up on a losing fork. Treating a slot as final as soon as slotSubscribe reports it can credit a deposit that later vanishes. Use confirmationStatus or wait for the slot to root. For most purposes a confirmed transaction is enough, and the RPC's confirmed commitment already incorporates vote weight beyond a single node's view."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a slot from slotSubscribe final?",
        "a": "No. It is processed, not rooted; the slot can still be skipped or left on a losing fork until it roots."
      },
      {
        "q": "How long does rooting take?",
        "a": "Root lags the slot tip by several seconds to tens of seconds while validators vote and a supermajority forms."
      },
      {
        "q": "Does rootSubscribe take a starting slot?",
        "a": "Yes, you can pass the last root you processed as a cursor so the stream continues without replaying earlier roots."
      },
      {
        "q": "Which should an indexer use?",
        "a": "rootSubscribe or finalized commitment, so it only writes data that cannot be reorganized away."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "Processed, confirmed and finalized",
        "d": "How commitment levels map to finality on Solana."
      },
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "Slot versus block height",
        "d": "Why a processed slot can still end up without a block."
      },
      {
        "h": "/qa/solana-websocket-subscription-dropped.html",
        "t": "WebSocket subscription dropped",
        "d": "Handling silent subscription loss on Solana."
      }
    ]
  },
  {
    "slug": "crypto-soldev-enable-blocksubscribe-disabled",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · WebSocket",
    "question": "Why is blockSubscribe rejected or disabled on my RPC?",
    "shortQ": "blockSubscribe is an optional RPC feature that most nodes leave disabled because streaming whole blocks is heavy and can overwhelm a server. Your endpoint returns a method-not-found or not-supported error unless the operator started the node with block subscription enabled. Use logsSubscribe or poll getBlock instead.",
    "title": "Solana blockSubscribe: Why It Is Disabled by Default | AutoCat",
    "desc": "Solana nodes disable blockSubscribe by default because streaming every block is expensive. Learn the error you see, why providers turn it off, and what to use instead.",
    "keywords": "solana blockSubscribe disabled, blockSubscribe not supported, solana blockSubscription, enable rpc block subscribe, solana websocket block stream alternative",
    "lede": "<code>blockSubscribe</code> would push every new block over a websocket, transactions and all. It is a real RPC subscription but an opt-in node feature: an operator must enable it when starting the validator, and most public and hosted endpoints do not, because a handful of subscribers can consume enormous bandwidth. If you call it on such an endpoint you get an error instead of a stream.",
    "short": [
      {
        "b": "It is opt-in per node.",
        "t": "The validator has to start with block subscription enabled; otherwise the method is unavailable."
      },
      {
        "b": "Hosted RPCs usually disable it.",
        "t": "Streaming every block is too costly for shared endpoints, so providers reject the subscription."
      },
      {
        "b": "Use alternatives.",
        "t": "logsSubscribe for matching transactions, or poll getBlocks and getBlock on your own schedule."
      }
    ],
    "blocks": [
      {
        "h": "The error you will see",
        "p": [
          "Calling <code>blockSubscribe</code> on a node without the feature returns a JSON-RPC error such as method not found or block subscription is not supported. It is not a permissions problem with your API key, and retrying will not change the answer. Check your provider's documentation for whether it offers a block stream product, which is often a separate paid service rather than the standard RPC subscription."
        ],
        "code": {
          "lines": [
            "ws.send(JSON.stringify({",
            "  jsonrpc: \"2.0\", id: 5, method: \"blockSubscribe\",",
            "  params: [\"all\", { commitment: \"confirmed\", encoding: \"json\", transactionDetails: \"signatures\" }]",
            "}));",
            "// typical reply: { error: { code: -32601, message: \"Method not found\" } }",
            "// or: Block subscribe is not supported on this node"
          ]
        }
      },
      {
        "h": "Why operators turn it off",
        "p": [
          "A block contains hundreds to thousands of transactions. Pushing every block to every subscriber multiplies bandwidth and CPU on the RPC server, and one subscriber with a slow connection can cause backpressure. For a validator operator, block streaming competes with normal RPC traffic and transaction forwarding, so it stays off unless there is a specific need."
        ],
        "table": {
          "head": [
            "Need",
            "Method that works on ordinary RPCs"
          ],
          "rows": [
            [
              "Watch transactions that mention an address",
              "logsSubscribe with a mentions filter"
            ],
            [
              "Confirm my own transaction",
              "signatureSubscribe or getSignatureStatuses"
            ],
            [
              "Process every block in order",
              "Poll getBlocks and getBlock, or use a provider's block stream"
            ],
            [
              "Track a program's calls",
              "logsSubscribe mentions program ID or getSignaturesForAddress"
            ]
          ]
        }
      },
      {
        "h": "Building a block poller instead",
        "p": [
          "A poller keeps the last processed slot, calls getBlocks for a short range, and fetches getBlock for new slots with <code>maxSupportedTransactionVersion: 0</code>. Add a small delay between polls and back off on 429. For most indexers this is simpler and more reliable than a block websocket, and it naturally recovers from disconnects because the last processed slot is stored."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I enable blockSubscribe on my own node?",
        "a": "Yes. A self-hosted validator can be started with block subscription enabled, though streaming blocks is heavy and should be limited to trusted clients."
      },
      {
        "q": "Does any hosted RPC provider support blockSubscribe?",
        "a": "Some specialised providers offer block streams as a separate product, but standard RPC endpoints usually leave the subscription disabled."
      },
      {
        "q": "Is blockSubscribe the same as getBlock?",
        "a": "No. getBlock is a request-response call for one slot; blockSubscribe is a push stream of new blocks that a node must opt into."
      },
      {
        "q": "What should I use to watch swaps in real time instead?",
        "a": "logsSubscribe with a mentions filter for the wallet or program, then fetch the transaction details for matches."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-websocket-subscription-dropped.html",
        "t": "WebSocket subscriptions dropped",
        "d": "How to recover when a Solana websocket subscription goes silent."
      },
      {
        "h": "/qa/crypto-soldev-logssubscribe-mentions-wallet.html",
        "t": "logsSubscribe with mentions",
        "d": "The lightweight stream that replaces blockSubscribe for wallet activity."
      },
      {
        "h": "/errors/block-not-available-for-slot-32004.html",
        "t": "Block not available for slot",
        "d": "The getBlock error when a slot has no block yet or was pruned."
      }
    ]
  },
  {
    "slug": "crypto-soldev-websocket-ping-keepalive-idle",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · WebSocket",
    "question": "Why does my Solana WebSocket connection drop when idle?",
    "shortQ": "Solana RPC WebSocket connections are terminated when they sit idle, often by the RPC server or a load balancer in front of it. Send a JSON-RPC ping every 30 to 60 seconds and listen for the pong to keep the connection alive, then resubscribe and reconcile state whenever a disconnect happens anyway.",
    "title": "Solana WebSocket Keepalive: Ping Before It Drops | AutoCat",
    "desc": "Idle Solana WebSocket connections are closed by servers and load balancers. Send regular JSON-RPC pings, handle pongs, and resubscribe with a backfill after any drop.",
    "keywords": "solana websocket disconnect idle, websocket ping pong solana rpc, keepalive subscription, logsSubscribe reconnect, solana ws connection timeout",
    "lede": "A WebSocket subscription is stateful: the server remembers your subscriptions only while the connection stays open. Proxies and RPC servers commonly close connections with no traffic after a short idle timeout to free resources, which makes a quiet wallet subscription drop without warning. The standard fix is a lightweight keepalive: send a JSON-RPC <code>ping</code> on a timer and expect a <code>pong</code> back.",
    "short": [
      {
        "b": "Idle connections get closed.",
        "t": "Servers and load balancers drop sockets that see no traffic for a while, even if you are subscribed."
      },
      {
        "b": "Ping on a timer.",
        "t": "Send the JSON-RPC ping method every 30 to 60 seconds; any response proves the socket is alive."
      },
      {
        "b": "Reconnect and resubscribe.",
        "t": "On close, reconnect, resubscribe and backfill missed changes with a status or signature query."
      }
    ],
    "blocks": [
      {
        "h": "A ping keepalive in JavaScript",
        "p": [
          "The JSON-RPC ping method is supported on the standard Solana websocket port. Use a timer slightly shorter than the idle timeout, and clear it on close. If no message arrives in response within a few seconds, treat the socket as dead and reconnect."
        ],
        "code": {
          "lines": [
            "let pingTimer;",
            "ws.onopen = () => {",
            "  subscribe();",
            "  pingTimer = setInterval(() => {",
            "    if (ws.readyState === WebSocket.OPEN) {",
            "      ws.send(JSON.stringify({ jsonrpc: \"2.0\", id: Date.now(), method: \"ping\" }));",
            "    }",
            "  }, 30000);",
            "};",
            "ws.onclose = () => { clearInterval(pingTimer); setTimeout(connect, 1000); };"
          ]
        }
      },
      {
        "h": "Why some connections die anyway",
        "p": [
          "Load balancers and providers impose their own idle and lifetime limits that a ping cannot extend. Mobile networks also drop long-lived sockets when the phone sleeps, and NAT tables expire. Even with keepalive, your client must treat a socket as disposable: reconnect with backoff, resubscribe, and reconcile any state that changed during the gap."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely cause",
            "Action"
          ],
          "rows": [
            [
              "Close code 1000 or 1006 after minutes of silence",
              "Idle timeout",
              "Add ping every 30 to 60 seconds"
            ],
            [
              "Immediate close after subscribe",
              "Too many subscriptions or rate limit",
              "Reduce subscriptions or use a dedicated endpoint"
            ],
            [
              "Socket stays open but no notifications",
              "Node behind or filter mismatch",
              "Check with getSlot and resubscribe with correct filter"
            ],
            [
              "Drops while phone screen is off",
              "Mobile OS suspended the socket",
              "Reconnect and backfill when the app resumes"
            ]
          ]
        }
      },
      {
        "h": "Backfilling after reconnect",
        "p": [
          "Track the last signature or slot you processed. After reconnecting, call getSignaturesForAddress with <code>until</code> set to your last seen signature, or compare account data with a fresh read, so missing a few seconds of notifications does not create a permanent gap. The websocket is a speed boost, not the source of truth; the chain is."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Solana RPC support the JSON-RPC ping method over WebSocket?",
        "a": "Yes. Sending a ping request returns a pong response, which is the cheapest way to keep a subscription socket from being treated as idle."
      },
      {
        "q": "How often should I ping?",
        "a": "Every 30 to 60 seconds is typical; use a value shorter than the idle timeout your RPC provider documents."
      },
      {
        "q": "Does @solana/web3.js reconnect automatically?",
        "a": "The browser WebSocket object does not reconnect on its own, so your code must detect close events, reconnect and create subscriptions again."
      },
      {
        "q": "What about the subscription ID after reconnecting?",
        "a": "Subscription IDs belong to the old connection and are invalid after reconnect; call the subscribe method again and use the new ID."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-websocket-subscription-dropped.html",
        "t": "Why Solana WebSocket subscriptions drop",
        "d": "Other causes of silent subscriptions beyond idle timeouts."
      },
      {
        "h": "/qa/crypto-soldev-logssubscribe-mentions-wallet.html",
        "t": "logsSubscribe for a wallet",
        "d": "Subscribing to wallet transactions and parsing the notifications."
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "Backfilling missed signatures",
        "d": "Using until and before to catch what a dropped subscription missed."
      }
    ]
  },
  {
    "slug": "crypto-soldev-web3js-v2-solana-kit-rpc",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SDK",
    "question": "What replaced Connection in @solana/kit (web3.js v2)?",
    "shortQ": "The @solana/kit library (formerly web3.js v2) replaces the Connection class with createSolanaRpc, a function that returns a typed client of RPC methods, and createSolanaRpcSubscriptions for WebSockets. Each call returns a builder you finish with .send(), and all data uses branded types and bigint instead of classes.",
    "title": "@solana/kit v2: createSolanaRpc Replaces Connection | AutoCat",
    "desc": "In @solana/kit, web3.js v2, createSolanaRpc replaces the Connection class. Calls are tree-shakeable builders like rpc.getBalance(addr).send() with typed results.",
    "keywords": "solana kit createSolanaRpc, web3.js v2 Connection replacement, @solana/kit rpc, createSolanaRpcSubscriptions, solana kit bigint addresses",
    "lede": "The original <code>@solana/web3.js</code> wrapped every RPC call in a large <code>Connection</code> class that was hard to tree-shake and used class instances for addresses and numbers. The newer <code>@solana/kit</code> library, previously published as web3.js v2, replaces it with small functional builders. <code>createSolanaRpc(url)</code> returns an object whose methods mirror the JSON-RPC API and return typed results when you call <code>.send()</code>. The classic library still exists; both can coexist in one project.",
    "short": [
      {
        "b": "Create an RPC client with createSolanaRpc.",
        "t": "It takes an RPC URL and returns typed methods such as rpc.getBalance(address).send()."
      },
      {
        "b": "WebSockets use createSolanaRpcSubscriptions.",
        "t": "Subscriptions are created separately from the same URL with the wss scheme."
      },
      {
        "b": "Types are branded and numeric values are bigint.",
        "t": "Addresses are branded strings from address(), lamports are bigint, so wrong-type inputs fail at compile time."
      }
    ],
    "blocks": [
      {
        "h": "Old Connection versus kit",
        "p": [
          "In kit, an RPC call is two steps: call the method with its parameters to get a pending request, then call <code>.send()</code> to execute it. Parameters like commitment and encoding go into the builder before send. Addresses must be wrapped with <code>address()</code> and generated with <code>generateKeyPairSigner()</code>, and integer amounts are <code>bigint</code> values such as <code>lamports(1_000_000n)</code>."
        ],
        "code": {
          "lines": [
            "import { createSolanaRpc, createSolanaRpcSubscriptions, address, lamports } from \"@solana/kit\";",
            "const rpc = createSolanaRpc(\"https://your-rpc.example\");",
            "const rpcSubscriptions = createSolanaRpcSubscriptions(\"wss://your-rpc.example\");",
            "const balance = await rpc.getBalance(address(\"YourPubkey...\"), { commitment: \"confirmed\" }).send();",
            "console.log(balance.value); // bigint lamports"
          ]
        }
      },
      {
        "h": "What maps to what",
        "p": [
          "Most Connection helpers have a direct method on the kit RPC object with the same JSON-RPC name. Anything not wrapped can be sent as a raw request. Transaction building and signing moved to separate packages in the kit family: instructions and message compilation are functional, and signers are objects with a sign function rather than Keypair classes."
        ],
        "table": {
          "head": [
            "web3.js v1",
            "@solana/kit"
          ],
          "rows": [
            [
              "new Connection(url)",
              "createSolanaRpc(url)"
            ],
            [
              "connection.getBalance(pk)",
              "await rpc.getBalance(address(pk)).send()"
            ],
            [
              "new PublicKey(str)",
              "address(str)"
            ],
            [
              "Keypair.generate()",
              "await generateKeyPairSigner()"
            ],
            [
              "connection.onLogs(...)",
              "rpcSubscriptions.logsNotifications([addr])"
            ],
            [
              "lamports as number",
              "lamports as bigint"
            ]
          ]
        }
      },
      {
        "h": "When to stay on web3.js v1",
        "p": [
          "The classic <code>@solana/web3.js</code> package is still maintained and most wallets, examples and Anchor clients expect its PublicKey and Transaction types. For a new project that controls its own stack, kit gives smaller bundles and stronger typing. In a mixed project, keep version 1 for code that touches existing libraries and use kit for new RPC-heavy code; the two can share the same RPC URL."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is @solana/kit the same as @solana/web3.js v2?",
        "a": "Yes. The package previously published as web3.js v2 was renamed @solana/kit while @solana/web3.js continues as the version 1 package."
      },
      {
        "q": "Why does every call end in .send()?",
        "a": "RPC methods return a request builder so options like commitment or encoding can be added with methods and the request can be batched or cancelled before send."
      },
      {
        "q": "Do I need different packages for transactions and signers?",
        "a": "Kit is modular: RPC, subscriptions, transactions, signers and program helpers live in separate packages that you import as needed."
      },
      {
        "q": "Can I use both libraries in one app?",
        "a": "Yes. They can coexist, and many projects keep web3.js v1 for existing wallet and program code while moving new RPC logic to kit."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-wallet-adapter-react-connect-phantom.html",
        "t": "React wallet adapter for Phantom",
        "d": "The web3.js v1-based wallet connection stack most dApps still use."
      },
      {
        "h": "/qa/crypto-soldev-legacy-vs-versioned-transaction.html",
        "t": "Legacy vs versioned transactions",
        "d": "Which transaction type to build once you have an RPC client."
      },
      {
        "h": "/qa/crypto-soldev-gethealth-getversion-node-check.html",
        "t": "Checking an RPC node",
        "d": "Probing an endpoint before pointing a client at it."
      }
    ]
  },
  {
    "slug": "crypto-soldev-legacy-vs-versioned-transaction",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "Should I send a legacy Transaction or a VersionedTransaction?",
    "shortQ": "Use a VersionedTransaction with a version-0 message when you need address lookup tables to fit more accounts, which is common for modern DeFi swaps. Use a legacy Transaction for simple transfers and programs with few accounts, or when a tool only accepts legacy. Wallets and RPCs accept both.",
    "title": "Legacy vs VersionedTransaction in @solana/web3.js | AutoCat",
    "desc": "Legacy Transaction versus VersionedTransaction v0 on Solana: lookup tables, size limits, wallet support, and how to pick the right one for transfers and DeFi swaps.",
    "keywords": "solana legacy transaction vs versioned, VersionedTransaction v0, MessageV0, TransactionMessage compileToV0Message, solana transaction size accounts",
    "lede": "Solana has two message formats. The legacy format lists every account key inline and caps how many accounts fit in the 1232-byte transaction packet. Version-0 messages allow an address lookup table to supply extra accounts by reference, so a transaction can touch far more accounts without growing the packet. <code>@solana/web3.js</code> exposes the two as <code>Transaction</code> and <code>VersionedTransaction</code>.",
    "short": [
      {
        "b": "Pick v0 when account count is high.",
        "t": "Swaps through aggregators and liquid staking routes often exceed what fits inline, so they need a lookup table."
      },
      {
        "b": "Legacy is simpler.",
        "t": "A plain SOL transfer or a single small instruction fits legacy easily and works with every tool that expects Transaction."
      },
      {
        "b": "The wallet signs both.",
        "t": "Phantom, Solflare, Backpack and hardware wallets support VersionedTransaction signing."
      }
    ],
    "blocks": [
      {
        "h": "What changes in a version-0 message",
        "p": [
          "A v0 message separates keys into writeable and readonly lookup-table groups and lists only a 32-byte table address plus small indices for them. Accounts not in a table remain static keys. This keeps the transaction under the packet limit while allowing dozens of accounts, which DEX routers rely on. A legacy message has no such reference and must list every key."
        ],
        "table": {
          "head": [
            "Feature",
            "Legacy Transaction",
            "VersionedTransaction (v0)"
          ],
          "rows": [
            [
              "Account keys",
              "All inline in the message",
              "Static keys inline plus lookup-table references"
            ],
            [
              "Max accounts",
              "Limited by the 1232-byte packet",
              "Up to 256 account keys with lookup tables"
            ],
            [
              "Required tables",
              "None",
              "An address lookup table passed to the versioned message"
            ],
            [
              "RPC decoding",
              "Default supported",
              "Needs maxSupportedTransactionVersion: 0 in getBlock/getTransaction"
            ],
            [
              "Wallet support",
              "Universal",
              "Supported by current wallets and hardware wallets"
            ]
          ]
        },
        "code": {
          "lines": [
            "import { TransactionMessage, VersionedTransaction, PublicKey } from \"@solana/web3.js\";",
            "const msg = new TransactionMessage({",
            "  payerKey: payer.publicKey,",
            "  recentBlockhash: blockhash,",
            "  instructions",
            "}).compileToV0Message([lookupTableAccount]);",
            "const tx = new VersionedTransaction(msg);",
            "tx.sign([payer]);",
            "const sig = await connection.sendTransaction(tx);"
          ]
        }
      },
      {
        "h": "Deciding for your case",
        "p": [
          "Count the distinct accounts your instructions reference plus the payer, the program IDs and the system program. If the serialized transaction fits comfortably under 1232 bytes, legacy is fine. If it is close to the limit or a program returns an error like transaction too large, switch to v0 and either use an existing lookup table for the program or create one. For aggregator swaps the quote API usually returns a versioned transaction already built, so you just sign and send it."
        ]
      },
      {
        "h": "Mixing them in client code",
        "p": [
          "When you receive a transaction from an API or a wallet, it may be either type. Check its shape: a VersionedTransaction has a <code>message</code> with a version field, while a legacy Transaction has <code>recentBlockhash</code> and <code>signatures</code> on the object. Signing APIs differ slightly — <code>tx.sign([signer])</code> works on both in web3.js — and sending uses the same <code>sendTransaction</code>. Always confirm with the same <code>lastValidBlockHeight</code> you used to build the message."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the main reason to use VersionedTransaction?",
        "a": "Address lookup tables let a transaction reference many accounts without listing their full keys, which is required for larger DeFi swaps that would otherwise exceed the size limit."
      },
      {
        "q": "Can Phantom and other wallets sign a VersionedTransaction?",
        "a": "Yes. Current Phantom, Solflare, Backpack and hardware wallet integrations support version-0 transaction signing."
      },
      {
        "q": "Do I need a lookup table to use v0?",
        "a": "No, a v0 message can have no lookup tables, but then it gains no account capacity over legacy and offers little advantage."
      },
      {
        "q": "Why does getTransaction return null for my v0 transaction?",
        "a": "The RPC needs maxSupportedTransactionVersion: 0 to decode a version-0 transaction; without it the lookup returns null or errors."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-versioned-transaction-v0-address-lookup-table.html",
        "t": "Why v0 needs an address lookup table",
        "d": "How versioned messages fit more accounts into one packet."
      },
      {
        "h": "/qa/solana-versioned-transaction-legacy-wallet.html",
        "t": "Wallet rejecting a v0 transaction",
        "d": "What to do when an old wallet cannot sign a versioned transaction."
      },
      {
        "h": "/qa/solana-v0-loaded-addresses-index-mapping.html",
        "t": "Mapping loaded addresses",
        "d": "How lookup-table indices translate to account keys in a v0 message."
      }
    ]
  },
  {
    "slug": "crypto-soldev-setcomputeunitprice-units",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Compute",
    "question": "Is setComputeUnitPrice in lamports or microLamports?",
    "shortQ": "SetComputeUnitPrice takes micro-lamports per compute unit. The priority fee you pay is ceil(computeUnitLimit multiplied by microLamports, divided by one million) lamports, added to the base fee. Passing a lamport value by mistake overpays by a factor of a million.",
    "title": "setComputeUnitPrice Uses Micro-Lamports: Formula | AutoCat",
    "desc": "ComputeBudgetProgram.setComputeUnitPrice takes micro-lamports per compute unit, not lamports. The fee is compute units times price divided by one million, rounded up.",
    "keywords": "setComputeUnitPrice microLamports, solana priority fee formula, compute budget program price, micro lamports per CU, solana priority fee lamports calculation",
    "lede": "Solana's priority fee instruction has a misleading unit. <code>setComputeUnitPrice</code> accepts the field <code>microLamports</code>, meaning millionths of a lamport per compute unit. The tiny unit lets prices be fine-grained when the network is quiet. Many developers put a lamport integer there and then wonder why a 100,000 compute unit transaction paid a hundred thousand lamports instead of a fraction of one.",
    "short": [
      {
        "b": "The unit is micro-lamports per CU.",
        "t": "The field name is microLamports; one lamport equals one million micro-lamports."
      },
      {
        "b": "The fee formula rounds up.",
        "t": "Priority fee in lamports equals ceil(computeUnitLimit × microLamports / 1,000,000)."
      },
      {
        "b": "The price is per compute unit of the limit.",
        "t": "The fee is charged on the limit you set, not the units the transaction actually uses."
      }
    ],
    "blocks": [
      {
        "h": "The formula with real numbers",
        "p": [
          "Take a transaction with a compute unit limit of 200,000 and a price of 10,000 micro-lamports per unit. The priority fee is 200,000 × 10,000 / 1,000,000 = 2,000 lamports. The same limit at 1,000,000 micro-lamports per unit pays 200,000 lamports. Add the 5,000-lamport base fee to get the total."
        ],
        "table": {
          "head": [
            "Compute unit limit",
            "microLamports per CU",
            "Priority fee (lamports)"
          ],
          "rows": [
            [
              "200,000",
              "1,000",
              "200"
            ],
            [
              "200,000",
              "10,000",
              "2,000"
            ],
            [
              "200,000",
              "1,000,000",
              "200,000"
            ],
            [
              "1,400,000",
              "1,000,000",
              "1,400,000"
            ]
          ]
        }
      },
      {
        "h": "Setting price and limit together",
        "p": [
          "Priority fees only make sense with a compute unit limit. The default limit is generous, so set both instructions in the same transaction: first the limit based on simulation, then the price per unit. The ComputeBudget program instructions are recognised only when built with its helper functions so the ordering and encoding stay correct."
        ],
        "code": {
          "lines": [
            "import { ComputeBudgetProgram } from \"@solana/web3.js\";",
            "const cuLimit = 180_000;                 // measured + margin",
            "const microLamports = 50_000;            // 50,000 micro-lamports per CU = 0.05 lamports per CU",
            "instructions.unshift(",
            "  ComputeBudgetProgram.setComputeUnitLimit({ units: cuLimit }),",
            "  ComputeBudgetProgram.setComputeUnitPrice({ microLamports })",
            ");",
            "// fee = 5000 + ceil(180000 * 50000 / 1e6) = 5000 + 9000 lamports"
          ]
        }
      },
      {
        "h": "Choosing a price without overpaying",
        "p": [
          "Estimate from recent fees for accounts your transaction writes: getRecentPrioritizationFees returns samples per written account, and their median or a high percentile is a starting point. During congestion raise the price, but tighten the compute unit limit first, because the limit multiplies the fee. Check your transaction's total fee with getFeeForMessage before sending to make sure the number is in lamports you expect."
        ]
      }
    ],
    "faq": [
      {
        "q": "What unit does setComputeUnitPrice use?",
        "a": "Micro-lamports per compute unit, a millionth of a lamport per CU. The instruction parameter is named microLamports for that reason."
      },
      {
        "q": "How do I convert a lamport-per-CU price to micro-lamports?",
        "a": "Multiply by one million: 1 lamport per CU equals 1,000,000 micro-lamports per CU."
      },
      {
        "q": "Is the priority fee charged per compute unit used or per limit?",
        "a": "Per compute unit of the limit encoded in the transaction, regardless of how many units were actually consumed."
      },
      {
        "q": "How do I check the total fee before sending?",
        "a": "Call getFeeForMessage with the compiled message; the returned value already includes base fee and priority fee in lamports."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-priority-fee-cu-limit-explained.html",
        "t": "How priority fees are calculated",
        "d": "The formula and why the compute unit limit matters."
      },
      {
        "h": "/qa/solana-getrecentprioritizationfees-zero-median.html",
        "t": "getRecentPrioritizationFees zeros",
        "d": "Why the RPC's fee samples are often zero or noisy."
      },
      {
        "h": "/qa/crypto-soldev-unitsconsumed-compute-used.html",
        "t": "Measuring compute units used",
        "d": "Setting the compute unit limit tight so the price multiplies a smaller number."
      }
    ]
  },
  {
    "slug": "crypto-soldev-default-compute-unit-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Compute",
    "question": "How many compute units does a Solana instruction get by default?",
    "shortQ": "Without a ComputeBudget instruction, each top-level instruction gets 200,000 compute units, and the transaction budget is that amount times the number of top-level instructions, capped at the per-transaction maximum. Setting setComputeUnitLimit replaces the whole default with an explicit total, which is how you cut fees.",
    "title": "Solana Default Compute Unit Limit per Instruction | AutoCat",
    "desc": "Solana gives each top-level instruction 200,000 compute units by default and caps the transaction. Setting an explicit compute unit limit replaces the default and lowers priority fees.",
    "keywords": "solana default compute unit limit 200000, per instruction compute budget, setComputeUnitLimit total, max compute units per transaction, solana transaction compute default",
    "lede": "Every Solana instruction consumes compute units as it runs, and the runtime needs a ceiling to know when to stop. If the transaction has no ComputeBudget instruction, the runtime applies the default: 200,000 units per top-level instruction, multiplied by the number of instructions up to the per-transaction cap. That default is intentionally generous, and because priority fees are priced on the limit, it is also why default-priced transactions can cost more than needed.",
    "short": [
      {
        "b": "200,000 units per instruction by default.",
        "t": "A single-instruction transaction starts with 200,000; two top-level instructions start with 400,000."
      },
      {
        "b": "There is a per-transaction cap.",
        "t": "The cap limits how much a single transaction can request, which matters when combining many instructions."
      },
      {
        "b": "An explicit limit replaces it.",
        "t": "setComputeUnitLimit sets the total for the whole transaction regardless of instruction count."
      }
    ],
    "blocks": [
      {
        "h": "How the default is applied",
        "p": [
          "The default budget is counted per top-level instruction, not per inner call: an inner CPI also draws from its parent's budget. Built-in instructions like ComputeBudget and vote handling are not counted as program instructions. The transaction begins with the sum of these budgets or the explicit limit, whichever the message specifies."
        ],
        "table": {
          "head": [
            "Transaction layout",
            "Default total budget"
          ],
          "rows": [
            [
              "1 top-level program instruction",
              "200,000 CU"
            ],
            [
              "2 top-level program instructions",
              "400,000 CU"
            ],
            [
              "4 top-level program instructions",
              "800,000 CU"
            ],
            [
              "setComputeUnitLimit(units: 180,000) present",
              "180,000 CU total, regardless of instruction count"
            ]
          ]
        },
        "code": {
          "lines": [
            "import { ComputeBudgetProgram } from \"@solana/web3.js\";",
            "// explicit total for the whole transaction, not per instruction",
            "const ixs = [",
            "  ComputeBudgetProgram.setComputeUnitLimit({ units: 250_000 }),",
            "  ...swapInstructions",
            "];",
            "// estimate first with simulateTransaction: unitsConsumed"
          ]
        }
      },
      {
        "h": "Why the default costs more",
        "p": [
          "The priority fee formula multiplies the compute unit limit by the price per unit. If a transaction has three instructions whose total usage is 140,000 units, the default budget is 600,000, so you pay for more than four times the units you actually use. Setting an explicit limit near real usage cuts the priority fee while keeping the same price per unit and the same chance to land."
        ]
      },
      {
        "h": "Balancing too tight and too loose",
        "p": [
          "A limit below actual usage fails with compute budget exceeded and wastes fees. Measure with simulateTransaction, add roughly 10 to 20 percent margin for state variation, and re-simulate. If a program route returns different instructions, build a new limit per transaction rather than hard-coding one value for every swap."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the default compute unit limit per transaction or per instruction?",
        "a": "Per top-level instruction: each one starts with 200,000 units, and the transaction budget is the sum, up to the cap."
      },
      {
        "q": "Does setComputeUnitLimit add to the default?",
        "a": "No. It replaces the default with the exact total you specify for the whole transaction."
      },
      {
        "q": "Do inner program calls get their own budget?",
        "a": "No. Inner CPI calls draw from the calling instruction's budget, though the 63/64 rule limits how much can be forwarded to each inner call."
      },
      {
        "q": "Why did a transaction with one instruction need more than 200,000 units?",
        "a": "Complex programs such as DEX swaps or token account creation can exceed the default; raise the limit with setComputeUnitLimit after measuring."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-computebudget-instruction-tags.html",
        "t": "The four ComputeBudget instruction tags",
        "d": "What setComputeUnitLimit and setComputeUnitPrice encode on the wire."
      },
      {
        "h": "/qa/solana-compute-unit-limit-exceeded.html",
        "t": "Exceeded maximum computation units",
        "d": "What happens when a program runs past its budget."
      },
      {
        "h": "/qa/crypto-soldev-unitsconsumed-compute-used.html",
        "t": "Reading unitsConsumed",
        "d": "How to measure actual usage before setting a limit."
      }
    ]
  },
  {
    "slug": "crypto-soldev-max-writable-accounts-lock",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "What causes 'Too many account locks' (TooManyAccountLocks) on Solana?",
    "shortQ": "A transaction failed with TooManyAccountLocks because its message references more accounts than the cluster's lock limit. Since the increase feature was activated the limit is 128 accounts per transaction, counting writable and readonly keys together; before that feature it was 64.",
    "title": "Solana TooManyAccountLocks: The 128 Account Limit | AutoCat",
    "desc": "TooManyAccountLocks means a Solana transaction referenced more accounts than the lock limit: 128 after the feature activation, 64 before. Here is how to count and reduce them.",
    "keywords": "solana TooManyAccountLocks, transaction account lock limit 128, too many account locks, MAX_TX_ACCOUNT_LOCKS, solana transaction too many accounts",
    "lede": "Before a transaction runs, Solana locks every account it references so concurrent transactions cannot write the same state at once. That protects correctness but bounds how many accounts one transaction can touch. The runtime caps the number of account keys in a message, and exceeding it returns <code>TooManyAccountLocks</code>. The cap rose from 64 to 128 accounts when the increase feature was activated on mainnet.",
    "short": [
      {
        "b": "Limit is 128 accounts.",
        "t": "The message may reference at most 128 distinct accounts, counting both writable and readonly keys."
      },
      {
        "b": "It was 64 before the feature.",
        "t": "Old clusters or feature-less local validators still enforce 64."
      },
      {
        "b": "Count distinct keys.",
        "t": "Duplicates and lookup-table loaded addresses all count toward the total."
      }
    ],
    "blocks": [
      {
        "h": "Counting your account keys",
        "p": [
          "The check compares the message's total account key count with the limit. That includes the fee payer, program IDs, system program, any readonly accounts and every address loaded from lookup tables. With version-0 transactions you can load addresses from tables but the total still has to stay at or below 128."
        ],
        "code": {
          "lines": [
            "// after compiling the message",
            "const keys = msg.accountKeys; // legacy",
            "const loaded = msg.addressTableLookups.reduce((n, l) => n + l.writableIndexes.length + l.readonlyIndexes.length, 0);",
            "console.log(\"static\", keys.length, \"loaded\", loaded, \"total\", keys.length + loaded);",
            "if (keys.length + loaded > 128) throw new Error(\"split the transaction\");"
          ]
        }
      },
      {
        "h": "Why the limit exists",
        "p": [
          "Account locks are advisory to the scheduler: two transactions that both write the same account cannot run in parallel, and each lock consumes memory in the bank. A single transaction grabbing hundreds of accounts would starve parallelism and open the door to lock-based denial of service. The runtime therefore rejects messages above the cap before executing anything."
        ],
        "table": {
          "head": [
            "Era",
            "Account lock limit",
            "Source"
          ],
          "rows": [
            [
              "Before increase_tx_account_lock_limit feature",
              "64 accounts",
              "Older runtime default"
            ],
            [
              "After feature activation",
              "128 accounts",
              "MAX_TX_ACCOUNT_LOCKS in the SDK"
            ],
            [
              "Version-0 with lookup tables",
              "Still 128 total",
              "Static and loaded keys together"
            ]
          ]
        }
      },
      {
        "h": "How to fix a transaction over the limit",
        "p": [
          "Split the work into two or more transactions that run sequentially. For example, create associated token accounts in one transaction and do the swap in the next; or batch airdrops into groups of recipients so each message stays well under the cap. Remove accounts that are not actually needed, avoid passing duplicate programs, and replace direct account lists with programs that derive addresses on-chain when possible."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the 128 limit count readonly accounts?",
        "a": "Yes. The check uses the total number of account keys in the message, both writable and readonly, including those loaded through lookup tables."
      },
      {
        "q": "Why do old tutorials mention 64 accounts?",
        "a": "The limit was 64 until the runtime feature increase_tx_account_lock_limit raised it to 128; an old local validator may still enforce the lower value."
      },
      {
        "q": "Can address lookup tables raise the limit?",
        "a": "No. Lookup tables only compress how keys are listed in the packet; the total account count still must stay within 128."
      },
      {
        "q": "Is TooManyAccountLocks a compute or fee problem?",
        "a": "No. The transaction is rejected at sanitization before execution, so it does not run and does not come from compute limits or fee settings."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-account-loaded-twice-duplicate-account-keys.html",
        "t": "Account loaded twice",
        "d": "The duplicate-key error that sits next to the lock check in sanitization."
      },
      {
        "h": "/qa/solana-versioned-transaction-v0-address-lookup-table.html",
        "t": "Versioned transactions and lookup tables",
        "d": "Loading more accounts by reference without increasing the total limit."
      },
      {
        "h": "/qa/solana-getmultipleaccounts-100-limit.html",
        "t": "getMultipleAccounts 100 limit",
        "d": "The RPC side limit on reading many accounts per call."
      }
    ]
  },
  {
    "slug": "crypto-soldev-transaction-size-check-1232",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "How do I measure a Solana transaction's serialized size?",
    "shortQ": "Serialize the transaction and check the byte length. A Solana transaction, legacy or versioned, must fit in a 1232-byte packet, which includes signatures and the message. Measure with transaction.serialize().length before sending; if it is near or over the limit, shorten instruction data or move accounts into an address lookup table.",
    "title": "Solana Transaction Size Limit: Measure Before Sending | AutoCat",
    "desc": "A Solana transaction must fit in 1232 bytes including signatures. Measure serialize().length, then shrink instruction data or use lookup tables when the transaction is too large.",
    "keywords": "solana transaction size 1232 bytes, transaction too large, serialize length solana, packet size limit, solana transaction size check, compute size",
    "lede": "Solana packets have a hard ceiling of 1232 bytes, a limit inherited from the UDP networking layer. A transaction consists of a signature section (64 bytes per signature plus length bytes) and a message containing header, account keys, recent blockhash, instructions and lookup-table data. When a transaction is too large, the RPC rejects it before it ever reaches a leader. Measuring the serialized length catches the problem during development.",
    "short": [
      {
        "b": "The limit is 1232 bytes.",
        "t": "It applies to the whole serialized transaction, signatures included."
      },
      {
        "b": "Measure with serialize().length.",
        "t": "Call transaction.serialize().length before sending and keep a margin below the limit."
      },
      {
        "b": "Shrink what you can.",
        "t": "Reduce instruction data, drop unneeded accounts, or use a version-0 transaction with an address lookup table."
      }
    ],
    "blocks": [
      {
        "h": "What fills the 1232 bytes",
        "p": [
          "Each signature takes 64 bytes, and most transactions have one. The message includes a small header, 32 bytes for each static account key, the 32-byte recent blockhash, and for each instruction the program ID index, account indices and data bytes. Versioned transactions add the lookup-table section but remove the full keys those tables supply, which is why they can fit more accounts."
        ],
        "table": {
          "head": [
            "Part",
            "Bytes",
            "Notes"
          ],
          "rows": [
            [
              "Signature",
              "64 each",
              "One per required signer"
            ],
            [
              "Recent blockhash",
              "32",
              "Fixed"
            ],
            [
              "Static account key",
              "32 each",
              "Drops to 1 byte per key when loaded from a lookup table"
            ],
            [
              "Instruction data",
              "Variable",
              "Frequently the largest part for complex programs"
            ],
            [
              "Total limit",
              "1232",
              "One UDP packet"
            ]
          ]
        },
        "code": {
          "lines": [
            "const bytes = tx.serialize().length;",
            "console.log(\"serialized bytes\", bytes);",
            "if (bytes > 1232) {",
            "  console.log(\"over by\", bytes - 1232, \"bytes: reduce data or use a lookup table\");",
            "}",
            "// VersionedTransaction: tx.serialize() returns the wire bytes too"
          ]
        }
      },
      {
        "h": "Common reasons a transaction is too large",
        "p": [
          "Large memo strings, long lists of recipients in a batch transfer, big NFT metadata payloads, and many newly created accounts are typical causes. Another is having many distinct program IDs and accounts that are not in a lookup table yet. If the message is just over, removing a comment-like memo or shortening a seed or instruction data by a few dozen bytes is often enough. For account-heavy instructions, a lookup table is the durable fix."
        ]
      },
      {
        "h": "How to shrink a transaction",
        "p": [
          "First remove optional data such as memos and unused accounts. Second, split multi-recipient operations into batches sized by measurement, not by a fixed recipient count. Third, use a version-0 message with a lookup table that contains the program IDs and common accounts you use, such as well-known DEX program addresses. Creation of the lookup table costs a small rent and an activation slot, but every later transaction saves 31 bytes per referenced address."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is 1232 bytes the limit for versioned transactions too?",
        "a": "Yes. Despite the lookup table section, a version-0 transaction still has to fit in the same 1232-byte packet."
      },
      {
        "q": "How many accounts can a legacy transaction fit?",
        "a": "It depends on signatures and instruction data, but roughly thirty static accounts is the practical ceiling before the 1232-byte limit is reached."
      },
      {
        "q": "What error do I see when the transaction is too large?",
        "a": "An RPC error mentioning transaction too large or sanitize failure, because the bytes exceed the packet size accepted by the node."
      },
      {
        "q": "Does a bigger transaction cost more?",
        "a": "The base fee depends on signatures and the priority fee depends on compute units, not on byte size; the size limit is about the network packet."
      }
    ],
    "links": [
      {
        "h": "/errors/transaction-too-large.html",
        "t": "Transaction too large",
        "d": "The error page for a message over the packet limit."
      },
      {
        "h": "/qa/crypto-soldev-versioned-tx-max-accounts.html",
        "t": "How many accounts a v0 can load",
        "d": "Expanding account capacity with lookup tables."
      },
      {
        "h": "/qa/solana-memo-utf8-bytes-1232-limit.html",
        "t": "How many Korean characters fit in a memo",
        "d": "Instruction data budget inside the 1232-byte packet."
      }
    ]
  },
  {
    "slug": "crypto-soldev-fee-payer-first-signer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "Which signer pays the fee on a Solana transaction?",
    "shortQ": "The fee payer is the first signer and the first account key in the message, identified by feePayer before compiling. Its lamports are used for the base fee and priority fee. Any other signers sign only to authorize their accounts and do not pay transaction fees.",
    "title": "Solana Fee Payer: The First Signer Pays | AutoCat",
    "desc": "In a Solana transaction the fee payer is the first account and first signer, set by feePayer before compiling the message. It pays base and priority fees from its lamports.",
    "keywords": "solana fee payer first signer, transaction feePayer, who pays solana fees, fee payer account key 0, solana sponsored transaction fee",
    "lede": "Every Solana transaction names one account to pay its network fee: the <code>feePayer</code>. When the message is compiled that account becomes the first account key and its signature is the first signature. The runtime debits the base fee and the priority fee from that account's lamports, whether the transaction succeeds or fails. Other required signers authorize actions but never pay.",
    "short": [
      {
        "b": "Fee payer equals first signer.",
        "t": "The account you pass as feePayer is placed first in the account keys and must provide the first signature."
      },
      {
        "b": "It pays base and priority fees.",
        "t": "5,000 lamports per signature plus the priority fee are taken from its lamports."
      },
      {
        "b": "It needs spendable SOL.",
        "t": "The payer must hold enough lamports to cover fees and any account rent it funds."
      }
    ],
    "blocks": [
      {
        "h": "How it shows up in the message",
        "p": [
          "In @solana/web3.js, set <code>transaction.feePayer</code> before compiling a versioned message or signing a legacy one. After compilation, <code>message.accountKeys[0]</code> is the fee payer and <code>signatures[0]</code> is its signature. If the wrong signer ends up first, verification fails or another account is charged."
        ],
        "code": {
          "lines": [
            "const tx = new Transaction({ feePayer: payer.publicKey, recentBlockhash });",
            "tx.add(...instructions);",
            "tx.sign(payer, extraSigner);",
            "console.log(tx.signatures[0].publicKey.toBase58() === payer.publicKey.toBase58()); // true",
            "// sponsored case: set feePayer to the sponsor, but the sponsor must still sign"
          ]
        }
      },
      {
        "h": "Who pays in common setups",
        "p": [
          "In a normal wallet transaction the user's wallet is the fee payer. In a relayer or sponsored transaction, a service sets its own account as fee payer so the user needs no SOL, but the sponsor must co-sign every message. In a multisig treasury, the fee payer is usually the proposer's wallet; the other signers do not pay."
        ],
        "table": {
          "head": [
            "Setup",
            "Fee payer",
            "Must sign"
          ],
          "rows": [
            [
              "Normal wallet transaction",
              "User wallet",
              "Yes"
            ],
            [
              "Sponsored or gasless swap",
              "Relayer or app account",
              "Yes, the sponsor signs too"
            ],
            [
              "Multisig transfer",
              "Whichever signer compiles and pays",
              "Yes, as first signer"
            ],
            [
              "Durable nonce offline transaction",
              "The fee payer named in the message",
              "Yes, even if signed earlier"
            ]
          ]
        }
      },
      {
        "h": "Fee payer failures",
        "p": [
          "If the payer lacks lamports for the fee or for rent on an account it creates, the RPC rejects or the transaction fails with insufficient funds. A wallet that has just moved all its SOL out can fail even for a zero-value swap because fees come from the fee payer. To avoid this, leave a small SOL buffer in the payer or use a sponsor. Also remember the payer account is writable, so every transaction from the same payer serializes against itself in a block."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can the fee payer be a different account from the sender?",
        "a": "Yes. Any account can be fee payer as long as it signs the transaction; a sponsor or relayer commonly pays for onboarding users."
      },
      {
        "q": "Does a transaction fail if the fee payer has no SOL?",
        "a": "Yes. The fee must come from the fee payer's lamports, so an empty payer fails even if other signers hold plenty of SOL."
      },
      {
        "q": "Are fees charged when a transaction fails?",
        "a": "Yes. The base fee and any priority fee are charged to the fee payer as long as the transaction was included in a block, even if an instruction failed."
      },
      {
        "q": "How do I find the fee payer of an existing transaction?",
        "a": "Read the first account key in the message, accountKeys[0]; the first signature belongs to that account."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-base-fee-5000-lamports-signature.html",
        "t": "Base fee per signature",
        "d": "The 5,000 lamports charged for each required signature."
      },
      {
        "h": "/qa/crypto-soldev-multi-signer-partial-sign.html",
        "t": "Multi-signer transactions",
        "d": "Collecting signatures when one of them is the fee payer."
      },
      {
        "h": "/qa/solana-fee-payer-priority-fee-sponsored.html",
        "t": "Sponsored transactions and priority fees",
        "d": "Who pays the priority fee when an app submits a transaction for a user."
      }
    ]
  },
  {
    "slug": "crypto-soldev-multi-signer-partial-sign",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "How do I collect several signatures for one transaction?",
    "shortQ": "Build the transaction with every required signer in the message, then have each signer sign the same serialized bytes. In @solana/web3.js use partialSign when only some signers are available and serialize the partially signed transaction for the next signer. Signatures must be collected in the order signers appear in the message.",
    "title": "Solana Multi-Signer Transactions and partialSign | AutoCat",
    "desc": "How to build a Solana transaction that needs multiple signatures, collect signatures offline or across devices with partialSign, and combine them without invalidating earlier ones.",
    "keywords": "solana partialSign multi signer, transaction sign multiple keypairs, multisig transaction signing, solana offline signing, VersionedTransaction sign signers",
    "lede": "Some Solana actions require more than one signature: a treasury account, a shared program authority, a durable nonce being consumed, or a fee payer distinct from the user. A transaction message lists all required signers, and every one of them signs the same message bytes. Because signing does not change the message, signatures can be gathered over time and across devices using <code>partialSign</code>.",
    "short": [
      {
        "b": "All signers sign the same message.",
        "t": "The message lists required signers; each adds a signature over the same bytes."
      },
      {
        "b": "partialSign collects what you have.",
        "t": "Signing with only some keypairs fills their slots and leaves the other slots unsigned."
      },
      {
        "b": "Serialize between signers.",
        "t": "Pass the partially signed transaction bytes to the next signer; its signatures stay valid."
      }
    ],
    "blocks": [
      {
        "h": "Signing in one process",
        "p": [
          "If you hold all keypairs, one call signs everything. In @solana/web3.js, <code>transaction.sign(...keypairs)</code> signs with every signer you pass. For a versioned transaction, pass signer objects that implement signTransactions. Each keypair must correspond to a signer entry in the message; passing an unrelated keypair adds nothing."
        ],
        "code": {
          "lines": [
            "// legacy transaction, all keys available",
            "tx.sign(payer, authority);",
            "",
            "// collecting signatures over time",
            "tx.partialSign(signerA);",
            "const wire = tx.serialize({ requireAllSignatures: false, verifySignatures: false });",
            "// send wire to signerB, who deserializes and adds a signature",
            "const tx2 = Transaction.from(wire);",
            "tx2.partialSign(signerB);",
            "const finalWire = tx2.serialize(); // throws if a signature is still missing"
          ]
        }
      },
      {
        "h": "Signature order and unsigned slots",
        "p": [
          "The signatures array is aligned with the message's signer list, which starts with the fee payer. A partial signature leaves 64 zero bytes in the slots that are not yet signed. If you deserialize a partially signed transaction and call a full sign later, you must still pass every signer or use partialSign again. Web3.js checks for missing signatures on serialize by default."
        ],
        "table": {
          "head": [
            "Step",
            "Call",
            "Result"
          ],
          "rows": [
            [
              "First signer signs",
              "partialSign(signerA)",
              "Its slot filled, others zeroed"
            ],
            [
              "Serialize to send",
              "serialize({ requireAllSignatures: false })",
              "Wire bytes with partial signatures"
            ],
            [
              "Next signer restores",
              "Transaction.from(bytes)",
              "Same message bytes preserved"
            ],
            [
              "Last signer completes",
              "partialSign(signerB) then serialize()",
              "All slots filled, broadcastable"
            ]
          ]
        }
      },
      {
        "h": "Practical rules",
        "p": [
          "Never let the blockhash expire between signers: fetch it last, after all parties are ready, or use a durable nonce when signatures have to be collected over minutes or offline. For a v0 transaction the same partial signing pattern applies through the signer interface. Hardware wallets and multisig UIs use exactly this flow, so each signer can verify the message on their own device before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I need partialSign instead of sign?",
        "a": "sign requires every required signer to be present; partialSign lets you add signatures for the signers you have now and collect the rest later."
      },
      {
        "q": "Does adding a later signature invalidate earlier signatures?",
        "a": "No. Every signature covers the same message bytes, so a signature collected earlier stays valid when another signer adds theirs."
      },
      {
        "q": "What happens if the blockhash expires between signing rounds?",
        "a": "The transaction can no longer land. Use a durable nonce for multi-party or offline flows, or re-collect all signatures after fetching a new blockhash."
      },
      {
        "q": "Who is the first signer in a multi-signer transaction?",
        "a": "The fee payer is always the first account key and first signature slot, regardless of who signs first in your UI."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-durable-nonce-first-instruction.html",
        "t": "Durable nonce as the first instruction",
        "d": "The tool for transactions signed across long intervals or offline."
      },
      {
        "h": "/qa/solana-durable-nonce-already-used.html",
        "t": "Durable nonce already used",
        "d": "Durable nonce risks for pre-signed Solana transactions."
      },
      {
        "h": "/qa/crypto-soldev-fee-payer-first-signer.html",
        "t": "Who pays the fee",
        "d": "Why the fee payer must be the first signer."
      }
    ]
  },
  {
    "slug": "crypto-soldev-create-address-lookup-table",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · ALT",
    "question": "How do I create and extend an address lookup table?",
    "shortQ": "Build a createLookupTable instruction with the authority, payer and a recent slot, sign and send it, then send an extendLookupTable instruction with the addresses you want to store. The table address is derived from the authority and slot. Extensions become active after one slot, and a table holds up to 256 addresses.",
    "title": "Solana Address Lookup Table: Create and Extend | AutoCat",
    "desc": "Create a Solana address lookup table with AddressLookupTableProgram, extend it with program and account addresses, wait one slot, then pass it to compileToV0Message.",
    "keywords": "solana address lookup table create, extendLookupTable, AddressLookupTableProgram, ALT warmup one slot, lookup table account address, solana v0 compileToV0Message",
    "lede": "An address lookup table is an on-chain account that stores a list of addresses, so version-0 transactions can reference them with small indices instead of 32-byte keys. The table address is derived from the authority and the slot when it was created. You create it once with a payer, extend it with the addresses your program uses, and then pass the table account when compiling a v0 message.",
    "short": [
      {
        "b": "Create with authority and slot.",
        "t": "createLookupTable derives the table address from the authority pubkey and a recent slot, and returns the address with the instruction."
      },
      {
        "b": "Extend with addresses.",
        "t": "extendLookupTable appends addresses; each call can add many, and the table maxes out at 256 addresses."
      },
      {
        "b": "Wait a slot before using.",
        "t": "New addresses become active for transactions one slot after the extension transaction lands."
      }
    ],
    "blocks": [
      {
        "h": "Creating and extending a table",
        "p": [
          "Both instructions come from <code>AddressLookupTableProgram</code>. The create call returns a tuple of the instruction and the derived table address; reuse that address in the extend instruction. The authority and the payer must sign the create instruction, and subsequent extensions must be signed by the authority."
        ],
        "code": {
          "lines": [
            "import { AddressLookupTableProgram, Transaction } from \"@solana/web3.js\";",
            "const slot = await connection.getSlot();",
            "[createIx, tableAddress] = AddressLookupTableProgram.createLookupTable({",
            "  authority: authority.publicKey, payer: payer.publicKey, recentSlot: slot",
            "});",
            "await sendAndConfirm(new Transaction().add(createIx));",
            "const extendIx = AddressLookupTableProgram.extendLookupTable({",
            "  lookupTable: tableAddress, authority: authority.publicKey, payer: payer.publicKey,",
            "  addresses: [programId, tokenProgramId, ataAddress]",
            "});",
            "await sendAndConfirm(new Transaction().add(extendIx));"
          ]
        }
      },
      {
        "h": "Using the table in a v0 transaction",
        "p": [
          "Fetch the table account and wrap it with <code>getAddressLookupTable</code> from the connection, which returns a <code>LookupTableAccount</code> with its keys. Pass an array of table accounts to <code>compileToV0Message</code>; the compiler moves any matching account keys into lookup references and leaves the rest static."
        ],
        "table": {
          "head": [
            "Step",
            "Instruction or call",
            "Notes"
          ],
          "rows": [
            [
              "1. Create table",
              "createLookupTable",
              "Payer pays rent; table address derived from authority and slot"
            ],
            [
              "2. Extend table",
              "extendLookupTable",
              "Authority signs; addresses become active one slot later"
            ],
            [
              "3. Read table",
              "connection.getAddressLookupTable(addr)",
              "Returns the LookupTableAccount for compilation"
            ],
            [
              "4. Compile message",
              "compileToV0Message([table])",
              "Matching keys move to lookup references"
            ]
          ]
        }
      },
      {
        "h": "Limits and costs",
        "p": [
          "A table can store at most 256 addresses and each small extension pays rent proportional to account size. Creating a table for commonly used program IDs and token accounts saves 31 bytes per referenced address in every later transaction, so it pays off quickly for a bot that swaps often. Do not put accounts that change per transaction, such as a fresh token account for every user, into a shared table; store the stable ones instead."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many addresses can one lookup table hold?",
        "a": "Up to 256 addresses. Each version-0 message references entries by a one-byte index, so 256 is the natural ceiling."
      },
      {
        "q": "Why is my new lookup table not used in the transaction yet?",
        "a": "Newly created or extended entries become active one slot after the transaction that added them lands, so wait a slot before compiling."
      },
      {
        "q": "Who pays for the lookup table account?",
        "a": "The payer named in createLookupTable pays rent for the account; the authority controls extensions and deactivation."
      },
      {
        "q": "Can I reuse one table in many transactions?",
        "a": "Yes. That is the point: a table containing your program IDs and common accounts can be passed to every v0 transaction you build."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-versioned-transaction-v0-address-lookup-table.html",
        "t": "Why v0 needs an address lookup table",
        "d": "How a table compresses account keys in versioned transactions."
      },
      {
        "h": "/qa/crypto-soldev-alt-deactivate-cooldown.html",
        "t": "Lookup table deactivation and close",
        "d": "What happens when you deactivate a table and when its rent becomes available."
      },
      {
        "h": "/qa/solana-alt-lookup-table-not-found.html",
        "t": "Lookup table not found error",
        "d": "Why a transaction fails when the table account is missing."
      }
    ]
  },
  {
    "slug": "crypto-soldev-alt-deactivate-cooldown",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · ALT",
    "question": "How long after deactivation is a lookup table unusable?",
    "shortQ": "When the authority sends a deactivate instruction, the lookup table enters a cooldown of 512 slots, about three and a half minutes. Until the cooldown ends the table is still usable in transactions. Once the cooldown passes it becomes deactivated and can no longer be referenced, and you can close it to recover its rent.",
    "title": "Solana Lookup Table Deactivation and Close | AutoCat",
    "desc": "Deactivating a Solana address lookup table starts a 512-slot cooldown. The table stays usable until it ends, then it is inactive and can be closed to reclaim rent.",
    "keywords": "solana lookup table deactivate, ALT cooldown 512 slots, closeLookupTable, deactivated address lookup table, reclaim alt rent",
    "lede": "An address lookup table can be retired cleanly. Its authority sends <code>deactivateLookupTable</code>, which marks the deactivation slot; the table remains usable for the cooldown period so in-flight transactions do not break. After the cooldown the table is deactivated and any transaction that tries to load from it fails. A final <code>closeLookupTable</code> instruction then returns the remaining lamports to the authority.",
    "short": [
      {
        "b": "Deactivation runs 512 slots.",
        "t": "The table stays usable until the deactivation slot plus the 512-slot cooldown has passed."
      },
      {
        "b": "After the cooldown it is inactive.",
        "t": "Transactions that reference a deactivated table fail to load."
      },
      {
        "b": "Then you can close it.",
        "t": "closeLookupTable refunds the table's lamports to a destination account chosen by the authority."
      }
    ],
    "blocks": [
      {
        "h": "Deactivating and closing a table",
        "p": [
          "Both instructions come from <code>AddressLookupTableProgram</code> and must be signed by the table authority. After deactivation, query the table account and read its <code>state</code> or deactivation slot from the program data to confirm the cooldown has completed. Closing before the cooldown ends fails with a program error."
        ],
        "code": {
          "lines": [
            "import { AddressLookupTableProgram, Transaction } from \"@solana/web3.js\";",
            "const deactivateIx = AddressLookupTableProgram.deactivateLookupTable({",
            "  lookupTable: tableAddress, authority: authority.publicKey",
            "});",
            "await sendAndConfirm(new Transaction().add(deactivateIx));",
            "// wait more than 512 slots, then",
            "const closeIx = AddressLookupTableProgram.closeLookupTable({",
            "  lookupTable: tableAddress, authority: authority.publicKey,",
            "  recipient: authority.publicKey",
            "});",
            "await sendAndConfirm(new Transaction().add(closeIx));"
          ]
        }
      },
      {
        "h": "What the cooldown protects",
        "p": [
          "Transactions built before you decided to retire the table may still be in the network's hands. If the table vanished instantly, those transactions would fail at load time. The 512-slot cooldown gives them time to land and lets you verify that nothing important still references the table before you close it."
        ],
        "table": {
          "head": [
            "Stage",
            "Usable in transactions",
            "What you can do"
          ],
          "rows": [
            [
              "Active",
              "Yes",
              "Extend with more addresses"
            ],
            [
              "Deactivated within cooldown (512 slots)",
              "Yes",
              "Wait, cannot extend again"
            ],
            [
              "Deactivated after cooldown",
              "No",
              "Close to reclaim rent"
            ],
            [
              "Closed",
              "No",
              "Account no longer exists"
            ]
          ]
        }
      },
      {
        "h": "Before closing, check for references",
        "p": [
          "Search your code and any automation for the table address so that no builder passes it to compileToV0Message after the cooldown. A deactivated table cannot be reactivated, so if you later need the same addresses you must create and extend a new table. Any rent tied to the table comes back only on close; leaving it deactivated costs you the rent deposit."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long is the lookup table deactivation cooldown?",
        "a": "512 slots from the deactivation slot, which is roughly three and a half minutes on mainnet at 400 milliseconds per slot."
      },
      {
        "q": "Is the table usable while in the cooldown?",
        "a": "Yes. It remains usable for transactions until the cooldown finishes, which is why deactivation is a graceful retirement."
      },
      {
        "q": "Can a deactivated lookup table be reactivated?",
        "a": "No. Once deactivated it stays inactive; create and extend a new table if you need the addresses again."
      },
      {
        "q": "What does closeLookupTable do?",
        "a": "It closes a fully deactivated table account and sends its remaining lamports to the recipient you choose; the authority must sign."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-create-address-lookup-table.html",
        "t": "Creating and extending a lookup table",
        "d": "The setup steps for a table you later retire."
      },
      {
        "h": "/qa/solana-alt-lookup-table-not-found.html",
        "t": "Lookup table not found",
        "d": "Why a transaction fails when the table was closed or never existed."
      },
      {
        "h": "/qa/solana-versioned-transaction-v0-address-lookup-table.html",
        "t": "Versioned transactions and ALTs",
        "d": "How v0 messages reference lookup tables at load time."
      }
    ]
  },
  {
    "slug": "crypto-soldev-versioned-tx-max-accounts",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · ALT",
    "question": "How many accounts can a v0 transaction load with lookup tables?",
    "shortQ": "A version-0 message addresses up to 256 account keys because each key index is a single byte. In practice the cluster's account lock limit of 128 accounts per transaction caps a v0 transaction at 128 distinct accounts, static and lookup-table loaded together.",
    "title": "Solana v0 Transaction Account Limit with ALTs | AutoCat",
    "desc": "A Solana v0 message can index up to 256 account keys but the account lock limit caps a transaction at 128 accounts. One lookup table also holds at most 256 addresses.",
    "keywords": "solana v0 transaction max accounts, account lookup table limit 256, solana 128 account lock limit, versioned transaction accounts, lookup table addresses per message",
    "lede": "Versioned transactions exist to fit more accounts. A legacy message lists every key inline and reaches the 1232-byte packet limit after roughly thirty accounts. A v0 message indexes accounts with one byte, so its format allows up to 256 keys. But two other limits still apply: each lookup table holds at most 256 addresses, and the runtime's transaction account lock limit keeps the effective total at 128 accounts per transaction.",
    "short": [
      {
        "b": "Format allows 256 keys.",
        "t": "One-byte indices in a v0 message theoretically address 256 distinct account keys."
      },
      {
        "b": "Lock limit caps at 128.",
        "t": "The runtime rejects messages that reference more than 128 accounts, so that is the effective ceiling today."
      },
      {
        "b": "Tables hold 256 each.",
        "t": "You can pass multiple lookup tables, but each one stores at most 256 addresses and only matched keys load."
      }
    ],
    "blocks": [
      {
        "h": "The three limits that apply",
        "p": [
          "When compiling a v0 message you supply lookup table accounts; the compiler moves matching keys from the static list into lookup references. Only keys that appear in a table and in the transaction are loaded. The resulting total account count is checked against the lock limit at execution time."
        ],
        "table": {
          "head": [
            "Limit",
            "Value",
            "Where it comes from"
          ],
          "rows": [
            [
              "Keys addressable by a v0 message",
              "256",
              "Single-byte account index in the message format"
            ],
            [
              "Addresses per lookup table",
              "256",
              "Lookup table account capacity"
            ],
            [
              "Accounts per transaction (locks)",
              "128",
              "Cluster account lock limit (was 64 before the feature)"
            ],
            [
              "Static keys in legacy transaction",
              "Varies, about 30",
              "1232-byte packet limit"
            ]
          ]
        }
      },
      {
        "h": "How the compiler picks keys",
        "p": [
          "compileToV0Message checks each writable and readonly table account and moves any account key that matches to the lookup section. Keys that are not in any supplied table stay static and still cost 32 bytes each. Program IDs are a good candidate for tables because they repeat in every transaction."
        ],
        "code": {
          "lines": [
            "const msg = new TransactionMessage({ payerKey, recentBlockhash, instructions })",
            "  .compileToV0Message([tableA, tableB]);",
            "const loaded = msg.addressTableLookups.reduce(",
            "  (n, l) => n + l.writableIndexes.length + l.readonlyIndexes.length, 0);",
            "console.log(msg.staticAccountKeys.length, \"static +\", loaded, \"loaded\");",
            "if (msg.staticAccountKeys.length + loaded > 128) throw new Error(\"over lock limit\");"
          ]
        }
      },
      {
        "h": "Practical sizing",
        "p": [
          "A swap through an aggregator usually touches 30 to 60 accounts and fits comfortably inside 128. Very complex operations such as large airdrops, multi-NFT mints or batch orders exceed the cap and must be split into several transactions. In a batch, size each chunk by counting distinct accounts rather than recipients, because each recipient adds a token account and possibly a mint and program key."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the v0 account maximum 256 or 128?",
        "a": "The message format indexes up to 256 keys, but the cluster account lock limit rejects transactions referencing more than 128 accounts, so 128 is the practical maximum."
      },
      {
        "q": "Can I pass several lookup tables to one transaction?",
        "a": "Yes. compileToV0Message accepts an array of lookup table accounts and each may contribute writable and readonly keys."
      },
      {
        "q": "Do lookup-table keys count toward the 128 limit?",
        "a": "Yes. Static keys and lookup-loaded keys are counted together against the account lock limit."
      },
      {
        "q": "Why did my transaction still exceed 1232 bytes with a lookup table?",
        "a": "Lookup tables only shrink account keys, not instruction data or signatures, and keys not present in the supplied table stay inline at 32 bytes each."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-v0-loaded-addresses-index-mapping.html",
        "t": "Loaded addresses index mapping",
        "d": "How lookup indices map to the combined account list."
      },
      {
        "h": "/qa/crypto-soldev-max-writable-accounts-lock.html",
        "t": "TooManyAccountLocks limit",
        "d": "The runtime's 128 account lock limit explained."
      },
      {
        "h": "/qa/crypto-soldev-messagev0-lookup-keys-order.html",
        "t": "Order of v0 lookup keys",
        "d": "Writable keys come before readonly in the loaded list."
      }
    ]
  },
  {
    "slug": "crypto-soldev-messagev0-lookup-keys-order",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "How are lookup table keys ordered in a v0 message?",
    "shortQ": "A version-0 message builds its account list as staticAccountKeys first, then all writable addresses loaded from the lookup tables in lookup order, then all readonly loaded addresses in lookup order. Instruction account indices point into that combined list.",
    "title": "MessageV0 Lookup Table Key Order and Indices | AutoCat",
    "desc": "In a Solana v0 message the account key list is static keys, then writable lookup-table keys, then readonly lookup-table keys. Instruction indices address that combined list.",
    "keywords": "MessageV0 account keys order, solana v0 lookup table writable readonly index, staticAccountKeys, addressTableLookups, solana compiled instruction account index",
    "lede": "Reading a version-0 transaction by hand is confusing because the keys come from two places. The message stores static keys inline and stores lookup-table indices in an <code>addressTableLookups</code> section. At runtime the node expands them into one list in a fixed order: static keys first, then the writable keys loaded from the tables, then the readonly keys. Compiled instructions index into that expanded list, not into the table's own list.",
    "short": [
      {
        "b": "Static keys come first.",
        "t": "The payer and any keys not supplied by a lookup table occupy indices starting at zero."
      },
      {
        "b": "Then writable loaded keys.",
        "t": "Writable tables are expanded in lookup order, followed by readonly loaded keys."
      },
      {
        "b": "Instruction indices use the combined list.",
        "t": "A compiled instruction's account index refers to its position in static + writable loaded + readonly loaded."
      }
    ],
    "blocks": [
      {
        "h": "The expanded account list",
        "p": [
          "Each entry in <code>addressTableLookups</code> names a lookup table address plus arrays of writable and readonly indices inside that table. Expanding them for the transaction yields all writable loaded keys first (in the order the lookups appear), then all readonly loaded keys (again in lookup order). This matches how the runtime separates writeable and readonly locks."
        ],
        "table": {
          "head": [
            "Position in combined list",
            "Source"
          ],
          "rows": [
            [
              "0 .. S-1",
              "staticAccountKeys (payer is index 0)"
            ],
            [
              "S .. S+W-1",
              "Writable addresses from each addressTableLookups entry, in lookup order"
            ],
            [
              "S+W .. S+W+R-1",
              "Readonly addresses from each addressTableLookups entry, in lookup order"
            ]
          ]
        }
      },
      {
        "h": "Decoding by hand in JavaScript",
        "p": [
          "Fetch the lookup tables named in the message, resolve each index to a public key, then concatenate static, writable and readonly lists. The result is the account list that instruction indices refer to."
        ],
        "code": {
          "lines": [
            "const msg = tx.message;",
            "const staticKeys = msg.staticAccountKeys;",
            "const writable = []; const readonly = [];",
            "for (const lookup of msg.addressTableLookups) {",
            "  const table = await connection.getAddressLookupTable(lookup.accountKey);",
            "  const keys = table.value.state.addresses;",
            "  for (const i of lookup.writableIndexes) writable.push(keys[i]);",
            "  for (const i of lookup.readonlyIndexes) readonly.push(keys[i]);",
            "}",
            "const allKeys = [...staticKeys, ...writable, ...readonly];"
          ]
        }
      },
      {
        "h": "Why the order matters",
        "p": [
          "If you decode instructions without expanding lookups in this exact order, every account after the static keys is wrong. The same applies when computing which accounts a program will see: an instruction's index 3 might be a static key if there are few lookups, or a table address if there are many. The runtime's sanitized message keeps the same convention, and tools like getParsedTransaction do the expansion for you."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are lookup table keys ordered per table or grouped by writeable type?",
        "a": "When expanded they are grouped: all writable loaded keys first across the lookups in order, then all readonly loaded keys."
      },
      {
        "q": "Do instruction account indices include loaded keys?",
        "a": "Yes. Compiled instructions index into the full account list beginning with static keys and continuing through writable and readonly loaded keys."
      },
      {
        "q": "Does RPC jsonParsed output expand the lookup tables?",
        "a": "Yes. Parsed transactions show account keys with loaded addresses merged in, which is why the index mapping looks different from the raw message."
      },
      {
        "q": "What is index 0 in a v0 message?",
        "a": "The fee payer, which is always the first static account key and the first signature signer."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-v0-loaded-addresses-index-mapping.html",
        "t": "Mapping index 44 in a v0 message",
        "d": "A worked example of how loaded-address indices are assigned."
      },
      {
        "h": "/qa/solana-versioned-transaction-v0-address-lookup-table.html",
        "t": "Versioned transactions and lookup tables",
        "d": "Why lookup keys need expansion before decoding instructions."
      },
      {
        "h": "/qa/crypto-soldev-versioned-transaction-base64-send.html",
        "t": "Serializing and sending a v0 transaction",
        "d": "Putting a versioned message onto the wire in base64."
      }
    ]
  },
  {
    "slug": "crypto-soldev-transaction-too-large-lookup",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "Why is my transaction too large even after adding a lookup table?",
    "shortQ": "A lookup table only compresses account keys that are actually in the table, and only when you compile a version-0 message that references it. Instruction data, signatures, memos and new accounts not yet in a table are unaffected. Check that the compiled message is v0, that the keys are in the table, and that the data itself is small enough.",
    "title": "Solana Transaction Too Large: Why an ALT Did Not Help | AutoCat",
    "desc": "A lookup table does not shrink instruction data, signatures or accounts missing from the table. Here is how to find what still fills the 1232-byte Solana transaction.",
    "keywords": "solana transaction too large lookup table, lookup table not shrinking transaction, v0 transaction too large, solana 1232 bytes instruction data, compileToV0Message table not used",
    "lede": "You added an address lookup table and the transaction still fails as too large. The most common reasons are mechanical: the message was never compiled as version 0, the accounts you need are not in the table, or the bulk of the bytes is instruction data rather than account keys. Each has a different fix.",
    "short": [
      {
        "b": "Check that it is v0.",
        "t": "A legacy message never uses lookup tables; compile with compileToV0Message and pass the table account."
      },
      {
        "b": "Table must contain the keys.",
        "t": "Only keys present in the supplied lookup table move out of the static account list."
      },
      {
        "b": "Data is not compressed.",
        "t": "Instruction data, memos, signatures and extra lookup section bytes still count toward 1232."
      }
    ],
    "blocks": [
      {
        "h": "Diagnose where the bytes go",
        "p": [
          "Measure the serialized transaction and count static versus loaded keys. If static keys are still many, the table does not include those accounts or was not passed. If static keys are small but the transaction is still over, the size is in instruction data, signatures or the lookup section itself."
        ],
        "table": {
          "head": [
            "Symptom",
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Static keys still large",
              "Table not passed or missing keys",
              "Extend the table and pass it to compileToV0Message"
            ],
            [
              "Message is legacy",
              "Built a legacy Transaction",
              "Build a VersionedTransaction with a v0 message"
            ],
            [
              "Instruction data large",
              "Long memo, large payload, many recipients",
              "Shorten data or split the operation into several transactions"
            ],
            [
              "Many signers",
              "64 bytes per signature",
              "Reduce signers or use a single payer where possible"
            ],
            [
              "Table lookup section large",
              "Many tables and indexes",
              "Use one table with the hot keys and fewer scattered lookups"
            ]
          ]
        }
      },
      {
        "h": "Compile and check",
        "p": [
          "The compiler only uses a table you pass explicitly, and only after the table's addresses have been active for a slot. Fetch the table account, pass it into the v0 compiler, then inspect how many keys moved to lookup references and measure the final size."
        ],
        "code": {
          "lines": [
            "const tableAcc = await connection.getAddressLookupTable(tableAddress);",
            "const msg = new TransactionMessage({ payerKey, recentBlockhash, instructions })",
            "  .compileToV0Message([tableAcc.value]);",
            "const tx = new VersionedTransaction(msg);",
            "console.log(\"static\", msg.staticAccountKeys.length, \"lookups\", msg.addressTableLookups.length);",
            "console.log(\"serialized bytes\", tx.serialize().length); // must be <= 1232"
          ]
        }
      },
      {
        "h": "When the data is the problem",
        "p": [
          "If keys are already compressed and the size is still over, split the work. A batch transfer of many recipients, a large NFT mint list or a long memo should become several transactions or a program-side loop reading its own account data. Remember that the lookup table itself costs a rent deposit and one slot to activate when extended, so plan the table's contents around the program IDs and common accounts your operations reuse."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why didn't my lookup table reduce the transaction size?",
        "a": "Lookup tables only replace account keys, and only keys you pass in the table from a version-0 message; instruction data and signatures keep their size."
      },
      {
        "q": "Do I need to wait after extending a lookup table?",
        "a": "Yes. Addresses added by an extension become active for transactions one slot after the extension lands."
      },
      {
        "q": "Does putting accounts in a table help if each transaction uses them once?",
        "a": "The first transaction pays to create or extend the table, so tables help when the same program IDs and accounts are reused across many transactions."
      },
      {
        "q": "What is the hard size limit anyway?",
        "a": "1232 bytes for the serialized transaction, signatures and message included, for both legacy and version-0 transactions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-transaction-size-check-1232.html",
        "t": "Measuring serialized size",
        "d": "How to print the exact byte count of your transaction."
      },
      {
        "h": "/qa/crypto-soldev-create-address-lookup-table.html",
        "t": "Create and extend a lookup table",
        "d": "The instructions that put addresses into a table."
      },
      {
        "h": "/errors/transaction-too-large.html",
        "t": "Transaction too large",
        "d": "The RPC error page for messages over the 1232-byte limit."
      }
    ]
  },
  {
    "slug": "crypto-soldev-createaccount-vs-transfer-system",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · System Program",
    "question": "What is the difference between SystemProgram createAccount and transfer?",
    "shortQ": "SystemProgram.createAccount makes a new account with a chosen lamport balance, data size and owner program, and requires the new account's signature. SystemProgram.transfer only moves lamports from one existing account to another. Use createAccount for accounts a program will use and transfer for ordinary SOL payments.",
    "title": "SystemProgram createAccount vs transfer on Solana | AutoCat",
    "desc": "createAccount creates a new Solana account with lamports, space and owner program and needs the new keypair to sign; transfer moves SOL between existing accounts.",
    "keywords": "SystemProgram createAccount vs transfer, solana create account space owner, solana system program instructions, createAccount lamports rent exempt, solana transfer 12 bytes",
    "lede": "Two System Program instructions look similar because both move lamports, but they do different jobs. <code>transfer</code> is a plain payment of lamports from one existing account to another. <code>createAccount</code> allocates a brand-new account at a new address, sets its data size and owning program and funds it with a lamport balance large enough to stay rent-exempt. Confusing them is a common cause of failed program calls.",
    "short": [
      {
        "b": "transfer moves SOL only.",
        "t": "It needs no new account and no signature from the recipient; only the sender signs."
      },
      {
        "b": "createAccount sets owner and space.",
        "t": "It creates a fresh account with a chosen lamport amount, byte size and owning program."
      },
      {
        "b": "createAccount needs the new key to sign.",
        "t": "The new account's address must sign to prove it does not already exist or was not hijacked."
      }
    ],
    "blocks": [
      {
        "h": "Comparing the two instructions",
        "p": [
          "Both are instructions on the System Program. A create instruction names the funding account (signer), the new account (signer), the lamports to deposit, the data size in bytes and the program ID that will own the account. A transfer instruction names only sender (signer) and recipient."
        ],
        "table": {
          "head": [
            "Property",
            "SystemProgram.transfer",
            "SystemProgram.createAccount"
          ],
          "rows": [
            [
              "Accounts",
              "from, to",
              "from, newAccount"
            ],
            [
              "Signers",
              "from",
              "from and newAccount"
            ],
            [
              "Sets owner program",
              "No",
              "Yes, to the owner you pass"
            ],
            [
              "Sets data size",
              "No",
              "Yes, space in bytes"
            ],
            [
              "Purpose",
              "Pay SOL to anyone",
              "Create an account for a program"
            ]
          ]
        },
        "code": {
          "lines": [
            "import { SystemProgram, Keypair, PublicKey } from \"@solana/web3.js\";",
            "// plain payment",
            "SystemProgram.transfer({ fromPubkey: payer.publicKey, toPubkey: recipient, lamports: 1_000_000 });",
            "",
            "// create a program account",
            "const newAccount = Keypair.generate();",
            "SystemProgram.createAccount({",
            "  fromPubkey: payer.publicKey,",
            "  newAccountPubkey: newAccount.publicKey,",
            "  lamports: await connection.getMinimumBalanceForRentExemption(space),",
            "  space,",
            "  programId: ownerProgramId",
            "});"
          ]
        }
      },
      {
        "h": "Why createAccount needs a rent-exempt balance",
        "p": [
          "A newly created account must hold enough lamports to be rent-exempt for its size. If you pass too little, the runtime rejects the instruction with an insufficient funds for rent error. The exact amount scales with the space: a token account and a larger program account need different deposits. Use <code>connection.getMinimumBalanceForRentExemption(space)</code> rather than a hard-coded number."
        ]
      },
      {
        "h": "For program-owned accounts you often do both",
        "p": [
          "A client usually builds a <code>createAccount</code> instruction for a program account and then calls the program's initialize instruction in the same transaction. Some programs provide an initialize instruction that creates the account via CPI, so you only pass the feature flags. If the account was already created, a second createAccount fails with account already in use, which is why PDAs use programs' init instructions instead of client-side creation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can transfer create a new account?",
        "a": "No. A transfer to a brand-new address sends lamports to a system-owned account that exists only once it holds lamports; it does not set an owner or data size."
      },
      {
        "q": "Who signs a createAccount instruction?",
        "a": "Both the funding account and the new account must sign, because the new account is proving ownership of its keypair."
      },
      {
        "q": "What error do I get if the new account already exists?",
        "a": "The System Program returns AccountAlreadyInUse (custom error 0), usually because the keypair was reused or the account already has lamports."
      },
      {
        "q": "How much lamports do I need for createAccount?",
        "a": "At least the rent-exempt minimum for the account's byte size, available from getMinimumBalanceForRentExemption(space)."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-system-transfer-12-byte-instruction-data.html",
        "t": "The 12-byte transfer instruction",
        "d": "What the System transfer instruction data actually encodes."
      },
      {
        "h": "/qa/crypto-soldev-solana-system-program-err-custom.html",
        "t": "SystemProgram error codes 0-8",
        "d": "What each System Program custom error means."
      },
      {
        "h": "/errors/account-already-in-use.html",
        "t": "Account already in use",
        "d": "The error when createAccount targets an existing account."
      }
    ]
  },
  {
    "slug": "crypto-soldev-createaccountwithseed-address",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · System Program",
    "question": "How does createAccountWithSeed derive the new address?",
    "shortQ": "The new address is derived deterministically from three inputs: the base account's public key, a seed string you choose and the owner program ID. The base account signs the create instruction, so no new keypair is needed and the same base plus seed always yields the same address.",
    "title": "Solana createAccountWithSeed: Derived Accounts | AutoCat",
    "desc": "SystemProgram.createAccountWithSeed derives the address from a base public key, seed string and owner program, letting the base create deterministic accounts.",
    "keywords": "solana createAccountWithSeed, Pubkey createWithSeed, derived account base seed owner, solana system program seed address, Program derived vs createWithSeed",
    "lede": "Sometimes a program or a wallet needs to create a predictable account without generating and storing a fresh keypair. The System Program's <code>createAccountWithSeed</code> derives the address from an existing funded account's public key, a seed string and the owner program ID. The base account signs, so the derived address cannot be squatted by someone else.",
    "short": [
      {
        "b": "Address = base pubkey + seed + owner.",
        "t": "The derivation hashes the base address, the seed string and the owner program ID."
      },
      {
        "b": "Only the base account signs.",
        "t": "The derived account does not need its own keypair or signature."
      },
      {
        "b": "Same inputs give same address.",
        "t": "If the account does not exist yet, the base can recreate it at the same address with the same seed."
      }
    ],
    "blocks": [
      {
        "h": "Deriving and creating the account",
        "p": [
          "Compute the address with <code>PublicKey.createWithSeed</code>, then pass it to <code>SystemProgram.createAccountWithSeed</code> together with the base public key, seed, lamports, space and owner. The base account is the signer; the seed is a UTF-8 string subject to the maximum seed length."
        ],
        "code": {
          "lines": [
            "import { PublicKey, SystemProgram } from \"@solana/web3.js\";",
            "const seed = \"vault-2026\";",
            "const derived = await PublicKey.createWithSeed(base.publicKey, seed, ownerProgramId);",
            "const ix = SystemProgram.createAccountWithSeed({",
            "  fromPubkey: base.publicKey, basePubkey: base.publicKey, seed,",
            "  newAccountPubkey: derived, lamports: rentExempt, space, programId: ownerProgramId",
            "});",
            "// only base signs the transaction"
          ]
        }
      },
      {
        "h": "How it differs from a PDA",
        "p": [
          "A Program Derived Address is derived by a program from arbitrary seeds and has no private key; only the program can sign for it with invoke_signed. A createWithSeed account is derived by the System Program from a base account and remains a normal account the base can sign for. Use PDAs for program-owned logic and createWithSeed for deterministic user or client accounts that a known base controls."
        ],
        "table": {
          "head": [
            "Feature",
            "createAccountWithSeed",
            "Program Derived Address"
          ],
          "rows": [
            [
              "Derived by",
              "System Program",
              "A specific program"
            ],
            [
              "Inputs",
              "Base pubkey, seed string, owner",
              "Program ID plus program-chosen seeds"
            ],
            [
              "Signer",
              "Base account",
              "The owning program via invoke_signed"
            ],
            [
              "Typical use",
              "Deterministic user sub-accounts",
              "Program state accounts"
            ]
          ]
        }
      },
      {
        "h": "Things to watch",
        "p": [
          "The seed string must not exceed the System Program's maximum seed length and the derived address must not collide with an existing account. If the base account changes or you choose a different owner program, the address changes. Because derivation is deterministic, never reuse a seed for a permanent account you might later want to recreate with different parameters; pick a new seed instead."
        ]
      }
    ],
    "faq": [
      {
        "q": "What inputs derive a createAccountWithSeed address?",
        "a": "The base account public key, the seed string and the owner program ID, hashed deterministically by the System Program."
      },
      {
        "q": "Does the derived account need to sign?",
        "a": "No. The base account signs the create instruction, so you do not need to generate or store a keypair for the derived account."
      },
      {
        "q": "Is createAccountWithSeed the same as a PDA?",
        "a": "No. A PDA is derived and signed only by a program; a createWithSeed account is a normal account derived from a base account that signs for it."
      },
      {
        "q": "Can I recreate the account at the same address later?",
        "a": "Yes, if the account was closed and you use the same base, seed and owner; the derived address is identical."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-findprogramaddress-canonical-bump.html",
        "t": "findProgramAddress and the bump seed",
        "d": "How program-derived addresses are chosen, for comparison."
      },
      {
        "h": "/qa/crypto-soldev-createaccount-vs-transfer-system.html",
        "t": "createAccount vs transfer",
        "d": "The plain account creation instruction without a seed."
      },
      {
        "h": "/errors/invalid-seeds.html",
        "t": "Invalid seeds",
        "d": "What happens when the seed string is too long or malformed."
      }
    ]
  },
  {
    "slug": "crypto-soldev-assign-allocate-system-account",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · System Program",
    "question": "How do I assign a Solana account to a program and allocate space?",
    "shortQ": "Use SystemProgram.allocate to set the data size and SystemProgram.assign to change the owner program of a system-owned account. The account must sign both instructions and have zero data before allocating. Most clients instead call createAccount, which sets space and owner in one instruction.",
    "title": "Solana System assign and allocate: Setting Owner | AutoCat",
    "desc": "SystemProgram.allocate sets an account's data size and SystemProgram.assign hands ownership to a program. Both need the account's signature and work only on system-owned zero-data accounts.",
    "keywords": "solana SystemProgram assign allocate, allocate account space, assign owner program, system account zero data, solana createAccount equivalent",
    "lede": "Before a program can own an account with data, the account has to be allocated a size and assigned to that program. The System Program offers two instructions for that: <code>allocate</code> sets the account's byte length, and <code>assign</code> changes its owner from the System Program to the target program. Usually both happen in one <code>createAccount</code> call, but they can also be sent separately when an account already exists.",
    "short": [
      {
        "b": "allocate sets the byte length.",
        "t": "It grows the account's data from zero to the requested space and must be signed by the account."
      },
      {
        "b": "assign changes the owner.",
        "t": "It moves ownership from the System Program to the program you name, and the account must sign."
      },
      {
        "b": "createAccount does both.",
        "t": "A normal createAccount instruction combines funding, allocation and assignment into one step."
      }
    ],
    "blocks": [
      {
        "h": "Using allocate and assign",
        "p": [
          "Both instructions only work on an account owned by the System Program whose data is empty. <code>allocate</code> takes the space in bytes; <code>assign</code> takes the new program ID. The account signs both. After assignment, the System Program can no longer touch the account and the owning program is responsible for its initialization."
        ],
        "code": {
          "lines": [
            "import { SystemProgram } from \"@solana/web3.js\";",
            "const allocateIx = SystemProgram.allocate({ accountPubkey: newAccount, space: 256 });",
            "const assignIx = SystemProgram.assign({ accountPubkey: newAccount, programId: ownerProgram });",
            "// include the account's signature in the transaction",
            "new Transaction().add(allocateIx, assignIx)"
          ]
        }
      },
      {
        "h": "When to use separate instructions",
        "p": [
          "Separate allocate and assign are useful when the account already exists with lamports, such as an account you funded earlier, or when a program's client creates an account in two steps to spread compute across transactions. In most projects a single <code>createAccount</code> is simpler, because it funds the account with a rent-exempt balance, sets its space and assigns its owner in one signed instruction."
        ],
        "table": {
          "head": [
            "Instruction",
            "What it changes",
            "Signer",
            "Preconditions"
          ],
          "rows": [
            [
              "SystemProgram.allocate",
              "Data length",
              "Account",
              "System-owned and currently zero data"
            ],
            [
              "SystemProgram.assign",
              "Owner program",
              "Account",
              "System-owned"
            ],
            [
              "SystemProgram.createAccount",
              "Lamports, data length, owner",
              "Payer and new account",
              "Account does not exist yet"
            ]
          ]
        }
      },
      {
        "h": "After assignment",
        "p": [
          "Once the account is owned by a program, the System Program rejects further allocate, assign or createAccount calls on it. Any resizing must come from the owning program, for example with Anchor's realloc or a program CPI back to the System Program for additional data. Forgetting to fund the account to rent-exempt before assigning can lead to the account being purged and data lost, so always include the rent-exempt minimum for the final size."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between allocate and assign?",
        "a": "allocate sets the data byte length, while assign changes the account's owner from the System Program to a program you choose."
      },
      {
        "q": "Can I assign an account that already has data?",
        "a": "No. The System Program only allows assign and allocate on system-owned accounts whose data is empty; a program-owned account must change owner through its program."
      },
      {
        "q": "Is createAccount just allocate plus assign plus lamports?",
        "a": "Effectively yes: createAccount funds a new account to a rent-exempt balance, sets its space and assigns its owner in one instruction."
      },
      {
        "q": "Who must sign these instructions?",
        "a": "The account being allocated or assigned must sign, and a createAccount also needs the funding payer to sign."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-createaccount-vs-transfer-system.html",
        "t": "createAccount vs transfer",
        "d": "The one-step instruction that combines funding, allocation and owner."
      },
      {
        "h": "/errors/account-owned-by-wrong-program.html",
        "t": "Account owned by wrong program",
        "d": "What fails when a program tries to use an account it does not own."
      },
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "Anchor realloc for growing accounts",
        "d": "Resizing program-owned accounts after assignment."
      }
    ]
  },
  {
    "slug": "crypto-soldev-system-close-account-rent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · System Program",
    "question": "How do I close a system account and get its rent back?",
    "shortQ": "The System Program has no close instruction. A system-owned account with zero data holds its lamports, so send the full balance out with SystemProgram.transfer; the account is then purged because it has zero lamports. For a system account used as a wallet, the rent-exempt reserve becomes spendable this way, minus the transaction fee.",
    "title": "Closing a Solana System Account: Rent Refund | AutoCat",
    "desc": "A system-owned Solana account has no close instruction: transfer its full lamport balance out and the zero-lamport account is purged. Program accounts use the program's own close.",
    "keywords": "close solana system account, reclaim rent system account, system program close account, transfer all lamports purge account, solana rent back",
    "lede": "On Solana, rent is not a separate deposit; it is simply the lamport balance an account must keep to stay rent-exempt. For a system-owned account with no data, such as a wallet, \"closing\" it means moving every lamport out. The runtime removes zero-lamport accounts at the end of the transaction, so the account disappears and its reserve becomes usable SOL. Program-owned accounts are closed by the program that owns them.",
    "short": [
      {
        "b": "There is no System close instruction.",
        "t": "The System Program only transfers lamports; it has no dedicated close operation."
      },
      {
        "b": "Emptying the balance purges the account.",
        "t": "Transfer all lamports out and the zero-balance account is removed at transaction end."
      },
      {
        "b": "Program accounts close through their program.",
        "t": "For token accounts, mints or Anchor accounts, call the owning program's close instruction instead."
      }
    ],
    "blocks": [
      {
        "h": "Closing a plain system account",
        "p": [
          "Send the account's full lamport balance to a destination with SystemProgram.transfer. Leave nothing behind; an account with even a few lamports remains rent-exempt status pending and is not purged. The fee payer can be the same account, but the runtime deducts the fee first, so compute the transfer amount as balance minus the fee or let the fee payer be another account."
        ],
        "code": {
          "lines": [
            "const balance = await connection.getBalance(accountToClose);",
            "const ix = SystemProgram.transfer({",
            "  fromPubkey: accountToClose,",
            "  toPubkey: destination",
            "  lamports: balance",
            "});",
            "if (accountToClose.equals(feePayer)) { /* subtract fee from balance */ }",
            "await sendAndConfirm(new Transaction().add(ix), [accountToClose]);"
          ]
        }
      },
      {
        "h": "Which kind of account do you have?",
        "p": [
          "Check the account's owner field from getAccountInfo. If owner is the System Program and data length is zero, draining via transfer is the correct close. If the owner is another program, the System Program cannot allocate or close it; the owning program must expose a close instruction that reassigns or zeroes the account and transfers its lamports."
        ],
        "table": {
          "head": [
            "Account owner",
            "How to close",
            "Where the lamports go"
          ],
          "rows": [
            [
              "System Program, zero data",
              "Transfer full balance out",
              "Transfer destination"
            ],
            [
              "SPL Token / Token-2022 token account",
              "Token program CloseAccount",
              "Destination set by the owner"
            ],
            [
              "Anchor program account",
              "Anchor close = destination constraint",
              "Destination account"
            ],
            [
              "Native stake account",
              "Deactivate, then withdraw after cooldown",
              "Withdraw authority wallet"
            ]
          ]
        }
      },
      {
        "h": "Common gotchas",
        "p": [
          "If the account is the fee payer and you try to transfer its whole balance, the transaction fails because the fee comes out too, leaving the account short or the transfer invalid. Either send balance minus the estimated fee or move the fee to a separate payer. Also remember that a closed account's address can be recreated by anyone sending lamports to it, so do not treat closing as invalidation for an address you still expect to hold keys for."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the System Program have a CloseAccount instruction?",
        "a": "No. System-owned accounts with zero data are closed by transferring all their lamports out; the runtime purges accounts left with zero lamports."
      },
      {
        "q": "How do I recover rent from a SOL wallet account I no longer use?",
        "a": "Transfer its entire balance to another wallet, including the rent-exempt reserve, and keep a little for the fee or use a separate fee payer."
      },
      {
        "q": "How do I close an SPL token account instead?",
        "a": "Use the token program's CloseAccount instruction from the account owner; the remaining lamports go to the destination you specify."
      },
      {
        "q": "Can someone reopen a closed system account?",
        "a": "Yes. Anyone can send lamports to the address again, which creates a new system account there; closing does not reserve the address permanently."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-cannot-send-full-sol-balance-rent-exempt.html",
        "t": "Why you cannot send the whole SOL balance",
        "d": "The rent-exempt reserve that survives the last transfer."
      },
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "Burning an SPL token and closing the account",
        "d": "Closing token accounts through the token program instead."
      },
      {
        "h": "/qa/solana-stake-account-rent-unstake-withdraw.html",
        "t": "Recovering rent from a stake account",
        "d": "How native stake accounts return their reserve after deactivation."
      }
    ]
  },
  {
    "slug": "crypto-soldev-sendtransactionerror-sanitize-failure",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "Why does sendTransaction fail with 'Transaction failed to sanitize'?",
    "shortQ": "A sanitize failure means the node rejected the transaction's structure before simulation or execution. Typical causes are a signature count that does not match the message header, duplicate account keys, invalid account indexes, or a serialized message that exceeds the packet size. Check the message builder and signatures rather than fees or compute.",
    "title": "Solana Sanitize Failure on sendTransaction | AutoCat",
    "desc": "Transaction failed to sanitize on Solana means the message structure is invalid: wrong signature count, duplicate keys, bad indexes or oversized bytes. Here is what to check.",
    "keywords": "solana transaction failed to sanitize, SanitizeFailure, sendTransaction sanitize error, duplicate account keys, signature count mismatch solana, invalid account index",
    "lede": "Sanitization is the node's first check on a transaction, before simulation and before it reaches any leader. It verifies that the bytes form a structurally valid message: the signature list matches the header's signer count, account keys are unique and valid, instruction indices point inside the account list, and the whole packet fits the size limit. If any of that fails, the RPC replies with a sanitize failure.",
    "short": [
      {
        "b": "It is a structural error.",
        "t": "The node did not accept the bytes as a valid transaction message, so nothing was executed."
      },
      {
        "b": "Signature count must match.",
        "t": "The number of signatures must equal the message header's required signature count."
      },
      {
        "b": "Duplicate or bad keys fail.",
        "t": "Duplicate account keys, invalid pubkeys or an account index beyond the key list are common triggers."
      }
    ],
    "blocks": [
      {
        "h": "Common causes and fixes",
        "p": [
          "The message header lists how many signers and readonly accounts it expects. If you serialized a transaction that is missing a signature, added an extra one, or edited the message after signing, sanitization fails. The same happens when the same account appears twice in the key list or when an instruction references an account index past the end of the list."
        ],
        "table": {
          "head": [
            "Cause",
            "Typical trigger",
            "Fix"
          ],
          "rows": [
            [
              "Signature count mismatch",
              "Serialized before all signers signed, or wrong signer order",
              "Sign with every required signer, fee payer first"
            ],
            [
              "Duplicate account key",
              "Same pubkey added twice to the account list",
              "Let message compilation deduplicate accounts"
            ],
            [
              "Invalid account index",
              "Hand-edited message or wrong program ID",
              "Rebuild instructions with the SDK"
            ],
            [
              "Packet too large",
              "Serialized bytes above 1232",
              "Shrink data or use a lookup table"
            ],
            [
              "Invalid blockhash or pubkey",
              "Malformed base58 string or copied with typo",
              "Validate inputs before building"
            ]
          ]
        }
      },
      {
        "h": "How to check locally before sending",
        "p": [
          "Serializing a transaction in web3.js verifies signatures by default and throws if signers are missing. Measure the byte length and inspect the account keys before calling sendTransaction so structural errors show up in your own logs rather than as an RPC error."
        ],
        "code": {
          "lines": [
            "const wire = tx.serialize(); // throws if signatures are missing or invalid",
            "console.log(\"bytes\", wire.length);",
            "console.log(\"signers required\", tx.message.header.numRequiredSignatures, \"signatures\", tx.signatures.length);",
            "// legacy: check duplicate account keys",
            "const keys = tx.message.accountKeys.map(k => k.toBase58());",
            "if (new Set(keys).size !== keys.length) console.error(\"duplicate account key\");"
          ]
        }
      },
      {
        "h": "When the message is built by a program",
        "p": [
          "Aggregator APIs and trading bots sometimes return a serialized transaction as base64. Deserialize it with VersionedTransaction.deserialize or Transaction.from, confirm every required signer is present in the right order, and only then re-serialize. Never patch the message bytes after signing; any change invalidates every signature and usually breaks the header counts as well."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a sanitize failure cost any fee?",
        "a": "No. The transaction is rejected before it enters the leader's pipeline, so no lamports are spent and nothing is recorded on chain."
      },
      {
        "q": "Why does it happen with a transaction I deserialized and re-signed?",
        "a": "Re-signing after editing the message or signing with the wrong order of signers produces a signature list that does not match the header, which fails sanitization."
      },
      {
        "q": "Is sanitize failure the same as simulation failure?",
        "a": "No. Sanitization checks structure only; simulation runs the instructions against state and fails with an instruction error when a program reverts."
      },
      {
        "q": "How do I see the detailed reason?",
        "a": "Inspect the TransactionError name in the RPC response or run your own checks on signature count, duplicate keys, account indexes and byte size before sending."
      }
    ],
    "links": [
      {
        "h": "/errors/sanitize-failure.html",
        "t": "Sanitize failure error page",
        "d": "The node's structural rejection of an invalid transaction message."
      },
      {
        "h": "/qa/solana-account-loaded-twice-duplicate-account-keys.html",
        "t": "Account loaded twice",
        "d": "The duplicate account key error detected during sanitization."
      },
      {
        "h": "/qa/crypto-soldev-transaction-size-check-1232.html",
        "t": "Checking the 1232-byte limit",
        "d": "Measuring the serialized size to rule out an oversized packet."
      }
    ]
  },
  {
    "slug": "crypto-soldev-versioned-transaction-base64-send",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "How do I serialize a VersionedTransaction to base64 for sendTransaction?",
    "shortQ": "Call tx.serialize() on the VersionedTransaction to get Uint8Array bytes, convert them to base64 with Buffer.from(bytes).toString(\"base64\"), and send them to the RPC's sendTransaction with encoding: \"base64\". Versioned transactions cannot be sent in base58, and the bytes must stay exactly as serialized after signing.",
    "title": "Solana VersionedTransaction: Serialize and Send | AutoCat",
    "desc": "Serialize a signed VersionedTransaction to bytes, encode as base64 and pass encoding: base64 to Solana sendTransaction. Do not modify bytes after signing and keep the blockhash fresh.",
    "keywords": "VersionedTransaction base64, solana sendTransaction base64 encoding, serialize versioned transaction, sendRawTransaction solana, web3.js sendTransaction VersionedTransaction",
    "lede": "A version-0 transaction is not just a bigger legacy transaction; it has its own serialization with a version prefix. To send it over raw JSON-RPC, serialize the signed <code>VersionedTransaction</code> to bytes, encode those bytes as base64 and tell the RPC <code>encoding: \"base64\"</code>. The high-level <code>connection.sendTransaction(tx)</code> does that for you, but bots and scripts often call the RPC directly.",
    "short": [
      {
        "b": "serialize() returns bytes.",
        "t": "VersionedTransaction.serialize() returns a Uint8Array of the signed wire bytes."
      },
      {
        "b": "Encode as base64.",
        "t": "RPC sendTransaction accepts base64 for versioned transactions; base58 is only for legacy transactions."
      },
      {
        "b": "Do not edit bytes after signing.",
        "t": "Any change invalidates signatures and breaks the header counts."
      }
    ],
    "blocks": [
      {
        "h": "Signing, serializing and sending",
        "p": [
          "Compile a v0 message, wrap it in a VersionedTransaction, sign it with the required signers, then serialize. If you use connection.sendTransaction(tx), web3.js handles the base64 encoding internally. For a raw fetch call, send the method \"sendTransaction\" with the base64 string and a config object."
        ],
        "code": {
          "lines": [
            "const msg = new TransactionMessage({ payerKey, recentBlockhash, instructions })",
            "  .compileToV0Message([tableAccount]);",
            "const tx = new VersionedTransaction(msg);",
            "tx.sign([payer]);",
            "",
            "const b64 = Buffer.from(tx.serialize()).toString(\"base64\");",
            "await fetch(RPC_URL, {",
            "  method: \"POST\", headers: { \"Content-Type\": \"application/json\" },",
            "  body: JSON.stringify({",
            "    jsonrpc: \"2.0\", id: 1, method: \"sendTransaction\",",
            "    params: [b64, { encoding: \"base64\", skipPreflight: false, maxRetries: 3 }]",
            "  })",
            "});"
          ]
        }
      },
      {
        "h": "Sending options that matter",
        "p": [
          "Preflight runs simulation before the network sees the transaction, which catches mistakes early; keep it on during development. skipPreflight skips simulation for speed, but a failing transaction then costs the fee. maxRetries lets the RPC node rebroadcast the transaction until the blockhash expires, which helps when congestion drops packets."
        ],
        "table": {
          "head": [
            "Option",
            "Effect",
            "When to use"
          ],
          "rows": [
            [
              "encoding: \"base64\"",
              "Required for versioned transactions",
              "All VersionedTransaction sends"
            ],
            [
              "skipPreflight: false",
              "Simulates first and rejects bad transactions",
              "Default, development, most production"
            ],
            [
              "skipPreflight: true",
              "Sends immediately without simulation",
              "Latency-sensitive bots that simulate themselves"
            ],
            [
              "maxRetries",
              "Node rebroadcasts until the blockhash expires",
              "Congested networks"
            ]
          ]
        }
      },
      {
        "h": "Why base58 fails for v0",
        "p": [
          "The classic <code>sendTransaction</code> used base58 for legacy transaction bytes. Versioned transactions use a different serialized format with a version byte in the message header, and the RPC rejects them if sent with base58 encoding. If you get an invalid encoding or failed to decode error with a v0 transaction, check that you passed base64 and did not accidentally re-encode a base64 string twice. Also confirm the blockhash you compiled with is still valid, since a v0 transaction built a minute earlier will fail with a blockhash error even when encoding is correct."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which encoding does sendTransaction require for a VersionedTransaction?",
        "a": "base64. Pass tx.serialize() bytes encoded as base64 together with encoding: base64 in the config."
      },
      {
        "q": "Can I send a versioned transaction as base58?",
        "a": "No. Base58 is only accepted for legacy transactions; versioned transactions must be sent as base64."
      },
      {
        "q": "Does connection.sendTransaction(tx) work with VersionedTransaction?",
        "a": "Yes. The web3.js helper accepts both legacy Transaction and VersionedTransaction and applies the right encoding for you."
      },
      {
        "q": "Why do I get a blockhash error after encoding is right?",
        "a": "The blockhash in the message may have expired while you were building or collecting signatures; rebuild with a fresh getLatestBlockhash."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-legacy-vs-versioned-transaction.html",
        "t": "Legacy vs versioned transactions",
        "d": "When a v0 message is the right choice."
      },
      {
        "h": "/qa/solana-versioned-transaction-legacy-wallet.html",
        "t": "Wallet rejecting a versioned transaction",
        "d": "What to do when a wallet or tool cannot handle v0."
      },
      {
        "h": "/qa/crypto-soldev-isblockhashvalid-before-send.html",
        "t": "Checking the blockhash before sending",
        "d": "Avoiding a blockhash error at the final step."
      }
    ]
  },
  {
    "slug": "crypto-soldev-findprogramaddress-canonical-bump",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · PDA",
    "question": "Why does findProgramAddress pick a bump your code did not expect?",
    "shortQ": "findProgramAddress starts at bump 255 and counts down until it finds a seed combination whose hash lands off the ed25519 curve. That first working value is the canonical bump, so it is often not 255. Always use the bump the function returns or store it on-chain rather than assuming a fixed number.",
    "title": "Solana PDAs: findProgramAddress and the Bump Seed | AutoCat",
    "desc": "findProgramAddress searches bumps from 255 downward and returns the first off-curve PDA as the canonical bump. Store the returned bump; do not assume 255 or recompute with a different value.",
    "keywords": "solana findProgramAddress bump, canonical bump seed, createProgramAddress vs findProgramAddress, PDA off curve, solana PDA bump 255",
    "lede": "A program-derived address is a hash of seeds and the program ID that is deliberately forced off the ed25519 curve so no private key can exist for it. Not every hash is off-curve, so Solana adds a one-byte bump seed and tries values from 255 downward. <code>findProgramAddress</code> returns the first combination that lands off-curve; that bump is called the canonical bump and is not necessarily 255.",
    "short": [
      {
        "b": "Bumps count down from 255.",
        "t": "findProgramAddress tries 255, then 254 and so on until the result is off the curve."
      },
      {
        "b": "Use the returned bump.",
        "t": "The function returns [address, bump]; store or pass that bump instead of hard-coding a value."
      },
      {
        "b": "Different bump, different address.",
        "t": "Changing the bump changes the hash and therefore the PDA address."
      }
    ],
    "blocks": [
      {
        "h": "How the derivation works",
        "p": [
          "The derivation hashes all seeds, the bump byte and the program ID, then checks whether the result is a valid ed25519 point. If it is on the curve, a private key could exist and the runtime would not treat it as a PDA, so the search moves to the next lower bump. The first value that is off-curve becomes the address programs and clients agree on."
        ],
        "code": {
          "lines": [
            "const [pda, bump] = await PublicKey.findProgramAddress(",
            "  [Buffer.from(\"vault\"), user.publicKey.toBuffer()],",
            "  programId",
            ");",
            "console.log(pda.toBase58(), \"canonical bump\", bump);",
            "// store bump in the account if your on-chain code needs it later"
          ]
        }
      },
      {
        "h": "findProgramAddress versus createProgramAddress",
        "p": [
          "createProgramAddress computes the address for the exact seeds you give it, including whatever bump you pass. It fails if the result is on the curve. findProgramAddress wraps it in the downward search to make finding a valid bump deterministic. Client and program must agree on the bump; if one side uses the canonical result and the other uses a stored or guessed bump, the addresses differ."
        ],
        "table": {
          "head": [
            "Function",
            "Bump behaviour",
            "Typical use"
          ],
          "rows": [
            [
              "findProgramAddress",
              "Searches 255 downward, returns canonical bump",
              "Creating PDAs and checking seeds constraints"
            ],
            [
              "createProgramAddress",
              "Uses the bump you supply",
              "Re-deriving with a stored bump or custom scheme"
            ],
            [
              "Anchor seeds + bump",
              "Uses the canonical bump unless a stored bump is given",
              "Account constraints in Anchor programs"
            ]
          ]
        }
      },
      {
        "h": "Common mistakes",
        "p": [
          "Hard-coding bump 255 in a client while the program used findProgramAddress will produce a different address whenever 255 was on the curve. Recomputing seeds in the wrong order or with the wrong types, such as a number versus its little-endian bytes, also produces a different PDA. Keep one function that builds the seed list, use it on both sides, and store the bump in account data when the program needs to sign later."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the bump always 255?",
        "a": "No. findProgramAddress starts at 255 but keeps decrementing until the hash lands off the ed25519 curve, so the canonical bump can be any value from 0 to 255."
      },
      {
        "q": "Why must a PDA be off the ed25519 curve?",
        "a": "An off-curve address has no corresponding private key, so only the owning program can authorize actions for it using signer seeds."
      },
      {
        "q": "What does findProgramAddress return?",
        "a": "A tuple of the derived public key and the bump seed (a number) that produced it; the bump is the canonical one."
      },
      {
        "q": "Can I create the same PDA with a different bump?",
        "a": "If a lower bump also hashes to an off-curve point, createProgramAddress would accept it, but its address would differ and it would not be the address findProgramAddress returns."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-pda-canonical-bump-signing.html",
        "t": "Signing with the canonical bump",
        "d": "Why the signer seeds must reproduce the exact PDA address."
      },
      {
        "h": "/qa/crypto-soldev-pda-seed-length-limit.html",
        "t": "PDA seed length limits",
        "d": "How many seeds and bytes a PDA derivation allows."
      },
      {
        "h": "/errors/invalid-seeds.html",
        "t": "Invalid seeds",
        "d": "The program error when seeds cannot derive a valid PDA."
      }
    ]
  },
  {
    "slug": "crypto-soldev-pda-canonical-bump-signing",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · PDA",
    "question": "Why must a PDA be signed with its canonical bump seed?",
    "shortQ": "When a program signs for a PDA with invoke_signed, the runtime re-derives the address from the signer seeds you supply. The seeds must reproduce the exact PDA address, so the program passes the bump it used, normally the canonical bump from findProgramAddress that is stored on the account. A different bump derives a different address and does not authorize the signer.",
    "title": "Solana PDA Signing and the Canonical Bump | AutoCat",
    "desc": "invoke_signed verifies that the signer seeds re-derive the PDA address. Programs pass the canonical bump from findProgramAddress, often stored in account data, so the derived address matches exactly.",
    "keywords": "solana invoke_signed bump seed, pda signer seeds, canonical bump anchor, signer seeds does not match pda, solana program signed cpi",
    "lede": "A PDA has no private key, so a program authorizes actions for it by passing signer seeds to <code>invoke_signed</code> or Anchor's <code>new_with_signer</code>. The runtime hashes those seeds with the program ID and checks that the result equals the account the program claims to sign for. If the bump in your seeds is not the one that produced the address, the check fails and the CPI is rejected with a signer privilege escalation error.",
    "short": [
      {
        "b": "Seeds must re-derive the PDA.",
        "t": "The runtime recomputes the address from your signer seeds and compares it with the signing account."
      },
      {
        "b": "Pass the stored canonical bump.",
        "t": "Programs derive the PDA with findProgramAddress once, store the bump in the account and reuse it in signer seeds."
      },
      {
        "b": "A wrong bump fails clearly.",
        "t": "Mismatched seeds produce a signer privilege escalation or missing signature error."
      }
    ],
    "blocks": [
      {
        "h": "Signer seeds in practice",
        "p": [
          "A signer seed list is an array of byte slices ending with the one-byte bump. In Rust you build it as <code>&amp;[&amp;[b\"vault\", user.as_ref(), &amp;[bump]]]</code> and pass it to <code>invoke_signed</code>. In Anchor the same structure goes into <code>CpiContext::new_with_signer</code>. The account list for the CPI must also include the PDA itself."
        ],
        "code": {
          "lines": [
            "// Anchor CPI signed by a PDA",
            "let seeds: &[&[u8]] = &[b\"vault\", user.key.as_ref(), &[vault.bump]];",
            "let signer = &[seeds];",
            "let cpi = CpiContext::new_with_signer(token_program.to_account_info(), accounts, signer);",
            "token::transfer(cpi, amount)?;",
            "",
            "// native invoke_signed",
            "invoke_signed(&instruction, &account_infos, &[seeds])?;"
          ]
        }
      },
      {
        "h": "Why the canonical bump is the convention",
        "p": [
          "findProgramAddress returns the first off-curve bump counting down from 255, and Anchor's <code>seeds</code> and <code>bump</code> constraints check against that canonical bump. Storing the bump returned at initialization guarantees clients and programs derive the same address later. The runtime's signer check only compares the derived address, so technically it would accept any bump that derives the same account, but matching the canonical bump keeps you aligned with Anchor constraints and client-side derivation."
        ],
        "table": {
          "head": [
            "Mistake",
            "Result"
          ],
          "rows": [
            [
              "Bump differs from the one used to create the account",
              "Derived address differs; signer check fails"
            ],
            [
              "Seed order or byte encoding differs",
              "Derived address differs; signer check fails"
            ],
            [
              "PDA account omitted from CPI accounts",
              "Program cannot sign for an account it did not include"
            ],
            [
              "Stored bump not initialized",
              "Runtime panic or wrong derivation later"
            ]
          ]
        }
      },
      {
        "h": "Debugging a failing signed CPI",
        "p": [
          "Log the PDA address, the bump and the seed bytes inside the program and recompute the same seeds on the client to confirm the address matches. Check that the bump stored in the account is the one findProgramAddress returned, not 255 by default. In Anchor, an error mentioning a seeds constraint means the account passed does not match the seeds rule; an error mentioning a missing signature on a PDA usually means the signer seeds were omitted or differ from initialization."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if the bump in signer seeds is wrong?",
        "a": "The runtime derives a different address from the seeds, so the PDA is not recognized as a signer and the CPI fails with a privilege escalation or missing signature error."
      },
      {
        "q": "Should I store the bump in the account?",
        "a": "Yes. Storing the bump returned by findProgramAddress avoids recomputation and lets the program build signer seeds directly later."
      },
      {
        "q": "Does the runtime require the canonical bump specifically?",
        "a": "The runtime checks that the seeds derive the signing account. Anchor constraints and findProgramAddress use the canonical bump, so programs should store and reuse that value."
      },
      {
        "q": "Can a client sign for a PDA?",
        "a": "No. A PDA is off the ed25519 curve with no private key; only the program that owns it can sign via invoke_signed or Anchor signer seeds."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-findprogramaddress-canonical-bump.html",
        "t": "findProgramAddress and the bump",
        "d": "How the canonical bump is chosen during derivation."
      },
      {
        "h": "/qa/crypto-soldev-invoke-signed-signer-seeds.html",
        "t": "invoke_signed signer seeds",
        "d": "The CPI call that signs for a PDA."
      },
      {
        "h": "/errors/anchor-constraint-seeds-2006.html",
        "t": "Anchor seeds constraint 2006",
        "d": "What Anchor reports when the passed account does not match its seeds."
      }
    ]
  },
  {
    "slug": "crypto-soldev-pda-seed-length-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · PDA",
    "question": "How long can each seed be, and how many seeds can a PDA have?",
    "shortQ": "Each PDA seed can be at most 32 bytes, and the derivation accepts at most 16 seeds in total, including the one-byte bump when you sign with findProgramAddress. That means up to 15 data seeds plus the bump, or design a fixed-width seed layout that stays well under both limits.",
    "title": "Solana PDA Seeds: Length and Count Limits | AutoCat",
    "desc": "Solana PDA derivation allows seeds of up to 32 bytes each and at most 16 seeds, counting the bump. Exceeding either returns InvalidSeeds or MaxSeedLengthExceeded.",
    "keywords": "solana pda seed length 32 bytes, MAX_SEEDS 16, createProgramAddress max seed length, invalid seeds error, pda seeds count limit",
    "lede": "Program-derived address derivation is a hash over a list of byte slices. The runtime bounds that list for predictable cost and account size: no single seed may exceed 32 bytes, and the total number of seeds cannot exceed 16. When a program signs for a PDA, the one-byte bump seed is part of the list, which leaves at most 15 data seeds in that case.",
    "short": [
      {
        "b": "32 bytes per seed.",
        "t": "Each seed slice is limited to 32 bytes; a longer string or public key buffer fails."
      },
      {
        "b": "16 seeds in total.",
        "t": "At most 16 seed slices can be passed, and the bump byte counts as one when signing."
      },
      {
        "b": "Design seeds compactly.",
        "t": "Use fixed-width fields such as a u64 little-endian number or a pubkey rather than long dynamic strings."
      }
    ],
    "blocks": [
      {
        "h": "Seed rules at a glance",
        "p": [
          "A seed is raw bytes, not a UTF-8 string by rule. The runtime checks the length of each slice and the count of slices. If a slice is over 32 bytes the derivation fails with a max seed length error; if there are more than 16 slices it fails with invalid seeds. The bump is a single byte and is simply the last seed in the list."
        ],
        "table": {
          "head": [
            "Rule",
            "Limit",
            "Error when exceeded"
          ],
          "rows": [
            [
              "Length of each seed",
              "32 bytes",
              "MaxSeedLengthExceeded"
            ],
            [
              "Number of seeds",
              "16 total",
              "InvalidSeeds (index out of bounds)"
            ],
            [
              "Bump when signing",
              "1 of the 16 seeds",
              "InvalidSeeds if the list is full"
            ],
            [
              "Empty seed",
              "Allowed, but avoid",
              "Confusing derivations"
            ]
          ]
        }
      },
      {
        "h": "Building seeds inside the 32-byte rule",
        "p": [
          "Use compact encodings: a 32-byte public key fits exactly, an integer as 8 little-endian bytes fits, short ASCII tags like b\"vault\" fit. Avoid putting long user names or full URLs into seeds; hash them or store them in account data and use only the account address or an index as the seed. If your seed list approaches 16 entries, combine constant prefixes into one tag seed."
        ],
        "code": {
          "lines": [
            "// Rust program side",
            "let mut seeds: Vec<&[u8]> = vec![b\"vault\", authority.key.as_ref()];",
            "seeds.push(&index.to_le_bytes());",
            "let (pda, bump) = Pubkey::find_program_address(&seeds, program_id);",
            "// seeds len 3 + bump = 4 total, every slice <= 32 bytes"
          ]
        }
      },
      {
        "h": "What happens when you exceed a limit",
        "p": [
          "A seed over 32 bytes fails with <code>MaxSeedLengthExceeded</code> (InstructionError 34), which you may see wrapped in a transaction error. Passing more than 16 seeds fails with an invalid seeds error (InstructionError 4). Both occur during address derivation, before any account is written, so the fix is purely in how you build the seed list on program and client sides together."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the maximum length of one PDA seed?",
        "a": "32 bytes. Longer slices fail derivation with MaxSeedLengthExceeded."
      },
      {
        "q": "How many seeds can a PDA have?",
        "a": "At most 16 seed slices in total; when signing with findProgramAddress the bump counts as one of them."
      },
      {
        "q": "Does the bump seed count toward the 16?",
        "a": "Yes. The one-byte bump is passed as a seed in signer seeds, leaving up to 15 data seeds in the findProgramAddress flow."
      },
      {
        "q": "Can a seed contain Korean characters or spaces?",
        "a": "Yes, any bytes are allowed as long as the slice is 32 bytes or less; UTF-8 characters can take multiple bytes each, so measure byte length not character count."
      }
    ],
    "links": [
      {
        "h": "/errors/invalid-seeds.html",
        "t": "Invalid seeds error",
        "d": "What the runtime returns when the seed list is too long or malformed."
      },
      {
        "h": "/qa/crypto-soldev-findprogramaddress-canonical-bump.html",
        "t": "findProgramAddress and the bump",
        "d": "How the bump seed is appended during derivation."
      },
      {
        "h": "/qa/crypto-soldev-invoke-signed-signer-seeds.html",
        "t": "PDA derivation across wallets",
        "d": "Keeping seed encoding identical on client and program sides."
      }
    ]
  },
  {
    "slug": "crypto-soldev-invoke-signed-signer-seeds",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · CPI",
    "question": "How do I sign a CPI call on behalf of a PDA?",
    "shortQ": "Call invoke_signed with the instruction, the account infos and the signer seeds that re-derive the PDA, including its bump byte. In Anchor use CpiContext::new_with_signer with the same seeds. Include the PDA account and the program being called in the account list, and make sure the seeds match how the PDA was created.",
    "title": "Solana CPI: invoke_signed with PDA Signer Seeds | AutoCat",
    "desc": "To sign a cross-program invocation for a PDA, pass signer seeds ending in the bump to invoke_signed or Anchor CpiContext::new_with_signer, and include the PDA account in the CPI accounts.",
    "keywords": "solana invoke_signed, cpi signer seeds pda, anchor CpiContext new_with_signer, cross program invocation signer, program derived address cpi",
    "lede": "A program cannot sign with a normal private key for a PDA; it proves authority by passing signer seeds that the runtime hashes back into the PDA address. That is what <code>invoke_signed</code> does. The instruction's account list must mark the PDA as a signer, and the account infos passed in must include that PDA and the invoked program, otherwise the runtime cannot match the signer.",
    "short": [
      {
        "b": "Pass signer seeds with the bump.",
        "t": "invoke_signed takes an array of seed slices whose last item is the one-byte bump."
      },
      {
        "b": "Include the PDA in the accounts.",
        "t": "The account being signed for must appear in the instruction accounts and account infos."
      },
      {
        "b": "Anchor wraps it.",
        "t": "CpiContext::new_with_signer builds the same call with typed accounts."
      }
    ],
    "blocks": [
      {
        "h": "Native and Anchor forms",
        "p": [
          "In native Solana code, the signer seeds parameter is <code>&amp;[&amp;[&amp;[u8]]]</code>: a slice of seed lists, each seed list ending with the bump. In Anchor, pass those same seeds to <code>CpiContext::new_with_signer</code>. The seeds must match the PDA exactly as it was derived in initialization."
        ],
        "code": {
          "lines": [
            "// native CPI for a PDA-owned token account",
            "let signer_seeds: &[&[u8]] = &[b\"vault\", authority.key.as_ref(), &[vault.bump]];",
            "invoke_signed(",
            "  &token_instruction,",
            "  &[vault_ata.clone(), destination.clone(), vault.clone(), token_program.clone()],",
            "  &[signer_seeds],",
            ")?;",
            "",
            "// Anchor",
            "let ctx = CpiContext::new_with_signer(token_program, accounts, &[signer_seeds]);"
          ]
        }
      },
      {
        "h": "Checklist for a working signed CPI",
        "p": [
          "Most failures are one of four things: the seeds do not re-derive the PDA, the bump is wrong, the PDA account is missing from the account list or infos, or the invoked program is missing from the infos. The instruction must also mark the PDA as signer in its AccountMeta list; the runtime checks that only the invoking program can turn a PDA into a signer this way."
        ],
        "table": {
          "head": [
            "Check",
            "Symptom if wrong"
          ],
          "rows": [
            [
              "Seeds and bump match initialization",
              "Privilege escalation or missing signature error"
            ],
            [
              "PDA included in instruction accounts",
              "Account not found in the caller's infos"
            ],
            [
              "PDA included in account_infos",
              "Cross-program invocation account mismatch"
            ],
            [
              "Target program account included last",
              "Program not found or invalid account for CPI"
            ]
          ]
        }
      },
      {
        "h": "Security notes",
        "p": [
          "Only expose signer seeds inside the program where the PDA is supposed to act; never take arbitrary seeds from user input. Remember that any account whose address matches a derived PDA can be signed for, so a program must verify the PDA really owns the asset before transferring. In Anchor, checking the seeds constraint on the account you sign for is the simplest guard."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does invoke_signed take that invoke does not?",
        "a": "A signer seeds array: seed lists that re-derive the PDA addresses the program wants to sign for, each ending with the bump byte."
      },
      {
        "q": "Why does my signed CPI fail with a privilege escalation error?",
        "a": "The signer seeds did not re-derive the account marked as signer, usually because the bump or seed order differs from how the PDA was created."
      },
      {
        "q": "How do I do this in Anchor?",
        "a": "Use CpiContext::new_with_signer(program, accounts, signer_seeds); it wraps invoke_signed with typed accounts."
      },
      {
        "q": "Can a program sign for any account?",
        "a": "No. It can only produce signer authority for addresses that its own program ID and the supplied seeds derive as off-curve PDAs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-pda-canonical-bump-signing.html",
        "t": "Signing with the canonical bump",
        "d": "Why the signer seeds must reproduce the exact PDA address."
      },
      {
        "h": "/qa/crypto-soldev-pda-seed-length-limit.html",
        "t": "PDA seed limits",
        "d": "Bytes per seed and total number of seeds allowed."
      },
      {
        "h": "/errors/invalid-seeds.html",
        "t": "Invalid seeds",
        "d": "The error when signer seeds fail to derive the account."
      }
    ]
  },
  {
    "slug": "crypto-soldev-anchor-init-rent-lamports-error",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Anchor · Accounts",
    "question": "Why does Anchor init fail with insufficient lamports for rent?",
    "shortQ": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the payer account does not hold enough lamports for that deposit plus fees, the create fails with an insufficient funds for rent error. Fund the payer or reduce the account's space.",
    "title": "Anchor init: Rent-Exempt Lamports and Space | AutoCat",
    "desc": "Anchor init fails with insufficient lamports for rent when the payer cannot cover the rent-exempt deposit for the account's declared space. Check space, rent and payer balance.",
    "keywords": "anchor init insufficient lamports rent, anchor account rent exempt, system program insufficient funds for rent, anchor space calculation, solana rent exempt minimum",
    "lede": "The Anchor <code>init</code> constraint runs the System Program's create account flow: it allocates the declared space, assigns the account to your program and transfers enough lamports from the payer to make the account rent-exempt. If the payer cannot cover that deposit, the runtime rejects the instruction with an insufficient funds for rent error before your program logic runs.",
    "short": [
      {
        "b": "The payer funds the rent deposit.",
        "t": "init transfers lamports from payer to the new account so its balance meets the rent-exempt minimum."
      },
      {
        "b": "Space drives the deposit.",
        "t": "A larger space or a wrong space expression means a larger deposit; check 8 + size arithmetic."
      },
      {
        "b": "Fund the payer or shrink the account.",
        "t": "Top up the payer wallet, reduce the declared space, or move to a smaller data layout."
      }
    ],
    "blocks": [
      {
        "h": "How Anchor init computes the deposit",
        "p": [
          "Anchor derives the account address from the seeds, checks it is empty, and emits a System Program create account instruction with the space you declare and payer as the funding account. The lamports required are the rent-exempt minimum for that byte size at the current rent parameters. Common mistake: declaring <code>space = 8 + 32</code> for an account that also stores a Vec or String, or forgetting the 8-byte discriminator."
        ],
        "code": {
          "lines": [
            "#[derive(Accounts)]",
            "pub struct CreateVault<'info> {",
            "  #[account(init, payer = authority, space = 8 + 32 + 8, seeds = [b\"vault\", authority.key().as_ref()], bump)]",
            "  pub vault: Account<'info, Vault>,",
            "  #[account(mut)]",
            "  pub authority: Signer<'info>,",
            "  pub system_program: Program<'info, System>,",
            "}"
          ]
        }
      },
      {
        "h": "Diagnosing the error",
        "p": [
          "Measure the payer balance and the rent required for the declared space. The RPC can tell you the rent-exempt minimum with getMinimumBalanceForRentExemption(space). If the payer holds enough for the deposit but not for the transaction fee as well, the fee payer may drop below the required amount or the account may fail to fund."
        ],
        "table": {
          "head": [
            "Check",
            "How"
          ],
          "rows": [
            [
              "Payer balance",
              "getBalance(payer) before sending"
            ],
            [
              "Rent needed for space",
              "getMinimumBalanceForRentExemption(space)"
            ],
            [
              "Declared space correct",
              "8-byte discriminator + exact fields, fixed-size where possible"
            ],
            [
              "Fee headroom",
              "Keep extra lamports in the payer for the transaction fee"
            ]
          ]
        }
      },
      {
        "h": "Designing accounts that do not outgrow the deposit",
        "p": [
          "Sizes in Solana are fixed at creation. If your account stores variable data, plan for the maximum or use a separate growing account with realloc. Anchor's <code>init_if_needed</code> and <code>realloc</code> can help, but the rent for the final size is still the payer's responsibility. Keep the payer as a dedicated program-owned wallet with a small SOL buffer so short-term price moves in SOL do not break initialization."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who pays the rent deposit for an Anchor init account?",
        "a": "The account named in payer. Anchor creates the account with the System Program and transfers the rent-exempt lamports from the payer."
      },
      {
        "q": "Why does init say insufficient lamports for rent when the payer has SOL?",
        "a": "The payer may hold less than the rent-exempt minimum for the account's declared space plus fee headroom, or the declared space may be larger than intended."
      },
      {
        "q": "How much space should I declare?",
        "a": "Eight bytes for the Anchor discriminator plus the exact byte size of every field; for variable fields reserve the maximum."
      },
      {
        "q": "Can the rent be refunded later?",
        "a": "Yes, when the account is closed with a close constraint its remaining lamports return to the destination account."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-lamports-for-rent.html",
        "t": "Insufficient lamports for rent",
        "d": "The exact error returned when the deposit cannot be funded."
      },
      {
        "h": "/qa/solana-rent-2575-lamports-simd-0437.html",
        "t": "Current rent figures on Solana",
        "d": "Why rent numbers in older guides differ from today's values."
      },
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where closed Anchor accounts send lamports",
        "d": "Recovering the deposit when the account is closed."
      }
    ]
  },
  {
    "slug": "crypto-soldev-anchor-init-if-needed-reinit-attack",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Anchor · Security",
    "question": "Is init_if_needed safe against reinitialization?",
    "shortQ": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which can let state be reset or trust assumptions break. Avoid it where possible; if you must use it, guard with clear state checks, authority constraints and one-time initialization flags.",
    "title": "Anchor init_if_needed: Reinitialization Risk | AutoCat",
    "desc": "Anchor init_if_needed is convenient but carries reinitialization risk when an account already exists. Learn the attack pattern and how to guard initialization flags and constraints.",
    "keywords": "anchor init_if_needed reinitialization attack, anchor init_if_needed safe, solana account reinit, init_if_needed security, anchor account already initialized",
    "lede": "Anchor's <code>init_if_needed</code> combines initialization with a normal account check: if the account already exists and is owned by the program, it proceeds as if initialized. That is handy for instructions that can be called repeatedly, such as creating a token account for a user. But it also means an instruction that expects to initialize fresh state can find state someone else set, so Anchor's own documentation flags a reinitialization hazard.",
    "short": [
      {
        "b": "It skips init if the account exists.",
        "t": "If the account is already owned by the program, init_if_needed treats it as initialized and continues."
      },
      {
        "b": "The hazard is existing state.",
        "t": "An instruction that assumes fresh defaults may run against attacker-controlled or previously set values."
      },
      {
        "b": "Guard it explicitly.",
        "t": "Use a state flag, authority checks or separate init and re-use instructions for sensitive accounts."
      }
    ],
    "blocks": [
      {
        "h": "The risk pattern",
        "p": [
          "Suppose an instruction initializes an account with a balance, a fee setting or an authority and assumes defaults. With init_if_needed, a caller could pass a PDA that already exists, either from a prior call or from another instruction that can create it, and the initialization branch would be skipped. If the instruction then sets fields from inputs provided by the caller, it can overwrite state the design considered immutable."
        ],
        "table": {
          "head": [
            "Use case",
            "init_if_needed risk",
            "Safer alternative"
          ],
          "rows": [
            [
              "Associated token account for a user",
              "Low: standard token account fields validated by token program",
              "Acceptable with account constraints"
            ],
            [
              "Singleton config or vault",
              "High: attacker could pre-create or reset config",
              "Use init only, or a separate initialize instruction with authority"
            ],
            [
              "User position account",
              "Medium: check owner and existing state before writing",
              "Gate initialization with a state enum or boolean"
            ],
            [
              "Token mint or authority account",
              "High: must not be re-initialized",
              "Use init only and verify the mint authority"
            ]
          ]
        }
      },
      {
        "h": "Hardening pattern",
        "p": [
          "For accounts where initialization matters, carry an explicit <code>initialized</code> flag or state enum in the account and reject instructions that require the initialized state, or use a dedicated init instruction callable once by an authority. For init_if_needed accounts that wrap external programs, such as Associated Token Accounts, rely on those programs to validate owners and mints and never store your own trust data without checking it."
        ],
        "code": {
          "lines": [
            "#[account(init_if_needed, payer = payer, associated_token::mint = mint, associated_token::authority = user)]",
            "pub user_ata: Account<'info, TokenAccount>,",
            "// for your own state account, keep separate init and mutate instructions",
            "// #[account(init, payer = payer, space = 8 + Vault::INIT_SPACE, seeds = [b\"vault\", user.key().as_ref()], bump)]"
          ]
        }
      },
      {
        "h": "When it is worth the warning",
        "p": [
          "Many real programs use init_if_needed for token accounts and escrow PDAs, and it is acceptable when the instruction does not grant anything beyond creating the account on demand. The danger is concentrated in instructions that change state or authority under the label of initialization. If an audit would question it — config, ownership, mint authority, fee recipient — use <code>init</code> alone and a separate path to mutate."
        ]
      }
    ],
    "faq": [
      {
        "q": "What exactly does init_if_needed do?",
        "a": "Anchor tries to initialize the account if it does not exist and owned by the program; if it already exists and is valid, initialization is skipped and the instruction continues."
      },
      {
        "q": "Why does Anchor warn about reinitialization?",
        "a": "Because an existing account can satisfy the check with state the instruction did not expect, letting attacker-controlled or stale values survive a supposed initialization path."
      },
      {
        "q": "Is init_if_needed fine for associated token accounts?",
        "a": "Usually yes, because the token program owns the account and enforces mint and authority fields; it is your own state accounts that need the extra care."
      },
      {
        "q": "What error indicates an already initialized account with init?",
        "a": "Anchor fails initialization with an account discriminator already set error (3000) when the target account already holds data."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-account-discriminator-mismatch-3002.html",
        "t": "Anchor account discriminator mismatch",
        "d": "The error when an existing account does not match the expected type."
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Anchor init rent error",
        "d": "Funding the rent-exempt deposit when creating an account."
      },
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "init_if_needed on token accounts",
        "d": "Why creating an existing token account fails without it."
      }
    ]
  },
  {
    "slug": "crypto-soldev-anchor-realloc-zero-init",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Anchor · Accounts",
    "question": "How do I grow an Anchor account safely with realloc?",
    "shortQ": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size, realloc::payer = payer, realloc::zero = true)]. Anchor resizes the account, funds or refunds the rent difference, and zeroes the newly added bytes when realloc::zero is true.",
    "title": "Anchor realloc and realloc::zero for Growing Accounts | AutoCat",
    "desc": "Grow or shrink an Anchor account with the realloc constraint, realloc::payer to fund rent changes and realloc::zero to initialise new bytes. Read the size before writing.",
    "keywords": "anchor realloc account, realloc::payer, realloc::zero true false, solana grow account space, anchor account resize, solana realloc 10kb limit",
    "lede": "Solana accounts are created with a fixed byte size, so storing more data later means resizing the account. Anchor's <code>realloc</code> constraint resizes it on-chain, charges or refunds the rent difference through <code>realloc::payer</code>, and zeroes the new bytes when <code>realloc::zero</code> is true so no stale memory becomes readable. It must be combined with a mutable account and correct size accounting.",
    "short": [
      {
        "b": "realloc sets the new total size.",
        "t": "The value is the new byte length including the 8-byte discriminator."
      },
      {
        "b": "payer covers the rent change.",
        "t": "realloc::payer pays extra rent when growing and receives a refund when shrinking."
      },
      {
        "b": "zero new bytes.",
        "t": "With realloc::zero = true, Anchor zero-fills the newly allocated bytes before your code writes them."
      }
    ],
    "blocks": [
      {
        "h": "The constraint in practice",
        "p": [
          "The account must be declared <code>mut</code>, and the payer must be a signer or a mutable account you control. The realloc expression can be computed from an input argument, for example <code>8 + 32 + 4 + new_len</code>. When shrinking, the constraint transfers freed rent lamports back to the payer; when growing, it moves lamports from the payer to the account, so the payer needs enough SOL."
        ],
        "code": {
          "lines": [
            "#[derive(Accounts)]",
            "#[instruction(new_len: u32)]",
            "pub struct ResizeNote<'info> {",
            "  #[account(mut, realloc = 8 + Note::BASE + new_len as usize, realloc::payer = payer, realloc::zero = true)]",
            "  pub note: Account<'info, Note>,",
            "  #[account(mut)]",
            "  pub payer: Signer<'info>,",
            "  pub system_program: Program<'info, System>,",
            "}"
          ]
        }
      },
      {
        "h": "Why realloc::zero matters",
        "p": [
          "Newly allocated bytes may contain leftover data from previous use of the same memory. If you set <code>realloc::zero = false</code> for speed, you must guarantee you overwrite every new byte before reading or serializing. Leaving the default true is safer for accounts that store variable-length data like Vec or String, where uninitialized bytes could leak or corrupt the serialized structure. Note also the runtime limit on how much a single account can grow in one instruction (10 KiB per realloc); larger growth needs several instructions."
        ],
        "table": {
          "head": [
            "Situation",
            "Recommended realloc::zero"
          ],
          "rows": [
            [
              "Growing a Vec or String and appending",
              "true, then push data"
            ],
            [
              "Growing a fixed struct you fully overwrite",
              "false to save compute units"
            ],
            [
              "Shrinking an account",
              "true, remaining bytes zeroed"
            ],
            [
              "Payer has no spare SOL",
              "Fund payer first; growth transfers lamports from payer"
            ]
          ]
        }
      },
      {
        "h": "Order of operations and client checks",
        "p": [
          "The realloc happens as part of Anchor's account exit or entry processing around your instruction, so write into the new region after resizing and check the new length against your intended size. If you serialize with Borsh, make sure the length prefix and vector contents fit exactly in the declared space, otherwise serialization overflows and the instruction fails. On the client, re-read the account after the transaction to confirm the new size."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Anchor's realloc constraint do?",
        "a": "It resizes an account to the byte size you specify, transfers rent lamports through realloc::payer and optionally zeroes the newly allocated region."
      },
      {
        "q": "Should realloc::zero be true or false?",
        "a": "Leave it true unless you overwrite every new byte yourself; true prevents uninitialized data from being read or serialized."
      },
      {
        "q": "Who pays when an account grows?",
        "a": "The account named in realloc::payer, which must supply the additional rent-exempt lamports when the size increases."
      },
      {
        "q": "Is there a size limit per realloc?",
        "a": "Yes. The runtime caps how much an account can grow in one instruction (10 KiB), so larger growth has to be split across multiple transactions."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rent-2575-lamports-simd-0437.html",
        "t": "InvalidRealloc and the 10 KiB limit",
        "d": "The runtime error when one realloc grows an account too much."
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Anchor init and rent",
        "d": "How the initial rent deposit is funded and later refunded."
      },
      {
        "h": "/qa/crypto-soldev-assign-allocate-system-account.html",
        "t": "System allocate and assign",
        "d": "The low-level allocation path Anchor wraps."
      }
    ]
  },
  {
    "slug": "crypto-soldev-anchor-close-lamports-target",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Anchor · Accounts",
    "question": "Where do the lamports go when an Anchor account closes?",
    "shortQ": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by zeroing its lamports and data, and the runtime purges it. The destination receives the rent deposit back; the closed account can no longer be used unless re-initialized.",
    "title": "Anchor close Constraint: Where Lamports Go | AutoCat",
    "desc": "Anchor's close = destination transfers the account's lamports to that destination, clears the account and frees its rent. The destination must be a mutable account you control.",
    "keywords": "anchor close constraint lamports, anchor close account destination, solana account close rent refund, anchor close = authority, closed account purge",
    "lede": "Closing an account reclaims the lamports that kept it rent-exempt. In Anchor you declare it on the account as <code>close = destination</code>. At the end of the instruction Anchor transfers the account's lamports to that destination, zeroes its data and clears the balance so the runtime removes the account. The destination account is where the rent refund lands, and it must be mutable.",
    "short": [
      {
        "b": "Lamports go to the close target.",
        "t": "The account named in close = destination receives the account's remaining lamports."
      },
      {
        "b": "The account is emptied.",
        "t": "Anchor zeroes data and lamports so the runtime purges the closed account."
      },
      {
        "b": "Only the owner program can close it.",
        "t": "The constraint runs inside your program, so the account must belong to it."
      }
    ],
    "blocks": [
      {
        "h": "Declaring and using close",
        "p": [
          "The closed account is marked <code>mut</code> and carries <code>close = destination</code>. The destination is usually the authority or payer wallet and must also be mutable if it receives lamports. After the instruction the account's address can be created again by your program or funded by anyone, but the old state is gone."
        ],
        "code": {
          "lines": [
            "#[derive(Accounts)]",
            "pub struct CloseVault<'info> {",
            "  #[account(mut, close = authority, has_one = authority, seeds = [b\"vault\", authority.key().as_ref()], bump)]",
            "  pub vault: Account<'info, Vault>,",
            "  #[account(mut)]",
            "  pub authority: Signer<'info>,",
            "}"
          ]
        }
      },
      {
        "h": "What closing does inside Anchor",
        "p": [
          "Anchor reads the account's lamport balance, transfers all of it to the destination, and sets the source account's lamports to zero. Since the account is now empty, the runtime purges it from state at the end of the transaction. Any data stored in the account is gone, and because the balance is zero, the rent-exempt reserve is effectively refunded to the destination."
        ],
        "table": {
          "head": [
            "Item",
            "After close"
          ],
          "rows": [
            [
              "Account lamports",
              "Zero, transferred to destination"
            ],
            [
              "Account data",
              "Zeroed"
            ],
            [
              "Destination balance",
              "Increased by the account's lamports"
            ],
            [
              "Account address",
              "Can be funded again; old state does not return"
            ]
          ]
        }
      },
      {
        "h": "Safety points",
        "p": [
          "Never close an account a program still relies on. For shared accounts, close only when a balance is zero or a state check passes. Closing a token account or a mint owned by the token program cannot be done through your program's close constraint; use the token program's CloseAccount instruction from the owner's authority. Similarly, closing a PDA requires the seeds constraint so only the correct PDA is closed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who receives the lamports when an Anchor account closes?",
        "a": "The account named in close = destination receives the remaining lamports, usually the authority or the original payer."
      },
      {
        "q": "Does the closed account still exist?",
        "a": "Its lamports are zeroed and data cleared, so the runtime purges it. The address can later hold a new account but the old state is gone."
      },
      {
        "q": "Why does close require the destination to be mutable?",
        "a": "Because the instruction credits lamports to that account, which changes its balance and requires writable access."
      },
      {
        "q": "How do I close an SPL token account instead?",
        "a": "Use the SPL Token or Token-2022 CloseAccount instruction from the account's owner; Anchor's close only applies to accounts your program owns."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "Closing a token account and reclaiming rent",
        "d": "The token program path for closing token accounts."
      },
      {
        "h": "/qa/crypto-soldev-system-close-account-rent.html",
        "t": "Closing a system account",
        "d": "Draining a system-owned account back to SOL."
      },
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "Growing an Anchor account",
        "d": "Resizing the same account instead of closing it."
      }
    ]
  },
  {
    "slug": "crypto-soldev-anchor-events-logs-emit-cpi",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Anchor · Events",
    "question": "Why do my Anchor events not show up in transaction logs?",
    "shortQ": "Anchor's emit! macro writes event data as base64 on Program data log lines, and clients decode it with the IDL event list rather than looking for plain words. If your event uses event-cpi instead, it is emitted via a self-CPI and appears in inner instructions. Check which macro you used, confirm the event is in the IDL, and decode Program data lines.",
    "title": "Anchor emit! Events: Why Logs Do Not Show Them | AutoCat",
    "desc": "Anchor emit! events are logged as base64 Program data lines decoded with the IDL; event-cpi events use a self-CPI. Here is how to find and decode both in transaction logs.",
    "keywords": "anchor events logs, emit! program data base64, anchor event-cpi, anchor event not showing logs, decode anchor event logs, anchor emitter",
    "lede": "Events in Anchor are not printed as human-readable JSON. The <code>emit!</code> macro serializes the event with an 8-byte discriminator and writes it to log lines that start with <code>Program data:</code> in base64. Clients decode those lines using the event definitions in the IDL. A newer mode, event-cpi, instead emits events by calling the program itself, which makes them appear as CPI instructions with their own logs.",
    "short": [
      {
        "b": "emit! logs base64 data lines.",
        "t": "Look for Program data: lines in the logs, not event names in plain text."
      },
      {
        "b": "Decode with the IDL events.",
        "t": "Anchor clients match the 8-byte event discriminator against the IDL before deserializing."
      },
      {
        "b": "event-cpi changes the path.",
        "t": "When the event-cpi feature is on, events are emitted through a self-CPI and appear in inner instructions."
      }
    ],
    "blocks": [
      {
        "h": "How the two emission modes appear in logs",
        "p": [
          "With plain <code>emit!</code>, the program calls sol_log_data and the runtime prints base64 lines labelled Program data. With <code>#[event_cpi]</code>, the program adds an instruction to itself; the runtime logs an invoke of your program at depth 2 and the event payload is in the inner instruction data. Fee and size limits also apply: large events can push a transaction over the byte limit."
        ],
        "table": {
          "head": [
            "Mode",
            "What you see in logs",
            "How to decode"
          ],
          "rows": [
            [
              "emit! (default)",
              "Program data: base64 lines",
              "Anchor provider parses lines with the IDL event discriminators"
            ],
            [
              "event-cpi",
              "Program &lt;your program&gt; invoke [2] and inner ix data",
              "Read inner instructions and deserialize event payload"
            ],
            [
              "No IDL event defined",
              "Base64 line still present but unrecognised",
              "Add the event type to the IDL by rebuilding the program"
            ]
          ]
        },
        "code": {
          "lines": [
            "const tx = await connection.getTransaction(sig, { maxSupportedTransactionVersion: 0 });",
            "const dataLines = tx.meta.logMessages.filter(l => l.startsWith(\"Program data:\"));",
            "for (const line of dataLines) {",
            "  const b64 = line.replace(\"Program data: \", \"\");",
            "  // match the first 8 bytes against event discriminators from the IDL",
            "  console.log(Buffer.from(b64, \"base64\").length, \"bytes decoded\");",
            "}"
          ]
        }
      },
      {
        "h": "Why an event appears missing",
        "p": [
          "The program may be on an older Anchor version than your client, so the IDL does not list the event and the client silently ignores the base64 line. Or the transaction failed before reaching the emit call; only successful execution reaches it. With event-cpi, clients that only scan Program data lines miss the events because they are in the inner instruction data."
        ],
        "ul": [
          "<b>Rebuild the IDL</b> after adding or renaming an event; the discriminator is derived from the event name and signature.",
          "<b>Check the transaction succeeded</b>; failed instructions do not execute the trailing emit.",
          "<b>Keep event payloads small</b> to avoid pushing transactions over 1232 bytes."
        ]
      },
      {
        "h": "Listening in real time",
        "p": [
          "Anchor's TypeScript client exposes <code>program.addEventListener(\"eventName\", handler)</code>, which subscribes via the provider's websocket logsSubscribe and decodes the relevant Program data lines for you. For polling, fetch the transaction as above and decode with the same IDL. In Rust, <code>EventParser</code> does the equivalent parsing of transaction logs."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Anchor event not appear as readable text in logs?",
        "a": "Anchor emits events as base64 Program data lines, not plain text; the client decodes them using the event discriminator from the IDL."
      },
      {
        "q": "What is event-cpi in Anchor?",
        "a": "An emission mode where the program invokes itself with the event data, making events appear as an inner CPI instruction rather than Program data lines."
      },
      {
        "q": "Where do I get the event discriminator?",
        "a": "It is the first 8 bytes of the hash of the event name, generated into the IDL when you run anchor build."
      },
      {
        "q": "Can large events break my transaction?",
        "a": "Yes. Event data is written into logs or an instruction and counts toward the transaction size limit, so keep payloads compact."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-idl-030-client-format.html",
        "t": "Anchor 0.30 IDL format",
        "d": "How the IDL describes events for client decoding."
      },
      {
        "h": "/qa/crypto-soldev-logssubscribe-mentions-wallet.html",
        "t": "logsSubscribe for live logs",
        "d": "Streaming Program data lines over a websocket."
      },
      {
        "h": "/qa/solana-memo-utf8-bytes-1232-limit.html",
        "t": "Log and memo size limits",
        "d": "How data written to logs contributes to transaction size."
      }
    ]
  },
  {
    "slug": "crypto-soldev-anchor-idl-030-client-format",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Anchor · IDL",
    "question": "Why does my Anchor IDL fail to load after an upgrade?",
    "shortQ": "Anchor 0.30 changed the IDL to a new JSON specification with metadata, address, instruction discriminators and types in a different layout. Clients and tools built for the older IDL format cannot parse it, and the client library version must match the program's Anchor version. Regenerate the IDL with the matching anchor CLI and upgrade client dependencies together.",
    "title": "Anchor 0.30 IDL: New Format and Client Loading | AutoCat",
    "desc": "Anchor 0.30 introduced a new IDL spec that older clients and tools cannot parse. Match anchor-cli, anchor-lang and @coral-xyz/anchor versions and rebuild the IDL.",
    "keywords": "anchor 0.30 idl format, anchor idl not loading, new anchor idl spec, anchor cli client version mismatch, anchor idl json example",
    "lede": "An Anchor client depends on the IDL to encode instructions and decode accounts and events. Anchor 0.30 replaced the old IDL JSON with a new specification that includes an <code>address</code> field, explicit discriminators and a structured type system. A client package, code generator or explorer that expects the old shape throws parse errors or reports missing fields when given the new file.",
    "short": [
      {
        "b": "The IDL spec changed in 0.30.",
        "t": "Top-level fields such as address, metadata, instructions and types follow a new layout."
      },
      {
        "b": "Versions must match.",
        "t": "Use the same Anchor CLI, anchor-lang crate and @coral-xyz/anchor package version across program and client."
      },
      {
        "b": "Rebuild and upgrade together.",
        "t": "Regenerate target/idl with anchor build after upgrading, and update client dependencies to the same version."
      }
    ],
    "blocks": [
      {
        "h": "What changed",
        "p": [
          "The new IDL is more explicit: it records the program address, fixed discriminators for instructions and events, and rich type definitions including generics and pod types. Older tools that read fields like a top-level name and a flat accounts list with their own naming conventions fail on the new structure."
        ],
        "table": {
          "head": [
            "Version",
            "IDL shape",
            "Client package"
          ],
          "rows": [
            [
              "Anchor before 0.30",
              "Legacy IDL JSON",
              "@coral-xyz/anchor below 0.30"
            ],
            [
              "Anchor 0.30 and later",
              "New IDL spec with address and discriminators",
              "@coral-xyz/anchor 0.30 or later"
            ],
            [
              "Mixed versions",
              "Parse errors or silent mis-encoding",
              "Align all three: CLI, Rust crate, JS package"
            ]
          ]
        }
      },
      {
        "h": "Fixing the mismatch",
        "p": [
          "Check the versions of <code>anchor-cli</code>, the <code>anchor-lang</code> crate in Cargo.toml and <code>@coral-xyz/anchor</code> in package.json. Upgrade them as a set, run <code>anchor build</code> to regenerate the IDL and types, then update imports. If a third-party tool still requires the old IDL, look for its conversion options or switch to a tool version that supports the new spec."
        ],
        "code": {
          "lines": [
            "anchor --version",
            "grep 'anchor-lang' programs/*/Cargo.toml",
            "npm list @coral-xyz/anchor",
            "anchor build",
            "# IDL lands in target/idl/<program>.json and types in target/types/<program>.ts"
          ]
        }
      },
      {
        "h": "Common error messages",
        "p": [
          "A client that cannot find an instruction or throws while constructing the program usually is reading an IDL built by another Anchor version. Another frequent problem is passing the program ID in code that does not match the IDL address after a redeploy to a different local validator. Check the address field against the deployed program and make sure you pass the correct program ID in the client constructor."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't my client load the IDL generated by anchor 0.30?",
        "a": "The 0.30 IDL uses a new specification, so client libraries and tools built for the legacy format fail; update the client package to the matching version."
      },
      {
        "q": "Do anchor-lang and @coral-xyz/anchor versions have to match?",
        "a": "Yes. Keep the Rust crate, the Anchor CLI and the TypeScript client on the same minor version to avoid instruction and account decoding mismatches."
      },
      {
        "q": "Where does anchor build write the IDL?",
        "a": "It writes target/idl/&lt;program-name&gt;.json and TypeScript types in target/types/."
      },
      {
        "q": "What is the address field in the new IDL?",
        "a": "It records the program's declared ID from declare_id! so clients can detect a mismatch between the IDL and the deployed program."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-events-logs-emit-cpi.html",
        "t": "Anchor events in logs",
        "d": "How IDL event definitions are used to decode transaction logs."
      },
      {
        "h": "/qa/solana-anchor-idl-account-not-found.html",
        "t": "Anchor IDL account not found",
        "d": "Fetching IDL accounts on chain and related errors."
      },
      {
        "h": "/errors/anchor-account-did-not-deserialize-3003.html",
        "t": "Account did not deserialize",
        "d": "Why a client decoding an account with the wrong IDL fails."
      }
    ]
  },
  {
    "slug": "crypto-soldev-close-program-recover-rent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Programs",
    "question": "How do I close a deployed Solana program and recover its rent?",
    "shortQ": "Use the Solana CLI command solana program close with the program ID and a recipient wallet as the upgrade authority. Closing removes the program account and its program data, returning the rent lamports to the recipient minus fees. Afterward the program address cannot be redeployed, so you must use a new program keypair.",
    "title": "Closing a Solana Program and Reclaiming Rent | AutoCat",
    "desc": "solana program close, signed by the upgrade authority, removes a deployed Solana program and returns its rent lamports to a recipient. The program ID cannot be reused.",
    "keywords": "solana program close, close program reclaim rent, solana upgrade authority close, program account rent refund, solana program deploy rent",
    "lede": "A deployed Solana program lives in a program account plus a program data account that holds the bytecode, both funded with rent-exempt lamports. If the project is retired, the upgrade authority can close the program and recover that deposit. The Solana CLI has a single command for it, and it is irreversible: the program disappears and the address cannot be reused for a new deployment.",
    "short": [
      {
        "b": "Only the upgrade authority can close.",
        "t": "The close transaction must be signed by the keypair currently set as the program's upgrade authority."
      },
      {
        "b": "Rent returns to a recipient.",
        "t": "The command accepts a recipient wallet that receives the remaining lamports after fees."
      },
      {
        "b": "The address is burned.",
        "t": "A closed program cannot be redeployed at the same program ID; plan for a new program keypair."
      }
    ],
    "blocks": [
      {
        "h": "The command and its flags",
        "p": [
          "The CLI syntax is <code>solana program close &lt;PROGRAM_ID&gt; --recipient &lt;WALLET&gt;</code>. Run it with the CLI configured to the cluster and with the authority keypair set as the signer. It removes both the program account and its program data account, so the transaction is what actually returns the rent."
        ],
        "code": {
          "lines": [
            "solana program show <PROGRAM_ID>              # check authority and balance first",
            "solana program close <PROGRAM_ID> --recipient <WALLET_ADDRESS>",
            "solana program show <PROGRAM_ID>              # should say account not found now"
          ]
        }
      },
      {
        "h": "Before you close",
        "p": [
          "Check who holds the upgrade authority, whether any other accounts depend on the program and whether the program ID is referenced by clients. If the program is already immutable with no upgrade authority, it cannot be closed. Any accounts owned by the program remain, but with the program gone their state is frozen and no instruction can process them."
        ],
        "table": {
          "head": [
            "Check",
            "Why it matters"
          ],
          "rows": [
            [
              "Upgrade authority keypair in hand",
              "The close transaction requires its signature"
            ],
            [
              "Program ID not referenced by clients",
              "It becomes permanently unusable"
            ],
            [
              "No accounts needed by other programs",
              "Program-owned accounts cannot be closed afterwards"
            ],
            [
              "Rent balance and recipient",
              "The lamports show up in the recipient wallet"
            ]
          ]
        }
      },
      {
        "h": "Alternatives to closing",
        "p": [
          "If you want the program dead but the state intact, revoke the upgrade authority with <code>solana program set-upgrade-authority --final</code> instead; that makes the program immutable and keeps its accounts working. Closing is for abandoning the program entirely. Also remember that program deployment used a buffer account during deploy; check for leftover buffer accounts with solana program show and close them separately to recover their rent."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can close a Solana program?",
        "a": "Only the current upgrade authority keypair can sign the close transaction; a program with no upgrade authority is immutable and cannot be closed."
      },
      {
        "q": "Can I redeploy a program at the same address after closing it?",
        "a": "No. Once closed, the program ID cannot be reused for a new deployment, so you need a new program keypair and a new address."
      },
      {
        "q": "Where does the rent go?",
        "a": "The lamports from the program account and program data account go to the recipient address you pass to solana program close, minus the transaction fee."
      },
      {
        "q": "What happens to accounts owned by the closed program?",
        "a": "They remain on chain but no program can process them anymore, so their data and rent are stuck unless the program is restored under a new ID with migration logic."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-program-deploy-cost-upgrade-authority.html",
        "t": "Program deploy cost and upgrade authority",
        "d": "How the rent deposit and upgrade authority are set at deploy time."
      },
      {
        "h": "/qa/crypto-soldev-extend-program-account-limit.html",
        "t": "Deploying larger programs",
        "d": "Extending or preallocating the program data account before deployment."
      },
      {
        "h": "/errors/program-does-not-exist.html",
        "t": "Program does not exist",
        "d": "The error clients see once a program account is gone."
      }
    ]
  },
  {
    "slug": "crypto-soldev-extend-program-account-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Programs",
    "question": "How do I deploy a Solana program bigger than one account limit?",
    "shortQ": "Program bytecode lives in a program data account sized at deploy time. If the program grows beyond that allocation, deploy with the --max-len flag to reserve enough space up front, or run solana program extend with the additional bytes while holding the upgrade authority. Extending avoids redeploying from scratch.",
    "title": "Solana Program Extend: Deploy Large Programs | AutoCat",
    "desc": "Deploying a growing Solana program fails when program data runs out of space. Preallocate with solana program deploy --max-len or grow it later with solana program extend.",
    "keywords": "solana program extend, solana deploy max-len, program data account space, program too large deploy, upgradeable program extend bytes, solana program account limit",
    "lede": "When you deploy with the Solana CLI, the program's bytecode is written into a program data account whose size is fixed at deployment. Adding code later pushes the binary past that size and the upgrade fails. There are two ways out: reserve a larger buffer at the start with <code>--max-len</code>, or extend the existing program data account with <code>solana program extend</code> using the upgrade authority.",
    "short": [
      {
        "b": "Allocate ahead with --max-len.",
        "t": "solana program deploy --max-len reserves space for future code and pays rent for it."
      },
      {
        "b": "Grow later with program extend.",
        "t": "solana program extend adds bytes to the program data account under the upgrade authority."
      },
      {
        "b": "Rent grows with size.",
        "t": "The larger program data account requires more rent-exempt lamports from the authority or deployer wallet."
      }
    ],
    "blocks": [
      {
        "h": "Preallocating at deploy time",
        "p": [
          "Pass <code>--max-len</code> with a byte count large enough for the current binary plus future growth. The deploy transaction creates a program data account of that size, paying additional rent. Choose a reasonable margin: over-allocating locks lamports in rent, while under-allocating means an extend step later."
        ],
        "code": {
          "lines": [
            "solana program deploy target/deploy/my_program.so --max-len 600000",
            "# later, if the binary grows beyond the allocation:",
            "solana program extend <PROGRAM_ID> 200000",
            "solana program show <PROGRAM_ID>"
          ]
        }
      },
      {
        "h": "When to extend instead of redeploying",
        "p": [
          "Extending grows the existing program data account in place without changing the program ID or its authority. It can only be done while the program is upgradeable and you hold the authority keypair. After extending, upgrade the program with the new binary as usual. If the program is immutable, you cannot extend it and must deploy a new program."
        ],
        "table": {
          "head": [
            "Option",
            "When to use",
            "Effect"
          ],
          "rows": [
            [
              "deploy --max-len",
              "New deployment with expected future growth",
              "Reserves program data space from the start"
            ],
            [
              "program extend",
              "Existing upgradeable program needs more space",
              "Adds bytes to the existing program data account"
            ],
            [
              "Redeploy to new ID",
              "Program is immutable or closed",
              "New address, new program data account"
            ]
          ]
        }
      },
      {
        "h": "Why the extra space costs rent",
        "p": [
          "Program data is an ordinary account and must hold enough lamports to be rent-exempt for its byte size. Extending or preallocating transfers more lamports into it, so keep the upgrade authority wallet funded. You can check the balance and data size with <code>solana program show</code>; the rent is recoverable if you later close the program as upgrade authority."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my program upgrade fail with account data too small?",
        "a": "The program data account was created smaller than the new binary. Use solana program extend to add bytes, or redeploy with a larger --max-len."
      },
      {
        "q": "Who can run solana program extend?",
        "a": "The program's upgrade authority; an immutable program cannot be extended."
      },
      {
        "q": "Does extending change the program ID?",
        "a": "No. Extending keeps the same program address and authority, it only grows the program data account."
      },
      {
        "q": "Do I pay more rent for a larger program?",
        "a": "Yes. Program data accounts are rent-exempt, so adding bytes requires more lamports to be locked in the account."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-program-deploy-cost-upgrade-authority.html",
        "t": "Solana program deploy cost",
        "d": "The rent deposit and authority needed to deploy a program."
      },
      {
        "h": "/qa/crypto-soldev-close-program-recover-rent.html",
        "t": "Closing a program and recovering rent",
        "d": "How the extra rent locked in program data comes back after closing."
      },
      {
        "h": "/qa/crypto-soldev-cargo-build-sbf-vs-bpf.html",
        "t": "Building with cargo build-sbf",
        "d": "Producing the SBF binary that gets deployed."
      }
    ]
  },
  {
    "slug": "crypto-soldev-test-validator-clone-mainnet",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Testing",
    "question": "How do I clone a mainnet account into solana-test-validator?",
    "shortQ": "Start solana-test-validator with the --clone flag for each account address and --url pointing at the source cluster, such as mainnet-beta. The validator copies that account's current data and owner into your local ledger so your program can test against real state without touching mainnet.",
    "title": "solana-test-validator: Clone Mainnet Accounts | AutoCat",
    "desc": "Use solana-test-validator --clone &lt;address&gt; --url mainnet-beta to copy real account state, programs and token accounts into a local test ledger for program development.",
    "keywords": "solana-test-validator clone, clone mainnet account local validator, solana test validator url mainnet, anchor test clone account, local validator real state",
    "lede": "Testing a program against realistic state is much easier when the local validator already holds the accounts your program reads. <code>solana-test-validator</code> can copy accounts from a live cluster at startup using <code>--clone</code>. The copied state is a snapshot in your local ledger; transactions you run locally do not affect mainnet, and you can reset the ledger whenever you want a clean start.",
    "short": [
      {
        "b": "Pass --clone per account.",
        "t": "Specify each account address you want copied from the source cluster."
      },
      {
        "b": "Point --url at the cluster.",
        "t": "For example --url mainnet-beta or an RPC URL that serves the accounts you need."
      },
      {
        "b": "It is a local snapshot.",
        "t": "Cloned accounts are copied into your local ledger; local changes do not touch the live cluster."
      }
    ],
    "blocks": [
      {
        "h": "A typical local testing command",
        "p": [
          "Start the validator with all the accounts your test needs: the program account you interact with, token accounts, mints and any config accounts. For an upgradeable program, clone the program account address and the validator copies its program data. Use <code>--reset</code> to wipe the ledger on the next start."
        ],
        "code": {
          "lines": [
            "solana-test-validator --reset \\",
            "  --url mainnet-beta \\",
            "  --clone <PROGRAM_ID> \\",
            "  --clone <TOKEN_MINT> \\",
            "  --clone <POOL_ACCOUNT> \\",
            "  --clone <CONFIG_ACCOUNT>",
            "# or in Anchor.toml [test] with a custom script using --clone"
          ]
        }
      },
      {
        "h": "Limitations to know",
        "p": [
          "Cloned accounts reflect mainnet state at the moment the validator starts; oracles, prices and other moving state become stale as your test runs. Accounts that your transactions create locally start fresh. Cloning large programs and many accounts adds startup time, and cloning an oracle or system account may not behave like the live network. For external programs called by your program, cloning the program ID is often enough."
        ],
        "table": {
          "head": [
            "Need",
            "Approach"
          ],
          "rows": [
            [
              "Real token or pool state",
              "--clone the mint, pool and token accounts"
            ],
            [
              "Calling an on-chain program",
              "--clone the program ID (program data comes along)"
            ],
            [
              "Fresh clean test",
              "--reset to wipe the local ledger"
            ],
            [
              "Custom wallet balances",
              "solana airdrop or setAccount locally instead of cloning"
            ]
          ]
        }
      },
      {
        "h": "With Anchor",
        "p": [
          "Anchor's test runner can be pointed at a validator you start yourself with the clone flags. Run solana-test-validator in one terminal, then run <code>anchor test --skip-local-validator</code> so Anchor uses the running validator instead of starting its own. Your test script then sees the cloned accounts exactly as mainnet had them at startup."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does cloning an account change mainnet?",
        "a": "No. The validator only reads the account from the source cluster and writes a copy into your local ledger; local transactions stay local."
      },
      {
        "q": "How do I clone an upgradeable program?",
        "a": "Pass the program account address with --clone; the validator copies the program account and its program data from the source cluster."
      },
      {
        "q": "Why is my cloned price slightly off?",
        "a": "The clone is a snapshot at validator start; live accounts that update continuously, such as oracles, stay frozen locally until you restart."
      },
      {
        "q": "How do I use a custom validator with anchor test?",
        "a": "Start solana-test-validator yourself with the clone flags, then run anchor test --skip-local-validator."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-test-validator-port-busy.html",
        "t": "anchor test validator port busy",
        "d": "Running your own validator alongside anchor test."
      },
      {
        "h": "/qa/crypto-soldev-litesvm-unit-test-program.html",
        "t": "Testing with LiteSVM",
        "d": "An in-process alternative when a full validator is too slow."
      },
      {
        "h": "/qa/solana-devnet-airdrop-faucet-410.html",
        "t": "Devnet faucet rate limits",
        "d": "Why local testing often beats waiting on a devnet airdrop."
      }
    ]
  },
  {
    "slug": "crypto-soldev-litesvm-unit-test-program",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Testing",
    "question": "How do I test a Solana program with LiteSVM instead of a validator?",
    "shortQ": "LiteSVM is a Rust library that runs the Solana virtual machine in-process, so a test creates an in-memory SVM, adds your compiled program, sets up accounts and sends transactions without starting solana-test-validator. Tests run in milliseconds and need no RPC or ledger files, which makes them ideal for unit tests of program logic.",
    "title": "LiteSVM: Fast Local Solana Program Tests | AutoCat",
    "desc": "LiteSVM runs Solana programs in-process for fast Rust tests: create an SVM, add the program binary, set accounts and send transactions without a validator or RPC.",
    "keywords": "litesvm solana testing, solana program unit test litesvm, in-process svm, litesvm add program, rust solana test fast, bankrun alternative",
    "lede": "Running solana-test-validator for every test is slow and needs ports, ledgers and RPC calls. LiteSVM embeds the same transaction processing engine as a Rust library. A test creates an SVM in memory, loads a program binary, sets up accounts directly in the account store and executes transactions in-process. It is the fastest way to unit test instruction logic in Rust.",
    "short": [
      {
        "b": "It runs in process.",
        "t": "LiteSVM embeds the Solana VM in your test binary: no validator process, no RPC, no ledger files."
      },
      {
        "b": "Add programs and accounts directly.",
        "t": "Load the built .so with add_program and write account state into the SVM before sending transactions."
      },
      {
        "b": "Fast enough for every test.",
        "t": "Each test can start from a fresh SVM in milliseconds, isolating cases from each other."
      }
    ],
    "blocks": [
      {
        "h": "A minimal test shape",
        "p": [
          "Add LiteSVM as a dev dependency, create an instance, load your program's compiled <code>.so</code>, fund an account, then build and send a transaction. Results come back synchronously or as a result value, so you can assert on logs, errors and account state immediately."
        ],
        "code": {
          "lines": [
            "use litesvm::LiteSVM;",
            "use solana_sdk::{pubkey::Pubkey, signature::Keypair, signer::Signer};",
            "let mut svm = LiteSVM::new();",
            "svm.add_program(program_id, include_bytes!(\"../target/deploy/my_program.so\"));",
            "let payer = Keypair::new();",
            "svm.airdrop(&payer.pubkey(), 1_000_000_000).unwrap();",
            "// build instruction and transaction, then:",
            "let res = svm.send_transaction(tx);",
            "assert!(res.is_ok());"
          ]
        }
      },
      {
        "h": "What LiteSVM gives you and what it leaves out",
        "p": [
          "LiteSVM supports the core runtime: programs, sysvars such as Clock and Rent, token programs you load yourself, logs, compute unit reporting and account state. It is not a network simulator: there is no gossip, no voting, no leader schedule and no RPC server. For behaviour that depends on real cluster state, cloning mainnet accounts into a full validator is still the right tool."
        ],
        "table": {
          "head": [
            "Feature",
            "LiteSVM",
            "solana-test-validator"
          ],
          "rows": [
            [
              "Runs in-process",
              "Yes",
              "No, separate process on RPC ports"
            ],
            [
              "Speed per test",
              "Milliseconds",
              "Seconds plus validator startup"
            ],
            [
              "Real mainnet accounts",
              "You set accounts manually",
              "--clone copies them from RPC"
            ],
            [
              "RPC and WebSocket",
              "No",
              "Yes"
            ],
            [
              "Recommended for",
              "Program logic unit tests",
              "Integration and end-to-end tests"
            ]
          ]
        }
      },
      {
        "h": "When a test needs more",
        "p": [
          "If your program calls another program, load that program's .so into LiteSVM too, or use the built-in token program helpers if available in your version. If your test needs account state from mainnet, fetch it through RPC once in a setup step and load it into the SVM. Combine both tools: LiteSVM for fast logic tests in CI and the cloned full validator for a smaller set of end-to-end checks."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does LiteSVM need a running validator?",
        "a": "No. It runs the Solana VM inside your test process, so there is no validator process, RPC port or ledger to manage."
      },
      {
        "q": "Can LiteSVM clone mainnet accounts?",
        "a": "Not by itself; you fetch accounts from an RPC in your test setup and load them into the SVM, or use solana-test-validator --clone when you need real state."
      },
      {
        "q": "Does LiteSVM support token programs?",
        "a": "You load the SPL Token or Token-2022 program binaries into the SVM (or use helpers your version provides) so token instructions execute just like on chain."
      },
      {
        "q": "Is LiteSVM suitable for CI?",
        "a": "Yes. Because each test uses an in-memory SVM that starts in milliseconds, it is a good fit for fast unit test suites in continuous integration."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-test-validator-clone-mainnet.html",
        "t": "Cloning mainnet into solana-test-validator",
        "d": "The full validator path when you need real cluster state."
      },
      {
        "h": "/qa/solana-program-deploy-cost-upgrade-authority.html",
        "t": "Program deploy and upgrade authority",
        "d": "How the program you test is deployed and owned."
      },
      {
        "h": "/qa/crypto-soldev-anchor-test-validator-port-busy.html",
        "t": "anchor test port conflicts",
        "d": "Running anchor tests against an existing validator."
      }
    ]
  },
  {
    "slug": "crypto-soldev-anchor-test-validator-port-busy",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Anchor · Testing",
    "question": "Why does anchor test fail saying the validator port is in use?",
    "shortQ": "anchor test starts its own solana-test-validator on the default RPC port 8899 unless told otherwise, so an already running validator or a previous crashed anchor test leaves the port occupied. Stop the old process with lsof or pkill, or run anchor test --skip-local-validator against the validator you already started.",
    "title": "anchor test: Validator Already Running or Port Busy | AutoCat",
    "desc": "anchor test spawns solana-test-validator on port 8899 and fails when that port is taken. Kill the stale validator or use --skip-local-validator to reuse a running one.",
    "keywords": "anchor test port 8899 in use, anchor test validator already running, solana-test-validator already running, anchor skip-local-validator, anchor test failed to start validator",
    "lede": "By default <code>anchor test</code> starts a fresh solana-test-validator on port 8899, deploys your program, runs the tests and shuts it down. If a validator from an earlier run, a background terminal or another Anchor project is still listening on that port, startup fails. The fix is either to stop the stale process or to tell Anchor to use the validator that is already running.",
    "short": [
      {
        "b": "Default port is 8899.",
        "t": "Anchor's test validator listens on the standard JSON-RPC port, which conflicts with any other validator."
      },
      {
        "b": "Stop the stale process.",
        "t": "Find what holds the port with lsof -i :8899 (or ss -ltnp) and kill it."
      },
      {
        "b": "Or reuse a running validator.",
        "t": "Pass --skip-local-validator and make sure your program is deployed to the validator you run."
      }
    ],
    "blocks": [
      {
        "h": "Finding and freeing the port",
        "p": [
          "Look for the process listening on 8899 or 9900 (the faucet/websocket range) and terminate it. A previous anchor test that was interrupted with Ctrl+C twice or a crashed Node process can leave solana-test-validator running in the background. After killing it, run anchor test again."
        ],
        "code": {
          "lines": [
            "lsof -i :8899        # or: ss -ltnp | grep 8899",
            "pkill -f solana-test-validator",
            "anchor test",
            "",
            "# reuse your own validator (after deploying the program to it):",
            "anchor test --skip-local-validator"
          ]
        }
      },
      {
        "h": "Running your own cloned validator",
        "p": [
          "When you start solana-test-validator yourself with <code>--clone</code> flags, Anchor can run against it with <code>--skip-local-validator</code>. In that mode Anchor skips starting and stopping the validator, but it still builds and deploys your program unless you also skip deploy. Make sure the program ID in Anchor.toml and the validator's cluster match."
        ],
        "table": {
          "head": [
            "Flag",
            "What it skips",
            "Use when"
          ],
          "rows": [
            [
              "(default)",
              "Nothing",
              "Clean isolated test each time"
            ],
            [
              "--skip-local-validator",
              "Starting the validator",
              "You already run solana-test-validator"
            ],
            [
              "--skip-build",
              "Rebuilding the program",
              "You just built and nothing changed"
            ],
            [
              "--skip-deploy",
              "Deploying to the validator",
              "Program already deployed on your validator"
            ]
          ]
        }
      },
      {
        "h": "Other startup failures that look similar",
        "p": [
          "Not every validator failure is a port conflict. If the validator takes too long to start on a slow machine, raise the startup wait in Anchor.toml's [test] section. If tests fail with connection refused, the validator may have died after starting, for example because of an old ledger directory or low disk space; check the validator log output that anchor prints."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I kill the validator anchor test started?",
        "a": "Find it with lsof -i :8899 and kill the PID, or run pkill -f solana-test-validator; then rerun anchor test."
      },
      {
        "q": "What port does anchor test use?",
        "a": "It uses the Solana default RPC port 8899 for its local validator unless your Anchor.toml configuration overrides the URL."
      },
      {
        "q": "How do I use my own running validator with anchor test?",
        "a": "Run anchor test --skip-local-validator after deploying the program to your validator, optionally adding --skip-deploy."
      },
      {
        "q": "Why does anchor test sometimes leave the validator running?",
        "a": "If the test process is killed abruptly or crashes, its child solana-test-validator may keep running, holding port 8899 for the next run."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-test-validator-clone-mainnet.html",
        "t": "Cloning mainnet accounts",
        "d": "Starting your own validator with real account state for Anchor tests."
      },
      {
        "h": "/qa/crypto-soldev-litesvm-unit-test-program.html",
        "t": "Testing without a validator",
        "d": "LiteSVM as an in-process alternative for fast tests."
      },
      {
        "h": "/qa/solana-devnet-airdrop-faucet-410.html",
        "t": "Anchor test failed to start validator",
        "d": "Troubleshooting validator startup failures during tests."
      }
    ]
  },
  {
    "slug": "crypto-soldev-sysvar-clock-slot-timestamp",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Programs",
    "question": "How do I read the slot and timestamp inside a Solana program?",
    "shortQ": "Read the Clock sysvar: Clock::get()? in Rust returns slot, epoch, unix_timestamp, epoch_start_timestamp and leader_schedule_epoch. The timestamp is provided by the block producer and is approximate, so use slot for precise ordering and treat unix_timestamp as a rough wall clock that can drift by seconds.",
    "title": "Solana Clock Sysvar in On-Chain Programs | AutoCat",
    "desc": "Solana programs read slot and time from the Clock sysvar via Clock::get(). The unix_timestamp is leader-supplied and approximate; use slot for ordering and timestamps only for rough windows.",
    "keywords": "solana Clock sysvar, Clock::get slot unix_timestamp, solana program current time, anchor Clock::get, solana epoch_start_timestamp, clock sysvar drift",
    "lede": "On-chain programs have no clock of their own; they read the runtime's <code>Clock</code> sysvar, which the validator updates each slot with the current slot, epoch and timestamp. In native code and Anchor this is a one-line call. The timestamp comes from the leader's wall clock and is only loosely synchronized across validators, so it is safe for day-level windows but not for precise time logic.",
    "short": [
      {
        "b": "Use Clock::get().",
        "t": "It returns slot, epoch, unix_timestamp, epoch_start_timestamp and leader_schedule_epoch in a compact struct."
      },
      {
        "b": "Slot is exact, timestamps approximate.",
        "t": "Slot is the consensus ordering number; unix_timestamp is the leader's estimate and can drift by several seconds."
      },
      {
        "b": "Never trust it for precise timing.",
        "t": "Use slot-based logic for deadlines or epochs and wide margins for human-facing timestamps."
      }
    ],
    "blocks": [
      {
        "h": "Reading the Clock sysvar",
        "p": [
          "In native Rust, <code>let clock = Clock::get()?;</code> gives you a Clock struct. In Anchor the same call works inside an instruction handler. Sysvars are always available and need no account passed by the client. Fields are read-only; a program cannot set the clock."
        ],
        "code": {
          "lines": [
            "use solana_program::clock::Clock;",
            "let clock = Clock::get()?;",
            "msg!(\"slot {} epoch {} ts {}\", clock.slot, clock.epoch, clock.unix_timestamp);",
            "",
            "// Anchor handler",
            "let clock = Clock::get()?;",
            "require!(clock.slot > last_action_slot, MyError::TooSoon);"
          ]
        }
      },
      {
        "h": "Fields and how precise they are",
        "p": [
          "Slot and epoch come straight from consensus and are exact. The timestamp is each leader's estimate of Unix time, updated with the block; different validators can disagree by a few seconds and it can lag the real clock. Epoch start timestamp marks when the epoch began, and leader schedule epoch is internal scheduling data."
        ],
        "table": {
          "head": [
            "Field",
            "Type",
            "Precision"
          ],
          "rows": [
            [
              "slot",
              "u64",
              "Exact consensus slot number"
            ],
            [
              "epoch",
              "u64",
              "Exact, increments every 432,000 slots"
            ],
            [
              "unix_timestamp",
              "i64",
              "Leader-supplied seconds, approximate by seconds"
            ],
            [
              "epoch_start_timestamp",
              "i64",
              "Approximate start of the epoch"
            ],
            [
              "leader_schedule_epoch",
              "u64",
              "Epoch used for leader scheduling"
            ]
          ]
        }
      },
      {
        "h": "Practical time rules",
        "p": [
          "For cooldowns and locks, compare slots or epochs rather than wall-clock timestamps so all validators agree. For human-facing expiry, add a margin, for example a few minutes on top of a deadline. Do not use the timestamp for randomness: it is predictable and controlled by the leader, so any on-chain lottery using it can be gamed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the Clock sysvar timestamp exact?",
        "a": "No. It is supplied by the block producer and can differ from real time and from other validators by several seconds; use slots for precise ordering."
      },
      {
        "q": "Do I need to pass the Clock account to my instruction?",
        "a": "No. Clock is a sysvar available through Clock::get() without being included in the instruction's account list."
      },
      {
        "q": "Can a program change the clock?",
        "a": "No. Sysvars are read-only for programs; the runtime updates the Clock each slot."
      },
      {
        "q": "Can I use unix_timestamp for randomness?",
        "a": "No. It is public and leader-influenced, so it is predictable; use a verifiable random source or commit-reveal scheme instead."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-sysvar-rent-exempt-program.html",
        "t": "Rent::minimum_balance in a program",
        "d": "The other common sysvar call for funding accounts."
      },
      {
        "h": "/qa/solana-epochinfo-slotindex-432000.html",
        "t": "Slots inside an epoch",
        "d": "How the slot field relates to epoch boundaries."
      },
      {
        "h": "/qa/crypto-soldev-getepochschedule-warmup-slots.html",
        "t": "Slot and block height basics",
        "d": "Reading the current slot from RPC to sanity-check on-chain values."
      }
    ]
  },
  {
    "slug": "crypto-soldev-sysvar-rent-exempt-program",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Programs",
    "question": "How do I calculate rent-exempt lamports inside a program?",
    "shortQ": "Read the Rent sysvar with Rent::get()? and call minimum_balance(size) with the account's byte size. That returns the lamports needed to keep the account rent-exempt. In Anchor this is rent.minimum_balance(size) or Rent::get()?.minimum_balance(size) before creating or resizing an account.",
    "title": "Rent::minimum_balance Inside a Solana Program | AutoCat",
    "desc": "Programs call Rent::get()?.minimum_balance(space) to compute the rent-exempt deposit for an account, used when creating accounts or funding accounts via CPI.",
    "keywords": "solana rent minimum_balance program, Rent::get, anchor rent minimum_balance, rent exempt calculation on chain, fund account cpi rent",
    "lede": "When a program creates or funds an account, it has to move enough lamports for that account to be rent-exempt. The formula lives in the <code>Rent</code> sysvar rather than in your code. Calling <code>Rent::get()?.minimum_balance(space)</code> gives the exact deposit for the byte size you plan, so the account is accepted no matter how rent parameters change.",
    "short": [
      {
        "b": "Rent::get() gives the parameters.",
        "t": "The Rent sysvar exposes the lamports per byte-year and exemption threshold used by the runtime."
      },
      {
        "b": "minimum_balance(size) gives lamports.",
        "t": "Pass the account's byte size to get the deposit needed for rent exemption."
      },
      {
        "b": "Always compute it on chain.",
        "t": "Compute the figure on chain instead of hard-coding numbers that change when rent rules update."
      }
    ],
    "blocks": [
      {
        "h": "The call in native code and Anchor",
        "p": [
          "For an account that holds Anchor data, the size includes the 8-byte discriminator. In native code you compute the space and pass it to minimum_balance, then include that many lamports in the create_account CPI from the payer."
        ],
        "code": {
          "lines": [
            "use solana_program::rent::Rent;",
            "let rent = Rent::get()?;",
            "let lamports = rent.minimum_balance(space);",
            "",
            "// Anchor",
            "let lamports = Rent::get()?.minimum_balance(8 + MyAccount::INIT_SPACE);",
            "let rent = ctx.accounts.rent.minimum_balance(exact_size);"
          ]
        }
      },
      {
        "h": "Where the number goes",
        "p": [
          "The deposit is just the account's lamport balance; there is no separate rent field. When a client builds an Anchor init instruction, Anchor computes the rent and moves it from the payer. When a program calls SystemProgram create_account via CPI, it must transfer the same amount itself, or the runtime will reject the account for not being rent-exempt."
        ],
        "table": {
          "head": [
            "Path",
            "Who computes rent",
            "What to pass"
          ],
          "rows": [
            [
              "Client SystemProgram.createAccount",
              "Client",
              "getMinimumBalanceForRentExemption(space) from RPC"
            ],
            [
              "Program create_account CPI",
              "Program",
              "Rent::get()?.minimum_balance(space)"
            ],
            [
              "Anchor init constraint",
              "Anchor",
              "Correct space in the constraint"
            ],
            [
              "Account realloc",
              "Anchor or program",
              "Rent difference funded by payer"
            ]
          ]
        }
      },
      {
        "h": "Common pitfalls",
        "p": [
          "Forgetting the 8-byte discriminator makes the account too small by 8 bytes and breaks deserialization. Using a stale hard-coded lamport amount fails after rent parameters change (the values in older tutorials are already different today). For an account that will grow, compute the minimum for the largest fixed size you plan, or use realloc with a payer to top up later."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate the rent-exempt lamports for an account?",
        "a": "Call Rent::get()?.minimum_balance(space) inside a program or connection.getMinimumBalanceForRentExemption(space) from a client."
      },
      {
        "q": "Does the rent sysvar value change?",
        "a": "Rent parameters are set by the cluster and have changed through runtime features; computing from the Rent sysvar avoids hard-coded amounts going stale."
      },
      {
        "q": "Is rent charged over time on Solana?",
        "a": "Rent collection has been disabled since 2021, so accounts simply need to hold the exempt minimum to stay alive; that reserve is recovered when the account is closed."
      },
      {
        "q": "Do I pass the Rent account to an instruction?",
        "a": "No, Rent is a sysvar; native code uses Rent::get() and Anchor can read the sysvar directly or via its rent account reference."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rent-2575-lamports-simd-0437.html",
        "t": "Current rent figures",
        "d": "Why the lamport numbers in old guides differ from today."
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Anchor init rent error",
        "d": "Funding the rent deposit when the payer falls short."
      },
      {
        "h": "/qa/solana-cannot-send-full-sol-balance-rent-exempt.html",
        "t": "Rent-exempt reserve in wallets",
        "d": "How the same reserve keeps accounts alive."
      }
    ]
  },
  {
    "slug": "crypto-soldev-access-violation-program-failure",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "What causes 'Program failed to complete: Access violation'?",
    "shortQ": "An access violation means the SBF program touched memory the VM does not allow: an out-of-bounds slice, a misaligned or invalid pointer, an unsupported address or a stack overflow. It is a bug in the program's memory handling rather than a fee or compute issue, so fix alignment, bounds checks and stack usage in the affected instruction.",
    "title": "Solana Access Violation Program Failure | AutoCat",
    "desc": "Program failed to complete: Access violation on Solana means the SBF program made an illegal memory access: misaligned pointer, out-of-bounds read or stack overflow.",
    "keywords": "solana access violation, program failed to complete access violation, sbf memory alignment, solana stack overflow program, bytemuck aligned struct account data",
    "lede": "The SBF virtual machine sandboxes every program and validates memory accesses. When a program reads or writes outside its allowed regions, dereferences a pointer to an invalid or misaligned address, or overflows its stack, the VM aborts and reports <code>Program failed to complete: Access violation</code>. The transaction fails at that instruction and the rest of the transaction is rolled back.",
    "short": [
      {
        "b": "It is a memory error in the program.",
        "t": "The VM catches an illegal read, write, misaligned pointer or stack overflow in SBF code."
      },
      {
        "b": "Common with zero-copy casting.",
        "t": "Casting account data to an aligned struct without checking alignment or size triggers it."
      },
      {
        "b": "Fix bounds, alignment and stack.",
        "t": "Use safe deserialization, copy unaligned data and box large stack values."
      }
    ],
    "blocks": [
      {
        "h": "Typical causes in Rust programs",
        "p": [
          "Solana account data arrives as a byte slice with no alignment guarantee. Casting it to a struct with larger alignment requirements (for example a struct with u64 or u128 fields) using unsafe pointer tricks can fault when the slice starts at an unaligned address. Other causes are reading past the end of an account, holding references across a realloc, deep recursion and large arrays placed on the stack."
        ],
        "table": {
          "head": [
            "Cause",
            "Symptom",
            "Fix"
          ],
          "rows": [
            [
              "Misaligned cast of account data",
              "Access violation at load or store",
              "Use bytemuck Pod with alignment checks or copy bytes first"
            ],
            [
              "Out-of-bounds slice indexing",
              "Access violation instead of a panic in some paths",
              "Bounds-check lengths before indexing"
            ],
            [
              "Deep recursion or large stack arrays",
              "Access violation in a stack frame",
              "Box large values, reduce recursion, use heap"
            ],
            [
              "Stale pointer after realloc",
              "Violation after resizing an account",
              "Re-borrow account data after resizing"
            ]
          ]
        }
      },
      {
        "h": "Writing safe account access",
        "p": [
          "Prefer safe deserialization (Borsh, Anchor's Account loader) or zero-copy types that are marked Pod and checked for alignment and length. When you need a zero-copy view, verify the data slice length equals the struct size and the pointer alignment matches before creating the reference. Keep large buffers off the stack by boxing them or storing them in account data."
        ],
        "code": {
          "lines": [
            "// unsafe style that can fault if unaligned",
            "let data = &account.try_borrow_data()?;",
            "// let state = unsafe { &*(data.as_ptr() as *const BigStruct) };",
            "",
            "// safer: check length and copy into an owned value",
            "let state = BigStruct::try_from_slice(&data)?; // borsh",
            "// or bytemuck::try_from_bytes::<BigPodStruct>(&data[..size])?"
          ]
        }
      },
      {
        "h": "Diagnosing which instruction failed",
        "p": [
          "The transaction logs show which program invocation hit the violation and at what depth. Reproduce the transaction in a test with LiteSVM or the local validator to iterate quickly. If the failure only appears with certain account data, check that your program validates the account's data length and owner before deserializing; many violations come from writing a partial or malformed account into the logic path."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does an access violation mean my transaction was processed?",
        "a": "It was included and failed during execution, so the fee is charged and all state changes from the transaction are rolled back."
      },
      {
        "q": "Is an access violation the same as running out of compute?",
        "a": "No. Out of compute reports a compute budget exceeded error; access violation is an illegal memory access detected by the VM."
      },
      {
        "q": "Why did my program work with one account but fail with another?",
        "a": "Different account data or length can place the slice at an unaligned address or too short for the cast, which triggers the violation only in that case."
      },
      {
        "q": "How do I avoid alignment issues with zero-copy structs?",
        "a": "Declare the struct as Pod with explicit alignment, check that the data slice is long enough and aligned, or copy the bytes into a properly aligned local value first."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-program-failed-to-complete-out-of-compute.html",
        "t": "Program failed to complete: out of compute",
        "d": "The other common failure when a program runs past its budget."
      },
      {
        "h": "/errors/account-owned-by-wrong-program.html",
        "t": "Account owned by wrong program",
        "d": "Why programs must validate owner before trusting account data."
      },
      {
        "h": "/qa/crypto-soldev-litesvm-unit-test-program.html",
        "t": "Testing with LiteSVM",
        "d": "Reproducing program failures quickly in an in-process SVM."
      }
    ]
  },
  {
    "slug": "crypto-soldev-elf-header-invalid-deploy",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "Why does deployment fail with 'ELF error: Invalid ELF header'?",
    "shortQ": "The node expects the Solana bytecode ELF produced by the SBF toolchain, not a host binary or a corrupted file. Invalid ELF header usually means you deployed the wrong .so (built for x86, truncated or not the SBF output) or the deploy file is damaged. Build with cargo build-sbf and deploy target/deploy/&lt;name&gt;.so.",
    "title": "Solana ELF Error: Invalid ELF Header on Deploy | AutoCat",
    "desc": "Elf error: Invalid ELF header on Solana deploy means the uploaded file is not a valid SBF ELF program. Build with cargo build-sbf and deploy the .so from target/deploy.",
    "keywords": "solana elf error invalid elf header, deploy invalid elf header, cargo build-sbf output, solana program deploy wrong file, sbf elf binary",
    "lede": "Solana programs run on the SBF virtual machine, so the loader parses the uploaded bytes as an SBF ELF. If you point <code>solana program deploy</code> at a host binary, an archive, a truncated build or an output from a different target, the loader rejects it with <code>ELF error: Invalid ELF header</code>. The uploaded file was simply not a Solana program binary.",
    "short": [
      {
        "b": "Deploy the SBF output only.",
        "t": "Use target/deploy/&lt;program&gt;.so produced by cargo build-sbf or anchor build."
      },
      {
        "b": "Host binaries are rejected.",
        "t": "A normal cargo build for your computer's architecture produces an x86 ELF the loader cannot use."
      },
      {
        "b": "Check for truncation.",
        "t": "Interrupted builds, copied partial files or wrong paths can produce an invalid header as well."
      }
    ],
    "blocks": [
      {
        "h": "Build and deploy the right artifact",
        "p": [
          "Run <code>cargo build-sbf</code> inside the program directory (Anchor does this during <code>anchor build</code>), then deploy the resulting <code>.so</code>. The file command should identify it as ELF 64-bit LSB shared object for the SBF/BPF architecture, not x86-64."
        ],
        "code": {
          "lines": [
            "cargo build-sbf",
            "file target/deploy/my_program.so       # ELF 64-bit ... for Solana BPF / SBF",
            "solana program deploy target/deploy/my_program.so",
            "# with Anchor:",
            "anchor build && anchor deploy"
          ]
        }
      },
      {
        "h": "Other causes of an ELF error",
        "p": [
          "Stale artifacts from an old toolchain version, a failed build that left an empty or partially written file, or running deploy against a path that points to a directory or a different program's output all produce the same header message. In Anchor projects, make sure the program name in Anchor.toml matches the crate name so the deploy step picks the right <code>.so</code>."
        ],
        "table": {
          "head": [
            "Cause",
            "Check"
          ],
          "rows": [
            [
              "Host cargo build used",
              "Build with cargo build-sbf or anchor build"
            ],
            [
              "Wrong file path",
              "Deploy target/deploy/&lt;crate&gt;.so"
            ],
            [
              "Truncated or empty file",
              "Rebuild cleanly; check file size and file command"
            ],
            [
              "Old toolchain output",
              "Update SBF toolchain and rebuild"
            ]
          ]
        }
      },
      {
        "h": "After a clean rebuild",
        "p": [
          "If the same binary still fails, compare its architecture header with a working program's .so. A common mistake is deploying a client-side JavaScript or anchor IDL file by confusing paths, or deploying a buffer file that was never written. Once the file is a valid SBF ELF the loader proceeds to program size, account rent and upgrade authority checks."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an ELF header error on Solana deploy?",
        "a": "It means the uploaded file is not a valid SBF program ELF, usually because a host binary or corrupted or wrong file was deployed."
      },
      {
        "q": "Which build command should I use?",
        "a": "cargo build-sbf for native programs or anchor build for Anchor projects; both output the .so in target/deploy."
      },
      {
        "q": "Can I deploy a regular Linux binary to Solana?",
        "a": "No. Programs must be compiled for the Solana SBF target; x86 or ARM binaries are rejected by the loader."
      },
      {
        "q": "The file is the right .so but still fails, why?",
        "a": "Check the file was fully written, the toolchain is current and you are deploying the file rather than a directory or IDL; rebuild cleanly if unsure."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-cargo-build-sbf-vs-bpf.html",
        "t": "cargo build-sbf vs build-bpf",
        "d": "The toolchain change that renamed the SBF build command."
      },
      {
        "h": "/qa/solana-program-deploy-cost-upgrade-authority.html",
        "t": "Program deploy cost and authority",
        "d": "What happens after the ELF passes the loader checks."
      },
      {
        "h": "/qa/crypto-soldev-close-program-recover-rent.html",
        "t": "Closing a program",
        "d": "Recovering rent from a program you no longer need."
      }
    ]
  },
  {
    "slug": "crypto-soldev-cargo-build-sbf-vs-bpf",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Toolchain",
    "question": "Why does Solana now use cargo build-sbf instead of build-bpf?",
    "shortQ": "Solana renamed its bytecode format from BPF to SBF (Solana Bytecode Format) to distinguish it from Linux's eBPF, and renamed the build command from cargo build-bpf to cargo build-sbf. The older command is deprecated or removed in current toolchains, so use cargo build-sbf and deploy the .so from target/deploy.",
    "title": "cargo build-sbf vs cargo build-bpf on Solana | AutoCat",
    "desc": "cargo build-sbf is the current Solana build command; build-bpf was the old name before the format was renamed SBF. Old tutorials may still reference build-bpf and outdated paths.",
    "keywords": "cargo build-sbf vs build-bpf, solana bpf to sbf rename, build-sbf command, solana program build toolchain, target/deploy .so anchor build",
    "lede": "Early Solana programs were written in eBPF and built with <code>cargo build-bpf</code>. Solana later renamed its bytecode format to SBF, Solana Bytecode Format, to make clear it is a modified derivative rather than Linux eBPF, and renamed the command to <code>cargo build-sbf</code>. Following old tutorials that still call build-bpf can fail on current toolchains or produce paths that no longer exist.",
    "short": [
      {
        "b": "The format is called SBF.",
        "t": "Solana's virtual machine runs SBF bytecode, derived from eBPF but distinct from the Linux version."
      },
      {
        "b": "The command is cargo build-sbf.",
        "t": "It builds the program for the SBF target and writes the .so to target/deploy."
      },
      {
        "b": "Old guides use build-bpf.",
        "t": "If a tutorial calls build-bpf or references bpf paths, update it to build-sbf and target/deploy."
      }
    ],
    "blocks": [
      {
        "h": "What changed in practice",
        "p": [
          "The rename affects the CLI subcommand, some environment variables and the target directory naming. Programs still compile to a <code>.so</code> ELF under <code>target/deploy/</code>. The Solana CLI includes the SBF toolchain; <code>cargo build-sbf</code> uses it to compile Rust code into deployable bytecode. Anchor calls this command internally when you run <code>anchor build</code>."
        ],
        "table": {
          "head": [
            "Old",
            "Current"
          ],
          "rows": [
            [
              "cargo build-bpf",
              "cargo build-sbf"
            ],
            [
              "BPF bytecode",
              "SBF bytecode"
            ],
            [
              "target/deploy/*.so",
              "target/deploy/*.so (same)"
            ],
            [
              "solana program deploy after build-bpf",
              "solana program deploy after build-sbf"
            ]
          ]
        },
        "code": {
          "lines": [
            "cargo build-sbf",
            "solana program deploy target/deploy/my_program.so",
            "",
            "# Anchor projects",
            "anchor build",
            "anchor deploy"
          ]
        }
      },
      {
        "h": "Common errors from using old commands",
        "p": [
          "On current Solana CLI versions <code>cargo build-bpf</code> may print a deprecation notice or fail with unknown subcommand. Copy-pasting a tutorial then yields no fresh .so, so deploying picks up an older file or fails with an invalid ELF. Scripts that check environment variables or paths with bpf names may also fail; rename them to match the SBF toolchain."
        ]
      },
      {
        "h": "Keeping the toolchain aligned",
        "p": [
          "Run <code>solana --version</code> and check that the SBF toolchain is installed with the CLI package. If builds fail after a CLI upgrade, rebuild cleanly (cargo clean then cargo build-sbf) so stale artifacts from the previous toolchain are not reused. Anchor projects should use an Anchor version compatible with the installed Solana CLI."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is cargo build-bpf still supported?",
        "a": "It is deprecated and removed or deprecated in current Solana CLI versions; use cargo build-sbf, which builds the SBF bytecode that the runtime expects."
      },
      {
        "q": "What is SBF?",
        "a": "Solana Bytecode Format, the virtual machine bytecode derived from eBPF that Solana programs are compiled to."
      },
      {
        "q": "Does anchor build use build-sbf?",
        "a": "Yes. Anchor invokes the SBF build toolchain under the hood and places the resulting .so files in target/deploy."
      },
      {
        "q": "Why does my old build script fail after upgrading?",
        "a": "Because the old command or environment variable names referenced BPF; update them to the build-sbf equivalents and clean stale artifacts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-elf-header-invalid-deploy.html",
        "t": "Invalid ELF header on deploy",
        "d": "What happens if you deploy a binary built for the wrong target."
      },
      {
        "h": "/qa/solana-program-deploy-cost-upgrade-authority.html",
        "t": "Program deploy cost",
        "d": "Rent and authority for the program you just built."
      },
      {
        "h": "/qa/crypto-soldev-anchor-version-solana-cli-mismatch.html",
        "t": "Anchor and Solana CLI versions",
        "d": "Keeping the build toolchain versions compatible."
      }
    ]
  },
  {
    "slug": "crypto-soldev-anchor-version-solana-cli-mismatch",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Toolchain",
    "question": "How do I match Anchor and Solana CLI versions?",
    "shortQ": "Use Anchor Version Manager (avm) to install the Anchor CLI version your project expects, and keep anchor-lang in Cargo.toml, the Anchor CLI and @coral-xyz/anchor in package.json on the same minor version. Check solana --version and anchor --version together; a mismatched toolchain causes IDL build errors and client decode failures.",
    "title": "Anchor and Solana CLI Version Compatibility | AutoCat",
    "desc": "Match Anchor CLI, anchor-lang crate and @coral-xyz/anchor versions, and use a Solana CLI that supports that Anchor release. AVM makes switching Anchor versions easy.",
    "keywords": "anchor solana cli version mismatch, avm install anchor version, anchor-lang version, anchor build idl error version, coral-xyz anchor version match",
    "lede": "An Anchor project is built by three pieces that must agree: the Anchor CLI (which compiles programs and generates the IDL), the <code>anchor-lang</code> Rust crate (which provides macros and runtime code) and the <code>@coral-xyz/anchor</code> JavaScript client (which encodes and decodes using the IDL). The Solana CLI behind them also needs to be recent enough for that Anchor release. Mismatches show up as IDL parse errors, account decoding failures or build scripts that fail after an upgrade.",
    "short": [
      {
        "b": "Keep the three Anchor versions equal.",
        "t": "Anchor CLI, anchor-lang crate and @coral-xyz/anchor should share the same minor version."
      },
      {
        "b": "Switch with avm.",
        "t": "Anchor Version Manager installs and selects specific anchor-cli versions per project."
      },
      {
        "b": "Check the Solana CLI too.",
        "t": "Each Anchor release expects a minimum Solana CLI and SBF toolchain; update both together."
      }
    ],
    "blocks": [
      {
        "h": "Checking and aligning versions",
        "p": [
          "Print the CLI versions, then pin the Rust and JavaScript dependencies to the same number. With avm you can install a specific Anchor version and keep others for older projects. After changing any of them, run anchor build to regenerate the IDL and TypeScript types."
        ],
        "code": {
          "lines": [
            "solana --version",
            "anchor --version",
            "avm install 0.30.1 && avm use 0.30.1",
            "grep 'anchor-lang' programs/*/Cargo.toml   # version = \"0.30.1\"",
            "npm install @coral-xyz/anchor@0.30.1",
            "anchor build"
          ]
        }
      },
      {
        "h": "Symptoms of a mismatch",
        "p": [
          "The most common symptom is the IDL failing to load in the client after a build, or constraints that worked before returning deserialization errors. A client on a newer Anchor than the program can also encode instruction data with a different discriminator scheme. Build scripts sometimes fail at generate step with errors about unsupported fields in the IDL."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely mismatch"
          ],
          "rows": [
            [
              "Client cannot parse IDL",
              "Old @coral-xyz/anchor with a 0.30 IDL"
            ],
            [
              "Account deserialization fails",
              "anchor-lang and client versions differ"
            ],
            [
              "anchor build fails in IDL generation",
              "Anchor CLI older than the crate features used"
            ],
            [
              "SBF compile errors",
              "Solana CLI or toolchain too old for this Anchor release"
            ]
          ]
        }
      },
      {
        "h": "Upgrade order for an existing project",
        "p": [
          "Update the three Anchor components together to the target version, then bump the Solana CLI and rebuild. Regenerate and commit the new IDL and types so other team members use the same client. If the on-chain program is already deployed, remember the program's account layout may change with Anchor versions (for example optional fields), so plan a migration instead of upgrading mid-flight."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do anchor-lang and the Anchor CLI need the same version?",
        "a": "Yes. Keep anchor-lang in Cargo.toml, the anchor CLI and @coral-xyz/anchor in package.json on the same minor version; skip mismatches cause IDL and account decoding errors."
      },
      {
        "q": "How do I switch between Anchor versions per project?",
        "a": "Use Anchor Version Manager: avm install &lt;version&gt; then avm use &lt;version&gt;, which selects the anchor binary on your PATH."
      },
      {
        "q": "Which Solana CLI version does Anchor need?",
        "a": "Each Anchor release has a minimum Solana CLI and SBF toolchain requirement; check the release notes and upgrade the Solana CLI when you upgrade Anchor."
      },
      {
        "q": "Should I commit the generated IDL?",
        "a": "Yes. Committing target/idl and target/types generated by the agreed Anchor version keeps clients in sync with the program."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-idl-030-client-format.html",
        "t": "Anchor 0.30 IDL format",
        "d": "Why client libraries and tools from older versions fail to parse the new IDL."
      },
      {
        "h": "/qa/crypto-soldev-cargo-build-sbf-vs-bpf.html",
        "t": "cargo build-sbf vs build-bpf",
        "d": "The build command the Anchor toolchain uses under the hood."
      },
      {
        "h": "/qa/crypto-soldev-anchor-test-validator-port-busy.html",
        "t": "Anchor test validator conflicts",
        "d": "Another common anchor test failure to rule out."
      }
    ]
  },
  {
    "slug": "crypto-soldev-stack-offset-4096-exceeded",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Toolchain",
    "question": "Why does build-sbf fail with 'stack offset of 4096 exceeded'?",
    "shortQ": "Solana SBF programs have a 4,096-byte stack frame limit per function. If a function allocates more local stack space, the compiler or linker rejects it with a stack offset of 4096 exceeded error. Move large arrays and structs to the heap, split the function into smaller ones or pass data by reference instead of by value.",
    "title": "Solana Stack Offset 4096 Exceeded: Frame Limit | AutoCat",
    "desc": "The SBF stack frame limit is 4,096 bytes per function. A stack offset of 4096 exceeded error means one function's locals are too large; box them, split the function or pass by reference.",
    "keywords": "solana stack offset of 4096 exceeded, sbf stack frame 4kb, build-sbf stack error, solana program stack size, anchor stack overflow compile",
    "lede": "Every function in an SBF program gets at most 4,096 bytes of stack frame. That limit exists because the virtual machine allocates a small bounded stack per invocation, and exceeding it would risk memory exhaustion. When a function declares large local arrays, holds a large struct by value or has many live variables, the compiler emits a stack offset past 4,096 and the build fails with <code>stack offset of 4096 exceeded</code>.",
    "short": [
      {
        "b": "4,096 bytes per function frame.",
        "t": "The SBF runtime gives each call frame a fixed small stack; large locals overflow it at compile time."
      },
      {
        "b": "Big structs are the usual cause.",
        "t": "A large Anchor account struct held by value or a big array on the stack easily passes 4 KiB."
      },
      {
        "b": "Use Box, Vec or split functions.",
        "t": "Box large values, move data to heap or account space, or split the function into smaller helpers."
      }
    ],
    "blocks": [
      {
        "h": "What usually pushes a function over the limit",
        "p": [
          "Common offenders are deserializing large account structs into local variables, arrays like <code>[u8; 4096]</code>, formatting buffers and many function parameters passed by value. Rust inlines function bodies, so a small helper called in several places can merge its locals into the caller's frame and push the combined size over the limit."
        ],
        "table": {
          "head": [
            "Pattern",
            "Effect on stack",
            "Fix"
          ],
          "rows": [
            [
              "Large struct local by value",
              "Whole struct lives in the frame",
              "Wrap in Box or pass a reference"
            ],
            [
              "Large fixed array on stack",
              "Counts fully toward 4 KiB",
              "Use Vec (heap) or account data"
            ],
            [
              "Inlined helpers",
              "Locals merge into caller frame",
              "Mark #[inline(never)] or reduce locals"
            ],
            [
              "Many return values / tuples",
              "Copies on stack",
              "Return Box or write into account data"
            ]
          ]
        }
      },
      {
        "h": "Refactoring steps that work",
        "p": [
          "Wrap large values in <code>Box::new</code> so only a pointer sits on the stack, replace stack arrays with <code>Vec</code> or account data slices, and split large instructions into helper functions marked <code>#[inline(never)]</code>. In Anchor, avoid loading dozens of account types into one instruction; account loading macros already box data, but your own locals can still be large."
        ],
        "code": {
          "lines": [
            "// large struct on stack can blow the frame",
            "let state: BigState = BigState::try_from_slice(&data)?;",
            "// box it",
            "let state = Box::new(BigState::try_from_slice(&data)?);",
            "// or read fields directly from a zero-copy view",
            "let view = bytemuck::from_bytes::<BigPodState>(&data[..size]);"
          ]
        }
      },
      {
        "h": "If the error persists",
        "p": [
          "The error message sometimes names the function or the offset; check build output with verbose linker messages. Splitting the largest instruction into two with different entry points can also help if a single handler accumulates too many locals. Remember the runtime also has a total call stack limit, so combining many nested CPIs can fail at run time even after a successful compile."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the stack limit 4,096 bytes?",
        "a": "The SBF virtual machine allocates a small fixed stack per call frame to keep memory bounded; the compiler enforces it so programs fail at build time rather than overwriting memory."
      },
      {
        "q": "Does boxing a struct really help?",
        "a": "Yes. A Box stores the struct on the heap and leaves only a pointer in the stack frame, which can move a function under the 4 KiB limit."
      },
      {
        "q": "Why did adding a small helper break my build?",
        "a": "LLVM inlined the helper into the caller, merging its locals into one frame; marking it #[inline(never)] or reducing locals can fix it."
      },
      {
        "q": "Is this error about runtime memory?",
        "a": "It is a compile or link time check for stack frame size; runtime access violations and stack exhaustion are separate issues."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-access-violation-program-failure.html",
        "t": "Access violation program failure",
        "d": "What happens at runtime when a program touches memory incorrectly."
      },
      {
        "h": "/qa/crypto-soldev-cargo-build-sbf-vs-bpf.html",
        "t": "Building SBF programs",
        "d": "The build toolchain that reports stack frame errors."
      },
      {
        "h": "/qa/crypto-soldev-borsh-io-error-deserialization.html",
        "t": "BorshIoError on deserialization",
        "d": "Another build and runtime issue from account data handling."
      }
    ]
  },
  {
    "slug": "crypto-soldev-borsh-io-error-deserialization",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "What does BorshIoError mean in a Solana program?",
    "shortQ": "BorshIoError means the program tried to deserialize account or instruction bytes with Borsh and the data did not match the expected structure, usually too short, too long or from a different account type. Check the account size, discriminator and layout version, and make sure you are passing the right account.",
    "title": "BorshIoError: Solana Account Deserialization Failed | AutoCat",
    "desc": "BorshIoError is a Solana program runtime error when Borsh cannot deserialize account or instruction data. Causes include wrong account type, truncated data or a layout change.",
    "keywords": "BorshIoError solana, unexpected length of input borsh, account did not deserialize, borsh deserialization failed solana, account data mismatch anchor",
    "lede": "Borsh is the binary serialization format most Solana programs use for account data and instruction arguments. When <code>try_from_slice</code> or Anchor's account loader feeds it bytes that do not fit the target type, it returns a <code>BorshIoError</code>, often with a message like <code>Unexpected length of input</code> or <code>Not enough bytes</code>. The transaction fails before your logic runs.",
    "short": [
      {
        "b": "Data did not match the type.",
        "t": "Borsh expects an exact byte layout; a shorter or longer buffer, or wrong field order, fails."
      },
      {
        "b": "Check you passed the right account.",
        "t": "Swapping a config account for a vault account produces a deserialization failure."
      },
      {
        "b": "Check the layout version.",
        "t": "After a program upgrade that changes an account struct, old accounts can no longer deserialize."
      }
    ],
    "blocks": [
      {
        "h": "Typical causes and what to check",
        "p": [
          "A Borsh failure usually comes down to which bytes were passed and which struct the program expected. Anchor adds an 8-byte discriminator before the struct; raw Borsh does not. Passing an Anchor account to a program that expects raw Borsh, or a 165-byte token account to code expecting a custom struct, both fail."
        ],
        "table": {
          "head": [
            "Cause",
            "Check"
          ],
          "rows": [
            [
              "Wrong account type passed",
              "Compare account owner and discriminator with the expected type"
            ],
            [
              "Anchor discriminator missing",
              "Anchor accounts need the 8-byte prefix; raw Borsh structs do not"
            ],
            [
              "Account data truncated",
              "Account length equals expected struct size?"
            ],
            [
              "Layout changed in upgrade",
              "Old accounts need migration before deserializing with the new struct"
            ],
            [
              "Instruction args wrong order or type",
              "Serialize with the same struct definition the program uses"
            ]
          ]
        },
        "code": {
          "lines": [
            "// native program side",
            "let state = MyState::try_from_slice(&account.data.borrow())",
            "  .map_err(|e| { msg!(\"borsh: {}\", e); ProgramError::InvalidAccountData })?;",
            "",
            "// check sizes on client for debugging",
            "const info = await connection.getAccountInfo(accountPubkey);",
            "console.log(info.data.length, \"bytes\", info.owner.toBase58());"
          ]
        }
      },
      {
        "h": "Anchor's account discriminator error",
        "p": [
          "Anchor checks the first 8 bytes of an account against the type's discriminator before deserializing. If they do not match it reports a discriminator mismatch error (3002) instead of BorshIoError. If the discriminator matches but the remaining data is shorter or longer than the struct, BorshIoError (or AccountDidNotDeserialize) surfaces. Both point to a type or layout mismatch."
        ]
      },
      {
        "h": "Fixing it",
        "p": [
          "Verify the account address passed in the instruction, the owner program and the data length. For upgraded programs, read the old layout with a version field or write a migration instruction before switching to the new struct. On the client, serialize instruction arguments with the exact same Anchor IDL or Rust struct types; a u64 sent as a string or a missing field shifts every subsequent byte."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does BorshIoError mean?",
        "a": "The program tried to deserialize data with Borsh but the bytes did not match the expected struct, typically wrong length, layout or account type."
      },
      {
        "q": "How is BorshIoError different from Anchor error 3003?",
        "a": "Anchor's AccountDidNotDeserialize (3003) is its wrapper around a deserialization failure after the discriminator check; BorshIoError is the underlying Borsh error."
      },
      {
        "q": "Why did my transaction work before the program upgrade?",
        "a": "The account struct layout changed with the upgrade, so existing accounts need a migration or versioned layout to deserialize under the new code."
      },
      {
        "q": "How do I confirm which account failed?",
        "a": "The logs list the program and the account constraint name in Anchor errors; compare that account's owner and data length with the expected type."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-account-did-not-deserialize-3003.html",
        "t": "Anchor account did not deserialize 3003",
        "d": "How Anchor reports a failed Borsh deserialization."
      },
      {
        "h": "/errors/invalid-account-data.html",
        "t": "Invalid account data",
        "d": "The runtime error programs often return for a failed deserialization."
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "Anchor discriminator mismatch",
        "d": "The check that runs before Borsh deserialization."
      }
    ]
  },
  {
    "slug": "crypto-soldev-token-account-owner-token-program",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Accounts",
    "question": "Why is a token account's owner the Token Program, not my wallet?",
    "shortQ": "On Solana the owner field of an account names the program allowed to modify its data, not the person who holds the tokens. Every SPL token account is owned by the SPL Token program (or Token-2022), which stores your wallet as the authority inside the account data. Your wallet is the owner field in the parsed token account info.",
    "title": "Token Account Owner vs Authority on Solana | AutoCat",
    "desc": "A Solana token account's owner field is the SPL Token program that controls its data, while your wallet address is the authority stored inside the account. Learn to tell them apart.",
    "keywords": "solana token account owner token program, spl token account authority, owner vs authority solana, token account owner field wallet, token program owner",
    "lede": "The word owner means two different things on Solana, and that confuses newcomers. At the runtime level every account has an <code>owner</code> field naming the program that may change its data; a token account's runtime owner is the SPL Token program or Token-2022. Inside the account's data, a second field also called <code>owner</code> names the wallet or PDA that has authority over the tokens. Both are called owner in different contexts.",
    "short": [
      {
        "b": "Runtime owner = program.",
        "t": "The account's owner header is the token program ID, because only that program can change the balance bytes."
      },
      {
        "b": "Token owner = authority.",
        "t": "Inside the account data, the owner field is your wallet or PDA that signs token transfers."
      },
      {
        "b": "Wallet and token account differ.",
        "t": "Your wallet address holds SOL; the token account address holds the token and names your wallet as authority."
      }
    ],
    "blocks": [
      {
        "h": "The two owner fields",
        "p": [
          "When getAccountInfo returns an account, the top-level <code>owner</code> is the program ID that the runtime enforces. With jsonParsed encoding, your wallet shows up deep inside <code>data.parsed.info.owner</code> for a token account. Confusing the two leads to code that tries to match the wallet against the wrong field or assumes a token account is owned by the user."
        ],
        "table": {
          "head": [
            "Field",
            "Location",
            "Value for a USDC token account"
          ],
          "rows": [
            [
              "owner (runtime)",
              "getAccountInfo.owner",
              "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA (SPL Token program)"
            ],
            [
              "owner (token data)",
              "parsed.info.owner",
              "Your wallet address"
            ],
            [
              "mint",
              "parsed.info.mint",
              "USDC mint address"
            ],
            [
              "tokenAmount",
              "parsed.info.tokenAmount",
              "Balance in raw units and UI amount"
            ]
          ]
        },
        "code": {
          "lines": [
            "const info = await connection.getParsedAccountInfo(ata);",
            "console.log(info.value.owner.toBase58());              // token program",
            "console.log(info.value.data.parsed.info.owner);        // your wallet",
            "console.log(info.value.data.parsed.info.tokenAmount.uiAmountString);"
          ]
        }
      },
      {
        "h": "Where the runtime owner is checked",
        "p": [
          "A program can only modify data of accounts it owns. That is why the Token program, not your wallet, can write the balance. When your wallet wants to move tokens it signs an SPL Token transfer instruction naming your token account and the destination, and the Token program checks that your signature matches the token account's owner (or an approved delegate) before changing balances."
        ]
      },
      {
        "h": "Practical implications",
        "p": [
          "To list a wallet's tokens, query token accounts whose parsed owner equals the wallet, not accounts whose runtime owner equals the wallet. To check whether a token account belongs to you, compare the inner owner field. For Token-2022 the same structure applies, with the runtime owner set to the Token-2022 program ID instead."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can transfer tokens out of my token account?",
        "a": "The authority named in the token account's inner owner field (your wallet or PDA) or an approved delegate; the Token program enforces this with signatures."
      },
      {
        "q": "Why is the top-level owner the Token program?",
        "a": "Solana's runtime requires the owner field to name the program allowed to modify an account's data; for a token account that is the SPL Token or Token-2022 program."
      },
      {
        "q": "What is the difference between my wallet and my token account?",
        "a": "Your wallet is a system account holding SOL; the token account is a separate account holding one token balance and naming your wallet as its authority."
      },
      {
        "q": "How do I find all token accounts owned by my wallet?",
        "a": "Call getTokenAccountsByOwner with your wallet address and the token program ID, then optionally a mint filter."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "Token account layout",
        "d": "Where the authority and balance sit in the 165-byte account."
      },
      {
        "h": "/qa/solana-two-calls-token-accounts-both-programs.html",
        "t": "Listing accounts across both token programs",
        "d": "Why getTokenAccountsByOwner needs one call per token program."
      },
      {
        "h": "/qa/solana-setauthority-drainer-signature-check.html",
        "t": "What a SetAuthority signature can do",
        "d": "How the token authority field is changed and abused."
      }
    ]
  },
  {
    "slug": "crypto-soldev-jsonparsed-token-2022-fail",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why does jsonParsed fail on a Token-2022 account?",
    "shortQ": "jsonParsed output for Token-2022 depends on the RPC node supporting that extension's decoder. Older nodes or providers without Token-2022 support fall back to base64 data, return a parse failure, or omit extension fields. If jsonParsed fails, request base64 and decode the account layout and extensions yourself.",
    "title": "Token-2022 jsonParsed: Why It Fails or Falls Back | AutoCat",
    "desc": "jsonParsed works on Token-2022 only when the node can decode the mint's extensions. If it fails or returns raw base64, decode the account layout yourself or use a supported RPC.",
    "keywords": "token-2022 jsonParsed fails, solana rpc token-2022 parsed account, jsonParsed base64 fallback, token-2022 extensions decode rpc, spl token 2022 account parsing",
    "lede": "Classic SPL Token accounts have a fixed 165-byte layout that every RPC can decode. Token-2022 accounts can carry extra extension data whose size and format depend on which extensions the mint used. A node's jsonParsed decoder must understand each extension, and support has been uneven across versions and providers. When it cannot parse, you get raw base64 instead of structured info.",
    "short": [
      {
        "b": "Parsing depends on extensions.",
        "t": "Each Token-2022 extension adds data that the JSON parser must know how to decode."
      },
      {
        "b": "Failures fall back to raw data.",
        "t": "The RPC may return base64 account data or a parse error instead of parsed info."
      },
      {
        "b": "Decode with a library.",
        "t": "Use @solana/spl-token helpers or getAccountInfo base64 with your own extension parser."
      }
    ],
    "blocks": [
      {
        "h": "How to handle both outcomes",
        "p": [
          "Request the account with jsonParsed first. If the parsed object contains base64 data or a parse failure, walk the account layout: the first 166 bytes are the base token account with an account-type byte at the end, followed by extension data in sequence. Libraries like @solana/spl-token include helpers that parse extension data into typed objects."
        ],
        "code": {
          "lines": [
            "const acc = await connection.getAccountInfo(mint, { encoding: \"jsonParsed\" });",
            "if (acc?.data?.parsed) {",
            "  console.log(acc.data.parsed.info);",
            "} else {",
            "  const raw = await connection.getAccountInfo(mint, { encoding: \"base64\" });",
            "  // decode with @solana/spl-token extension helpers",
            "}"
          ]
        }
      },
      {
        "h": "Where parsers still struggle",
        "p": [
          "Newer extensions such as transfer hooks, token groups, scaled UI amount and confidential transfers were added after the original decoder, so an RPC running an older validator version may not decode them. Even when parsing succeeds, the parsed JSON may not list every extension. The <code>programId</code> field in parsed info tells you whether the account belongs to SPL Token or Token-2022."
        ],
        "table": {
          "head": [
            "Extension",
            "Parsed output",
            "Fallback"
          ],
          "rows": [
            [
              "Transfer fee config",
              "Often decoded as extension fields",
              "Read extension bytes at offset 166+"
            ],
            [
              "Interest bearing",
              "May be decoded by recent nodes",
              "Decode InterestBearingConfig layout"
            ],
            [
              "Transfer hook",
              "Decoded on new nodes",
              "Find hook program ID in extension data"
            ],
            [
              "Token group / scaled UI",
              "Varies by node version",
              "Use base64 and library parsing"
            ]
          ]
        }
      },
      {
        "h": "Choosing the RPC",
        "p": [
          "If you rely on jsonParsed for Token-2022, test your target RPC with one mint of each extension you care about. Providers that upgrade validator versions promptly decode more extensions. For production indexers, do not depend on the JSON parser for extension data you must be sure about; decode the bytes deterministically in your own code and use jsonParsed only as a convenience."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did jsonParsed return base64 for a Token-2022 account?",
        "a": "The RPC node could not decode that account's extensions, so it fell back to raw data or omitted parsed info."
      },
      {
        "q": "Does jsonParsed support Token-2022 at all?",
        "a": "Modern nodes decode base Token-2022 accounts and several common extensions, but support for newer extensions varies by node version and provider."
      },
      {
        "q": "How do I tell SPL Token from Token-2022 in parsed data?",
        "a": "The programId field in the parsed info is either the SPL Token program ID or the Token-2022 program ID."
      },
      {
        "q": "What is the reliable alternative?",
        "a": "Fetch the account as base64 and decode the 165/187-byte header plus extension TLV data with the @solana/spl-token extension helpers."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getaccountinfo-base64-zstd-vs-jsonparsed.html",
        "t": "base64+zstd vs jsonParsed",
        "d": "When to request parsed data and when raw encoding is safer."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Listing Token-2022 extensions from RPC",
        "d": "How to read extension bytes directly from account data."
      },
      {
        "h": "/qa/solana-mint-owner-spl-vs-token-2022.html",
        "t": "SPL Token vs Token-2022 owner",
        "d": "Telling the two token programs apart from the account owner."
      }
    ]
  },
  {
    "slug": "crypto-soldev-account-data-slice-large-account",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "How do I fetch only part of a large Solana account's data?",
    "shortQ": "Pass a dataSlice config with offset and length to getAccountInfo, for example dataSlice: { offset: 0, length: 64 }. The RPC returns just that byte range of the account data, which is ideal for reading a header or a single field from a huge account. dataSlice works with base64 and base64+zstd encodings, not with jsonParsed.",
    "title": "getAccountInfo dataSlice: Read Only Part of an Account | AutoCat",
    "desc": "Solana getAccountInfo accepts a dataSlice of offset and length so you can fetch a few bytes of a large account instead of hundreds of kilobytes, saving bandwidth and time.",
    "keywords": "solana getAccountInfo dataSlice, read part of account data, solana large account rpc, dataSlice offset length, getProgramAccounts dataSlice",
    "lede": "Some Solana accounts are enormous: order books, large lookup tables, program data accounts and on-chain metadata can be tens or hundreds of kilobytes. Pulling the whole thing just to read a header wastes bandwidth and can time out. The <code>dataSlice</code> option tells the RPC to return only <code>offset</code> to <code>offset + length</code> bytes of the account's data.",
    "short": [
      {
        "b": "Offset and length.",
        "t": "dataSlice: { offset: 0, length: 32 } returns the first 32 bytes of the account data."
      },
      {
        "b": "Use raw encodings.",
        "t": "dataSlice only applies to base64 and base64+zstd encodings, not jsonParsed."
      },
      {
        "b": "Ideal for headers.",
        "t": "Read the discriminator, version or a length field cheaply and fetch more only if needed."
      }
    ],
    "blocks": [
      {
        "h": "Calling getAccountInfo with a slice",
        "p": [
          "The response account data is truncated to the slice you asked for. If the requested offset is past the end of the account you get an empty slice, so check the account's length from a full read or from getAccountInfo without a slice when you need to know its size."
        ],
        "code": {
          "lines": [
            "const info = await connection.getAccountInfo(accountPubkey, {",
            "  encoding: \"base64\",",
            "  dataSlice: { offset: 0, length: 64 }",
            "});",
            "const buf = Buffer.from(info.data[0], \"base64\");",
            "console.log(buf.length); // 64 or fewer"
          ]
        }
      },
      {
        "h": "Where it really pays off",
        "p": [
          "For an Anchor account, the first 8 bytes are the discriminator and the rest is your struct; slicing the first 64 bytes tells you the type and first few fields without downloading the body. For a Solana program data account, the header at the start holds the authority and slot. For large tables you often only need one entry at a known offset."
        ],
        "table": {
          "head": [
            "Use case",
            "Slice to request"
          ],
          "rows": [
            [
              "Check Anchor account type",
              "offset 0, length 8"
            ],
            [
              "Read first fields of a struct",
              "offset 0, length 64 or 128"
            ],
            [
              "Program data header",
              "offset 0, length 45 or so"
            ],
            [
              "One field deep in a large array",
              "offset = start + index * size, length = field size"
            ]
          ]
        }
      },
      {
        "h": "Limits and alternatives",
        "p": [
          "The option works on getAccountInfo and getProgramAccounts (combined with filters). The RPC still has to read the account from its disk, so savings are mostly in network transfer and encoding size, not server CPU. For accounts that are updated constantly, a slice read is also less likely to hit response size limits. If you need JSON parsed structure, you must fetch the whole account without a slice and let the RPC parse it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does dataSlice work with jsonParsed encoding?",
        "a": "No. Slicing applies to raw byte encodings such as base64 and base64+zstd; parsed responses need the full account."
      },
      {
        "q": "What happens if offset is beyond the account length?",
        "a": "You receive an empty slice; check the account size first or request a full read when you need boundaries."
      },
      {
        "q": "Can I use dataSlice with getProgramAccounts?",
        "a": "Yes. getProgramAccounts accepts dataSlice in its config along with filters to limit how much data comes back."
      },
      {
        "q": "Does slicing reduce RPC credits?",
        "a": "The request is still one RPC call and providers typically charge by method, but the response is much smaller, which helps on metered bandwidth."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getprogramaccounts-dataslice-memcmp.html",
        "t": "getProgramAccounts filters and dataSlice",
        "d": "Combining filters with slicing for large account lists."
      },
      {
        "h": "/qa/solana-getaccountinfo-base64-zstd-vs-jsonparsed.html",
        "t": "Account encoding options",
        "d": "Which encodings support dataSlice."
      },
      {
        "h": "/qa/solana-mint-account-82-byte-layout.html",
        "t": "Offsets in a mint account",
        "d": "Reading specific fields by byte offset."
      }
    ]
  },
  {
    "slug": "crypto-soldev-program-signatures-getsignatures",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "How do I list recent transactions that touched a program address?",
    "shortQ": "Call getSignaturesForAddress with the program's ID as the address. Any transaction that invoked the program includes its program ID in the account keys, so the RPC returns recent signatures for it, newest first, with optional before, until and limit pagination. Program addresses usually have huge volume, so page carefully and add filters on the client.",
    "title": "getSignaturesForAddress for a Program Address | AutoCat",
    "desc": "getSignaturesForAddress works on a Solana program ID and returns transactions that invoked it, newest first. Use before/until pagination and prepare for high volume.",
    "keywords": "getSignaturesForAddress program address, solana list program transactions, program activity rpc, getSignaturesForAddress limit before until, solana program signatures",
    "lede": "<code>getSignaturesForAddress</code> answers a simple question: what transactions recently mentioned this address? Because every transaction that calls a program lists the program ID among its account keys, passing the program's address gives you the program's recent activity. It returns signatures with slot, block time, confirmation status and error markers, newest first.",
    "short": [
      {
        "b": "Pass the program ID as the address.",
        "t": "The program address appears in every transaction that invokes it, so signatures list its calls."
      },
      {
        "b": "Newest first with cursors.",
        "t": "Use before to page backwards and until to stop at a known signature."
      },
      {
        "b": "Volume can be enormous.",
        "t": "Popular programs have more transactions than an RPC will page through; you will only see recent history."
      }
    ],
    "blocks": [
      {
        "h": "Paging program signatures",
        "p": [
          "The method returns up to a limit (1,000 is the usual maximum) per call. To page back, pass the last signature from the previous page as <code>before</code>. To catch up from a known point, pass that signature as <code>until</code>. Each entry includes the signature, slot, blockTime, err and confirmationStatus."
        ],
        "code": {
          "lines": [
            "let before = undefined;",
            "for (let page = 0; page < 5; page++) {",
            "  const sigs = await connection.getSignaturesForAddress(programId, { limit: 1000, before });",
            "  if (!sigs.length) break;",
            "  for (const s of sigs) if (!s.err) console.log(s.signature, s.slot);",
            "  before = sigs[sigs.length - 1].signature;",
            "}"
          ]
        }
      },
      {
        "h": "What the results do and do not tell you",
        "p": [
          "The list includes failed transactions too, marked with an <code>err</code> field; filter them if you only want successful calls. It tells you nothing about which instruction ran or what accounts were passed: to know that, fetch each transaction with getTransaction and parse instructions. Popular DEX or token programs can have thousands of calls per second, so the RPC will only retain and return a recent slice."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "signature",
              "Transaction signature, usable with getTransaction"
            ],
            [
              "slot",
              "Slot the transaction landed in"
            ],
            [
              "blockTime",
              "Unix time from the block, may be null for old entries"
            ],
            [
              "err",
              "Null if success, otherwise the transaction error"
            ],
            [
              "confirmationStatus",
              "Processed, confirmed or finalized"
            ]
          ]
        }
      },
      {
        "h": "Scaling up program monitoring",
        "p": [
          "For an indexer, polling getSignaturesForAddress works for moderate activity, but busy programs need a different route: a transaction stream from a provider, a logsSubscribe websocket on the program ID, or an indexer service. Also consider the program's own event logs through getProgramAccounts only for state; the chain does not keep a queryable per-program transaction index beyond the RPC's recent signature history."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does getSignaturesForAddress work for a program ID?",
        "a": "Yes. Program IDs appear in transaction account keys whenever the program is invoked, so the method returns the program's recent transactions."
      },
      {
        "q": "How far back can I page?",
        "a": "Only as far as your RPC retains signature history for that address; standard nodes prune older signatures, so long backfills need an archive or indexer."
      },
      {
        "q": "Can I filter by instruction or signer?",
        "a": "Not in this method. Fetch the transactions and inspect instructions or account keys on the client to filter."
      },
      {
        "q": "Why are some entries marked with err?",
        "a": "The program was invoked by a transaction that failed; err contains the transaction error and the state changes were rolled back."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "Paging signatures with before and until",
        "d": "How the cursors avoid gaps and repeats."
      },
      {
        "h": "/qa/crypto-soldev-logssubscribe-mentions-wallet.html",
        "t": "logsSubscribe for live logs",
        "d": "Streaming program activity instead of polling signatures."
      },
      {
        "h": "/qa/crypto-soldev-gettransactioncount-block-count.html",
        "t": "Cumulative transaction count",
        "d": "Measuring overall network activity with a different RPC call."
      }
    ]
  },
  {
    "slug": "crypto-soldev-helius-enhanced-transactions-api",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · APIs",
    "question": "How do I get readable Solana transaction history from Helius?",
    "shortQ": "Call the Helius Enhanced Transactions API at /v0/addresses/{address}/transactions with your API key. It returns parsed transactions with a type such as SWAP or TRANSFER, a description, token and native transfers, account data and events, instead of raw instruction bytes. Page backwards with the before parameter using a signature from the previous response.",
    "title": "Helius Enhanced Transactions API Explained | AutoCat",
    "desc": "Helius Enhanced Transactions API parses Solana transaction history for an address into typed swaps, transfers and events. Use the address endpoint with a before cursor to page results.",
    "keywords": "helius enhanced transactions api, helius parsed transaction history, addresses transactions helius, solana human readable history api, helius api key",
    "lede": "Raw Solana transaction history is hard to read: instructions, program IDs and base64 account data. Helius's Enhanced Transactions API runs parsing on its side and returns each transaction as a typed event with a description, token transfers, native transfers and decoded events. It is a quick way to build wallet activity feeds or investigate an address without writing your own decoder for every program.",
    "short": [
      {
        "b": "One endpoint per address.",
        "t": "GET /v0/addresses/{address}/transactions with your api-key returns parsed transactions, newest first."
      },
      {
        "b": "Typed results.",
        "t": "Each item has a type like SWAP, TRANSFER or NFT_SALE, a description, tokenTransfers, nativeTransfers and events."
      },
      {
        "b": "Page with before.",
        "t": "Pass the signature of the last transaction as before to fetch older pages."
      }
    ],
    "blocks": [
      {
        "h": "Requesting parsed history",
        "p": [
          "Include your API key in the query string or header as your plan requires. The response is a JSON array of enhanced transactions. For a wallet address, entries include the transactions that touched it; for a program or pool, you get the same parsing applied to its calls. Use limit and before to control the page."
        ],
        "code": {
          "lines": [
            "const url = new URL(\"https://api.helius.xyz/v0/addresses/\" + address + \"/transactions\");",
            "url.searchParams.set(\"api-key\", HELIUS_KEY);",
            "url.searchParams.set(\"limit\", \"100\");",
            "if (before) url.searchParams.set(\"before\", before);",
            "const txs = await fetch(url).then(r => r.json());",
            "for (const tx of txs) console.log(tx.signature, tx.type, tx.description);"
          ]
        }
      },
      {
        "h": "What the parsed item contains",
        "p": [
          "Fields vary by transaction type, but the common ones are stable. Token transfers list mint, from and to token accounts, tokenAmount and the human-readable amounts. Native transfers list SOL movements. Events carry decoded Anchor events when Helius knows the program's IDL. The description is a one-line human summary and type names follow Helius's vocabularly such as SWAP, TRANSFER, TOKEN_MINT, NFT_SALE."
        ],
        "table": {
          "head": [
            "Field",
            "What it gives you"
          ],
          "rows": [
            [
              "signature, slot, timestamp",
              "Identity and time of the transaction"
            ],
            [
              "type",
              "Parsed category (SWAP, TRANSFER, NFT_SALE and so on)"
            ],
            [
              "description",
              "Short human-readable summary"
            ],
            [
              "tokenTransfers",
              "Mint, source, destination, raw and UI amounts"
            ],
            [
              "nativeTransfers",
              "SOL movements between accounts"
            ],
            [
              "events",
              "Decoded program events when available"
            ],
            [
              "feePayer, fee",
              "Who paid and how much the fee was"
            ]
          ]
        }
      },
      {
        "h": "Limits and when to parse yourself",
        "p": [
          "The enhanced API is rate-limited by plan and only parses programs it knows; unknown programs come back with generic data. It also covers a limited history window depending on the endpoint. For financial reconciliation, cross-check parsed transfers against the transaction's token balance changes from getParsedTransaction, because a program's internal logic can move tokens in ways the generic parser summarizes differently."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the Helius Enhanced Transactions API return?",
        "a": "Parsed transactions for an address with a type, description, token and native transfers, events and fee details, instead of raw instruction data."
      },
      {
        "q": "How do I get the next page of transactions?",
        "a": "Pass the signature of the last transaction you received as the before query parameter."
      },
      {
        "q": "Does it need an API key?",
        "a": "Yes, a Helius API key is required; it goes in the api-key query parameter or the documented header."
      },
      {
        "q": "Can it parse any Solana program?",
        "a": "It parses common programs and Anchor programs with known IDLs; unknown programs return generic parsed data with less detail."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-helius-das-getassetsbyowner-nfts.html",
        "t": "Helius DAS getAssetsByOwner",
        "d": "Listing a wallet's NFTs with the Helius DAS API."
      },
      {
        "h": "/qa/crypto-soldev-helius-webhook-setup-auth.html",
        "t": "Helius webhooks",
        "d": "Pushing parsed transactions to your server as they happen."
      },
      {
        "h": "/qa/crypto-soldev-getparsedtransaction-token-balances.html",
        "t": "Parsed token balances from the RPC",
        "d": "The native RPC alternative for decoding token movements."
      }
    ]
  },
  {
    "slug": "crypto-soldev-helius-webhook-setup-auth",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · APIs",
    "question": "How do I set up a Helius webhook for incoming transfers?",
    "shortQ": "Create a webhook with the Helius API: POST /v0/webhooks with your API key, the webhookURL, the transactionTypes to send, the accountAddresses to watch and webhookType enhanced or raw. Helius then POSTs matching transactions to your URL. Authenticate the sender with a secret path or header and verify payloads before acting on them.",
    "title": "Helius Webhook Setup: Addresses, Types, Auth | AutoCat",
    "desc": "Create a Helius webhook to receive parsed or raw Solana transactions for chosen addresses. Set transactionTypes, accountAddresses and webhookURL, then verify requests on your server.",
    "keywords": "helius webhook setup, helius create webhook, solana webhook incoming transfers, helius webhook auth, helius accountAddresses, webhookURL",
    "lede": "Polling for incoming transfers works but adds latency and RPC cost. A Helius webhook pushes each matching transaction to your server as soon as Helius sees it. You describe what to watch — addresses and transaction types — and give Helius an HTTPS URL to POST to. On the receiving side, you must verify that the request really comes from Helius and handle retries idempotently.",
    "short": [
      {
        "b": "Create with the webhooks endpoint.",
        "t": "POST /v0/webhooks with api-key in the query and a JSON body describing URL, addresses and types."
      },
      {
        "b": "Watch addresses and types.",
        "t": "accountAddresses lists the accounts to watch; transactionTypes filters categories such as TRANSFER or SWAP."
      },
      {
        "b": "Verify and deduplicate.",
        "t": "Use a secret URL or auth header to verify the sender and key processing by transaction signature."
      }
    ],
    "blocks": [
      {
        "h": "Creating the webhook",
        "p": [
          "The body has a <code>webhookURL</code> that receives POSTs, a <code>webhookType</code> of <code>enhanced</code> or <code>raw</code>, a list of <code>accountAddresses</code> and a list of <code>transactionTypes</code>. Enhanced sends parsed transactions, raw sends raw transaction data. You can list, update and delete webhooks with GET, PUT and DELETE on the same endpoint."
        ],
        "code": {
          "lines": [
            "const res = await fetch(\"https://api.helius.xyz/v0/webhooks?api-key=\" + HELIUS_KEY, {",
            "  method: \"POST\",",
            "  headers: { \"Content-Type\": \"application/json\" },",
            "  body: JSON.stringify({",
            "    webhookURL: \"https://your-server.example/helio/abc123secret\",",
            "    webhookType: \"enhanced\",",
            "    transactionTypes: [\"TRANSFER\"],",
            "    accountAddresses: [walletOrTokenAccount]",
            "  })",
            "});",
            "console.log(await res.json()); // contains webhookID"
          ]
        }
      },
      {
        "h": "Securing the endpoint",
        "p": [
          "Helius sends a normal HTTPS POST with a JSON array of transactions to your webhook URL. There is no signed payload by default, so include a long random secret in the URL path or configure an authorization header on the webhook and check it on your server. Do not trust the sender IP alone. Process each signature once using a database key to make retries idempotent."
        ],
        "table": {
          "head": [
            "Setting",
            "Purpose"
          ],
          "rows": [
            [
              "webhookURL",
              "Your HTTPS endpoint that receives the POSTs"
            ],
            [
              "webhookType",
              "enhanced for parsed transactions, raw for raw bytes"
            ],
            [
              "accountAddresses",
              "Accounts whose transactions trigger the notification"
            ],
            [
              "transactionTypes",
              "Filter such as TRANSFER, SWAP or ANY"
            ],
            [
              "authHeader / secret path",
              "Verify that the request came from Helius"
            ]
          ]
        }
      },
      {
        "h": "Testing and troubleshooting",
        "p": [
          "For a wallet's incoming SOL, watch the wallet address; for an incoming SPL token, watch the token account or the wallet and use tokenTransfers in the payload. If no requests arrive, confirm the webhook is enabled, your URL answers HTTPS with a 2xx quickly and the address matches what the transaction actually mentions. A slow endpoint can cause timeouts and retries, so acknowledge first and process asynchronously."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create a Helius webhook?",
        "a": "Send a POST request to /v0/webhooks with your API key and a JSON body containing webhookURL, webhookType, transactionTypes and accountAddresses."
      },
      {
        "q": "How should I verify a webhook request?",
        "a": "Put a random secret in the URL path or configure an auth header and check it in your handler, then deduplicate by transaction signature."
      },
      {
        "q": "Should I use enhanced or raw webhooks?",
        "a": "Enhanced sends parsed transactions with token and native transfers and is easier to read; raw sends raw transaction data if you need to decode everything yourself."
      },
      {
        "q": "Why is my webhook not firing?",
        "a": "Check that the address matches the account touched by the transaction, the transactionTypes filter includes it, the URL is reachable over HTTPS and returns quickly."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-helius-enhanced-transactions-api.html",
        "t": "Helius Enhanced Transactions API",
        "d": "The same parsed transaction format fetched by address instead of pushed."
      },
      {
        "h": "/qa/solana-helius-webhook-not-firing.html",
        "t": "Helius webhook not firing",
        "d": "Common causes when no webhook deliveries arrive."
      },
      {
        "h": "/qa/crypto-soldev-logssubscribe-mentions-wallet.html",
        "t": "logsSubscribe for a wallet",
        "d": "The native WebSocket alternative for live transaction feeds."
      }
    ]
  },
  {
    "slug": "crypto-soldev-helius-das-getassetsbygroup-collection",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · APIs",
    "question": "How do I list a Solana collection's NFTs with Helius DAS?",
    "shortQ": "Call the Helius DAS method getAssetsByGroup with groupKey \"collection\" and groupValue set to the collection address, such as a Metaplex collection mint or Core collection. The response lists the collection's assets with their metadata, owners and compression details, page by page using the page and limit parameters.",
    "title": "Helius DAS getAssetsByGroup for a Collection | AutoCat",
    "desc": "Use Helius DAS getAssetsByGroup with groupKey collection and the collection address to list a Solana collection's NFTs, including compressed NFTs, with pagination.",
    "keywords": "helius das getAssetsByGroup, solana collection assets rpc, list collection nfts das, groupKey collection groupValue, helius das pagination limit page",
    "lede": "The Digital Asset Standard (DAS) API indexes both standard and compressed NFTs. To list everything in a collection, call <code>getAssetsByGroup</code> with the group key <code>collection</code> and the collection's address as the value. Helius hosts DAS at its RPC URL with your API key, and the response includes each asset's ID, content metadata, ownership and grouping, which is enough to build a gallery or a holder tool.",
    "short": [
      {
        "b": "Group key collection.",
        "t": "Pass groupKey collection and groupValue equal to the collection's on-chain address."
      },
      {
        "b": "Returns metadata and ownership.",
        "t": "Each item has id, content, ownership, grouping and compression fields."
      },
      {
        "b": "Paginate with page and limit.",
        "t": "Increase page by one until fewer than limit items come back."
      }
    ],
    "blocks": [
      {
        "h": "Calling getAssetsByGroup",
        "p": [
          "Send the DAS request to the Helius RPC URL (https://mainnet.helius-rpc.com/?api-key=...). The params object takes groupKey, groupValue and pagination fields page, limit, and optionally sortBy and before/after cursors for some plans."
        ],
        "code": {
          "lines": [
            "const res = await fetch(\"https://mainnet.helius-rpc.com/?api-key=\" + HELIUS_KEY, {",
            "  method: \"POST\", headers: { \"Content-Type\": \"application/json\" },",
            "  body: JSON.stringify({",
            "    jsonrpc: \"2.0\", id: 1, method: \"getAssetsByGroup\",",
            "    params: { groupKey: \"collection\", groupValue: collectionAddress, page: 1, limit: 100 }",
            "  })",
            "});",
            "const { result } = await res.json();",
            "console.log(result.total, result.items.length, result.items[0].content.metadata.name);"
          ]
        }
      },
      {
        "h": "Reading the returned items",
        "p": [
          "Each item has an <code>id</code> (the asset's mint or address), <code>content</code> with metadata like name and image, <code>ownership</code> with the owner's address, <code>grouping</code> entries that tie it to the collection and <code>compression</code> fields for compressed NFTs. For compressed assets the tree and leaf information is included so you can later build proofs."
        ],
        "table": {
          "head": [
            "Field",
            "Use"
          ],
          "rows": [
            [
              "id",
              "Asset address (mint or Core asset address)"
            ],
            [
              "content.metadata",
              "Name, symbol, image and attributes"
            ],
            [
              "ownership.owner",
              "Current holder of the asset"
            ],
            [
              "grouping",
              "Collection and group membership"
            ],
            [
              "compression",
              "Tree, leaf index and data hash for cNFTs"
            ]
          ]
        }
      },
      {
        "h": "Differences by token standard",
        "p": [
          "DAS covers Token Metadata NFTs, Metaplex Core assets and compressed NFTs (Bubblegum). For a Token Metadata collection, groupValue is the collection mint set in the metadata; for Core, it is the collection address. If the collection has no verified collection field set on its items, getAssetsByGroup may return nothing or partial results, so check that the collection metadata actually links its members."
        ]
      }
    ],
    "faq": [
      {
        "q": "What groupKey should I use for a collection?",
        "a": "collection. Set groupValue to the collection mint for Token Metadata or the collection address for Metaplex Core."
      },
      {
        "q": "Does getAssetsByGroup include compressed NFTs?",
        "a": "Yes. DAS indexes compressed NFTs too, and their items include compression details such as tree and leaf index."
      },
      {
        "q": "How do I page through a large collection?",
        "a": "Increment page from 1 with a fixed limit until returned items are fewer than the limit."
      },
      {
        "q": "Why does it return zero items for a collection I see on a marketplace?",
        "a": "The items may not have the verified collection field set, or the groupValue address differs from the collection's real address."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-helius-das-getassetsbyowner-nfts.html",
        "t": "Helius DAS getAssetsByOwner",
        "d": "Listing one wallet's assets rather than a whole collection."
      },
      {
        "h": "/qa/solana-helius-das-api-asset-not-found.html",
        "t": "Helius DAS asset not found",
        "d": "Why an asset can be missing from DAS results."
      },
      {
        "h": "/qa/solana-token-metadata-json-metaplex-fetch.html",
        "t": "Fetching Metaplex metadata JSON",
        "d": "The on-chain metadata behind each listed asset."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solscan-inner-instructions-read",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Explorers",
    "question": "How do I read inner instructions for a transaction on Solscan?",
    "shortQ": "Open the transaction on Solscan and switch to the inner instructions or advanced view; Solscan groups calls made by programs into other programs under the top-level instruction, showing each CPI's program, accounts and logs. Use it to see which DEX or token program actually moved funds inside an aggregator swap.",
    "title": "Solscan Inner Instructions and CPI Calls | AutoCat",
    "desc": "Solscan shows nested CPI calls separately from top-level instructions. Learn where to find inner instructions, how to read program invocations and logs, and what they reveal about a swap.",
    "keywords": "solscan inner instructions, solscan cpi calls, solana transaction inner instruction view, solscan logs program invoke, solscan transaction details",
    "lede": "A Solana transaction can contain many instructions, and each instruction can call other programs through cross-program invocations. On Solscan, the default transaction summary shows the top-level instructions, while the inner instructions view expands the calls made inside them. When a Jupiter swap touches a Raydium pool, Orca and the token program, the inner view is where those nested calls appear.",
    "short": [
      {
        "b": "Look for the inner instructions tab.",
        "t": "Solscan shows top-level instructions first and lists nested CPI calls under an inner instructions or advanced view."
      },
      {
        "b": "Each CPI names its program.",
        "t": "The inner entries show the called program, the accounts it received and its logs."
      },
      {
        "b": "Use it to trace token movements.",
        "t": "The inner calls reveal which pools and token programs actually executed the swap."
      }
    ],
    "blocks": [
      {
        "h": "What the inner view shows",
        "p": [
          "Programs emit logs like Program invoke and Program success for each call, and Solscan groups those into a call tree. At the top level you see the program your transaction called, for example a router. Under it, inner instructions list each program the router invoked, such as the token program or a DEX pool, each with its own accounts and logs."
        ],
        "table": {
          "head": [
            "View",
            "Shows",
            "Useful for"
          ],
          "rows": [
            [
              "Top-level instructions",
              "Programs called directly by the transaction",
              "What the transaction's outer intent is"
            ],
            [
              "Inner instructions",
              "CPI calls made by those programs",
              "Which pools and token programs moved funds"
            ],
            [
              "Logs",
              "Print lines, invoke/success and errors",
              "Debugging why an instruction failed"
            ],
            [
              "Token balance changes",
              "Pre and post token balances per account",
              "Confirming amounts received and sent"
            ]
          ]
        }
      },
      {
        "h": "Following an aggregator swap",
        "p": [
          "A swap through Jupiter typically has a top-level instruction to the router program. Its inner instructions include compute budget and token transfers to the DEX pool, the pool's own swap instruction and token transfers back to your token account. If the transaction failed, the error appears on the top-level instruction with the nested failure captured in the logs of the inner call."
        ]
      },
      {
        "h": "Programmatic access",
        "p": [
          "If you want inner instructions in code, Solscan's UI is not the only option: getTransaction with jsonParsed returns <code>meta.innerInstructions</code> grouped by outer instruction index, and each entry lists the program and accounts. Debug logs are in <code>meta.logMessages</code>. Compare the explorer view with the RPC fields when you build your own inspection tool."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between instructions and inner instructions?",
        "a": "Top-level instructions are called directly by the transaction; inner instructions are the CPI calls those programs make into other programs."
      },
      {
        "q": "Why don't I see the DEX program in the top-level list?",
        "a": "The transaction called an aggregator that invoked the DEX through CPI, so the DEX appears only under inner instructions."
      },
      {
        "q": "Where are the logs for an inner call?",
        "a": "Solscan's logs view shows the invoke and success lines grouped by depth; the RPC equivalent is meta.logMessages."
      },
      {
        "q": "Can I see which instruction failed in a complex transaction?",
        "a": "Yes. The error is attached to the instruction index in the error object and the logs show the failing program at its depth."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-solscan-transaction-not-found.html",
        "t": "Transaction not found on Solscan",
        "d": "Why a new transaction may not appear on the explorer yet."
      },
      {
        "h": "/qa/solana-instruction-error-index.html",
        "t": "Reading the failing instruction index",
        "d": "How InstructionError points at the top-level instruction that failed."
      },
      {
        "h": "/qa/solana-simulate-transaction-passes-onchain-fails.html",
        "t": "Simulation passes but on-chain fails",
        "d": "Why simulation inner instructions can differ from execution."
      }
    ]
  },
  {
    "slug": "crypto-soldev-rpc-provider-das-websocket-compare",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Which Solana RPC providers support DAS and WebSockets?",
    "shortQ": "Most paid Solana RPC providers offer WebSockets and standard JSON-RPC, but the Digital Asset Standard (DAS) API for NFTs and compressed assets is mostly a Helius feature, with some others offering it as an add-on or beta. Check each provider's current docs for DAS, archive history, WebSocket limits and pricing before committing.",
    "title": "Choosing a Solana RPC Provider: DAS and WebSockets | AutoCat",
    "desc": "Compare Solana RPC providers by WebSocket support, DAS NFT indexing, archive history, rate limits and pricing. Helius leads on DAS; others offer it as an add-on.",
    "keywords": "solana rpc provider das api, helius quicknode triton alchemy, solana websocket provider, solana rpc comparison, digital asset standard provider",
    "lede": "A Solana app quickly outgrows the public endpoint. Providers sell JSON-RPC with API keys, higher rate limits, WebSockets, transaction history and sometimes rich add-ons. One add-on stands out: the Digital Asset Standard (DAS) API, which indexes NFTs and compressed assets and is not part of the core Solana RPC. Support for DAS, WebSockets and history varies, so match the provider to what your app actually calls.",
    "short": [
      {
        "b": "Core RPC and WebSockets are standard.",
        "t": "Most providers include JSON-RPC and pubsub WebSockets with plan-based rate limits."
      },
      {
        "b": "DAS is the differentiator.",
        "t": "Helius offers DAS as a core product; some other providers offer it as an add-on or limited beta."
      },
      {
        "b": "Check history and limits.",
        "t": "Archive depth, credit costs and WebSocket connection limits decide whether an app runs smoothly."
      }
    ],
    "blocks": [
      {
        "h": "What to compare",
        "p": [
          "List the methods you actually call: standard reads, sendTransaction, WebSocket subscriptions, getProgramAccounts scans, DAS asset queries, enhanced transaction history or webhooks. Each provider prices these differently by compute units or credits. Also check whether they keep archive data for your backfill window and whether WebSocket subscriptions are included or metered."
        ],
        "table": {
          "head": [
            "Feature",
            "Typical support"
          ],
          "rows": [
            [
              "Standard JSON-RPC and WebSockets",
              "Broad support across paid providers"
            ],
            [
              "DAS (getAsset, getAssetsByOwner, getAssetsByGroup)",
              "Core with Helius; add-on or limited elsewhere"
            ],
            [
              "Enhanced transaction history and webhooks",
              "Helius and a few indexer services"
            ],
            [
              "Archive / long transaction history",
              "Varies by provider and plan; ask before backfilling"
            ],
            [
              "Shared vs dedicated nodes",
              "Entry plans often shared; dedicated nodes are premium"
            ]
          ]
        }
      },
      {
        "h": "Questions to ask before choosing",
        "p": [
          "Read the current docs rather than older reviews: provider features and prices change often. Ask what the WebSocket connection limit is per account, whether DAS is included or an add-on, what the credit cost is per method and whether getProgramAccounts and archive reads are allowed on your plan."
        ],
        "ul": [
          "<b>DAS queries</b> are only available where the provider runs the index; check the exact methods and network support.",
          "<b>WebSocket limits</b> matter for wallets that keep subscriptions per open page.",
          "<b>Rate limits</b> should include burst behavior, not just monthly credits.",
          "<b>Vendor lock-in</b>: keep your RPC URL configurable so you can move providers."
        ]
      },
      {
        "h": "A practical setup",
        "p": [
          "Run production traffic on a paid provider endpoint with your own key, keep a second provider configured as fallback for when the first hits limits, and use the public endpoint only for demos. Put RPC URLs and keys in environment variables. For NFT-heavy products that need DAS, Helius is the default candidate; otherwise pick by price, WebSocket limits and archive depth."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which provider should I use for DAS?",
        "a": "Helius is the most common choice because DAS is part of its core RPC offering; a few other providers offer DAS as an add-on or on selected plans, so verify in their current docs."
      },
      {
        "q": "Do all providers support WebSockets?",
        "a": "Most paid Solana RPC providers support WebSocket subscriptions, but connection counts and message limits vary by plan."
      },
      {
        "q": "Can I use the free public RPC in production?",
        "a": "No. It is shared and rate-limited per IP without an SLA; use a keyed provider or your own node for production."
      },
      {
        "q": "How do I avoid being locked into one provider?",
        "a": "Keep the RPC URL in configuration, avoid provider-only fields in your core logic where possible, and keep a second provider ready as a fallback."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-public-rpc-rate-limit-403.html",
        "t": "Public RPC rate limits",
        "d": "Why the shared endpoint fails once traffic grows."
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "QuickNode add-on rate limits",
        "d": "How provider add-ons are metered separately."
      },
      {
        "h": "/qa/crypto-soldev-helius-das-getassetsbygroup-collection.html",
        "t": "Helius DAS getAssetsByGroup",
        "d": "An example of a DAS call you cannot make on every provider."
      }
    ]
  },
  {
    "slug": "crypto-soldev-different-commitment-per-method",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why do Solana RPC methods accept different commitment levels?",
    "shortQ": "Commitment tells a node which confirmation level to read state at: processed, confirmed or finalized. Each RPC method decides whether that parameter makes sense: reads usually accept it and default to one level, block and slot queries accept it to pick a bank, while methods like sendTransaction or getSignatureStatuses do not take a commitment because they operate on the transaction pipeline itself.",
    "title": "Solana Commitment Levels per RPC Method | AutoCat",
    "desc": "Every Solana RPC method documents its own commitment parameter and default. Some reads default to finalized, block queries accept commitment, and sendTransaction or status lookups ignore it.",
    "keywords": "solana commitment parameter rpc, default commitment solana, processed confirmed finalized rpc method, sendTransaction commitment, getSignatureStatuses commitment",
    "lede": "Commitment is how a Solana client says how settled the state it reads must be: <code>processed</code> is the fastest but least final, <code>confirmed</code> is voted by a supermajority, and <code>finalized</code> is rooted. Not every RPC method exposes the same options. Some default to one commitment, some require you to pass it in a config object, and some ignore it because the method does not read bank state.",
    "short": [
      {
        "b": "Each method has its own default.",
        "t": "Read methods usually default to finalized unless you pass confirmed or processed in the config."
      },
      {
        "b": "Some methods ignore commitment.",
        "t": "sendTransaction, getSignatureStatuses and a few others do not take a commitment parameter."
      },
      {
        "b": "Pass commitment per call.",
        "t": "In web3.js you can set a connection default or pass commitment in each method's config."
      }
    ],
    "blocks": [
      {
        "h": "Which methods take commitment",
        "p": [
          "Reads such as getAccountInfo, getBalance, getTokenAccountBalance, getSlot, getBlockHeight, getTokenAccountsByOwner and simulateTransaction accept commitment in their config. Block and slot queries accept it to choose which bank to read. Pipeline methods such as sendTransaction accept preflightCommitment instead, and getSignatureStatuses reports statuses across the pipeline without a commitment argument."
        ],
        "table": {
          "head": [
            "Method family",
            "Commitment behaviour"
          ],
          "rows": [
            [
              "Account and balance reads",
              "Accept commitment; default finalized unless configured"
            ],
            [
              "Slot, block and supply queries",
              "Accept commitment to select a bank"
            ],
            [
              "simulateTransaction",
              "Accepts commitment for the state it simulates against"
            ],
            [
              "sendTransaction",
              "Uses preflightCommitment for simulation; sending itself is not commitment-scoped"
            ],
            [
              "getSignatureStatuses",
              "No commitment parameter; returns the status each signature reached"
            ],
            [
              "WebSocket subscriptions",
              "Some take commitment, others are fixed to processed"
            ]
          ]
        }
      },
      {
        "h": "Setting commitment in client code",
        "p": [
          "In @solana/web3.js you can pass a default commitment when creating the Connection and override it per call. In @solana/kit each builder takes a commitment option. Be explicit for money-related reads: a swap confirmation should target confirmed or finalized, while a display refresh can use confirmed for lower latency."
        ],
        "code": {
          "lines": [
            "const conn = new Connection(url, \"confirmed\");",
            "const bal = await conn.getBalance(pubkey, { commitment: \"finalized\" });",
            "const sim = await conn.simulateTransaction(tx, { commitment: \"confirmed\" });",
            "// sendTransaction takes preflightCommitment, not commitment",
            "await conn.sendRawTransaction(raw, { preflightCommitment: \"confirmed\" });"
          ]
        }
      },
      {
        "h": "Why the difference matters",
        "p": [
          "Reading at processed can show a slot that later disappears in a fork; reading at finalized returns state that cannot be reorganized. Mixing levels between calls causes inconsistencies, such as a balance at processed and a token account at finalized that disagree. Use one commitment per workflow, typically confirmed for user-facing confirmations and finalized for accounting or deposits."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the default commitment for Solana RPC reads?",
        "a": "Most read methods default to finalized when no commitment is passed, though web3.js lets you set a Connection default such as confirmed."
      },
      {
        "q": "Does sendTransaction accept a commitment parameter?",
        "a": "No. It accepts preflightCommitment for the preflight simulation; the transaction's inclusion is determined by the cluster, not a commitment setting."
      },
      {
        "q": "Why does getSignatureStatuses have no commitment parameter?",
        "a": "It reports the status each signature has actually reached (processed, confirmed or finalized) rather than reading a specific commitment level."
      },
      {
        "q": "Which commitment should a deposit detector use?",
        "a": "Finalized for crediting funds that cannot be reorganized away, or confirmed with a clear risk policy if latency matters more."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "Processed, confirmed and finalized",
        "d": "What each commitment level means for state and finality."
      },
      {
        "h": "/qa/crypto-soldev-mincontextslot-stale-reads.html",
        "t": "minContextSlot for fresh reads",
        "d": "The companion option that sets a slot floor for reads."
      },
      {
        "h": "/qa/crypto-soldev-getblockcommitment-confirmation-counts.html",
        "t": "getBlockCommitment",
        "d": "A method whose commitment data changed with Alpenglow."
      }
    ]
  },
  {
    "slug": "crypto-soldev-gettokenaccountbalance-vs-account",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why is getTokenAccountBalance simpler than parsing account data?",
    "shortQ": "getTokenAccountBalance takes a token account address and returns the balance already decoded as amount, decimals, uiAmount and uiAmountString. It saves you from fetching the 165-byte account and converting raw units yourself, and it works for both SPL Token and Token-2022 accounts whose balance lives in the standard layout.",
    "title": "getTokenAccountBalance: uiAmount and Amount Fields | AutoCat",
    "desc": "Solana getTokenAccountBalance returns a token account's balance as raw amount, decimals, uiAmount and uiAmountString in one RPC call, without decoding account bytes yourself.",
    "keywords": "solana getTokenAccountBalance, uiAmountString, token account balance rpc, amount decimals uiAmount, spl token balance rpc call",
    "lede": "To read a token balance you could fetch the token account with getAccountInfo and decode the amount field at byte offset 64, then divide by ten to the mint's decimals. <code>getTokenAccountBalance</code> does that for you in one call: pass the token account address and receive the raw integer amount, the decimals, a floating uiAmount and a precise uiAmountString.",
    "short": [
      {
        "b": "One call, decoded fields.",
        "t": "It returns amount, decimals, uiAmount and uiAmountString for a token account."
      },
      {
        "b": "Pass the token account address.",
        "t": "Not the wallet address or the mint — the specific token account holding the balance."
      },
      {
        "b": "Prefer uiAmountString for money.",
        "t": "The float uiAmount can lose precision at large values; uiAmountString is exact text."
      }
    ],
    "blocks": [
      {
        "h": "Request and response",
        "p": [
          "The response wraps the value in a context slot, which tells you at which slot the balance was read. The value has <code>amount</code> as a raw integer string, <code>decimals</code>, <code>uiAmount</code> as a number and <code>uiAmountString</code> as a decimal string. Use commitment and minContextSlot in the optional config to control freshness."
        ],
        "code": {
          "lines": [
            "const bal = await connection.getTokenAccountBalance(tokenAccount, { commitment: \"confirmed\" });",
            "console.log(bal.value.amount);        // \"1234500\" raw units",
            "console.log(bal.value.decimals);      // 6",
            "console.log(bal.value.uiAmountString); // \"1.2345\"",
            "console.log(bal.context.slot);"
          ]
        }
      },
      {
        "h": "Where it is not enough",
        "p": [
          "The method returns only the balance fields, not the mint, owner, delegate or state. For those you need getAccountInfo with jsonParsed or getTokenAccountsByOwner. Token-2022 accounts with extra extensions still have the standard amount field at the usual offset, so the balance call works, but extension-specific data such as transfer fees withheld is not in this response. If the address is not a token account, the RPC returns an invalid params error."
        ],
        "table": {
          "head": [
            "Need",
            "Best call"
          ],
          "rows": [
            [
              "Just the balance of a known token account",
              "getTokenAccountBalance"
            ],
            [
              "Mint, owner, delegate, state",
              "getAccountInfo jsonParsed"
            ],
            [
              "All token accounts of a wallet",
              "getTokenAccountsByOwner"
            ],
            [
              "Balance at an old slot",
              "getAccountInfo at an archive RPC with slot-specific call"
            ],
            [
              "Token-2022 extension data",
              "getAccountInfo base64 or jsonParsed extensions"
            ]
          ]
        }
      },
      {
        "h": "Handling decimals and display",
        "p": [
          "Do not assume six decimals: USDC has six but many tokens have nine, zero or eighteen. Always read decimals from the response or the mint and format the raw amount with string arithmetic for exact values. In JavaScript, amounts above 2^53 lose precision as numbers, which is why the RPC returns amount and uiAmountString as strings; parse them as BigInt when doing math."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which address do I pass to getTokenAccountBalance?",
        "a": "The token account address that holds the balance, not the wallet address and not the mint address."
      },
      {
        "q": "Is uiAmountString more accurate than uiAmount?",
        "a": "Yes. uiAmount is a JSON number that can round large values, while uiAmountString is the precise decimal text."
      },
      {
        "q": "Does it work for Token-2022 accounts?",
        "a": "Yes. A standard Token-2022 token account keeps its amount at the same layout, so the balance call returns the amount and decimals normally."
      },
      {
        "q": "Does the balance include pending transactions?",
        "a": "It reflects the state at the commitment and slot in the response, so pending or processed-only changes depend on the commitment you request."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "The token account layout",
        "d": "Where the amount and decimals live if you decode the account yourself."
      },
      {
        "h": "/qa/solana-token-amount-decimals-uiamount.html",
        "t": "Raw token amounts and decimals",
        "d": "Why token balances come back as huge integers."
      },
      {
        "h": "/qa/crypto-soldev-token-accounts-by-delegate.html",
        "t": "Token accounts by delegate",
        "d": "The account-level RPC call for finding delegated token accounts."
      }
    ]
  },
  {
    "slug": "crypto-soldev-token-2022-extensions-jsonparsed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I read Token-2022 extensions from jsonParsed RPC data?",
    "shortQ": "Request the mint or token account with jsonParsed encoding and look at the extensions array in the parsed info. Each entry names an extension such as transferFeeConfig or interestBearingConfig and carries its state fields. If the RPC's parser does not support an extension, fall back to base64 and decode the extension bytes after the base account.",
    "title": "Token-2022 Extensions in jsonParsed RPC Output | AutoCat",
    "desc": "Token-2022 mint and account jsonParsed output includes an extensions array with each extension's name and state. Read transfer fee, interest and delegate settings directly from it.",
    "keywords": "token-2022 extensions jsonParsed, parsed mint extensions rpc, transferFeeConfig jsonParsed, token-2022 account extensions rpc, spl-token-2022 parsed info",
    "lede": "Token-2022 stores optional features as extensions appended after the standard mint or account layout. On RPC nodes that support them, jsonParsed returns an <code>extensions</code> array in the parsed mint or account info. Each element names the extension and gives its decoded state, so you can inspect transfer fees, interest rates, delegates and group pointers without writing a binary parser.",
    "short": [
      {
        "b": "Look at parsed info extensions.",
        "t": "The array lists each extension as { extension: name, state: {...} }."
      },
      {
        "b": "Mint and account both have it.",
        "t": "Mint extensions live on the mint; account extensions such as immutableOwner show on token accounts."
      },
      {
        "b": "Fallback is base64.",
        "t": "When the node cannot parse an extension, request raw data and decode with @solana/spl-token helpers."
      }
    ],
    "blocks": [
      {
        "h": "Reading the extensions array",
        "p": [
          "Fetch the mint with <code>getAccountInfo</code> and <code>jsonParsed</code>. If the node parsed Token-2022, <code>data.parsed.info.extensions</code> lists each extension. Names are camelCase in parsed JSON, such as <code>transferFeeConfig</code>, <code>interestBearingConfig</code>, <code>permanentDelegate</code>, <code>metadataPointer</code> or <code>defaultAccountState</code>."
        ],
        "code": {
          "lines": [
            "const acc = await connection.getParsedAccountInfo(mint);",
            "const info = acc.value.data.parsed.info;",
            "for (const e of info.extensions || []) {",
            "  console.log(e.extension, JSON.stringify(e.state).slice(0, 120));",
            "}",
            "// e.g. transferFeeConfig -> state.transferFeeConfigBps, maximumFee, authorities"
          ]
        }
      },
      {
        "h": "Common extensions and what to read",
        "p": [
          "The transfer fee extension carries the fee basis points, maximum fee and the authorities that can change them. Interest-bearing has the rate and last update timestamp. Default account state says whether new token accounts start frozen. Permanent delegate names an address that can move or burn any holder's tokens."
        ],
        "table": {
          "head": [
            "Extension",
            "Fields to check"
          ],
          "rows": [
            [
              "transferFeeConfig",
              "Fee in basis points, maximum fee, config and withdraw authorities"
            ],
            [
              "interestBearingConfig",
              "Interest rate, initialization timestamp, current rate authority"
            ],
            [
              "defaultAccountState",
              "Initial state (initialized or frozen)"
            ],
            [
              "permanentDelegate",
              "Delegate address with permanent authority"
            ],
            [
              "metadataPointer",
              "Authority and metadata account address"
            ],
            [
              "nonTransferable",
              "Marker; token cannot be transferred"
            ]
          ]
        }
      },
      {
        "h": "When parsed output is missing",
        "p": [
          "Several newer extensions may not be decoded by older RPC versions, in which case the parsed output is incomplete or the node returns raw base64. For decisions that matter, decode the TLV extension data yourself or with a library: after the 165/166-byte base layout, each extension is a 2-byte type, 2-byte length and payload. This is the same data the parser reads, so results should match."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does the extensions array appear in jsonParsed output?",
        "a": "In the parsed account info alongside fields like mintAuthority and supply for a mint, or owner and tokenAmount for a token account."
      },
      {
        "q": "What are the extension names in parsed JSON?",
        "a": "They use camelCase names such as transferFeeConfig, interestBearingConfig, permanentDelegate, metadataPointer and defaultAccountState."
      },
      {
        "q": "Why are some extensions missing from jsonParsed?",
        "a": "The node's parser may not support that extension yet; decode the raw extension bytes from base64 account data instead."
      },
      {
        "q": "Can I read extensions for a token account as well as a mint?",
        "a": "Yes. Account-level extensions such as immutableOwner, memoTransfer or transferFeeAmount appear on token accounts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Listing Token-2022 extensions from RPC",
        "d": "Reading extension data straight from raw account bytes."
      },
      {
        "h": "/qa/crypto-soldev-jsonparsed-token-2022-fail.html",
        "t": "Why jsonParsed fails on Token-2022",
        "d": "What to do when the node cannot decode an extension."
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Which extensions to inspect before swapping a Token-2022 memecoin."
      }
    ]
  },
  {
    "slug": "crypto-soldev-metaplex-core-asset-fetch-api",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Metaplex",
    "question": "How do I fetch a Metaplex Core asset's data with the SDK?",
    "shortQ": "Install the Metaplex Core library and Umi, configure an RPC endpoint and signer, then call fetchAsset(umi, assetAddress) from @metaplex-foundation/mpl-core. It returns the asset's name, URI, owner, update authority, collection membership and plugins. Use fetchAssetsByOwner or fetchAssetsByCollection for lists.",
    "title": "Metaplex Core: Fetch an Asset with Umi | AutoCat",
    "desc": "Fetch a Metaplex Core asset with Umi: fetchAsset returns name, uri, owner, update authority, plugins and collection. Use fetchAssetsByOwner or fetchAssetsByCollection for lists.",
    "keywords": "metaplex core fetchAsset, mpl-core umi fetch, fetchAssetsByOwner core, metaplex core asset data, umi rpc signer setup",
    "lede": "Metaplex Core stores an asset in a single account rather than a mint plus metadata pair. To read it, the <code>@metaplex-foundation/mpl-core</code> client paired with Umi fetches and deserializes the account into a typed object. A few lines configure Umi with an RPC endpoint and a signer, then <code>fetchAsset</code> returns the asset's metadata, ownership and plugins.",
    "short": [
      {
        "b": "Configure Umi once.",
        "t": "createUmi with the RPC URL, then install a signer plugin with generateSigner or keypairIdentity."
      },
      {
        "b": "fetchAsset returns typed data.",
        "t": "You get name, uri, owner, updateAuthority, collection and any plugins on the asset."
      },
      {
        "b": "Lists have their own helpers.",
        "t": "fetchAssetsByOwner and fetchAssetsByCollection page through DAS-backed queries."
      }
    ],
    "blocks": [
      {
        "h": "Setting up Umi and fetching",
        "p": [
          "Umi needs an RPC endpoint and a signer to make requests, even for reads. Use <code>generateSigner(umi)</code> if you only need a throwaway identity for reads, or <code>keypairIdentity</code> with your wallet for signed actions. Then pass the asset public key to fetchAsset."
        ],
        "code": {
          "lines": [
            "import { createUmi } from \"@metaplex-foundation/umi-bundle-defaults\";",
            "import { fetchAsset, mplCore } from \"@metaplex-foundation/mpl-core\";",
            "import { generateSigner } from \"@metaplex-foundation/umi\";",
            "const umi = createUmi(\"https://your-rpc.example\").use(mplCore()).use(keypairIdentity(keypair));",
            "const asset = await fetchAsset(umi, publicKey(assetAddress));",
            "console.log(asset.name, asset.uri, asset.owner, asset.plugins);"
          ]
        }
      },
      {
        "h": "What the asset object contains",
        "p": [
          "The returned asset includes its name and URI, the update authority, the current owner, collection membership if any and a plugins object for things like royalties, attributes, freeze delegates or permanent freeze delegates. The URI points to a JSON file off chain, usually on Arweave or IPFS, which holds the image and attributes; fetch that JSON separately to display the picture."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "publicKey",
              "The asset account address"
            ],
            [
              "name, uri",
              "On-chain name and metadata JSON URL"
            ],
            [
              "updateAuthority",
              "Who can update the on-chain asset"
            ],
            [
              "owner",
              "Current holder of the asset"
            ],
            [
              "collection",
              "Collection address and verification flag if member"
            ],
            [
              "plugins",
              "Royalties, attributes, delegates attached to the asset"
            ]
          ]
        }
      },
      {
        "h": "Reading off-chain metadata and lists",
        "p": [
          "Fetch the JSON at asset.uri to get image, description and attributes. For a wallet's assets use <code>fetchAssetsByOwner(umi, owner)</code>; for a collection use <code>fetchAssetsByCollection</code>. When a collection is large these helpers rely on an indexer, so they work best on an RPC with DAS support such as Helius."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which package do I import fetchAsset from?",
        "a": "From @metaplex-foundation/mpl-core, together with the mplCore plugin registered on a Umi instance."
      },
      {
        "q": "Do I need to be the owner or authority to fetch an asset?",
        "a": "No. Asset data is public; any configured signer can be used for the read and no signature is needed for the fetch itself."
      },
      {
        "q": "Where is the image stored?",
        "a": "The on-chain asset stores a URI; fetch the JSON at that URI to get the image link and attributes."
      },
      {
        "q": "How do I list all assets in a Core collection?",
        "a": "Use fetchAssetsByCollection(umi, collectionAddress), which returns the collection's member assets."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-metaplex-core-create-collection.html",
        "t": "Creating a Metaplex Core collection",
        "d": "How Core collections and their members are created."
      },
      {
        "h": "/qa/solana-metaplex-core-nft-freeze.html",
        "t": "Why a Core NFT is frozen",
        "d": "Reading freeze plugins and how Core differs from Token Metadata."
      },
      {
        "h": "/qa/solana-token-metadata-json-metaplex-fetch.html",
        "t": "Fetching Token Metadata JSON",
        "d": "The Token Metadata equivalent for older collections."
      }
    ]
  },
  {
    "slug": "crypto-soldev-gettransaction-meta-err-failed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Where do I see why a landed Solana transaction failed in getTransaction?",
    "shortQ": "A transaction that landed but failed still has a getTransaction result; its meta.err field holds the error object, such as an InstructionError with the instruction index and program error, and meta.logMessages holds the program logs. Check meta.err first, then the logs of the listed instruction to see what the program printed.",
    "title": "Solana getTransaction meta.err for Failed Transactions | AutoCat",
    "desc": "When a Solana transaction lands but fails, getTransaction returns meta.err with the instruction index and error plus logMessages. Here is how to read both to find the failure.",
    "keywords": "solana getTransaction meta.err, failed transaction logs, InstructionError custom error getTransaction, meta.logMessages, solana transaction error decode",
    "lede": "Failed transactions on Solana are still recorded in a block and paid for, so they can be fetched with getTransaction like any other. The difference is in the metadata: <code>meta.err</code> is non-null and describes where execution stopped, while <code>meta.logMessages</code> contains everything the programs printed, including the error text. Reading both is how you tell a slippage failure from a missing signature or a custom program error.",
    "short": [
      {
        "b": "meta.err is the summary.",
        "t": "An InstructionError names the top-level instruction index and the underlying error such as Custom: 1 or InsufficientFunds."
      },
      {
        "b": "meta.logMessages is the story.",
        "t": "Program logs show the invoke chain, the printed messages and the failure line."
      },
      {
        "b": "Failed means fee charged.",
        "t": "State changes are rolled back, but the fee payer still pays base and priority fees."
      }
    ],
    "blocks": [
      {
        "h": "Reading meta.err",
        "p": [
          "The err value is either an error string like AccountNotFound, or an InstructionError array <code>[instructionIndex, innerError]</code>. The instruction index refers to the top-level instruction in the message, counting from zero. The inner error can be a Custom code from a program, a runtime error like InsufficientFunds or InvalidAccountData, or a nested InstructionError for an inner CPI call."
        ],
        "code": {
          "lines": [
            "const tx = await connection.getTransaction(sig, { maxSupportedTransactionVersion: 0 });",
            "console.log(tx.meta.err);",
            "if (tx.meta.err) {",
            "  const lines = tx.meta.logMessages || [];",
            "  console.log(lines.slice(-15).join(\"\\n\"));",
            "}"
          ]
        }
      },
      {
        "h": "Common err shapes",
        "p": [
          "A Custom code points to the program's own error table: for SPL Token 0x1 is insufficient funds, 0x4 owner mismatch; for Anchor codes in the 6000s map into the IDL's error list. Runtime variants without a program code cover things like an account not existing, a signature problem or a compute budget exceeded."
        ],
        "table": {
          "head": [
            "meta.err",
            "Meaning",
            "Where to look next"
          ],
          "rows": [
            [
              "InstructionError: [3, { Custom: 1 }]",
              "Third instruction's program returned custom error 1",
              "Program error table or IDL"
            ],
            [
              "InstructionError: [0, { Custom: 6001 }]",
              "Anchor custom error 6001",
              "IDL errors or Anchor error name"
            ],
            [
              "AccountNotFound",
              "An account in the transaction does not exist",
              "Check the account keys and initialization"
            ],
            [
              "InsufficientFundsForFee",
              "Fee payer could not cover the fee",
              "Fee payer balance and fee settings"
            ]
          ]
        }
      },
      {
        "h": "Logs around the failure",
        "p": [
          "Log lines show the program invoke chain and the last printed message before the failure. If the failure happened inside an inner CPI call, the log depth increases before it. Match the instruction index from meta.err with the invoke order at depth 1 to identify the program. For Anchor programs the log often contains an AnchorError with the error name and account name, which is easier to read than the numeric code."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does getTransaction return failed transactions?",
        "a": "Yes. A transaction included in a block appears with its metadata and a non-null meta.err; only transactions that never landed are missing."
      },
      {
        "q": "What does InstructionError index mean?",
        "a": "It is the zero-based index of the top-level instruction in the transaction message that failed."
      },
      {
        "q": "Do failed transactions pay fees?",
        "a": "Yes. The fee payer is charged the base fee and any priority fee because the transaction was processed in a block; state changes are rolled back."
      },
      {
        "q": "Where do I find the program's error names?",
        "a": "In the program's error enum or Anchor IDL; 6000-range codes are custom program errors defined by the program, not runtime errors."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-instruction-error-index.html",
        "t": "Which instruction failed",
        "d": "How to read the index inside an InstructionError."
      },
      {
        "h": "/qa/solana-anchor-idl-account-not-found.html",
        "t": "Anchor IDL account not found",
        "d": "Decoding Anchor errors with the program IDL."
      },
      {
        "h": "/qa/solana-swap-simulation-failed-read-logs.html",
        "t": "Reading simulation failure logs",
        "d": "Decoding program logs from failed transactions."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getaccountinfo-before-create",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "How do I check whether a Solana account already exists?",
    "shortQ": "Call getAccountInfo with the address; the value is null when no account exists, otherwise it returns the account's owner, lamports and data. For many addresses at once use getMultipleAccounts. Do this before sending a createAccount instruction, because creating an existing account fails with account already in use.",
    "title": "Checking If a Solana Account Exists Before Creating | AutoCat",
    "desc": "Solana getAccountInfo returns null for a missing account. Check existence and owner before createAccount, initialize accounts or push transfers, and use getMultipleAccounts for batches.",
    "keywords": "solana account exists check, getAccountInfo null, account already in use, getMultipleAccounts null, check before createAccount",
    "lede": "On Solana an address exists only once it holds lamports and is rent-exempt; an address with no account is simply absent from state. Before creating an account, initializing a PDA or assuming a token account exists, query <code>getAccountInfo</code>. A null value means the address is free to create; a returned account tells you who owns it and how big it is.",
    "short": [
      {
        "b": "Null means it does not exist.",
        "t": "getAccountInfo returns value: null when no account is stored at the address."
      },
      {
        "b": "Check owner and size too.",
        "t": "An existing account may belong to another program or be too small for your layout."
      },
      {
        "b": "Batch checks with getMultipleAccounts.",
        "t": "Fetch up to 100 addresses in one call to avoid many round trips."
      }
    ],
    "blocks": [
      {
        "h": "Checking a single account",
        "p": [
          "Request getAccountInfo with the address. If <code>value</code> is null, nothing is stored at that address and a createAccount or init instruction can proceed. If it is not null, compare its owner with the program you expect: a system-owned account with zero data is a plain funded address, while a program-owned account may be already initialized."
        ],
        "code": {
          "lines": [
            "const info = await connection.getAccountInfo(pubkey);",
            "if (!info) console.log(\"does not exist: safe to create\");",
            "else console.log(\"exists\", info.owner.toBase58(), info.data.length, \"bytes\", info.lamports);"
          ]
        }
      },
      {
        "h": "Why checking matters",
        "p": [
          "Sending createAccount to an address that already has lamports or data fails with account already in use. Initializing a PDA twice fails or, with init_if_needed, silently skips initialization which can leave your state assumptions wrong. Sending SOL to a nonexistent address is valid and creates it, so transfers do not need an existence check unless you must avoid creating a new account."
        ],
        "table": {
          "head": [
            "What you see",
            "Interpretation",
            "Action"
          ],
          "rows": [
            [
              "value: null",
              "No account exists",
              "Safe to createAccount or initialize"
            ],
            [
              "owner: System, data length 0",
              "Funded system account",
              "Can receive SOL; may need initialize for program use"
            ],
            [
              "owner: your program, data non-empty",
              "Already initialized",
              "Skip init or call your update path"
            ],
            [
              "owner: another program",
              "Address is taken by another program",
              "Use a different address or PDA scheme"
            ]
          ]
        }
      },
      {
        "h": "Batch checks and race conditions",
        "p": [
          "For airdrops or batch creation, call getMultipleAccounts with up to 100 addresses per request and split the list. Remember that between your check and your transaction another party can create the account; the on-chain instruction is the real guard. Design your program's initialization to reject or handle existing accounts explicitly rather than relying only on client-side checks."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does getAccountInfo return for a nonexistent account?",
        "a": "A response whose value is null; the context slot is still present, but no owner or data is returned."
      },
      {
        "q": "Does sending SOL to a new address create an account?",
        "a": "Yes. Transferring lamports to an address that has no account creates a system-owned account there once the balance is rent-exempt."
      },
      {
        "q": "How do I check many addresses at once?",
        "a": "Use getMultipleAccounts with up to 100 addresses per call; entries align with the addresses and are null for missing accounts."
      },
      {
        "q": "Is a client existence check enough protection against double creation?",
        "a": "No. Another transaction could create the account between check and send, so the program instruction must reject or handle an existing account."
      }
    ],
    "links": [
      {
        "h": "/errors/account-already-in-use.html",
        "t": "Account already in use",
        "d": "The error when createAccount targets an existing account."
      },
      {
        "h": "/qa/solana-account-does-not-exist-new-wallet.html",
        "t": "Account does not exist for a new wallet",
        "d": "Why a fresh wallet shows no account on an explorer."
      },
      {
        "h": "/qa/solana-getmultipleaccounts-100-limit.html",
        "t": "getMultipleAccounts 100 limit",
        "d": "How many addresses one batch request can carry."
      }
    ]
  },
  {
    "slug": "crypto-soldev-slotsubscribe-no-commitment-finalized",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · WebSocket",
    "question": "How do I subscribe to only rooted or finalized slot updates?",
    "shortQ": "Use rootSubscribe instead of slotSubscribe. rootSubscribe emits a notification each time a new slot becomes rooted, meaning finalized by a supermajority, so it never reports slots that could still be skipped or reorganized. slotSubscribe always follows processed slots and has no commitment parameter.",
    "title": "Solana slotSubscribe Has No Commitment: Use rootSubscribe | AutoCat",
    "desc": "slotSubscribe sends processed slot notifications with no commitment option. For finalized slot updates use rootSubscribe, which fires when slots become rooted and cannot reorganize.",
    "keywords": "solana rootSubscribe finalized slots, slotSubscribe commitment, rooted slot websocket, solana slot subscription final, rootNotification",
    "lede": "Solana's <code>slotSubscribe</code> pushes a notification for every slot the node processes, around every 400 milliseconds. It intentionally has no commitment setting: you get the raw processed stream, including slots that later fail to produce a block. If what you need is confirmation that slots are final, the RPC has a separate subscription for that, <code>rootSubscribe</code>, which reports newly rooted slots.",
    "short": [
      {
        "b": "slotSubscribe is always processed.",
        "t": "It has no commitment parameter and reports each processed slot, final or not."
      },
      {
        "b": "rootSubscribe reports finality.",
        "t": "A rootNotification arrives when a slot is rooted and cannot be reorganized."
      },
      {
        "b": "Root lags behind the tip.",
        "t": "Expect rooted slots to trail the latest slot by seconds to tens of seconds."
      }
    ],
    "blocks": [
      {
        "h": "Subscribing to roots",
        "p": [
          "Send rootSubscribe over the websocket, optionally with the last root you processed as a cursor. The notification is a single rooted slot number. Track it as your finalized watermark: any data at a slot less than or equal to the root is final."
        ],
        "code": {
          "lines": [
            "ws.send(JSON.stringify({ jsonrpc: \"2.0\", id: 6, method: \"rootSubscribe\" }));",
            "// notification: { method: \"rootNotification\", params: { result: 325001234 } }",
            "// with a cursor so you do not miss or repeat roots:",
            "ws.send(JSON.stringify({ jsonrpc: \"2.0\", id: 7, method: \"rootSubscribe\", params: [lastRootSlot] }));"
          ]
        }
      },
      {
        "h": "Why slotSubscribe has no commitment",
        "p": [
          "A processed slot may be skipped or end up on a fork that loses. Filtering the slot stream by commitment would not make the slot notification itself final; the finality signal is a different event. That is why Solana exposes rootSubscribe, and why confirmation of a specific transaction uses signatureSubscribe with a commitment or getSignatureStatuses rather than slotSubscribe."
        ],
        "table": {
          "head": [
            "Need",
            "Subscription or call"
          ],
          "rows": [
            [
              "Live slot ticking and timing",
              "slotSubscribe (processed)"
            ],
            [
              "Finalized slot watermark",
              "rootSubscribe"
            ],
            [
              "Confirm a transaction at confirmed or finalized",
              "signatureSubscribe with commitment"
            ],
            [
              "Poll status of a signature",
              "getSignatureStatuses"
            ]
          ]
        }
      },
      {
        "h": "Using roots in an indexer",
        "p": [
          "An indexer can process transactions as they arrive but only commit its database writes up to the rooted slot. When a rootNotification arrives, flush any buffered data for slots at or below the root and record that watermark. On reconnect, subscribe with the saved watermark as the cursor and reconcile with getBlockHeight or a fresh root so no roots are missed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does slotSubscribe accept a commitment parameter?",
        "a": "No. It reports processed slots only and has no commitment setting; use rootSubscribe for finalized slots."
      },
      {
        "q": "What does rootNotification mean?",
        "a": "The slot number in the notification has been rooted, meaning a supermajority has finalized it and it cannot be reorganized away."
      },
      {
        "q": "How far behind is rooted from the current slot?",
        "a": "Typically several seconds to tens of seconds, because validators need to vote and accumulate a supermajority before a slot roots."
      },
      {
        "q": "Can rootSubscribe resume from a previous slot?",
        "a": "Yes. Pass the last root you processed as a parameter so the stream continues without missing or replaying earlier roots."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-slotsubscribe-vs-rootsubscribe.html",
        "t": "slotSubscribe vs rootSubscribe",
        "d": "The full comparison between processed and rooted slot streams."
      },
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "Commitment levels",
        "d": "What processed, confirmed and finalized mean for data."
      },
      {
        "h": "/qa/crypto-soldev-websocket-ping-keepalive-idle.html",
        "t": "Keeping the websocket alive",
        "d": "Ping intervals that prevent idle disconnects."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-transaction-decode-call",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "How do I decode a raw Solana transaction from a wallet?",
    "shortQ": "Deserialize the base64 or base58 bytes with Transaction.from for legacy transactions or VersionedTransaction.deserialize for versioned ones. Then read the message: account keys, compiled instructions with program IDs and account indices, the recent blockhash and signatures. Do not trust decoded contents blindly; anyone can craft bytes that look like a transaction.",
    "title": "Decoding a Raw Solana Transaction with Transaction.from | AutoCat",
    "desc": "Decode a Solana transaction's raw bytes: Transaction.from or VersionedTransaction.deserialize, then inspect account keys, instructions, blockhash and signatures safely.",
    "keywords": "solana decode raw transaction, Transaction.from base64, VersionedTransaction.deserialize, decode solana message instructions, base58 transaction decode",
    "lede": "Wallets, APIs and bots often hand you a transaction as a base64 or base58 string. To inspect what it does before signing, you decode those bytes into a transaction object. Legacy transactions decode with <code>Transaction.from</code> and version-0 transactions with <code>VersionedTransaction.deserialize</code>. From the object you can read every instruction, its program ID and accounts, plus the blockhash and existing signatures.",
    "short": [
      {
        "b": "Pick the decoder by type.",
        "t": "Transaction.from handles legacy bytes; VersionedTransaction.deserialize handles versioned bytes."
      },
      {
        "b": "Inspect instructions and keys.",
        "t": "Each compiled instruction lists a program ID index and account indexes into the message's account keys."
      },
      {
        "b": "Never sign blindly.",
        "t": "Decode and verify the destination, amount and program before approving any transaction from a website or API."
      }
    ],
    "blocks": [
      {
        "h": "Decoding base64 bytes",
        "p": [
          "A wallet's serialize() output is raw bytes; APIs usually encode them as base64. Convert the string to bytes, try deserializing as a VersionedTransaction first, and fall back to Transaction.from for legacy bytes or when the version byte is absent."
        ],
        "code": {
          "lines": [
            "import { Transaction, VersionedTransaction } from \"@solana/web3.js\";",
            "const bytes = Buffer.from(base64String, \"base64\");",
            "let tx;",
            "try { tx = VersionedTransaction.deserialize(bytes); }",
            "catch { tx = Transaction.from(bytes); }",
            "console.log(tx.signatures.length, tx.message ? \"versioned\" : \"legacy\");",
            "console.log(JSON.stringify(tx.instructions ?? tx.message.compiledInstructions, null, 2));"
          ]
        }
      },
      {
        "h": "Reading what a transaction will do",
        "p": [
          "For each instruction, map the program ID index to the account keys list to see which program runs, and map the account indexes to see which accounts it touches. Instruction data is raw bytes unless decoded with the program's IDL or a parser. For system transfers the first 4 bytes are the instruction type and the next 8 bytes are the lamport amount in little-endian."
        ],
        "table": {
          "head": [
            "What you see",
            "How to decode"
          ],
          "rows": [
            [
              "Program index",
              "Index into message account keys; System, Token, Token-2022 and so on"
            ],
            [
              "Account indexes",
              "Indexes into the same account keys list"
            ],
            [
              "Instruction data",
              "Program-specific bytes; decode with IDL or instruction parser"
            ],
            [
              "Recent blockhash",
              "32-byte hash; check it is still valid before signing"
            ],
            [
              "Signatures",
              "Existing signer signatures; verify required count"
            ]
          ]
        }
      },
      {
        "h": "Safety rules",
        "p": [
          "Decoding a transaction does not make it safe. Attackers build transactions that show a small transfer in a summary while a second instruction drains an account. Always list every instruction including inner calls after simulation, check the fee payer and signers, check the program IDs against the ones you expect and confirm the blockhash is fresh. If you cannot explain what an instruction does, do not sign."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I know if bytes are a legacy or versioned transaction?",
        "a": "Try VersionedTransaction.deserialize first; if it fails or the header indicates a legacy message, use Transaction.from instead."
      },
      {
        "q": "Can I decode a transaction without a node?",
        "a": "Yes. Deserialization is purely local; you only need an RPC to simulate it or to look up accounts and blockhashes."
      },
      {
        "q": "What are compiled instruction account indexes?",
        "a": "They point into the message's account keys list; resolve them to public keys by indexing that list."
      },
      {
        "q": "Is it safe to sign a transaction I decoded and understood?",
        "a": "Only if you checked every instruction, the programs involved, the destination and the amount; decoding alone does not guarantee it is safe."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-legacy-vs-versioned-transaction.html",
        "t": "Legacy vs versioned transactions",
        "d": "Which decoder matches which message format."
      },
      {
        "h": "/qa/solana-decode-swap-transaction-tokens-amounts.html",
        "t": "Decoding a swap transaction",
        "d": "Finding token and amount fields inside a DEX swap."
      },
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Reading transaction data from RPC",
        "d": "Fetching and decoding transaction data with getTransaction."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-block-height-expired-retry",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "What should my code do when the block height has expired?",
    "shortQ": "Once the cluster's block height passes the lastValidBlockHeight returned with your blockhash, the transaction can never land. First check getSignatureStatuses in case it landed late; if it is still unknown, fetch a new blockhash with getLatestBlockhash, rebuild the transaction with the same instructions, sign it and send again.",
    "title": "Solana Block Height Expired: Retry with a New Blockhash | AutoCat",
    "desc": "When block height passes lastValidBlockHeight a Solana transaction has expired. Check its status once, then rebuild with a new blockhash and re-sign rather than resending old bytes.",
    "keywords": "solana block height expired, lastValidBlockHeight exceeded, rebuild transaction new blockhash, TransactionExpiredBlockheightExceededError, solana expired transaction retry",
    "lede": "Every blockhash comes with an expiry height: the <code>lastValidBlockHeight</code> returned by <code>getLatestBlockhash</code>. Once the network's block height passes it, leaders will no longer accept transactions carrying that blockhash, and the signature will never appear on chain. Your code needs a clear branch for this case: confirm the transaction is really absent, then build a fresh one with a new blockhash.",
    "short": [
      {
        "b": "Expiry is final.",
        "t": "After lastValidBlockHeight the old blockhash is rejected everywhere; resending the same bytes cannot work."
      },
      {
        "b": "Check status before rebuilding.",
        "t": "The transaction may have landed just before expiry, so query getSignatureStatuses first."
      },
      {
        "b": "Rebuild with a new blockhash.",
        "t": "Use getLatestBlockhash, rebuild the same instructions, sign with a fresh signature and send."
      }
    ],
    "blocks": [
      {
        "h": "Detecting expiry in a confirmation loop",
        "p": [
          "Compare <code>getBlockHeight()</code> with the <code>lastValidBlockHeight</code> saved when you built the transaction. If block height has passed it and getSignatureStatuses still returns null, the transaction is expired. web3.js's confirmTransaction with both values throws TransactionExpiredBlockheightExceededError in this situation."
        ],
        "code": {
          "lines": [
            "const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash(\"confirmed\");",
            "// ... build, sign, send ...",
            "const height = await connection.getBlockHeight(\"confirmed\");",
            "if (height > lastValidBlockHeight) {",
            "  const st = await connection.getSignatureStatuses([sig], { searchTransactionHistory: true });",
            "  if (!st.value[0]) { /* expired: rebuild with fresh getLatestBlockhash */ }",
            "}"
          ]
        }
      },
      {
        "h": "The retry checklist",
        "p": [
          "Rebuilding with the same instructions produces a different transaction because the blockhash changed, so it gets a new signature. Before sending, re-simulate if the instructions depend on state and add a fresh compute budget and priority fee appropriate for current conditions. Keep the same idempotency key in any backend job so a delayed success from the old attempt is not double counted."
        ],
        "table": {
          "head": [
            "Step",
            "Call",
            "Reason"
          ],
          "rows": [
            [
              "1. Check status",
              "getSignatureStatuses with history",
              "Avoid double action if the old tx landed"
            ],
            [
              "2. Get blockhash",
              "getLatestBlockhash",
              "Fresh expiry window"
            ],
            [
              "3. Rebuild",
              "compileToV0Message or new Transaction",
              "Instructions unchanged, new blockhash"
            ],
            [
              "4. Re-sign and send",
              "sign + sendTransaction",
              "New signature for the new message"
            ]
          ]
        }
      },
      {
        "h": "Retry policy",
        "p": [
          "If the transaction keeps expiring, the problem is usually fee or priority fee, not blockhash handling. Increase the priority fee or compute limit, check the simulation logs for errors, and back off between attempts so you do not spam the RPC. For transactions that must not be duplicated across retries, verify on-chain state before sending or make the instruction safe to execute twice."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does block height expired mean?",
        "a": "The cluster block height passed the lastValidBlockHeight tied to the transaction's blockhash, so the network will never accept that transaction anymore."
      },
      {
        "q": "Can I just resend the same transaction bytes?",
        "a": "No. The old blockhash is rejected; you need a new blockhash, a rebuilt message and a new signature."
      },
      {
        "q": "How do I know the last valid block height?",
        "a": "It is returned alongside the blockhash by getLatestBlockhash and can be checked against getBlockHeight."
      },
      {
        "q": "What error does web3.js throw on expiry?",
        "a": "TransactionExpiredBlockheightExceededError when its confirmation loop sees the block height exceed lastValidBlockHeight without the signature landing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-isblockhashvalid-before-send.html",
        "t": "isBlockhashValid before sending",
        "d": "Checking a cached blockhash before you use it."
      },
      {
        "h": "/qa/solana-blockhash-not-found-150-blocks.html",
        "t": "Blockhash not found after 150 blocks",
        "d": "Why blockhashes expire and how retries work."
      },
      {
        "h": "/qa/crypto-soldev-solana-fee-too-low-retry-strategy.html",
        "t": "Retrying without double spending",
        "d": "How to resend safely and when to rebuild."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-fee-too-low-retry-strategy",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Fees",
    "question": "How do I retry a Solana transaction without double-spending?",
    "shortQ": "While the blockhash is still valid, resend the exact same signed transaction bytes: same signature means the cluster deduplicates any copy that arrives twice, so there is no double spend. Do not build a second transaction with different bytes that repeats the same action until the first has expired or you checked its status.",
    "title": "Solana Retry Logic Without Double Sending | AutoCat",
    "desc": "Resend the identical signed Solana transaction while its blockhash is valid; the same signature prevents double execution. Rebuild only after checking status and expiry.",
    "keywords": "solana retry transaction double spend, resend same signed transaction, solana transaction idempotency, AlreadyProcessed solana, retry duplicate signature",
    "lede": "When a Solana transaction is slow to confirm, the instinct is to rebuild it with a higher fee and send again. That is fine only if the first one cannot also land. The safe retry while a transaction is in flight is to resend the exact same signed bytes: the signature stays the same, and the cluster rejects any duplicate as already processed, so the action happens at most once. A new transaction with the same action should wait for expiry or a status check.",
    "short": [
      {
        "b": "Same bytes, same signature.",
        "t": "Resending identical signed bytes keeps the signature, so at most one copy executes."
      },
      {
        "b": "Changed bytes, new signature.",
        "t": "Rebuilding with a new blockhash or fee creates a second transaction that could also land."
      },
      {
        "b": "Wait for expiry before rebuilding.",
        "t": "Check status and block height; only rebuild if the first transaction cannot land anymore."
      }
    ],
    "blocks": [
      {
        "h": "How duplicate protection works",
        "p": [
          "A Solana transaction's signature is part of its identity. If two copies reach the cluster, the second is rejected as already processed or simply dropped, and the instruction runs once. Once a transaction expires it can never run, so it becomes safe to submit a rebuilt replacement. Until then, the only re-signing that is safe is for the same bytes when you want to adjust delivery, not content."
        ],
        "table": {
          "head": [
            "Action",
            "Same signature?",
            "Double-execution risk"
          ],
          "rows": [
            [
              "Resend identical signed bytes",
              "Yes",
              "None; duplicates are rejected"
            ],
            [
              "Rebuild with higher priority fee before expiry",
              "No",
              "Both can land; action may run twice"
            ],
            [
              "Rebuild after expiry confirmed",
              "No",
              "None; old tx can never land"
            ],
            [
              "Rebuild while old tx still valid",
              "No",
              "Risk unless instruction is idempotent"
            ]
          ]
        }
      },
      {
        "h": "A safe retry loop",
        "p": [
          "Send the signed bytes once, then resend the same bytes every few seconds while checking status. Stop when the signature confirms or fails, or when the block height passes lastValidBlockHeight. If you must raise the fee mid-flight, either wait for expiry or make the instruction idempotent, for example by checking a nonce or a state flag before acting."
        ],
        "code": {
          "lines": [
            "const raw = tx.serialize(); // identical bytes every time",
            "for (let i = 0; i < 5; i++) {",
            "  await connection.sendRawTransaction(raw, { maxRetries: 0, skipPreflight: true });",
            "  const st = await connection.getSignatureStatuses([sig]);",
            "  if (st.value[0]?.confirmationStatus === \"confirmed\") break;",
            "  if ((await connection.getBlockHeight()) > lastValidBlockHeight) break;",
            "  await new Promise(r => setTimeout(r, 2000));",
            "}"
          ]
        }
      },
      {
        "h": "Idempotency for business logic",
        "p": [
          "Some actions are safe to repeat: a SOL transfer that only you control, or an instruction that records a unique ID and rejects duplicates. If your program's instruction is not naturally idempotent, add a guard such as a state check or a unique nonce in account data. That protects you from any path that submits two transactions, including a bot restart or a user refreshing a page."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can resending the same Solana transaction double-spend?",
        "a": "No. All copies share the same signature, so the cluster executes the transaction at most once and rejects duplicates as already processed."
      },
      {
        "q": "When is it safe to rebuild with a higher fee?",
        "a": "After the original expires (block height past lastValidBlockHeight) or after confirming it will not land; before that, both transactions could execute."
      },
      {
        "q": "Is AlreadyProcessed an error I should worry about?",
        "a": "It usually means your transaction or an identical copy already landed; check the signature status instead of treating it as a failure."
      },
      {
        "q": "How do I make an action idempotent on chain?",
        "a": "Check a state flag, consume a one-time nonce or record a unique ID in account data so a second execution fails or is a no-op."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-resend-transaction-duplicate-risk.html",
        "t": "Is it safe to resend a stuck transaction?",
        "d": "Why identical signed bytes cannot double-spend."
      },
      {
        "h": "/errors/already-processed.html",
        "t": "Already processed",
        "d": "The error returned for a duplicate signature."
      },
      {
        "h": "/qa/crypto-soldev-solana-block-height-expired-retry.html",
        "t": "What to do when the block height expires",
        "d": "The safe moment to rebuild with a new blockhash."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-transaction-status-poll-pattern",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "What is the correct polling pattern after sendTransaction?",
    "shortQ": "Keep the returned signature, poll getSignatureStatuses every second or so, and inspect value[0]: stay in the loop while it is null, stop as a failure when err is non-null, and stop as success when confirmationStatus reaches your target. Also break when block height passes lastValidBlockHeight so an expired transaction does not loop forever.",
    "title": "Polling Solana Transactions: Status Then Confirmation | AutoCat",
    "desc": "Poll getSignatureStatuses after sendTransaction: handle null as pending, err as failure, confirmationStatus as success, and stop at lastValidBlockHeight expiry.",
    "keywords": "solana poll transaction status, getSignatureStatuses loop, sendTransaction confirmation pattern, solana confirmation timeout, confirmationStatus confirmed finalized",
    "lede": "After <code>sendTransaction</code> returns a signature, the transaction is not confirmed yet. The RPC's status call, <code>getSignatureStatuses</code>, tells you where it stands: null if not seen, a status with a confirmation level if it landed. A correct polling loop handles all three outcomes — success, failure and expiry — and uses exponential or capped intervals rather than hammering the RPC.",
    "short": [
      {
        "b": "Null means keep waiting.",
        "t": "The node has not seen the signature yet; wait and retry until a deadline."
      },
      {
        "b": "Err non-null means it failed.",
        "t": "The transaction landed but failed; fetch the transaction to read logs and error details."
      },
      {
        "b": "Match your target commitment.",
        "t": "Stop at confirmed for most user flows or finalized for accounting and deposits."
      }
    ],
    "blocks": [
      {
        "h": "The loop",
        "p": [
          "Store <code>signature</code>, <code>blockhash</code> and <code>lastValidBlockHeight</code> from the build step. Poll <code>getSignatureStatuses([signature])</code> and then check three conditions in order: expiry by block height, error in the status, or confirmation at your target level. On null, sleep briefly. If you reach the expiry height without a status, the transaction did not land."
        ],
        "code": {
          "lines": [
            "async function confirm(connection, sig, lastValidBlockHeight) {",
            "  for (;;) {",
            "    const res = await connection.getSignatureStatuses([sig]);",
            "    const s = res.value[0];",
            "    if (s?.err) throw new Error(\"failed: \" + JSON.stringify(s.err));",
            "    if (s && (s.confirmationStatus === \"confirmed\" || s.confirmationStatus === \"finalized\")) return s;",
            "    if ((await connection.getBlockHeight(\"confirmed\")) > lastValidBlockHeight) return null;",
            "    await new Promise(r => setTimeout(r, 1000));",
            "  }",
            "}"
          ]
        }
      },
      {
        "h": "Status fields to inspect",
        "p": [
          "A status object includes <code>slot</code>, <code>confirmations</code>, <code>err</code>, <code>confirmationStatus</code> and a low-level <code>status</code>. In some RPC responses confirmations may be null when the node lacks the count, so rely on confirmationStatus. If the call returns null for a transaction you are sure landed a while ago, add <code>searchTransactionHistory: true</code>."
        ],
        "table": {
          "head": [
            "value[0]",
            "Meaning",
            "Next step"
          ],
          "rows": [
            [
              "null",
              "Not seen by this node yet",
              "Continue polling until deadline"
            ],
            [
              "{ err: null, confirmationStatus: processed }",
              "Landed, not yet confirmed",
              "Keep polling for confirmed or finalized"
            ],
            [
              "{ err: null, confirmationStatus: confirmed }",
              "Confirmed by supermajority",
              "Success for normal flows"
            ],
            [
              "{ err: {...} }",
              "Landed and failed",
              "Fetch getTransaction for logs and error"
            ],
            [
              "null after expiry height",
              "Never landed",
              "Rebuild with fresh blockhash or report failure"
            ]
          ]
        }
      },
      {
        "h": "Polishing the poller",
        "p": [
          "Add jitter to the interval and back off on 429 responses. Keep a hard timeout even if the block height is not moving. When you want lower latency for a single transaction, signatureSubscribe pushes a notification on confirmation and can sit alongside the poller as a fast path. For batch sends, poll many signatures in one getSignatureStatuses call rather than one call per transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What commitment should I wait for after sendTransaction?",
        "a": "Confirmed is enough for most user-facing flows; wait for finalized for deposits, accounting or anything irreversible."
      },
      {
        "q": "Why does getSignatureStatuses keep returning null?",
        "a": "The node may not have received the transaction, or it landed late; keep polling until the block height passes lastValidBlockHeight."
      },
      {
        "q": "How often should I poll?",
        "a": "About once per second with jitter is typical; back off on rate limits and avoid sub-second hammering."
      },
      {
        "q": "What does err look like when the transaction failed?",
        "a": "It is an error object such as an InstructionError array with the instruction index and error; fetch the transaction for logs."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Confirmed but getTransaction is null",
        "d": "Why status lookups and transaction data can disagree."
      },
      {
        "h": "/qa/crypto-soldev-solana-block-height-expired-retry.html",
        "t": "Handling expired block height",
        "d": "What to do when the poller reaches expiry without a status."
      },
      {
        "h": "/qa/crypto-soldev-signaturesubscribe-never-fires.html",
        "t": "signatureSubscribe that never fires",
        "d": "Using the websocket fast path alongside polling."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-batch-parallel-transactions",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Transactions",
    "question": "How do I send many Solana transactions in parallel safely?",
    "shortQ": "Transactions that write the same account cannot run in parallel on Solana, and every transaction shares the fee payer as a writable account. For true parallelism use separate fee payer accounts or split accounts per worker; otherwise accept that transactions queue and use distinct blockhashes so each has a unique signature.",
    "title": "Parallel Solana Transactions: Nonce and Fee Conflicts | AutoCat",
    "desc": "Parallel Solana transactions conflict when they share writable accounts, especially the fee payer. Use separate payers or batch into one transaction, and avoid duplicate signatures.",
    "keywords": "solana parallel transactions, send many transactions at once, solana fee payer lock, account lock conflict, batch solana transactions, multiple fee payers",
    "lede": "Sending many transactions at once is common for airdrops, bots and batch operations. On Solana, transactions compete for account locks: if two transactions write the same account, they cannot execute simultaneously, and they may collide. Since the fee payer is always a writable account, transactions that share a payer serialize. Knowing this lets you structure batches to go fast without unnecessary failures.",
    "short": [
      {
        "b": "Shared writable accounts serialize.",
        "t": "The runtime locks accounts for a transaction; another transaction writing them waits or fails in that slot."
      },
      {
        "b": "The fee payer is always shared.",
        "t": "Every transaction using the same payer writes that account, so they never run in parallel with each other."
      },
      {
        "b": "Use separate payers or one batch.",
        "t": "Give workers their own fee payers or pack instructions into fewer transactions to reduce overhead."
      }
    ],
    "blocks": [
      {
        "h": "What conflicts look like",
        "p": [
          "If two transactions touch the same writable account and are submitted in the same slot, one may be included and the other may fail or be dropped with an account-in-use style error. Even without an error, throughput is limited by serial execution on the shared account. Duplicate signatures also come up if you reuse the same blockhash and instructions with the same payer, producing AlreadyProcessed."
        ],
        "table": {
          "head": [
            "Setup",
            "Parallelism",
            "Notes"
          ],
          "rows": [
            [
              "Same payer, different recipients",
              "Low: payer serializes them",
              "Works and common for airdrops, but sequential"
            ],
            [
              "Separate payers per worker",
              "High if accounts do not overlap",
              "Each worker needs SOL for fees"
            ],
            [
              "Many instructions in one transaction",
              "One unit of work",
              "Limited by 1232 bytes and 128 accounts"
            ],
            [
              "Same instructions, same blockhash and payer",
              "Duplicate signature",
              "Rejected as AlreadyProcessed"
            ]
          ]
        }
      },
      {
        "h": "Safe parallel pattern",
        "p": [
          "For parallel workers, generate a distinct fee payer keypair per worker, fund each with enough SOL for fees and rent, and make sure their writable account sets do not overlap. If you must share a payer, send sequentially or pipeline a few transactions and accept serialization. Each transaction should use a fresh blockhash so signatures are unique."
        ],
        "code": {
          "lines": [
            "// one payer per worker, each with its own blockhash",
            "const results = await Promise.all(workers.map(async (w) => {",
            "  const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();",
            "  const tx = buildTx(w.payer, w.instruction, blockhash);",
            "  tx.sign(w.payer);",
            "  const sig = await connection.sendRawTransaction(tx.serialize(), { maxRetries: 3 });",
            "  return { sig, lastValidBlockHeight };",
            "}));"
          ]
        }
      },
      {
        "h": "Batching instead of parallel sending",
        "p": [
          "Often the better answer is fewer transactions: combine instructions in one transaction up to the 1232-byte and 128-account limits, or have a program instruction process a list stored in an account. That reduces fees and RPC load and avoids conflict errors. When sending many transactions, remember the RPC also rate-limits sendTransaction, so pace submissions and back off on 429."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I send Solana transactions in parallel from the same wallet?",
        "a": "You can submit them, but they share the fee payer writable account so they execute sequentially and may conflict; for real parallelism use separate fee payers."
      },
      {
        "q": "Why do two identical transactions give AlreadyProcessed?",
        "a": "They have the same payer, instructions and blockhash, so they produce the same signature, and the cluster only processes a signature once."
      },
      {
        "q": "How many instructions fit in one transaction?",
        "a": "It depends on account count and instruction data; keep the serialized transaction under 1232 bytes and total accounts at or below 128."
      },
      {
        "q": "Does the runtime reject transactions with overlapping accounts?",
        "a": "It serializes or fails conflicting transactions in a slot depending on scheduling; overlapping writable accounts never execute in parallel."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-max-writable-accounts-lock.html",
        "t": "The 128 account lock limit",
        "d": "Why writable accounts are limited per transaction."
      },
      {
        "h": "/qa/crypto-soldev-transaction-size-check-1232.html",
        "t": "Measuring transaction size",
        "d": "How many instructions fit in one 1232-byte packet."
      },
      {
        "h": "/errors/already-processed.html",
        "t": "Already processed error",
        "d": "The duplicate signature rejection message."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-anchor-idl-typescript-client",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Anchor · Client",
    "question": "How do I generate an Anchor TypeScript client from an IDL?",
    "shortQ": "Run anchor build; it writes the IDL to target/idl/&lt;program&gt;.json and TypeScript types to target/types/&lt;program&gt;.ts. In your client import the IDL JSON and the Program class from @coral-xyz/anchor, wrap a connection and wallet in AnchorProvider, then construct new Program(idl, provider) and call program.methods.&lt;name&gt;().accounts({...}).rpc().",
    "title": "Anchor IDL to TypeScript Client: @coral-xyz/anchor | AutoCat",
    "desc": "Generate an Anchor TypeScript client from anchor build's IDL and types: create an AnchorProvider, pass the IDL to Program, and call typed methods and accounts from your frontend or script.",
    "keywords": "anchor typescript client idl, anchor build target/types, new Program idl provider, anchor methods accounts rpc, anchor client generation",
    "lede": "Anchor compiles your program into two client artifacts: a JSON IDL describing instructions, accounts and types, and a TypeScript file with matching type definitions. Using the <code>@coral-xyz/anchor</code> client you pass that IDL to the <code>Program</code> class together with a provider that holds a connection and a wallet. Instructions, account sets and return values are then typed.",
    "short": [
      {
        "b": "anchor build makes the artifacts.",
        "t": "The IDL lands in target/idl and TypeScript types in target/types."
      },
      {
        "b": "Wrap connection and wallet.",
        "t": "AnchorProvider(connection, wallet, opts) supplies signing and RPC to the Program."
      },
      {
        "b": "Call methods and accounts.",
        "t": "program.methods.name(args).accounts({...}).rpc() builds and sends the transaction."
      }
    ],
    "blocks": [
      {
        "h": "A minimal client",
        "p": [
          "Import the generated IDL JSON and types. Create a connection, wrap a wallet that implements signTransaction and publicKey, then construct the Program. In the browser the wallet usually comes from the wallet adapter; in a Node script use a keypair wallet."
        ],
        "code": {
          "lines": [
            "import { Connection, PublicKey } from \"@solana/web3.js\";",
            "import { AnchorProvider, Program, Idl, Wallet } from \"@coral-xyz/anchor\";",
            "import idl from \"./target/idl/my_program.json\";",
            "const provider = new AnchorProvider(connection, wallet, { commitment: \"confirmed\" });",
            "const program = new Program(idl as Idl, new PublicKey(\"YourProgramId...\"), provider);",
            "await program.methods.createVault(new anchor.BN(1000))",
            "  .accounts({ authority: wallet.publicKey, systemProgram: SystemProgram.programId })",
            "  .rpc();"
          ]
        }
      },
      {
        "h": "Accounts, fetch and events",
        "p": [
          "Accounts needed by an instruction can be passed explicitly, resolved by name with <code>.accountsPartial</code> or auto-derived from PDA seeds when the IDL defines them. To read state use <code>program.account.vault.fetch(address)</code> or <code>.all()</code>. Events subscribe through <code>program.addEventListener</code> with the name from the IDL."
        ],
        "table": {
          "head": [
            "Task",
            "Call pattern"
          ],
          "rows": [
            [
              "Send an instruction",
              "program.methods.ixName(args).accounts({...}).rpc()"
            ],
            [
              "Build a transaction without sending",
              ".instruction() or .transaction()"
            ],
            [
              "Fetch one account",
              "program.account.accountName.fetch(pubkey)"
            ],
            [
              "Fetch all accounts of a type",
              "program.account.accountName.all()"
            ],
            [
              "Listen for events",
              "program.addEventListener(\"eventName\", handler)"
            ]
          ]
        }
      },
      {
        "h": "Keeping types and IDL in sync",
        "p": [
          "Rebuild after changing your program so the IDL matches the deployed bytecode. Keep @coral-xyz/anchor on the same version as anchor-lang and the Anchor CLI, because older clients cannot parse a newer IDL format. If you use the generated target/types file, import it with the Program generic for autocomplete on methods and account names."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does anchor build put the IDL and TypeScript types?",
        "a": "The IDL goes to target/idl/&lt;program&gt;.json and the TypeScript types to target/types/&lt;program&gt;.ts."
      },
      {
        "q": "What does new Program need?",
        "a": "The IDL, the program ID and an AnchorProvider built with a connection and a wallet that can sign transactions."
      },
      {
        "q": "How do I call an instruction with typed arguments?",
        "a": "Use program.methods.instructionName(args).accounts({...}).rpc(), where the method and account names come from the IDL."
      },
      {
        "q": "Why does my client fail after rebuilding the program?",
        "a": "The IDL and the client package version may be out of sync; match @coral-xyz/anchor to the Anchor version and re-import the rebuilt IDL."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-idl-030-client-format.html",
        "t": "Anchor 0.30 IDL format",
        "d": "Version alignment between the IDL and client package."
      },
      {
        "h": "/qa/solana-wallet-adapter-react-connect-phantom.html",
        "t": "Wallet adapter for Phantom",
        "d": "Getting a browser wallet into the Anchor provider."
      },
      {
        "h": "/qa/crypto-soldev-solana-anchor-idl-fetch-onchain.html",
        "t": "Fetching an on-chain IDL",
        "d": "Downloading the IDL Anchor stores on chain."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-anchor-idl-fetch-onchain",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Anchor · Client",
    "question": "How do I fetch an Anchor program's IDL from the chain?",
    "shortQ": "If the program's IDL was published on chain, run anchor idl fetch with the program ID and an output path; it downloads the stored IDL JSON so clients can use it without the source repository. Programs built without an on-chain IDL account return an error, in which case use the target/idl file from the build.",
    "title": "Anchor idl fetch: Reading an On-Chain IDL | AutoCat",
    "desc": "anchor idl fetch downloads an Anchor program's on-chain IDL to a JSON file. Learn the command, when an IDL exists on chain, and what to do when the account is missing.",
    "keywords": "anchor idl fetch, anchor on-chain idl, anchor idl init upgrade, anchor idl account not found, fetch program idl solana",
    "lede": "Anchor can store a program's IDL in an account on Solana, usually as part of <code>anchor deploy</code> or through <code>anchor idl init</code> and <code>anchor idl upgrade</code>. Anyone can then download it with <code>anchor idl fetch</code>. This lets an explorer or front end build instructions for a deployed program without having its repository, provided the IDL is up to date with the deployed bytecode.",
    "short": [
      {
        "b": "Use anchor idl fetch.",
        "t": "Pass the program ID and an output file; the CLI writes the decoded IDL JSON."
      },
      {
        "b": "IDL must be stored on chain.",
        "t": "Programs deployed without publishing an IDL account have nothing to fetch."
      },
      {
        "b": "Keep it updated.",
        "t": "anchor idl upgrade updates the on-chain IDL after program changes; otherwise it goes stale."
      }
    ],
    "blocks": [
      {
        "h": "Fetching the IDL",
        "p": [
          "Configure the CLI for the right cluster and pass the program ID. The command writes the IDL JSON to the output path you choose (or prints it). The fetched file can then be imported into @coral-xyz/anchor clients just like a build output."
        ],
        "code": {
          "lines": [
            "anchor idl fetch <PROGRAM_ID> -o my_program.json",
            "# or print to stdout",
            "anchor idl fetch <PROGRAM_ID>",
            "# updating the on-chain IDL after changing the program",
            "anchor idl upgrade <PROGRAM_ID> --filepath target/idl/my_program.json"
          ]
        }
      },
      {
        "h": "When the fetch fails",
        "p": [
          "An IDL account not found error usually means the program was deployed without an on-chain IDL, or it was deployed with an Anchor version that stores the IDL differently. In that case, ask the project for the target/idl JSON from its build or use an explorer that indexes IDLs. Note that Anchor 0.30 changed the IDL format and how IDLs are stored, so CLI version and program version need to match."
        ],
        "table": {
          "head": [
            "Situation",
            "What to do"
          ],
          "rows": [
            [
              "IDL account missing",
              "Use the project's built IDL JSON or ask the team"
            ],
            [
              "IDL out of date",
              "Compare instruction discriminators with a recent transaction; ask for an upgrade"
            ],
            [
              "CLI cannot parse the IDL",
              "Match anchor CLI and Anchor program versions"
            ],
            [
              "Program is not an Anchor program",
              "There is no Anchor IDL; use the program's own docs or SDK"
            ]
          ]
        }
      },
      {
        "h": "Using the fetched IDL in a client",
        "p": [
          "Save the JSON, then import it like any IDL produced by anchor build. Pass the program ID explicitly to <code>new Program(idl, programId, provider)</code> because the stored IDL may not carry the deployed address. If the IDL's instructions and the program's account layouts disagree, transactions will fail with account deserialization errors, which is a sign the on-chain IDL is stale."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does anchor idl fetch do?",
        "a": "It downloads the IDL JSON stored on chain for an Anchor program and saves or prints it for clients to use."
      },
      {
        "q": "Why does anchor idl fetch say the account does not exist?",
        "a": "The program was deployed without publishing its IDL on chain, or the IDL account was closed or never initialized for that program ID."
      },
      {
        "q": "How do I update an on-chain IDL?",
        "a": "Use anchor idl upgrade with the new IDL file; the program's upgrade authority or IDL authority signs the update."
      },
      {
        "q": "Is an on-chain IDL always current?",
        "a": "No. It reflects what the team last published; compare with the deployed program or recent transactions if instructions fail unexpectedly."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-idl-account-not-found.html",
        "t": "Anchor IDL account not found",
        "d": "Why fetching or loading an IDL account fails."
      },
      {
        "h": "/qa/crypto-soldev-solana-anchor-idl-typescript-client.html",
        "t": "Building a TypeScript client from an IDL",
        "d": "Using the fetched JSON with @coral-xyz/anchor."
      },
      {
        "h": "/qa/crypto-soldev-anchor-idl-030-client-format.html",
        "t": "Anchor 0.30 IDL format",
        "d": "Format differences between Anchor versions."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-node-docker-version-sync",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Nodes",
    "question": "Which Agave validator version matches the mainnet feature set?",
    "shortQ": "Run the latest Agave release that the cluster recommends, normally the current stable release installed via agave-install or the documented release channel. Compare solana --version and solana feature status against the cluster; once a feature activates at an epoch boundary, older validator binaries may no longer vote or produce blocks correctly.",
    "title": "Agave Validator Version and Feature Set Sync | AutoCat",
    "desc": "Keep an Agave Solana validator on the release the cluster recommends: check solana --version, solana feature status and epoch activation to avoid missing features at epoch boundaries.",
    "keywords": "agave validator version mainnet, solana feature status, agave-install update, solana validator upgrade epoch, feature activation validator version",
    "lede": "Solana ships changes as features that activate at epoch boundaries instead of one big hard fork. A validator needs a binary that recognises and implements those features before they activate. The Agave client (the validator formerly called solana-validator) tracks mainnet with tagged releases, and operators monitor the feature set so they upgrade ahead of activation.",
    "short": [
      {
        "b": "Use the latest stable Agave release.",
        "t": "Install and update with agave-install; mainnet validators generally run the current release channel."
      },
      {
        "b": "Features activate at epoch boundaries.",
        "t": "New behaviour turns on when a feature's activation epoch arrives, so your binary must support it beforehand."
      },
      {
        "b": "Check with solana feature status.",
        "t": "It lists pending and active features for the cluster your CLI is configured against."
      }
    ],
    "blocks": [
      {
        "h": "Checking your version and the cluster features",
        "p": [
          "Run the version command and compare it with the release notes. Then query feature status for pending activations: each feature has an activation slot or epoch. If your validator version is older than the one implementing a pending feature, schedule the upgrade before that epoch."
        ],
        "code": {
          "lines": [
            "agave-validator --version",
            "solana --version",
            "solana feature status --url mainnet-beta | grep pending",
            "agave-install update     # install the latest recommended release"
          ]
        }
      },
      {
        "h": "What happens if a validator is behind",
        "p": [
          "A validator that cannot handle an activated feature may fail to vote or produce valid blocks and drop into the delinquent list, losing rewards for delegators and itself. Upgrades are usually backward compatible until activation, which is why operators upgrade during the normal release window rather than waiting for the epoch."
        ],
        "table": {
          "head": [
            "Check",
            "Command or source",
            "What it tells you"
          ],
          "rows": [
            [
              "Binary version",
              "agave-validator --version",
              "Which release you run"
            ],
            [
              "Cluster version",
              "solana --version",
              "CLI version, not the validator binary"
            ],
            [
              "Pending features",
              "solana feature status",
              "Features about to activate and their epochs"
            ],
            [
              "Release notes",
              "Agave release channel",
              "Recommended version for mainnet"
            ]
          ]
        }
      },
      {
        "h": "Upgrade routine",
        "p": [
          "Keep two validator identities or a maintenance window: upgrade the standby, let it catch up and start voting, then switch over. Restart in a low-activity period and monitor vote credits and block production after the restart. Test the new version on testnet or a local cluster first when a feature is large, because the mainnet feature set is ahead of older test setups."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I know which Agave version mainnet expects?",
        "a": "Follow the Agave release channel and the cluster's pending feature list; operators upgrade to the recommended stable release before features activate."
      },
      {
        "q": "What happens if my validator misses a feature activation?",
        "a": "It may stop voting or producing valid blocks for the new rules and become delinquent until upgraded."
      },
      {
        "q": "Is Agave the same as solana-validator?",
        "a": "Yes. Agave is the new name for the Solana Labs validator client; its binary and install tooling were renamed accordingly."
      },
      {
        "q": "Do features activate by slot or epoch?",
        "a": "Feature activations are scheduled at epoch boundaries so all validators can prepare during a well-defined upgrade window."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-gethealth-getversion-node-check.html",
        "t": "getHealth and getVersion",
        "d": "How an RPC node reports its client version and health."
      },
      {
        "h": "/qa/crypto-soldev-getvoteaccounts-delinquent-current.html",
        "t": "Delinquent validators",
        "d": "How an outdated or crashed validator shows up after a missed upgrade."
      },
      {
        "h": "/qa/crypto-soldev-anchor-version-solana-cli-mismatch.html",
        "t": "Agave vs Firedancer",
        "d": "The other Solana validator clients and their roles."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-fee-payer-rent-exempt",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Fees",
    "question": "Why must a fresh fee payer hold rent-exempt lamports?",
    "shortQ": "Solana accounts must hold a rent-exempt minimum balance to stay alive, and an account drained to almost zero can be purged at an epoch boundary. A fee payer that starts with only enough for one fee might vanish after paying it, so fund new fee payer wallets with the rent-exempt minimum plus fee headroom.",
    "title": "Solana Fee Payer: Rent-Exempt SOL Needed | AutoCat",
    "desc": "A Solana fee payer must stay rent-exempt: accounts below the minimum balance can be purged, and fees are debited from the payer. Fund new payers with the rent-exempt minimum plus fee headroom.",
    "keywords": "solana fee payer rent exempt, deploy wallet rent, minimum balance fee payer, solana account purged zero lamports, fee payer insufficient funds",
    "lede": "Every Solana transaction charges its fee to the fee payer's lamports. Separately, every account on Solana must hold a rent-exempt minimum balance; accounts that fall short can be treated as rent-paying or purged at an epoch boundary. A new wallet created only to pay fees can therefore pay its first transaction and drop below the minimum, leaving it unstable or empty. Fund it with a buffer.",
    "short": [
      {
        "b": "Keep the rent-exempt minimum.",
        "t": "The account needs enough lamports for its size to be rent-exempt; zero-data system accounts have a small fixed minimum."
      },
      {
        "b": "Fees come out of the payer.",
        "t": "Base and priority fees are debited from the fee payer on every transaction, including failed ones."
      },
      {
        "b": "Fund with headroom.",
        "t": "Give a new fee payer the rent-exempt minimum plus several transactions' worth of fees."
      }
    ],
    "blocks": [
      {
        "h": "Why a fee payer can disappear",
        "p": [
          "A wallet account with zero data still needs the rent-exempt minimum for a zero-byte account to exist properly. If a transaction drains it to below that level, the runtime no longer treats it as rent-exempt; at an epoch boundary or when it reaches zero lamports it may be purged. The next transaction then fails with insufficient funds for fee or a missing account error."
        ],
        "table": {
          "head": [
            "State",
            "Result"
          ],
          "rows": [
            [
              "Fee payer below rent-exempt minimum",
              "At risk of being purged at the epoch boundary"
            ],
            [
              "Fee payer at zero lamports",
              "Account no longer exists; transactions fail"
            ],
            [
              "Fee payer just enough for one fee",
              "Works once, then vulnerable"
            ],
            [
              "Fee payer with minimum plus buffer",
              "Stable for many transactions"
            ]
          ]
        }
      },
      {
        "h": "How much to fund",
        "p": [
          "Check the rent-exempt minimum for a zero-byte system account from the RPC with getMinimumBalanceForRentExemption(0) (existing accounts can also be read with getBalance). Add enough for the expected number of transactions at current fees, plus extra if the payer also funds accounts or pays rent for created accounts. Top up before a batch run rather than during it."
        ],
        "code": {
          "lines": [
            "const minBal = await connection.getMinimumBalanceForRentExemption(0);",
            "const feePerTx = 5000n + priorityFeeLamports;   // estimate from getFeeForMessage",
            "const fund = minBal + feePerTx * BigInt(100) + 1_000_000n;",
            "console.log(\"fund new payer with\", fund, \"lamports\");"
          ]
        }
      },
      {
        "h": "Fee payer design for bots",
        "p": [
          "Use a dedicated fee payer wallet per bot or per worker, keep its keypair secure because it pays fees but holds little value, and monitor its balance. A compromised fee payer can grief your transactions by spending its SOL but cannot steal other accounts. For sponsored user transactions, the sponsor account similarly needs headroom because every user transaction debits it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a fee payer need to be rent-exempt?",
        "a": "It should be. An account below the rent-exempt minimum can be purged and is at risk of disappearing, so keep the minimum plus fee headroom in it."
      },
      {
        "q": "What is the rent-exempt minimum for a zero-data account?",
        "a": "Query getMinimumBalanceForRentExemption(0); it is a small fixed amount in lamports that changes only with rent parameters."
      },
      {
        "q": "What happens when a transaction fee drains the account?",
        "a": "Fees are deducted from the payer even on failed transactions; if the balance falls to zero the account is removed and later sends fail."
      },
      {
        "q": "Can someone steal funds by knowing my fee payer?",
        "a": "No. Only the keypair can sign for it; keeping little value in the payer limits loss if the key is exposed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-cannot-send-full-sol-balance-rent-exempt.html",
        "t": "Why you cannot send the whole SOL balance",
        "d": "The rent-exempt reserve that must stay in an account."
      },
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "What the RPC or runtime reports when the payer cannot cover the fee."
      },
      {
        "h": "/qa/crypto-soldev-fee-payer-first-signer.html",
        "t": "Who pays the fee",
        "d": "Why the fee payer is the first signer and account key."
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-system-program-err-custom",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "What do SystemProgram custom errors 0 to 8 mean?",
    "shortQ": "System Program custom errors map to its SystemError enum: 0 AccountAlreadyInUse, 1 ResultWithNegativeLamports, 2 InvalidProgramId, 3 InvalidAccountDataLength, 4 MaxSeedLengthExceeded, 5 AddressWithSeed, 6 NonceNoRecentBlockhashes, 7 NonceBlockhashNotExpired and 8 NonceUnexpectedBlockhashValue.",
    "title": "SystemProgram Custom Errors 0-8 on Solana | AutoCat",
    "desc": "Solana System Program custom errors 0 to 8: account already in use, negative lamports, invalid program ID, data length, seed length, address with seed and durable nonce errors.",
    "keywords": "solana system program custom error, custom program error 0x0, AccountAlreadyInUse, ResultWithNegativeLamports, InvalidAccountDataLength, MaxSeedLengthExceeded, nonce blockhash not expired",
    "lede": "When a System Program instruction fails for a reason defined by the program itself, Solana reports it as an InstructionError with a Custom code. The System Program's codes 0 through 8 cover account creation, lamport math, seeds and durable nonce rules. Seeing <code>Custom: 0</code> on a create instruction, for example, means the account address is already in use.",
    "short": [
      {
        "b": "0 to 5 cover account and seed rules.",
        "t": "AccountAlreadyInUse, negative lamports result, invalid program ID, invalid data length, max seed length and AddressWithSeed."
      },
      {
        "b": "6 to 8 cover durable nonces.",
        "t": "No recent blockhashes, blockhash not expired and unexpected blockhash value."
      },
      {
        "b": "They appear as Custom codes.",
        "t": "Look for InstructionError: [index, { Custom: N }] in the transaction error."
      }
    ],
    "blocks": [
      {
        "h": "The full table",
        "p": [
          "Each code corresponds to a variant of the System Program's error enum. The numbers are what appear in a Custom error, while the names are what the Rust program and most IDL decoders show."
        ],
        "table": {
          "head": [
            "Code",
            "Name",
            "Meaning"
          ],
          "rows": [
            [
              "0",
              "AccountAlreadyInUse",
              "A create instruction targeted an account that already exists"
            ],
            [
              "1",
              "ResultWithNegativeLamports",
              "A transfer or debit would make a lamport balance negative"
            ],
            [
              "2",
              "InvalidProgramId",
              "The program ID supplied to a system instruction is invalid"
            ],
            [
              "3",
              "InvalidAccountDataLength",
              "Requested account data length is invalid"
            ],
            [
              "4",
              "MaxSeedLengthExceeded",
              "A seed or derived address input exceeds the allowed length"
            ],
            [
              "5",
              "AddressWithSeed",
              "Mismatch between a derived-with-seed address and the one supplied"
            ],
            [
              "6",
              "NonceNoRecentBlockhashes",
              "Durable nonce operation could not find recent blockhashes"
            ],
            [
              "7",
              "NonceBlockhashNotExpired",
              "Attempt to advance a nonce whose blockhash is still valid"
            ],
            [
              "8",
              "NonceUnexpectedBlockhashValue",
              "Nonce transaction carried a blockhash it should not have"
            ]
          ]
        }
      },
      {
        "h": "How to read one in logs",
        "p": [
          "The error appears in the transaction logs as a failed program line, typically <code>Error processing Instruction N: custom program error: 0x0</code> or as meta.err InstructionError with Custom 0. The program ID on the failed invoke line tells you it came from the System Program, not from an application program."
        ],
        "code": {
          "lines": [
            "// common log line",
            "Program 11111111111111111111111111111111 failed: custom program error: 0x0",
            "// meta.err for that transaction",
            "// { InstructionError: [ 0, { Custom: 0 } ] }  => AccountAlreadyInUse"
          ]
        }
      },
      {
        "h": "Fixes by code",
        "p": [
          "For code 0, check whether the account already exists or was funded before create; use a new keypair, a different PDA seed or an init-if-needed pattern carefully. Code 1 usually means the amount exceeds the account balance. Codes 3 to 5 are seed and length issues: keep seeds within 32 bytes and verify the derived address with createWithSeed on both sides. Codes 6 to 8 come from durable nonce handling: fetch the nonce's blockhash and use it as the first instruction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is System Program custom error 0?",
        "a": "AccountAlreadyInUse: the create instruction tried to create an account at an address that already exists."
      },
      {
        "q": "What does custom program error 4 mean?",
        "a": "MaxSeedLengthExceeded from the System Program, meaning a seed used for a with-seed address was too long."
      },
      {
        "q": "What causes custom error 7?",
        "a": "NonceBlockhashNotExpired, when a durable nonce advance is attempted while its stored blockhash is still valid."
      },
      {
        "q": "Do these codes apply to token programs?",
        "a": "No. SPL Token and Token-2022 have their own custom error codes; this table is the System Program only."
      }
    ],
    "links": [
      {
        "h": "/errors/account-already-in-use.html",
        "t": "Account already in use",
        "d": "The error page for System Program custom error 0."
      },
      {
        "h": "/qa/solana-durable-nonce-first-instruction.html",
        "t": "Durable nonce as the first instruction",
        "d": "How to use nonces without hitting codes 6 to 8."
      },
      {
        "h": "/qa/crypto-soldev-createaccountwithseed-address.html",
        "t": "createAccountWithSeed",
        "d": "Seed-based address derivation behind errors 4 and 5."
      }
    ]
  },
  {
    "slug": "crypto-soldev-getaccountinfo-data-tuple",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · RPC",
    "question": "Why does getAccountInfo return account data as a two-element array?",
    "shortQ": "In raw JSON-RPC responses, account data is returned as [encodedString, encodingName] such as [\"base64data\", \"base64\"] so the client knows how to decode it. With jsonParsed encoding the data is an object with program and parsed fields instead. Web3.js wraps this array as Buffer or Uint8Array, but raw fetch code must read index 0 and decode using index 1.",
    "title": "getAccountInfo Account Data Tuple and Encoding | AutoCat",
    "desc": "Solana getAccountInfo returns account data as [data, encoding] in raw JSON-RPC. Decode index 0 using index 1, or request jsonParsed to get a parsed object instead.",
    "keywords": "getAccountInfo data tuple, [base64, encoding], solana account data array, jsonParsed data object, decode account info rpc",
    "lede": "If you call the RPC directly with fetch instead of through an SDK, the account data field can look surprising: instead of a string or object it is a two-element array. The first element is the encoded data and the second names the encoding that was used. That pair exists because Solana supports several encodings and the client needs to know which one was returned.",
    "short": [
      {
        "b": "It is [data, encoding].",
        "t": "For base64 requests you get [\"...\", \"base64\"]; the second item tells you how to decode the first."
      },
      {
        "b": "jsonParsed returns an object.",
        "t": "When the node can parse the account, data is { program, parsed } or { program, space, parsed } depending on the type."
      },
      {
        "b": "SDKs hide the tuple.",
        "t": "web3.js converts base64 data to a Buffer for you, but raw fetch code must index [0]."
      }
    ],
    "blocks": [
      {
        "h": "Raw RPC shapes",
        "p": [
          "With <code>encoding: \"base64\"</code> the data field is an array of two strings. With <code>base64+zstd</code> the encoding name is different and the first string is compressed bytes. With <code>jsonParsed</code>, a parseable account returns an object containing a program name and parsed info; an account the node cannot parse falls back to the array form or returns an error depending on the method."
        ],
        "table": {
          "head": [
            "Encoding",
            "data field shape",
            "How to read"
          ],
          "rows": [
            [
              "base64",
              "[\"...\", \"base64\"]",
              "Buffer.from(data[0], \"base64\")"
            ],
            [
              "base64+zstd",
              "[\"...\", \"base64+zstd\"]",
              "Decompress with zstd then base64 decode"
            ],
            [
              "json",
              "JSON array of numbers",
              "Uint8Array.from(data)"
            ],
            [
              "jsonParsed",
              "{ program, parsed: { type, info } }",
              "Read data.parsed.info fields"
            ]
          ]
        },
        "code": {
          "lines": [
            "const res = await fetch(RPC_URL, { method: \"POST\", headers: { \"Content-Type\": \"application/json\" },",
            "  body: JSON.stringify({ jsonrpc: \"2.0\", id: 1, method: \"getAccountInfo\",",
            "    params: [address, { encoding: \"base64\" }] }) });",
            "const { result } = await res.json();",
            "const [encoded, encoding] = result.value.data;",
            "console.log(encoding, encoded.length);",
            "const bytes = Buffer.from(encoded, \"base64\");"
          ]
        }
      },
      {
        "h": "Using web3.js instead",
        "p": [
          "Web3.js's Connection.getAccountInfo already decodes the tuple: <code>info.data</code> is a Buffer for base64/json responses and an object with parsed info when jsonParsed was requested. If your code is confusing the raw tuple with the decoded Buffer, check whether you are looking at the result of a raw fetch rather than the SDK object."
        ]
      },
      {
        "h": "Choosing an encoding",
        "p": [
          "Use base64 for accounts you decode yourself, base64+zstd when bandwidth matters for large accounts, and jsonParsed for standard accounts like SPL Token, mints or Anchor accounts. If the parsed object is missing fields you need, request the raw encoding and read the bytes at their known offsets; this also lets you combine with dataSlice to read just the header."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is account data an array in the RPC response?",
        "a": "It is a [data, encoding] pair so the server can tell the client which encoding was used for the returned bytes."
      },
      {
        "q": "Which index holds the actual bytes?",
        "a": "Index 0 holds the encoded string; decode it according to the encoding name at index 1, for example base64 or base64+zstd."
      },
      {
        "q": "Why is data an object in some responses?",
        "a": "With jsonParsed encoding the node returns a parsed object with program and parsed fields instead of the raw array."
      },
      {
        "q": "Does web3.js return the same tuple?",
        "a": "No. The SDK unwraps it: info.data is a Buffer or parsed object, depending on the encoding requested."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getaccountinfo-base64-zstd-vs-jsonparsed.html",
        "t": "base64+zstd vs jsonParsed",
        "d": "Choosing the account encoding for your use case."
      },
      {
        "h": "/qa/crypto-soldev-account-data-slice-large-account.html",
        "t": "dataSlice for large accounts",
        "d": "Reading only part of the account data you decoded."
      },
      {
        "h": "/qa/solana-mint-account-82-byte-layout.html",
        "t": "Mint account byte layout",
        "d": "What to read once you have the raw bytes."
      }
    ]
  }
];
