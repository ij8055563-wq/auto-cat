#!/usr/bin/env node
/* =====================================================================
   Batch 41 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000 for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch39/batch40.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "solana-anchor-error-100-instructionmissing",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does an Anchor program return error 100 InstructionMissing?",
    "shortQ": "Anchor error 100 (InstructionMissing) means the entry point received fewer than 8 bytes of instruction data, so it could not read the 8-byte discriminator that selects the handler. It happens when a transaction calls the program with empty data, when a hand-built CPI omits the sighash prefix, or when a client calls a renamed instruction with an old discriminator.",
    "title": "Anchor Error 100 InstructionMissing: Short Instruction Data | AutoCat",
    "desc": "Anchor error 100 (InstructionMissing) means the entry point received fewer than 8 bytes of instruction data, so it could not read the 8-byte discriminator that selects the handler.",
    "keywords": "solana anchor error 100 instructionmissing, solana · anchor errors, why does an anchor program return error 100 instructionmissing",
    "lede": "Anchor reads the 8-byte discriminator before it touches any account. If fewer than eight bytes arrive, the program stops with InstructionMissing (error number 100, hex 0x64).",
    "short": [
      {
        "b": "Eight bytes are required.",
        "t": "Anchor takes the first 8 bytes of instruction data as the handler selector and returns error 100 when the data is shorter than eight bytes."
      },
      {
        "b": "The selector is a hash prefix.",
        "t": "It is the first 8 bytes of sha256 of the text global:<snake_case_instruction_name>, so renaming a handler changes the number."
      },
      {
        "b": "Fix the instruction builder.",
        "t": "Send the call through the Anchor client or IDL coder, or add the discriminator to the hand-built CPI."
      }
    ],
    "blocks": [
      {
        "h": "What the dispatcher reads first",
        "p": [
          "The generated program entry point slices <code>data[0..8]</code> and compares it with each instruction's discriminator. An empty buffer or a 4-byte argument buffer fails that slice. A call that reaches the wrong program id can also arrive as empty data."
        ],
        "code": {
          "lines": [
            "data = discriminator(8 bytes) || borsh(args)",
            "",
            "# sha256(\"global:initialize\")[0..8]",
            "afaf6d1f0d989bed   <- first 8 bytes, little-endian display",
            "",
            "error 100  = InstructionMissing (hex 0x64)",
            "error 101  = InstructionFallbackNotFound (8+ bytes, no match)"
          ]
        }
      },
      {
        "h": "Where short data comes from",
        "table": {
          "head": [
            "Cause",
            "What to check"
          ],
          "rows": [
            [
              "Empty data buffer",
              "The instruction was sent with data: Buffer.alloc(0)"
            ],
            [
              "Wrong program id",
              "The client pointed at a program that has no such handler"
            ],
            [
              "Renamed instruction",
              "The old discriminator is read as an unknown handler"
            ],
            [
              "Hand-built CPI",
              "The inner instruction skipped the 8-byte prefix"
            ],
            [
              "Raw CLI call",
              "solana program invoke-style tests sent no data"
            ]
          ]
        }
      },
      {
        "h": "Compute the discriminator and verify",
        "p": [
          "Compute the selector for the handler name in snake_case, then compare it with the first 8 bytes of the failing instruction data in the transaction details."
        ],
        "code": {
          "lines": [
            "import { createHash } from \"node:crypto\";",
            "const ix = \"global:initialize\";",
            "const d = createHash(\"sha256\").update(ix).digest().subarray(0, 8);",
            "console.log(Buffer.from(d).toString(\"hex\"));",
            "// afaf6d1f0d989bed"
          ]
        },
        "after": [
          "In an Anchor test, <code>program.coder.instruction.encode(\"initialize\", {})</code> returns the same 8 bytes followed by the Borsh-encoded arguments."
        ]
      },
      {
        "h": "Fixes that hold",
        "ol": [
          "Call through <code>program.methods.initialize(args).accounts({...}).rpc()</code> so the coder adds the prefix.",
          "In a CPI, build the data with <code>anchor_lang::solana_program::instruction::Instruction</code> and the target program's discriminator, not a bare argument buffer.",
          "When the call is meant for the System Program, do not route it to the Anchor program id.",
          "Confirm the program id on the transaction matches the deployed program and the IDL."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does an Anchor program return error 100 InstructionMissing?",
        "a": "Anchor error 100 (InstructionMissing) means the entry point received fewer than 8 bytes of instruction data, so it could not read the 8-byte discriminator that selects the handler. It happens when a transaction calls the program with empty data, when a hand-built CPI omits the sighash prefix, or when a client calls a renamed instruction with an old discriminator."
      },
      {
        "q": "Is error 100 the same as an unknown instruction?",
        "a": "Not exactly. Code 101 (InstructionFallbackNotFound) means there were at least 8 bytes but no handler matched. Code 100 means the data was shorter than the 8-byte discriminator window."
      },
      {
        "q": "Do Anchor 0.29 and 0.30 use the same discriminator rule?",
        "a": "Yes. Both hash the string global:<instruction_name> with sha256 and take the first 8 bytes; the IDL JSON also lists the byte array under metadata.discriminator for each instruction."
      },
      {
        "q": "Can a small argument change the code?",
        "a": "The arguments come after the discriminator, so a wrong type or missing argument yields account or deserialization errors (102, 3003) rather than 100 as long as at least 8 bytes were sent."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2000-constraintmut",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2000 ConstraintMut on an account?",
    "shortQ": "Anchor error 2000 (ConstraintMut) fires when an account marked mut in the Accounts struct was not passed as writable in the transaction, so the program cannot change its lamports or data. The account check runs before your handler body, and the fix is on the client: mark the account writable or stop declaring it mut.",
    "title": "Anchor Error 2000 ConstraintMut: Account Not Writable | AutoCat",
    "desc": "Anchor error 2000 (ConstraintMut) fires when an account marked mut in the Accounts struct was not passed as writable in the transaction, so the program cannot change its lamports or data.",
    "keywords": "solana anchor error 2000 constraintmut, solana · anchor errors, why does anchor return error 2000 constraintmut on an account",
    "lede": "ConstraintMut means the constraint check saw a shared (read-only) account where the struct demanded a mutable one. Nothing in the handler has run yet.",
    "short": [
      {
        "b": "Mut in the struct is a demand.",
        "t": "The account attribute mut tells Anchor the account must be writable, and the runtime check fails with 2000 when it is not."
      },
      {
        "b": "The transaction decides writability.",
        "t": "Writa­bility comes from the message header, not from the program: a client that leaves the account read-only triggers the error."
      },
      {
        "b": "Fix one side or the other.",
        "t": "Add the account to the writable list on the client, or remove mut when the handler only reads it."
      }
    ],
    "blocks": [
      {
        "h": "What the check compares",
        "p": [
          "At the top of every instruction Anchor verifies each field of <code>#[derive(Accounts)]</code>. For a field declared <code>#[account(mut)]</code> it checks <code>account.is_writable</code>, which the runtime set from the transaction's writable account keys."
        ],
        "table": {
          "head": [
            "Struct field",
            "Transaction flag",
            "Result"
          ],
          "rows": [
            [
              "#[account(mut)]",
              "is_writable = true",
              "Pass"
            ],
            [
              "#[account(mut)]",
              "is_writable = false",
              "Error 2000 ConstraintMut"
            ],
            [
              "#[account(mut, has_one = owner)]",
              "writable, owner matches",
              "Pass"
            ],
            [
              "#[account(mut)] on fee payer",
              "always writable",
              "Pass"
            ]
          ]
        }
      },
      {
        "h": "Typical causes",
        "ul": [
          "The client passed a remaining account or lookup-table key as read-only while the IDL marks it writable.",
          "The Accounts struct keeps <code>mut</code> on a config or metadata account the handler only reads.",
          "A CPI caller forwarded the account without writable flags, so the inner program's mut check fails.",
          "A v0 transaction deduplicates keys and keeps the first occurrence's flags, which can be read-only."
        ]
      },
      {
        "h": "Fix and verify on a local validator",
        "p": [
          "Rebuild the instruction from the IDL, which marks writable accounts automatically, or add the key to the writable list yourself. Then inspect the message header before sending:"
        ],
        "code": {
          "lines": [
            "const ix = await program.methods.updateConfig(42)",
            "  .accounts({ config: configPda }).instruction();",
            "console.log(ix.keys.map(k => `${k.pubkey.toBase58()} ${k.isWritable}`));",
            "",
            "// inspect a sent tx",
            "const parsed = await connection.getParsedTransaction(sig, { maxSupportedTransactionVersion: 0 });",
            "console.log(parsed.transaction.message.accountKeys);"
          ]
        },
        "note": "If the client is generated from a stale IDL, the writable flags can differ from the deployed program. Fetch the IDL from the program account and regenerate."
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2000 ConstraintMut on an account?",
        "a": "Anchor error 2000 (ConstraintMut) fires when an account marked mut in the Accounts struct was not passed as writable in the transaction, so the program cannot change its lamports or data. The account check runs before your handler body, and the fix is on the client: mark the account writable or stop declaring it mut."
      },
      {
        "q": "Does ConstraintMut mean the handler tried to write?",
        "a": "No. The check runs during account validation, before the handler. The account is rejected for not being writable even if the handler would only have read it."
      },
      {
        "q": "Why does it work in anchor test but fail in the browser?",
        "a": "anchor test builds the instruction from the IDL with the correct writable flags. A hand-built transaction or a stale IDL may mark the account read-only."
      },
      {
        "q": "Can a lookup table make an account read-only?",
        "a": "Yes. A version 0 transaction merges loaded addresses and static keys; if the same key appears once as read-only, the effective flag is read-only and the constraint fails."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      },
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2002-constraintsigner",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2002 ConstraintSigner?",
    "shortQ": "Anchor error 2002 (ConstraintSigner) means an account declared as a signer in the Accounts struct was not a signer on the transaction. The account may exist and hold the right key, but the message did not include its signature, or the key was passed in a position the client never signed, such as the wrong field or an ephemeral PDA.",
    "title": "Anchor Error 2002 ConstraintSigner: Missing Signature on Account | AutoCat",
    "desc": "Anchor error 2002 (ConstraintSigner) means an account declared as a signer in the Accounts struct was not a signer on the transaction.",
    "keywords": "solana anchor error 2002 constraintsigner, solana · anchor errors, why does anchor return error 2002 constraintsigner",
    "lede": "A signer constraint is about signatures, not ownership. The key can be correct and the check still fails with 2002 if the transaction did not carry a matching signature.",
    "short": [
      {
        "b": "Signer is a transaction fact.",
        "t": "The runtime marks an account as signer when its signature verified; the program cannot grant signer status to another account."
      },
      {
        "b": "Check the client's signer list.",
        "t": "In Anchor the wallet or keypair added to .signers([...]) or the connected wallet must match the field with isSigner = true."
      },
      {
        "b": "PDAs cannot sign directly.",
        "t": "A PDA is not a signer on the outer transaction; the program signs for it with invoke_signed in a CPI."
      }
    ],
    "blocks": [
      {
        "h": "How the flag reaches the program",
        "p": [
          "The message header lists which account keys signed. Anchor's constraint compares <code>account.is_signer</code> with the struct attribute."
        ],
        "table": {
          "head": [
            "Field attribute",
            "Runtime flag",
            "Outcome"
          ],
          "rows": [
            [
              "#[account(signer)]",
              "is_signer = true",
              "Pass"
            ],
            [
              "#[account(signer)]",
              "key matches, no signature",
              "Error 2002"
            ],
            [
              "#[account(signer, mut)]",
              "signed and writable",
              "Pass"
            ],
            [
              "PDA with signer attribute",
              "never a transaction signer",
              "Error 2002 on the outer call"
            ]
          ]
        }
      },
      {
        "h": "Common mistakes",
        "ul": [
          "The client passed a wallet public key in a field the deployed program marks signer, but connected a different wallet.",
          "A test called the instruction without <code>.signers([keypair])</code> for a non-fee-payer signer.",
          "An SDK built the transaction and then another signer was dropped before serialization.",
          "A keyholder signed with the wrong cluster or with a derived account at a different index."
        ]
      },
      {
        "h": "Check the signature list",
        "p": [
          "Decode the failing transaction and read the message header's numRequiredSignatures together with the account keys at positions 0 to n-1."
        ],
        "code": {
          "lines": [
            "const tx = await connection.getTransaction(sig, { maxSupportedTransactionVersion: 0 });",
            "const msg = tx.transaction.message;",
            "const n = msg.header.numRequiredSignatures;",
            "console.log(msg.staticAccountKeys.slice(0, n).map(k => k.toBase58()));",
            "// these are the only accounts the runtime will mark is_signer"
          ]
        }
      },
      {
        "h": "Fix paths",
        "ol": [
          "On the client, make the owning wallet the signer that matches the field, or call from the wallet that actually controls the key.",
          "In tests add the keypair to <code>.signers([mintKeypair])</code>.",
          "If the signer is a PDA, remove the signer attribute and pass the authority account; sign inside the CPI with the PDA seeds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2002 ConstraintSigner?",
        "a": "Anchor error 2002 (ConstraintSigner) means an account declared as a signer in the Accounts struct was not a signer on the transaction. The account may exist and hold the right key, but the message did not include its signature, or the key was passed in a position the client never signed, such as the wrong field or an ephemeral PDA."
      },
      {
        "q": "What is the difference between ConstraintSigner and AccountNotSigner (3010)?",
        "a": "Both read the same runtime flag. 2002 is the constraint form on #[account(signer)]; 3010 comes from the account type check when an Account<Signer> type or similar requires a signer."
      },
      {
        "q": "Can the fee payer satisfy the signer check?",
        "a": "Yes if the manager account is the fee payer, since the first signer is always marked. A different manager must sign the transaction separately."
      },
      {
        "q": "Does a multisig signer count?",
        "a": "Not directly. A Squads vault is a PDA and cannot be a transaction signer; you pass the vault as an account and the multisig program validates the approval."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2005-constraintrentexempt",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2005 ConstraintRentExempt?",
    "shortQ": "Anchor error 2005 (ConstraintRentExempt) means an account the struct requires to be rent-exempt holds fewer lamports than the rent-exempt minimum for its size. On a new account the usual cause is a space figure that does not match the initialized type, or a funding transfer that sent too little before init; on an existing account someone withdrew lamports from it.",
    "title": "Anchor Error 2005 ConstraintRentExempt: Account Below Rent Floor | AutoCat",
    "desc": "Anchor error 2005 (ConstraintRentExempt) means an account the struct requires to be rent-exempt holds fewer lamports than the rent-exempt minimum for its size.",
    "keywords": "solana anchor error 2005 constraintrentexempt, solana · anchor errors, why does anchor return error 2005 constraintrentexempt",
    "lede": "The rent check compares an account's lamports with the minimum balance for its current data length. On Solana that minimum is 890,880 lamports per megabyte-year, charged as a one-time deposit.",
    "short": [
      {
        "b": "Rent is a balance floor.",
        "t": "An account is rent-exempt when its lamports cover about 0.00089088 SOL per 1,000,000 bytes of data, so tiny accounts cost about 890,880 lamports per MB."
      },
      {
        "b": "Init computes the space.",
        "t": "Anchor's init funds the account from the payer using the space the struct declares; a smaller manual space or a direct SystemProgram transfer leaves it short."
      },
      {
        "b": "Recompute after a realloc.",
        "t": "Growing an account raises its minimum, so it must be topped up in the same instruction or the next check fails."
      }
    ],
    "blocks": [
      {
        "h": "How the minimum is calculated",
        "p": [
          "<code>Rent::minimum_balance(size)</code> is 890,880 lamports per MB rounded up per byte count, so an empty account costs 890,880 lamports and a 165-byte token account costs 2,039,280 lamports at the classic rate."
        ],
        "table": {
          "head": [
            "Data size",
            "Approx rent-exempt minimum"
          ],
          "rows": [
            [
              "0 bytes",
              "890,880 lamports"
            ],
            [
              "8 bytes (Anchor discriminator only)",
              "890,880 lamports"
            ],
            [
              "165 bytes (SPL token account)",
              "2,039,280 lamports"
            ],
            [
              "82 bytes (SPL mint)",
              "1,461,600 lamports"
            ],
            [
              "1 MB",
              "890,880,000 lamports"
            ]
          ]
        },
        "note": "Values use the 890,880 lamports/MB-year base rate. Confirm with getMinimumBalanceForRentExemption for the exact current figure."
      },
      {
        "h": "Where the shortfall comes from",
        "ul": [
          "A manual <code>space</code> smaller than the Borsh size plus the 8-byte discriminator.",
          "An <code>init</code> that was skipped because the account already existed, leaving a pre-funded shell.",
          "A close or withdraw CPI that drained lamports without closing the account.",
          "A realloc that grew the data without transferring the extra rent."
        ]
      },
      {
        "h": "Check and repair",
        "p": [
          "Read the account and compare its lamports with the minimum for its data length, then transfer the difference from the payer."
        ],
        "code": {
          "lines": [
            "const info = await connection.getAccountInfo(pubkey);",
            "const need = await connection.getMinimumBalanceForRentExemption(info.data.length);",
            "console.log(info.lamports, need);",
            "// if lamports < need: SystemProgram.transfer({ from, to, amount: need - lamports })"
          ]
        },
        "after": [
          "Inside the program, call <code>Rent::get()?.minimum_balance(account.data_len())</code> and compare with <code>account.lamports()</code>."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2005 ConstraintRentExempt?",
        "a": "Anchor error 2005 (ConstraintRentExempt) means an account the struct requires to be rent-exempt holds fewer lamports than the rent-exempt minimum for its size. On a new account the usual cause is a space figure that does not match the initialized type, or a funding transfer that sent too little before init; on an existing account someone withdrew lamports from it."
      },
      {
        "q": "Does rent-exempt mean no fee is paid each epoch?",
        "a": "Yes. A rent-exempt account avoids the per-epoch rent deduction since the rent feature's activation; its lamports stay until closed or drained by its owner."
      },
      {
        "q": "Why does anchor init fail with 2005 on a local validator?",
        "a": "A cloned or pre-funded account can already exist with fewer lamports than the new space needs. Closing it first or using init_if_needed with a top-up fixes it."
      },
      {
        "q": "Is rent-exempt checked on every account the struct lists?",
        "a": "Only on accounts with const rent or the Account type's default check; plain UncheckedAccount fields skip it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Why does Anchor init fail with insufficient lamports for rent?",
        "d": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2006-constraintseeds",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2006 ConstraintSeeds?",
    "shortQ": "Anchor error 2006 (ConstraintSeeds) means an account declared with seeds in the Accounts struct did not hash to the account key that was passed. Either the seed values differ from the ones the client used to derive the address, the bump is not the canonical one Anchor expects, or the program id in the derivation is a different program's.",
    "title": "Anchor Error 2006 ConstraintSeeds: PDA Seeds Did Not Match | AutoCat",
    "desc": "Anchor error 2006 (ConstraintSeeds) means an account declared with seeds in the Accounts struct did not hash to the account key that was passed.",
    "keywords": "solana anchor error 2006 constraintseeds, solana · anchor errors, why does anchor return error 2006 constraintseeds",
    "lede": "Seeds constraints recompute the address at runtime and compare it with the account key. A mismatch is 2006.",
    "short": [
      {
        "b": "The seeds must match exactly.",
        "t": "Anchor calls create_program_address with the declared seeds and bump, then compares the result with the account key."
      },
      {
        "b": "Bump comes from find_program_address.",
        "t": "A seeds constraint without an explicit bump expects the canonical bump, the first one that yields an off-curve address."
      },
      {
        "b": "Pass the right program id.",
        "t": "PDA derivation includes the program id, so the same seeds on another program produce a different address."
      }
    ],
    "blocks": [
      {
        "h": "What Anchor recomputes",
        "p": [
          "For <code>#[account(seeds = [b\"pool\", mint.key().as_ref()], bump)]</code> Anchor runs the same derivation the client should have run with <code>PublicKey.findProgramAddressSync</code>."
        ],
        "code": {
          "lines": [
            "const [pda, bump] = PublicKey.findProgramAddressSync(",
            "  [Buffer.from(\"pool\"), mint.toBuffer()],",
            "  program.programId",
            ");",
            "// passing any other address to a seeds-constrained account -> 2006"
          ]
        }
      },
      {
        "h": "Usual causes",
        "table": {
          "head": [
            "Cause",
            "Example"
          ],
          "rows": [
            [
              "Seed order or type differs",
              "Client used the mint before the owner, program expects owner first"
            ],
            [
              "String vs bytes",
              "Client used \"pool\" without Buffer.from"
            ],
            [
              "Wrong program id",
              "Derived against the old deployment or a cloned program"
            ],
            [
              "Non-canonical bump",
              "Client passed bump 255 manually instead of findProgramAddress"
            ],
            [
              "Missing bump seed",
              "Seeds array lacks the bump when the constraint needs it"
            ]
          ]
        }
      },
      {
        "h": "Passing the bump explicitly",
        "p": [
          "If you store the bump, declare <code>bump = pool.bump</code> on the account and create the account with <code>bump</code> so the check uses the stored value."
        ],
        "code": {
          "lines": [
            "#[account(",
            "  seeds = [b\"pool\", mint.key().as_ref()],",
            "  bump = pool.bump,",
            ")]",
            "pub pool: Account<'info, Pool>,",
            "",
            "// when creating",
            "let bump = ctx.bumps.pool;",
            "pool.bump = bump;"
          ]
        }
      },
      {
        "h": "Verify before sending",
        "ol": [
          "Print the derived address and bump in the client and compare with the account key in the instruction.",
          "Check the program id is the deployed one (anchor keys list shows the program id Anchor declares).",
          "For seeds built from dynamic data, hashing a string vs its bytes is a frequent difference."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2006 ConstraintSeeds?",
        "a": "Anchor error 2006 (ConstraintSeeds) means an account declared with seeds in the Accounts struct did not hash to the account key that was passed. Either the seed values differ from the ones the client used to derive the address, the bump is not the canonical one Anchor expects, or the program id in the derivation is a different program's."
      },
      {
        "q": "What is the difference between ConstraintSeeds and a wrong address?",
        "a": "ConstraintAddress (2012) compares an address literal. ConstraintSeeds (2006) recomputes the address from seeds; if the seeds are right the result must equal the key."
      },
      {
        "q": "Can the bump be any value?",
        "a": "Only the canonical bump from findProgramAddress matches a constraint that does not name a bump. A stored bump must equal the one used to create the account."
      },
      {
        "q": "Does the error change if the account does not exist?",
        "a": "Yes. When the key is not an existing account the failure may be AccountNotInitialized (3012) first if the struct deserializes it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2011-constraintclose",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2011 ConstraintClose when closing an account?",
    "shortQ": "Anchor error 2011 (ConstraintClose) means a #[account(mut, close = destination)] account is being closed, but the destination passed in the instruction is not the account declared in the constraint. Anchor checks that the account's lamports will go to the recorded destination before it zeroes the data.",
    "title": "Anchor Error 2011 ConstraintClose: Wrong Close Destination | AutoCat",
    "desc": "Anchor error 2011 (ConstraintClose) means a #[account(mut, close = destination)] account is being closed, but the destination passed in the instruction is not the account declared in the constraint.",
    "keywords": "solana anchor error 2011 constraintclose, solana · anchor errors, why does anchor return error 2011 constraintclose when closing an account",
    "lede": "Close is a constraint with two halves: the account being closed and the wallet that receives its lamports. The error names the second half.",
    "short": [
      {
        "b": "Destination must equal the constraint.",
        "t": "Anchor compares the destination account key with the close = path in the struct."
      },
      {
        "b": "The destination must be mutable.",
        "t": "The receiver needs mut (or be the fee payer) so the lamport transfer can land."
      },
      {
        "b": "Close zeroes data and moves lamports.",
        "t": "After the check Anchor records the destination, sets lamports to zero and the runtime recycles the account."
      }
    ],
    "blocks": [
      {
        "h": "The constraint pair",
        "code": {
          "lines": [
            "#[account(mut, close = owner)]",
            "pub vault: Account<'info, Vault>,",
            "/// CHECK: receives the lamports",
            "#[account(mut)]",
            "pub owner: AccountInfo<'info>,   // must equal the stored owner",
            "",
            "// Accounts struct may instead use close = authority"
          ]
        },
        "p": [
          "If the handler was called with a different receiver, for example the fee payer rather than the stored owner, the check fails before the close CPI."
        ]
      },
      {
        "h": "Common causes",
        "ul": [
          "The account stores an owner or authority field and the client passed its own wallet instead.",
          "The destination is read-only in the transaction, so even with the right key the transfer cannot happen.",
          "A field constraint names one account (<code>close = authority</code>) but the handler passes another.",
          "A schema program was restructured and the constraint still points to the old account name."
        ]
      },
      {
        "h": "Correct call",
        "p": [
          "Derive the destination from the account's own data, then pass that same key from the client."
        ],
        "code": {
          "lines": [
            "const vault = await program.account.vault.fetch(vaultPda);",
            "await program.methods",
            "  .closeVault()",
            "  .accounts({ vault: vaultPda, destination: vault.owner })",
            "  .rpc();"
          ]
        }
      },
      {
        "h": "If the account is a token account",
        "p": [
          "SPL token accounts cannot be closed with Anchor's close constraint; use <code>spl_token::instruction::close_account</code> through a CPI and check the authority yourself."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2011 ConstraintClose when closing an account?",
        "a": "Anchor error 2011 (ConstraintClose) means a #[account(mut, close = destination)] account is being closed, but the destination passed in the instruction is not the account declared in the constraint. Anchor checks that the account's lamports will go to the recorded destination before it zeroes the data."
      },
      {
        "q": "Where do the lamports go after close?",
        "a": "All lamports move to the destination account and the closed account's data and owner are reset. The rent deposit follows the receiver."
      },
      {
        "q": "Does close work on zero-copy accounts?",
        "a": "No. Zero-copy accounts and accounts with a custom destructor cannot use the close constraint; close them manually in the handler."
      },
      {
        "q": "Why is the error shown as 2011 and not a system error?",
        "a": "Anchor's constraint check compares the destination key before executing the lamport assignment, so it fails on the constraint, not on the transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      },
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3003-accountdidnotdeserialize",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "What causes Anchor error 3003 AccountDidNotDeserialize?",
    "shortQ": "Anchor error 3003 (AccountDidNotDeserialize) means the account's data could not be read as the Rust type the struct expects. The 8-byte discriminator matched, but the remaining bytes did not fit the Borsh layout, usually because the account was created with a different space or a newer version of the struct, or was overwritten by another program.",
    "title": "Anchor Error 3003 AccountDidNotDeserialize: Bad Account Layout | AutoCat",
    "desc": "Anchor error 3003 (AccountDidNotDeserialize) means the account's data could not be read as the Rust type the struct expects.",
    "keywords": "solana anchor error 3003 accountdidnotdeserialize, solana · anchor errors, what causes anchor error 3003 accountdidnotdeserialize",
    "lede": "Discriminator mismatch is 3002; 3003 is what comes after it: the discriminator looked right but the rest of the bytes failed to parse.",
    "short": [
      {
        "b": "Size and layout must fit.",
        "t": "Borsh reads fields in order with no padding, so a changed field order, size or enum can stop the read."
      },
      {
        "b": "The space is part of the schema.",
        "t": "An account created with less space than the type needs, or with an old type's space, cannot deserialize."
      },
      {
        "b": "Version your accounts.",
        "t": "A version byte or an upgraded layout with a migration handler avoids the error after a redeploy."
      }
    ],
    "blocks": [
      {
        "h": "How Anchor reads an account",
        "p": [
          "Anchor checks the 8-byte discriminator, then feeds the remaining bytes to Borsh. Too few bytes or an unexpected tag value raises 3003."
        ],
        "code": {
          "lines": [
            "account data = [discriminator 8][borsh fields ...]",
            "",
            "// struct Vault { owner: Pubkey, amount: u64, bump: u8 }",
            "// space = 8 + 32 + 8 + 1 = 49 bytes",
            "",
            "// a 41-byte account from the old struct fails: 3003"
          ]
        }
      },
      {
        "h": "Frequent root causes",
        "table": {
          "head": [
            "Cause",
            "What you see"
          ],
          "rows": [
            [
              "Struct changed after deploy",
              "Old accounts shorter than the new layout"
            ],
            [
              "Wrong space on init",
              "Account size below 8 + std::mem::size_of fields"
            ],
            [
              "Wrong account type passed",
              "A different account that happens to share a discriminator"
            ],
            [
              "Manual write",
              "A program wrote bytes that break the Borsh order"
            ],
            [
              "Zero-copy vs Borsh",
              "Account<'info, T> used for a #[account(zero_copy)] type"
            ]
          ]
        }
      },
      {
        "h": "Diagnose with the raw bytes",
        "p": [
          "Fetch the account and check its length against the expected serialized size, then compare the first 8 bytes with the type's discriminator."
        ],
        "code": {
          "lines": [
            "const acc = await connection.getAccountInfo(pubkey);",
            "console.log(acc.data.length);",
            "console.log(acc.data.subarray(0, 8).toString(\"hex\"));",
            "// expected discriminator = sha256(\"account:Vault\")[0..8]"
          ]
        },
        "after": [
          "The discriminator for accounts is <code>sha256(\"account:\" + StructName)</code>, not the instruction namespace."
        ]
      },
      {
        "h": "Repair options",
        "ol": [
          "If the account is empty or small, close it (if the program allows) and initialize again with the current space.",
          "If data matters, add a migration instruction that reads the old layout with a manual parser and rewrites the new one.",
          "Add a version field at the start of the struct before the first production deploy."
        ]
      }
    ],
    "faq": [
      {
        "q": "What causes Anchor error 3003 AccountDidNotDeserialize?",
        "a": "Anchor error 3003 (AccountDidNotDeserialize) means the account's data could not be read as the Rust type the struct expects. The 8-byte discriminator matched, but the remaining bytes did not fit the Borsh layout, usually because the account was created with a different space or a newer version of the struct, or was overwritten by another program."
      },
      {
        "q": "How is 3003 different from 3002?",
        "a": "3002 (AccountDiscriminatorMismatch) means the first 8 bytes named another account type. 3003 means the discriminator matched or the type was read without one, and the body bytes failed to parse."
      },
      {
        "q": "Can a committed account be too large?",
        "a": "Yes. Extra trailing bytes are accepted by Borsh readers, so an oversized account usually still deserializes; an undersized one fails."
      },
      {
        "q": "Why does it appear right after a test of realloc?",
        "a": "A realloc that grew space without zero-filling the new bytes can leave a discriminator from the old data or an unexpected value; Anchor's realloc::zero zero-fills for this reason."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Why does Anchor init fail with insufficient lamports for rent?",
        "d": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3007-accountownedbywrongprogram",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3007 AccountOwnedByWrongProgram?",
    "shortQ": "Anchor error 3007 (AccountOwnedByWrongProgram) means the account's on-chain owner program is not the one the Account<'info, T> type expects. Anchor's account deserialization requires that the account is owned by the program that defines the type, so a token account passed as an Anchor account, or an account created by another program, fails this check.",
    "title": "Anchor Error 3007 AccountOwnedByWrongProgram: Owner Field Check | AutoCat",
    "desc": "Anchor error 3007 (AccountOwnedByWrongProgram) means the account's on-chain owner program is not the one the Account type expects.",
    "keywords": "solana anchor error 3007 accountownedbywrongprogram, solana · anchor errors, why does anchor return error 3007 accountownedbywrongprogram",
    "lede": "Each Solana account names a program as its owner. Anchor compares that owner with the program id compiled into the type's owner check.",
    "short": [
      {
        "b": "Owner is set at creation.",
        "t": "The System Program creates accounts owned by a program, and only that owner may change the data or assign a new owner."
      },
      {
        "b": "The type pins the owner.",
        "t": "Account<'info, Vault> expects the owner to be the declaring program, so an account of the right size but another owner fails 3007."
      },
      {
        "b": "Use UncheckedAccount for foreign types.",
        "t": "For token accounts or accounts from another program, use AccountInfo with manual checks or the matching AccountLoader type."
      }
    ],
    "blocks": [
      {
        "h": "What is compared",
        "p": [
          "<code>Account::try_from</code> reads <code>account.owner</code> and compares it with <code>T::owner()</code>. For an Anchor program type that is the program id declared in the IDL."
        ],
        "table": {
          "head": [
            "Account passed",
            "Actual owner",
            "Result"
          ],
          "rows": [
            [
              "Vault PDA created with init",
              "This program",
              "Pass"
            ],
            [
              "SPL token account",
              "Token Program or Token-2022",
              "3007 if typed as Vault"
            ],
            [
              "Account from another Anchor program",
              "That program",
              "3007"
            ],
            [
              "System account (uninitialized)",
              "System Program (1111...)",
              "3007 or 3012"
            ]
          ]
        }
      },
      {
        "h": "Common scenarios",
        "ul": [
          "A client passes the mint or token account where a program-owned config account is expected.",
          "A copied test fixture points at an account on devnet created by a different program id.",
          "The program was redeployed under a new program id but the old accounts still exist under the old owner.",
          "An account was assigned to the System Program by a close, then reused."
        ]
      },
      {
        "h": "Check ownership from the client",
        "code": {
          "lines": [
            "const info = await connection.getAccountInfo(account);",
            "console.log(info.owner.toBase58());",
            "console.log(program.programId.toBase58());",
            "// both should match for an Anchor Account<'info, T>"
          ]
        },
        "after": [
          "On a local validator after a redeploy under a new id, the old program-owned accounts cannot be read by the new program."
        ]
      },
      {
        "h": "Fix paths",
        "ol": [
          "Repoint the client to the account the current program owns, or re-initialize the account with the new program.",
          "For token, mint or metadata accounts, use the SPL wrapper types or <code>AccountInfo</code> plus explicit <code>owner == token_program.key</code> checks.",
          "For a CPI read of another program's data, use <code>AccountInfo</code> and verify the owner yourself."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3007 AccountOwnedByWrongProgram?",
        "a": "Anchor error 3007 (AccountOwnedByWrongProgram) means the account's on-chain owner program is not the one the Account<'info, T> type expects. Anchor's account deserialization requires that the account is owned by the program that defines the type, so a token account passed as an Anchor account, or an account created by another program, fails this check."
      },
      {
        "q": "Can a program change an account's owner?",
        "a": "Only the current owner may assign a new owner, and the data must be zeroed first if the new owner is not the System Program; the runtime enforces this in the assign syscall."
      },
      {
        "q": "Is 3007 the same as ConstraintOwner 2004?",
        "a": "No. 2004 comes from an explicit <code>#[account(owner = ...)]</code> attribute. 3007 comes from the type-based ownership check during deserialization."
      },
      {
        "q": "Why does the account exist with the right address but fail?",
        "a": "PDA addresses depend on the program id. If the program id changed, the same seeds give a different address and the old account is owned by the old program."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3012-accountnotinitialized",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3012 AccountNotInitialized?",
    "shortQ": "Anchor error 3012 (AccountNotInitialized) means an account the struct expects to hold program data does not exist yet or has no valid discriminator, so Anchor treats it as uninitialized. It appears after an init that never ran, when the PDA address was derived with different seeds, or when a wallet passed a system account that has not been created.",
    "title": "Anchor Error 3012 AccountNotInitialized: Account Missing or Empty | AutoCat",
    "desc": "Anchor error 3012 (AccountNotInitialized) means an account the struct expects to hold program data does not exist yet or has no valid discriminator, so Anchor treats it as uninitialized.",
    "keywords": "solana anchor error 3012 accountnotinitialized, solana · anchor errors, why does anchor return error 3012 accountnotinitialized",
    "lede": "AccountNotInitialized is the type-level check: the account is missing, has zero data, or its discriminator is absent. It is the usual answer when the client looks at the wrong address.",
    "short": [
      {
        "b": "The account does not exist.",
        "t": "getAccountInfo returned null, so there is no data and no discriminator to read."
      },
      {
        "b": "Or it exists with no discriminator.",
        "t": "A system account funded but never initialized has lamports but no 8-byte program tag."
      },
      {
        "b": "Check the derivation first.",
        "t": "Most cases are a seeds or program id difference between the client and the account creation."
      }
    ],
    "blocks": [
      {
        "h": "How the check decides",
        "p": [
          "<code>Account::try_from</code> reads the first 8 bytes as the discriminator. Missing data or no matching discriminator is reported as 3012. If a different Anchor type's discriminator is present the error is 3002."
        ],
        "table": {
          "head": [
            "Account state",
            "Result"
          ],
          "rows": [
            [
              "Account not found",
              "3012 AccountNotInitialized"
            ],
            [
              "Owned by program, 0 data bytes",
              "3012"
            ],
            [
              "Funded system account, no owner",
              "3012"
            ],
            [
              "Data starts with another type's tag",
              "3002 AccountDiscriminatorMismatch"
            ],
            [
              "Data starts with this tag",
              "Deserialized, handler runs"
            ]
          ]
        }
      },
      {
        "h": "Typical causes",
        "ul": [
          "The init instruction was never sent or failed silently on a different cluster.",
          "The client derived the PDA with the wrong seeds, bump or program id and reads a nearby empty address.",
          "The account is created in a later instruction of the same transaction that has not run.",
          "On devnet, a freshly cloned program has no state accounts on that cluster."
        ]
      },
      {
        "h": "Check existence and owner",
        "code": {
          "lines": [
            "const info = await connection.getAccountInfo(pda);",
            "if (!info) console.log(\"not created yet\");",
            "else console.log(info.owner.toBase58(), info.data.length);",
            "",
            "const [expected, bump] = PublicKey.findProgramAddressSync(",
            "  [Buffer.from(\"vault\"), user.toBuffer()], program.programId);"
          ]
        }
      },
      {
        "h": "Fix paths",
        "ol": [
          "Run the init instruction for that same seeds set on the same cluster, then retry the call.",
          "Use <code>init_if_needed</code> only where the settlement risk is acceptable and you can pay the idempotent-Attack rent.",
          "Confirm the client and on-chain IDL agree on account names and seeds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3012 AccountNotInitialized?",
        "a": "Anchor error 3012 (AccountNotInitialized) means an account the struct expects to hold program data does not exist yet or has no valid discriminator, so Anchor treats it as uninitialized. It appears after an init that never ran, when the PDA address was derived with different seeds, or when a wallet passed a system account that has not been created."
      },
      {
        "q": "Why does it happen only on mobile wallets?",
        "a": "The app may derive the PDA with a cached program id or a different cluster endpoint. The wallet is only the signer; the derivation is the app's job."
      },
      {
        "q": "Can a token account trigger 3012?",
        "a": "Yes if the struct expects it initialized. The ATA may not exist until <code>createAssociatedTokenAccount</code> or an idempotent create runs."
      },
      {
        "q": "When should I use init_if_needed?",
        "a": "Only when re-initialization is harmless: an attacker can pre-send lamports to the address and make init fail afterwards, which the feature exists to bypass."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Why does Anchor init fail with insufficient lamports for rent?",
        "d": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3016-accountreallocexceedslimit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3016 AccountReallocExceedsLimit?",
    "shortQ": "Anchor error 3016 (AccountReallocExceedsLimit) means a realloc request would grow the account beyond what the declared account limits allow. Anchor caps how much an account can expand in one instruction (its 10 KB default or the realloc::max attribute), so a bigger growth needs a higher limit or several steps.",
    "title": "Anchor Error 3016 AccountReallocExceedsLimit: Size Cap on Realloc | AutoCat",
    "desc": "Anchor error 3016 (AccountReallocExceedsLimit) means a realloc request would grow the account beyond what the declared account limits allow.",
    "keywords": "solana anchor error 3016 accountreallocexceedslimit, solana · anchor errors, why does anchor return error 3016 accountreallocexceedslimit",
    "lede": "The runtime itself allows an account up to 10 MB, but Anchor adds a smaller per-instruction growth cap and an optional max on the account attribute, and 3016 is its refusal.",
    "short": [
      {
        "b": "Anchor adds a growth cap.",
        "t": "Without an explicit limit Anchor allows a realloc of at most 10,240 bytes per call; a larger increase returns 3016."
      },
      {
        "b": "Set realloc::max to raise it.",
        "t": "#[account(realloc = 2048, realloc::payer = payer, realloc::zero = true)] grows to a fixed new size."
      },
      {
        "b": "Use init space + margin.",
        "t": "Declared space in the init must match the largest layout you will realloc to, and extra space must be zero-filled."
      }
    ],
    "blocks": [
      {
        "h": "The realloc attributes",
        "table": {
          "head": [
            "Attribute",
            "Meaning"
          ],
          "rows": [
            [
              "realloc = N",
              "Grow or shrink the data to N total bytes"
            ],
            [
              "realloc::payer = payer",
              "Account that pays or receives the lamport difference"
            ],
            [
              "realloc::zero = true",
              "Zero-fill new bytes (recommended)"
            ],
            [
              "max_per_instruction",
              "Anchor default cap on growth per call"
            ],
            [
              "10 MB",
              "Runtime maximum account size on mainnet"
            ]
          ]
        },
        "p": [
          "A call that jumps from 200 bytes to 30,000 bytes exceeds the per-instruction growth cap and fails with 3016 before the resize."
        ]
      },
      {
        "h": "What to change",
        "ul": [
          "Split the growth into instructions of at most 10,240 bytes each.",
          "Raise the limit with the realloc attribute if the program version supports it, after checking the instruction's compute and lamports.",
          "Fund the payer for the rent difference of the new size in the same transaction."
        ]
      },
      {
        "h": "Related 3017 duplicate realloc",
        "p": [
          "Two realloc constraints on the same account in one Accounts struct return 3017 (AccountDuplicateReallocs). Combine them into one attribute."
        ],
        "code": {
          "lines": [
            "#[account(",
            "  mut,",
            "  realloc = 2000,",
            "  realloc::payer = authority,",
            "  realloc::zero = true",
            ")]",
            "pub note: Account<'info, Note>,",
            "#[account(mut)]",
            "pub authority: Signer<'info>"
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3016 AccountReallocExceedsLimit?",
        "a": "Anchor error 3016 (AccountReallocExceedsLimit) means a realloc request would grow the account beyond what the declared account limits allow. Anchor caps how much an account can expand in one instruction (its 10 KB default or the realloc::max attribute), so a bigger growth needs a higher limit or several steps."
      },
      {
        "q": "Does the runtime also limit account size?",
        "a": "Yes. Mainnet allows up to 10 MB per account since the 10 MB realloc feature; larger accounts must be split into several accounts."
      },
      {
        "q": "What does realloc::zero protect?",
        "a": "It zero-fills bytes added by the growth so old neighbour data is never read as fields; without it a growth can expose garbage."
      },
      {
        "q": "Where do the lamports for the bigger account come from?",
        "a": "The payer named in realloc::payer, which is charged the rent difference for the new size when the account grows."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-101-instructionfallbacknotfound",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 101 InstructionFallbackNotFound?",
    "shortQ": "Anchor error 101 (InstructionFallbackNotFound) means the instruction carried at least 8 bytes, but the first 8 did not match any instruction discriminator in the program. Typical causes are calling a renamed or removed instruction with an old client, a wrong namespace in a hand-built discriminator, or sending the IDL's instruction name with spaces instead of snake_case.",
    "title": "Anchor Error 101 InstructionFallbackNotFound: Unknown Selector | AutoCat",
    "desc": "Anchor error 101 (InstructionFallbackNotFound) means the instruction carried at least 8 bytes, but the first 8 did not match any instruction discriminator in the program.",
    "keywords": "solana anchor error 101 instructionfallbacknotfound, solana · anchor errors, why does anchor return error 101 instructionfallbacknotfound",
    "lede": "Anchor compares the 8-byte prefix with every handler's discriminator; when none matches it reports the fallback error 101 and never reaches your handler.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 101 (InstructionFallbackNotFound) means the instruction carried at least 8 bytes, but the first 8 did not match any instruction discriminator in the program."
      },
      {
        "b": "Most common cause.",
        "t": "The client encodes the handler name without the global: prefix, so the bytes hash to a different prefix."
      },
      {
        "b": "The fix.",
        "t": "Encode through the IDL coder: program.coder.instruction.encode(\"initialize\", args) instead of hashing by hand."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Anchor compares the 8-byte prefix with every handler's discriminator; when none matches it reports the fallback error 101 and never reaches your handler."
        ],
        "code": {
          "lines": [
            "# declare_id!(\"<program>\")",
            "#[program]",
            "pub mod my_program {",
            "  pub fn initialize(ctx: Context<Init>) -> Result<()> { Ok(()) }",
            "}",
            "// discriminator = sha256(\"global:initialize\")[0..8] = afaf6d1f0d989bed",
            "// sha256(\"initialize\")[0..8] (no namespace) -> 101"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client encodes the handler name without the global: prefix, so the bytes hash to a different prefix.",
          "The handler was renamed from initialize to init_v2 and the old client still sends the old discriminator.",
          "The instruction name is camelCase or has a hyphen; Anchor hashes the snake_case name exactly as declared."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Encode through the IDL coder: program.coder.instruction.encode(\"initialize\", args) instead of hashing by hand.",
          "Re-fetch the IDL from the deployed program and regenerate the client so the discriminator list is current.",
          "Print the first 8 bytes of the instruction data next to the expected sha256(\"global:<name>\") prefix before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 101 InstructionFallbackNotFound?",
        "a": "Anchor error 101 (InstructionFallbackNotFound) means the instruction carried at least 8 bytes, but the first 8 did not match any instruction discriminator in the program. Typical causes are calling a renamed or removed instruction with an old client, a wrong namespace in a hand-built discriminator, or sending the IDL's instruction name with spaces instead of snake_case."
      },
      {
        "q": "What is the difference between 100 and 101?",
        "a": "Error 100 InstructionMissing means fewer than 8 bytes were sent, so there was nothing to compare. Error 101 means the 8 bytes were present but none of the program's discriminators matched them."
      },
      {
        "q": "Can a short name collide with another instruction?",
        "a": "A collision of 64-bit prefixes is possible in theory but not something you meet by accident. If two names produce the same 8 bytes, renaming one handler removes the ambiguity."
      },
      {
        "q": "Why does it work in anchor test and fail from my script?",
        "a": "anchor test generates the instruction through the IDL client. A hand-built transaction has to add the sha256 prefix itself, and a missing or wrong prefix gives 101."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-102-instructiondidnotdeserialize",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 102 InstructionDidNotDeserialize?",
    "shortQ": "Anchor error 102 (InstructionDidNotDeserialize) means the discriminator matched a handler, but the argument bytes after it could not be decoded into that handler's Rust parameter types. It happens when the client encodes the wrong argument order, omits an argument, sends a u64 where a u8 is expected, or uses a Borsh layout from an older version of the instruction.",
    "title": "Anchor Error 102 InstructionDidNotDeserialize: Argument Encoding | AutoCat",
    "desc": "Anchor error 102 (InstructionDidNotDeserialize) means the discriminator matched a handler, but the argument bytes after it could not be decoded into that handler's Rust parameter types.",
    "keywords": "solana anchor error 102 instructiondidnotdeserialize, solana · anchor errors, why does anchor return error 102 instructiondidnotdeserialize",
    "lede": "After the 8-byte selector Anchor decodes the remaining bytes with Borsh; any type, count or order mismatch stops the read and returns 102 before account constraints are checked.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 102 (InstructionDidNotDeserialize) means the discriminator matched a handler, but the argument bytes after it could not be decoded into that handler's Rust parameter types."
      },
      {
        "b": "Most common cause.",
        "t": "The TypeScript client uses number for a u64 field, so JSON loses precision or Borsh encodes it as an f64."
      },
      {
        "b": "The fix.",
        "t": "Use BN or bigint for u64, i64, u128 and u256 and pass Anchor's coder the exact declared types."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "After the 8-byte selector Anchor decodes the remaining bytes with Borsh; any type, count or order mismatch stops the read and returns 102 before account constraints are checked."
        ],
        "code": {
          "lines": [
            "// Rust handler",
            "pub fn set_config(ctx: Context<SetCfg>, fee_bps: u16, enabled: bool) -> Result<()>",
            "",
            "// Borsh layout the program expects",
            "u16 little-endian (2 bytes) || bool (1 byte: 00 or 01)",
            "",
            "// client sent a u64 instead -> 102 InstructionDidNotDeserialize"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The TypeScript client uses number for a u64 field, so JSON loses precision or Borsh encodes it as an f64.",
          "The handler takes Option<T> or an enum and the client sends a plain value that does not match the Borsh tag.",
          "Arguments are in a different order after the program added a parameter, and the old client was not regenerated."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use BN or bigint for u64, i64, u128 and u256 and pass Anchor's coder the exact declared types.",
          "Regenerate the IDL client after any handler signature change; the IDL JSON carries the argument types in order.",
          "Decode the failing instruction data with anchor's coder or a Borsh reader and compare field by field with the Rust handler."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 102 InstructionDidNotDeserialize?",
        "a": "Anchor error 102 (InstructionDidNotDeserialize) means the discriminator matched a handler, but the argument bytes after it could not be decoded into that handler's Rust parameter types. It happens when the client encodes the wrong argument order, omits an argument, sends a u64 where a u8 is expected, or uses a Borsh layout from an older version of the instruction."
      },
      {
        "q": "How does 102 differ from 3003?",
        "a": "Both come from Borsh. 102 is the instruction arguments failing to decode; 3003 is an account's stored data failing to deserialize into its account type."
      },
      {
        "q": "Can a Bool be encoded as a number?",
        "a": "Borsh encodes bool as one byte 0 or 1. Sending 2 or another value can fail; use true/false in the client so the coder writes the byte."
      },
      {
        "q": "Does a missing optional argument always fail?",
        "a": "Yes when it is the last field: Borsh reads a tag byte for Option, and with no bytes left the read returns an error, shown as 102."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Why does Anchor init fail with insufficient lamports for rent?",
        "d": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-103-instructiondidnotserialize",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 103 InstructionDidNotSerialize?",
    "shortQ": "Anchor error 103 (InstructionDidNotSerialize) means an instruction struct or its data could not be serialized to bytes. In practice it appears when a program builds a CPI instruction from a Rust type that does not implement AnchorSerialize correctly, when an enum or Option value has no valid Borsh encoding, or when a handler's return value is not serializable by the generated caller.",
    "title": "Anchor Error 103 InstructionDidNotSerialize: CPI Data | AutoCat",
    "desc": "Anchor error 103 (InstructionDidNotSerialize) means an instruction struct or its data could not be serialized to bytes.",
    "keywords": "solana anchor error 103 instructiondidnotserialize, solana · anchor errors, why does anchor return error 103 instructiondidnotserialize",
    "lede": "Serialization happens when Anchor builds instruction data for a CPI or returns a value to the client; the type must implement Borsh in the same order the receiver expects.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 103 (InstructionDidNotSerialize) means an instruction struct or its data could not be serialized to bytes."
      },
      {
        "b": "Most common cause.",
        "t": "A custom struct passed through a CPI is missing #[derive(AnchorSerialize)] or uses a field type Borsh cannot encode."
      },
      {
        "b": "The fix.",
        "t": "Derive AnchorSerialize and AnchorDeserialize on every type that crosses a CPI or is returned."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "Serialization happens when Anchor builds instruction data for a CPI or returns a value to the client; the type must implement Borsh in the same order the receiver expects."
        ],
        "code": {
          "lines": [
            "// CPI data must be built from a type that derives AnchorSerialize",
            "#[derive(AnchorSerialize, AnchorDeserialize)]",
            "pub struct SwapArgs { pub amount: u64, pub min_out: u64 }",
            "",
            "let data = SwapArgs { amount, min_out }.try_to_vec()?;",
            "// a type without the derive fails to serialize -> 103"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A custom struct passed through a CPI is missing #[derive(AnchorSerialize)] or uses a field type Borsh cannot encode.",
          "A HashMap or a float is used in instruction data; Borsh has no encoding for either.",
          "The crate has two versions of anchor-lang and the trait imported is from the other version."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Derive AnchorSerialize and AnchorDeserialize on every type that crosses a CPI or is returned.",
          "Replace HashMap with Vec of key-value pairs and floats with integer basis points or scaled integers.",
          "Check Cargo.toml for a single anchor-lang version across the program and its dependencies."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 103 InstructionDidNotSerialize?",
        "a": "Anchor error 103 (InstructionDidNotSerialize) means an instruction struct or its data could not be serialized to bytes. In practice it appears when a program builds a CPI instruction from a Rust type that does not implement AnchorSerialize correctly, when an enum or Option value has no valid Borsh encoding, or when a handler's return value is not serializable by the generated caller."
      },
      {
        "q": "Is 103 common in normal transactions?",
        "a": "No. Ordinary transactions only send instruction data and hit 102 if it is malformed. 103 shows up in programs that build CPIs or return serialized structs."
      },
      {
        "q": "Why would an enum fail?",
        "a": "Each variant is serialized with a one-byte tag in declaration order. If the sender and receiver disagree on the variant order, the bytes are not valid for the receiver's enum."
      },
      {
        "q": "Does a String field serialize fine?",
        "a": "Yes, Borsh writes a u32 length followed by UTF-8 bytes. Very large strings can exceed the transaction size limit instead of failing here."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2003-constraintraw",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2003 ConstraintRaw?",
    "shortQ": "Anchor error 2003 (ConstraintRaw) means a raw constraint expression written as constraint = <expression> on an account field evaluated to false. Anchor evaluates that expression during account validation, so the error usually comes from a comparison against the wrong field, an owner or key you did not pass, or an expression that reads account data before the account was initialized.",
    "title": "Anchor Error 2003 ConstraintRaw: Custom Expression Returned False | AutoCat",
    "desc": "Anchor error 2003 (ConstraintRaw) means a raw constraint expression written as constraint =  on an account field evaluated to false.",
    "keywords": "solana anchor error 2003 constraintraw, solana · anchor errors, why does anchor return error 2003 constraintraw",
    "lede": "A raw constraint is any boolean expression Ancho puts on an account; false is reported as 2003 with no other detail, so you have to read the expression itself.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2003 (ConstraintRaw) means a raw constraint expression written as constraint = <expression> on an account field evaluated to false."
      },
      {
        "b": "Most common cause.",
        "t": "The expression compares a Pubkey with a key that is read from a different account than the client thinks."
      },
      {
        "b": "The fix.",
        "t": "Add a custom error after @ on the constraint so the failure names the reason instead of bare 2003."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "A raw constraint is any boolean expression Ancho puts on an account; false is reported as 2003 with no other detail, so you have to read the expression itself."
        ],
        "code": {
          "lines": [
            "#[account(",
            "  mut,",
            "  constraint = vault.owner == authority.key() @ VaultError::WrongOwner",
            ")]",
            "pub vault: Account<'info, Vault>,",
            "",
            "// expression false -> error 2003 ConstraintRaw (or the custom @ error)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The expression compares a Pubkey with a key that is read from a different account than the client thinks.",
          "The account is read before its data is initialized, so the field being compared is zero.",
          "A numeric comparison uses the wrong type or scale, so a boundary value fails even though the value looks right."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add a custom error after @ on the constraint so the failure names the reason instead of bare 2003.",
          "Log the compared values during a local test with msg! before the constraint, then compare them with the client input.",
          "Move checks that need parsed account data into the handler body where you can return a descriptive error."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2003 ConstraintRaw?",
        "a": "Anchor error 2003 (ConstraintRaw) means a raw constraint expression written as constraint = <expression> on an account field evaluated to false. Anchor evaluates that expression during account validation, so the error usually comes from a comparison against the wrong field, an owner or key you did not pass, or an expression that reads account data before the account was initialized."
      },
      {
        "q": "Is ConstraintRaw the same as require!?",
        "a": "They look similar but require! returns 2500 RequireViolated, while a constraint = expression on an account field returns 2003 ConstraintRaw."
      },
      {
        "q": "Can a raw constraint read another account?",
        "a": "Yes, it is a Rust expression in the Accounts struct's scope, so it can reference other fields of the struct as long as the types match."
      },
      {
        "q": "Why does adding a custom error change the code?",
        "a": "With @ the program returns your ErrorCode (6000 and up) instead of 2003; without it Anchor reports the generic constraint error."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2007-constraintexecutable",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2007 ConstraintExecutable?",
    "shortQ": "Anchor error 2007 (ConstraintExecutable) means an account marked executable = true is not an executable program account. It appears when the account passed is a wallet, a PDA data account or a program id on another cluster, because those have executable set to false; only accounts that hold deployed BPF bytecode are executable.",
    "title": "Anchor Error 2007 ConstraintExecutable: Account Is Not a Program | AutoCat",
    "desc": "Anchor error 2007 (ConstraintExecutable) means an account marked executable = true is not an executable program account.",
    "keywords": "solana anchor error 2007 constraintexecutable, solana · anchor errors, why does anchor return error 2007 constraintexecutable",
    "lede": "The runtime sets the executable flag on program accounts only; Anchor checks that flag when the struct demands it, usually for a CPI target program.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2007 (ConstraintExecutable) means an account marked executable = true is not an executable program account."
      },
      {
        "b": "Most common cause.",
        "t": "The client passed the program data account (the ProgramData PDA) instead of the program id account."
      },
      {
        "b": "The fix.",
        "t": "Pass the program id account itself, and for upgradeable programs read the data address from its ProgramData header."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "The runtime sets the executable flag on program accounts only; Anchor checks that flag when the struct demands it, usually for a CPI target program."
        ],
        "code": {
          "lines": [
            "#[account(executable)]",
            "/// CHECK: CPI target",
            "pub target_program: UncheckedAccount<'info>,",
            "",
            "// target_program.executable must be true",
            "// a wallet or data PDA has executable = false -> 2007"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client passed the program data account (the ProgramData PDA) instead of the program id account.",
          "The program id belongs to another cluster, so the account is empty and not executable on this one.",
          "A typo in the program id points at a normal wallet address that exists but holds no bytecode."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass the program id account itself, and for upgradeable programs read the data address from its ProgramData header.",
          "Read the account first and check executable, owner and owner program id before calling.",
          "Pin the expected program id in a constant so a typo cannot turn into a different account."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2007 ConstraintExecutable?",
        "a": "Anchor error 2007 (ConstraintExecutable) means an account marked executable = true is not an executable program account. It appears when the account passed is a wallet, a PDA data account or a program id on another cluster, because those have executable set to false; only accounts that hold deployed BPF bytecode are executable."
      },
      {
        "q": "Can a data account be executable?",
        "a": "No. The runtime only allows the BPF loader or a loader program to assign the executable flag, and only to accounts that hold a valid program."
      },
      {
        "q": "Why does the client show the program exists?",
        "a": "An account can exist on the cluster as an ordinary system account. The executable flag is a separate bit that only deployed programs carry."
      },
      {
        "q": "Does an upgradeable program change this check?",
        "a": "No. The program id account stays executable; its ProgramData account holds the bytecode and is not executable."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2008-constraintstate",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2008 ConstraintState?",
    "shortQ": "Anchor error 2008 (ConstraintState) means a constraint on an enum state field, written like state = State::Active, did not match the account's current value. It appears when the account is in another phase such as Paused, Closed or Pending, or when the enum in the account data was written with a different variant order than the program expects.",
    "title": "Anchor Error 2008 ConstraintState: Enum State Does Not Match | AutoCat",
    "desc": "Anchor error 2008 (ConstraintState) means a constraint on an enum state field, written like state = State::Active, did not match the account's current value.",
    "keywords": "solana anchor error 2008 constraintstate, solana · anchor errors, why does anchor return error 2008 constraintstate",
    "lede": "Anchor compares the account's stored state field with the named variant before the handler runs, so a wrong phase fails with 2008.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2008 (ConstraintState) means a constraint on an enum state field, written like state = State::Active, did not match the account's current value."
      },
      {
        "b": "Most common cause.",
        "t": "The instruction that should have moved the account to Active never ran or failed, so it is still Initialized."
      },
      {
        "b": "The fix.",
        "t": "Read the account's state byte first and confirm which variant it holds before calling."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "Anchor compares the account's stored state field with the named variant before the handler runs, so a wrong phase fails with 2008."
        ],
        "code": {
          "lines": [
            "#[account(state = State::Active)]",
            "pub pool: Account<'info, Pool>,",
            "",
            "#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq)]",
            "pub enum State { Initialized, Active, Paused, Closed }",
            "",
            "// pool.state = Paused -> 2008 ConstraintState"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The instruction that should have moved the account to Active never ran or failed, so it is still Initialized.",
          "A previous handler set Paused and no resume step has been called.",
          "The enum variants were reordered in a new deployment while the stored accounts kept the old tag byte."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the account's state byte first and confirm which variant it holds before calling.",
          "Run the transition instruction that moves the state to the one the constraint expects.",
          "Never reorder or remove enum variants in a live account type; append new variants at the end."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2008 ConstraintState?",
        "a": "Anchor error 2008 (ConstraintState) means a constraint on an enum state field, written like state = State::Active, did not match the account's current value. It appears when the account is in another phase such as Paused, Closed or Pending, or when the enum in the account data was written with a different variant order than the program expects."
      },
      {
        "q": "How is the enum stored?",
        "a": "Borsh writes a one-byte tag equal to the variant index in declaration order, followed by the variant's fields if it has any."
      },
      {
        "q": "Can I skip the state constraint?",
        "a": "You can, but then the handler has to check the state itself and return a clear error; the constraint is only a convenience."
      },
      {
        "q": "Does 2008 also apply to a bool field?",
        "a": "A constraint on a bool field can be written as a raw expression, which fails with 2003; the state attribute is for enum fields."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Why does Anchor init fail with insufficient lamports for rent?",
        "d": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2009-constraintassociated",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2009 ConstraintAssociated?",
    "shortQ": "Anchor error 2009 (ConstraintAssociated) means an account declared as the associated token account of a wallet and mint does not equal the address derived by the Associated Token Account program. The client passed a different token account, the mint or owner does not match, or the token program used is Token-2022 while the constraint was derived for the classic SPL Token program.",
    "title": "Anchor Error 2009 ConstraintAssociated: ATA Mismatch | AutoCat",
    "desc": "Anchor error 2009 (ConstraintAssociated) means an account declared as the associated token account of a wallet and mint does not equal the address derived by the Associated Token Account program.",
    "keywords": "solana anchor error 2009 constraintassociated, solana · anchor errors, why does anchor return error 2009 constraintassociated",
    "lede": "Anchor derives the expected ATA from the wallet, the mint and the token program, then compares it with the account key you passed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2009 (ConstraintAssociated) means an account declared as the associated token account of a wallet and mint does not equal the address derived by the Associated Token Account program."
      },
      {
        "b": "Most common cause.",
        "t": "The wallet holds a token account for the same mint created manually, not the canonical ATA."
      },
      {
        "b": "The fix.",
        "t": "Derive the address with getAssociatedTokenAddressSync(mint, owner, true/false, tokenProgram) and pass that exact key."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Anchor derives the expected ATA from the wallet, the mint and the token program, then compares it with the account key you passed."
        ],
        "code": {
          "lines": [
            "#[account(associated_token::mint = mint, associated_token::authority = owner)]",
            "pub token_account: Account<'info, TokenAccount>,",
            "",
            "// expected = getAssociatedTokenAddressSync(mint, owner, false, tokenProgramId)",
            "// classic SPL Token program vs Token-2022 -> different address -> 2009"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet holds a token account for the same mint created manually, not the canonical ATA.",
          "The mint's token program is Token-2022 but the client derived the address with the classic SPL Token program id.",
          "The owner in the constraint is a PDA, and the client derived the ATA with allowOwnerOffCurve left false."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Derive the address with getAssociatedTokenAddressSync(mint, owner, true/false, tokenProgram) and pass that exact key.",
          "Look up which token program owns the mint: the owner of the mint account decides which ATA program to use.",
          "For a PDA owner, set allowOwnerOffCurve to true in the client derivation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2009 ConstraintAssociated?",
        "a": "Anchor error 2009 (ConstraintAssociated) means an account declared as the associated token account of a wallet and mint does not equal the address derived by the Associated Token Account program. The client passed a different token account, the mint or owner does not match, or the token program used is Token-2022 while the constraint was derived for the classic SPL Token program."
      },
      {
        "q": "What about 2010 ConstraintAssociatedInit?",
        "a": "2010 is the init variant: the ATA is being created in the same instruction. It fails when the associated token account already exists or the derivation inputs are wrong."
      },
      {
        "q": "Can two token programs make two ATAs for one mint?",
        "a": "A mint belongs to one token program, so the canonical ATA is derived with that program's id. Passing the other program id gives a different address and 2009."
      },
      {
        "q": "Is the ATA check the same as owning the token account?",
        "a": "No. 2009 is only the address comparison. The account type also checks its owner program and data layout."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2010-constraintassociatedinit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2010 ConstraintAssociatedInit?",
    "shortQ": "Anchor error 2010 (ConstraintAssociatedInit) is the init form of the associated token account constraint: Anchor tried to create the ATA during account validation and the creation failed. The most common reasons are that the account already exists, the mint or owner in the constraint differs from the account passed, or the payer is missing or not a signer.",
    "title": "Anchor Error 2010 ConstraintAssociatedInit: ATA Init Failed | AutoCat",
    "desc": "Anchor error 2010 (ConstraintAssociatedInit) is the init form of the associated token account constraint: Anchor tried to create the ATA during account validation and the creation failed.",
    "keywords": "solana anchor error 2010 constraintassociatedinit, solana · anchor errors, why does anchor return error 2010 constraintassociatedinit",
    "lede": "With associated_token::init Anchor builds an idempotent create-ATA instruction; the runtime rejects it and the error surfaces as 2010.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2010 (ConstraintAssociatedInit) is the init form of the associated token account constraint: Anchor tried to create the ATA during account validation and the creation failed."
      },
      {
        "b": "Most common cause.",
        "t": "The ATA already exists from an earlier run and this constraint is init rather than init_if_needed."
      },
      {
        "b": "The fix.",
        "t": "Check the ATA address with getAccountInfo; if it exists, use the normal associated_token::mint constraint without init."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "With associated_token::init Anchor builds an idempotent create-ATA instruction; the runtime rejects it and the error surfaces as 2010."
        ],
        "code": {
          "lines": [
            "#[account(",
            "  init,",
            "  payer = payer,",
            "  associated_token::mint = mint,",
            "  associated_token::authority = owner",
            ")]",
            "pub token_account: Account<'info, TokenAccount>,",
            "#[account(mut)] pub payer: Signer<'info>,",
            "pub system_program: Program<'info, System>,"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The ATA already exists from an earlier run and this constraint is init rather than init_if_needed.",
          "The Passed account is an ATA for another owner or mint, so the derived expected address does not equal the key.",
          "The payer account is missing from the Accounts struct or is not marked mut, so the create instruction cannot charge rent."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the ATA address with getAccountInfo; if it exists, use the normal associated_token::mint constraint without init.",
          "When re-running a flow, switch to init_if_needed only after confirming re-initialization is harmless.",
          "Include the payer as a mutable signer and the System Program plus the right token program in the Accounts struct."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2010 ConstraintAssociatedInit?",
        "a": "Anchor error 2010 (ConstraintAssociatedInit) is the init form of the associated token account constraint: Anchor tried to create the ATA during account validation and the creation failed. The most common reasons are that the account already exists, the mint or owner in the constraint differs from the account passed, or the payer is missing or not a signer."
      },
      {
        "q": "Is 2010 reported by the ATA program itself?",
        "a": "The ATA program's error is wrapped by Anchor as a custom error during constraint initialization. The number 2010 is Anchor's ConstraintAssociatedInit, not the ATA program's code."
      },
      {
        "q": "Why does using Token-2022 flip the error?",
        "a": "The ATA for a Token-2022 mint is derived with the Token-2022 program id. A constraint that names the classic token program fails to create it."
      },
      {
        "q": "Does init_if_needed exist for associated tokens?",
        "a": "Yes, init_if_needed works with the associated_token constraints, and it skips creation when the ATA already exists."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Why does Anchor init fail with insufficient lamports for rent?",
        "d": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2013-constraintzero",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2013 ConstraintZero?",
    "shortQ": "Anchor error 2013 (ConstraintZero) means a constraint expected the account's data or lamports to be zero and they were not. It is used to prove an account is fresh before initialization; the account already held data, was funded earlier, or is a re-used closed account whose bytes were not zeroed.",
    "title": "Anchor Error 2013 ConstraintZero: Account Data Was Not Zeroed | AutoCat",
    "desc": "Anchor error 2013 (ConstraintZero) means a constraint expected the account's data or lamports to be zero and they were not.",
    "keywords": "solana anchor error 2013 constraintzero, solana · anchor errors, why does anchor return error 2013 constraintzero",
    "lede": "The zero constraint is a freshness check: the runtime requires the account's lamports or data to be all zero before the program treats it as new.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2013 (ConstraintZero) means a constraint expected the account's data or lamports to be zero and they were not."
      },
      {
        "b": "Most common cause.",
        "t": "The account was funded before the zero-copy initialization, so it already has lamports or non-zero bytes."
      },
      {
        "b": "The fix.",
        "t": "Initialize the zero-copy account in the same instruction that creates it, before any other writer touches it."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The zero constraint is a freshness check: the runtime requires the account's lamports or data to be all zero before the program treats it as new."
        ],
        "code": {
          "lines": [
            "#[account(zero)]",
            "pub state: AccountLoader<'info, State>,",
            "",
            "// account.data must be all zero bytes and lamports not zero",
            "// a re-funded closed account with old bytes -> 2013 ConstraintZero"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account was funded before the zero-copy initialization, so it already has lamports or non-zero bytes.",
          "A closed account was reopened by sending lamports to its address; the old data or owner state confuses the zero check.",
          "An instruction that writes to the account ran twice, and the second run found it no longer zero."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Initialize the zero-copy account in the same instruction that creates it, before any other writer touches it.",
          "Create a fresh keypair for each initialization instead of reusing a closed account's address.",
          "Read lamports and the first bytes with getAccountInfo before sending, and treat any non-zero value as already used."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2013 ConstraintZero?",
        "a": "Anchor error 2013 (ConstraintZero) means a constraint expected the account's data or lamports to be zero and they were not. It is used to prove an account is fresh before initialization; the account already held data, was funded earlier, or is a re-used closed account whose bytes were not zeroed."
      },
      {
        "q": "What is the difference between zero and init?",
        "a": "init allocates space and writes the discriminator for Borsh accounts. The zero constraint is paired with AccountLoader and requires the account to exist with all-zero data."
      },
      {
        "q": "Can an attacker pre-fund a fresh account?",
        "a": "Yes. That is the classic initialization griefing: the address is known in advance, so someone can send lamports and make the zero check fail."
      },
      {
        "q": "Does zero require lamports to be zero too?",
        "a": "The check is on data and on the account being system-owned with no data; lamports may be non-zero only when they cover the account's rent."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2015-constrainttokenowner",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2015 ConstraintTokenOwner?",
    "shortQ": "Anchor error 2015 (ConstraintTokenOwner) means a token account's authority or owner field does not match the account named in the constraint. The token account is owned by a different wallet or PDA than the instruction expects, which usually means the client passed an account from another wallet, a delegate where the owner was expected, or a mint address instead of the token account.",
    "title": "Anchor Error 2015 ConstraintTokenOwner: Token Account Authority | AutoCat",
    "desc": "Anchor error 2015 (ConstraintTokenOwner) means a token account's authority or owner field does not match the account named in the constraint.",
    "keywords": "solana anchor error 2015 constrainttokenowner, solana · anchor errors, why does anchor return error 2015 constrainttokenowner",
    "lede": "Anchor reads the token account's owner field and compares it with the key in the constraint; a mismatch reports 2015 before the handler runs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2015 (ConstraintTokenOwner) means a token account's authority or owner field does not match the account named in the constraint."
      },
      {
        "b": "Most common cause.",
        "t": "The wallet connected to the page is not the token account's owner, for example when using a fresh burner wallet."
      },
      {
        "b": "The fix.",
        "t": "Read the token account with getAccountInfo and compare its owner field with the wallet you intend to sign."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Anchor reads the token account's owner field and compares it with the key in the constraint; a mismatch reports 2015 before the handler runs."
        ],
        "code": {
          "lines": [
            "#[account(token::mint = mint, token::authority = owner)]",
            "pub token_account: Account<'info, TokenAccount>,",
            "pub owner: Signer<'info>,",
            "",
            "// TokenAccount.owner (the authority pubkey) must equal owner.key()",
            "// a delegated token account still names the original owner here"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet connected to the page is not the token account's owner, for example when using a fresh burner wallet.",
          "The constraint points at a delegate or a different authority than the stored token account owner.",
          "The account passed is the mint or the wallet instead of the associated token account, so its owner field is not a pubkey match."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the token account with getAccountInfo and compare its owner field with the wallet you intend to sign.",
          "Use the associated token account derived from the connected wallet and the mint, so the owner matches by construction.",
          "For PDA-owned token accounts, pass the PDA as a readonly account and mark the authority constraint accordingly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2015 ConstraintTokenOwner?",
        "a": "Anchor error 2015 (ConstraintTokenOwner) means a token account's authority or owner field does not match the account named in the constraint. The token account is owned by a different wallet or PDA than the instruction expects, which usually means the client passed an account from another wallet, a delegate where the owner was expected, or a mint address instead of the token account."
      },
      {
        "q": "Is this the same as the token account's program owner?",
        "a": "No. A token account has two owners: the token program that owns the account data (the Token Program or Token-2022) and the authority pubkey stored inside. 2015 checks the authority field."
      },
      {
        "q": "Why does it pass in tests?",
        "a": "Tests generate the token account with the same keypair that signs. A browser wallet may be a different key than the account being read."
      },
      {
        "q": "What if the authority is a multisig?",
        "a": "The token account owner is the multisig address. Pass the multisig account as the authority and let the multisig program approve the transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2016-constraintmintmintauthority",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2016 ConstraintMintMintAuthority?",
    "shortQ": "Anchor error 2016 (ConstraintMintMintAuthority) means the mint's current mint authority does not equal the authority named in the constraint. The mint may have had its authority transferred or revoked, or the constraint names a different account than the one that actually controls the mint.",
    "title": "Anchor Error 2016: Mint Authority Constraint Violated | AutoCat",
    "desc": "Anchor error 2016 (ConstraintMintMintAuthority) means the mint's current mint authority does not equal the authority named in the constraint.",
    "keywords": "solana anchor error 2016 constraintmintmintauthority, solana · anchor errors, why does anchor return error 2016 constraintmintmintauthority",
    "lede": "Anchor reads the mint account's mint_authority option and compares it with the authority account in the constraint before the handler runs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2016 (ConstraintMintMintAuthority) means the mint's current mint authority does not equal the authority named in the constraint."
      },
      {
        "b": "Most common cause.",
        "t": "The mint authority was already revoked or moved to a multisig or PDA, so the named admin no longer matches."
      },
      {
        "b": "The fix.",
        "t": "Read the mint with spl-token display or getAccountInfo and check its mint authority field first."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Anchor reads the mint account's mint_authority option and compares it with the authority account in the constraint before the handler runs."
        ],
        "code": {
          "lines": [
            "#[account(mint::authority = admin, mint::decimals = 6)]",
            "pub mint: Account<'info, Mint>,",
            "pub admin: Signer<'info>,",
            "",
            "// mint.mint_authority = revoked (None) or another key -> 2016"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The mint authority was already revoked or moved to a multisig or PDA, so the named admin no longer matches.",
          "The mint address is a copy of another mint whose authority is a different wallet.",
          "The constraint names the token account owner instead of the mint authority."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the mint with spl-token display or getAccountInfo and check its mint authority field first.",
          "Use the account that actually holds mint authority in the constraint, for example the multisig or PDA.",
          "If the authority was revoked, minting is impossible by design and a new mint is the only route."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2016 ConstraintMintMintAuthority?",
        "a": "Anchor error 2016 (ConstraintMintMintAuthority) means the mint's current mint authority does not equal the authority named in the constraint. The mint may have had its authority transferred or revoked, or the constraint names a different account than the one that actually controls the mint."
      },
      {
        "q": "Can a mint authority be set to None?",
        "a": "Yes. Revoking sets mint_authority to None permanently; no program can mint again and any constraint naming an authority then fails with 2016."
      },
      {
        "q": "Is 2016 checked on the mint or the token account?",
        "a": "On the mint. The token account has an owner authority, checked by ConstraintTokenOwner (2015) instead."
      },
      {
        "q": "Does the token program id matter?",
        "a": "Not for this check. Anchor compares the authority value on the mint; the mint type separately checks that the token program owns the mint."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2017-constraintmintfreezeauthority",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2017 ConstraintMintFreezeAuthority?",
    "shortQ": "Anchor error 2017 (ConstraintMintFreezeAuthority) means the mint's freeze authority does not match the account named in the constraint. Freeze authority is optional, so a mint whose freeze authority was revoked returns None and fails a constraint that expects a key.",
    "title": "Anchor Error 2017: Mint Freeze Authority Constraint | AutoCat",
    "desc": "Anchor error 2017 (ConstraintMintFreezeAuthority) means the mint's freeze authority does not match the account named in the constraint.",
    "keywords": "solana anchor error 2017 constraintmintfreezeauthority, solana · anchor errors, why does anchor return error 2017 constraintmintfreezeauthority",
    "lede": "Anchor compares the mint's freeze_authority option with the constraint authority; None or a different key reports 2017.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2017 (ConstraintMintFreezeAuthority) means the mint's freeze authority does not match the account named in the constraint."
      },
      {
        "b": "Most common cause.",
        "t": "The freeze authority was revoked to make the token non-freezable and the constraint still expects a signer."
      },
      {
        "b": "The fix.",
        "t": "Check the mint's freeze authority field before choosing the constraint; drop the constraint if the authority is None."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "Anchor compares the mint's freeze_authority option with the constraint authority; None or a different key reports 2017."
        ],
        "code": {
          "lines": [
            "#[account(mint::freeze_authority = admin)]",
            "pub mint: Account<'info, Mint>,",
            "pub admin: Signer<'info>,",
            "",
            "// freeze_authority = None (revoked) -> 2017"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The freeze authority was revoked to make the token non-freezable and the constraint still expects a signer.",
          "Freeze authority sits with a different wallet or multisig than the one passed.",
          "A Token-2022 mint with a PermanentDelegate has no freeze authority at all."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the mint's freeze authority field before choosing the constraint; drop the constraint if the authority is None.",
          "Pass the actual freeze authority account, or a multisig that controls it.",
          "For new mints decide freeze authority at creation, since adding it later is impossible."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2017 ConstraintMintFreezeAuthority?",
        "a": "Anchor error 2017 (ConstraintMintFreezeAuthority) means the mint's freeze authority does not match the account named in the constraint. Freeze authority is optional, so a mint whose freeze authority was revoked returns None and fails a constraint that expects a key."
      },
      {
        "q": "Does a null freeze authority mean the token cannot be frozen?",
        "a": "Yes. With no freeze authority no account can freeze token accounts; that is the common honeypot check."
      },
      {
        "q": "Is freeze authority the same as the token account freeze state?",
        "a": "No. The mint's freeze authority can freeze accounts; whether a particular account is frozen is stored on the token account."
      },
      {
        "q": "Why does Token-2022 permanent delegate matter here?",
        "a": "A permanent delegate can move or burn tokens without the owner, so a mint may leave freeze authority empty while still retaining control."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      },
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2018-constraintmintdecimals",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2018 ConstraintMintDecimals?",
    "shortQ": "Anchor error 2018 (ConstraintMintDecimals) means the mint's decimals value does not equal the number named in the mint::decimals constraint. Decimals are fixed at mint creation, so this is usually a wrong mint address or a test that assumed six decimals for a token that uses a different value.",
    "title": "Anchor Error 2018 ConstraintMintDecimals: Decimals Mismatch | AutoCat",
    "desc": "Anchor error 2018 (ConstraintMintDecimals) means the mint's decimals value does not equal the number named in the mint::decimals constraint.",
    "keywords": "solana anchor error 2018 constraintmintdecimals, solana · anchor errors, why does anchor return error 2018 constraintmintdecimals",
    "lede": "Anchor compares the mint account's decimals byte with the constant in the constraint, and the amount math in the handler assumes the same value.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2018 (ConstraintMintDecimals) means the mint's decimals value does not equal the number named in the mint::decimals constraint."
      },
      {
        "b": "Most common cause.",
        "t": "The client passed a different mint than the one the program expects, with a different decimals value."
      },
      {
        "b": "The fix.",
        "t": "Read the mint's decimals field (spl-token display) and match the constraint or the mint to it."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Anchor compares the mint account's decimals byte with the constant in the constraint, and the amount math in the handler assumes the same value."
        ],
        "code": {
          "lines": [
            "#[account(mint::decimals = 9)]",
            "pub mint: Account<'info, Mint>,",
            "",
            "// USDC-like mint with 6 decimals against decimals = 9 -> 2018",
            "// one whole token = 10^decimals base units"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client passed a different mint than the one the program expects, with a different decimals value.",
          "The program was written for a 9-decimal mint and is being used with a 6-decimal stablecoin.",
          "A test mint created with the default 6 decimals is compared against a constraint of 9."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the mint's decimals field (spl-token display) and match the constraint or the mint to it.",
          "Convert UI amounts with 10 ** decimals from the mint, never a hard-coded number.",
          "If multiple mints are supported, compare decimals in the handler and return a clear custom error."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2018 ConstraintMintDecimals?",
        "a": "Anchor error 2018 (ConstraintMintDecimals) means the mint's decimals value does not equal the number named in the mint::decimals constraint. Decimals are fixed at mint creation, so this is usually a wrong mint address or a test that assumed six decimals for a token that uses a different value."
      },
      {
        "q": "Can decimals be changed after mint creation?",
        "a": "No. The decimals field is fixed in the mint account, and SPL Token has no instruction to change it."
      },
      {
        "q": "How do decimals affect amount math?",
        "a": "A raw amount of 1,000,000 is 1.0 token at 6 decimals and 0.001 token at 9. Using the wrong decimals is off by 1,000x."
      },
      {
        "q": "Does Token-2022 add scale changes?",
        "a": "The scaled UI amount and interest-bearing extensions adjust the displayed amount, but the stored decimals byte does not change."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Why does Anchor init fail with insufficient lamports for rent?",
        "d": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2019-constraintspace",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2019 ConstraintSpace?",
    "shortQ": "Anchor error 2019 (ConstraintSpace) means an account's data length does not equal the number in a space constraint, written as #[account(space = N)]. Anchor compares the account's exact byte length with N, so a space that is one byte off or an account grown by realloc fails the check.",
    "title": "Anchor Error 2019 ConstraintSpace: Account Data Length Mismatch | AutoCat",
    "desc": "Anchor error 2019 (ConstraintSpace) means an account's data length does not equal the number in a space constraint, written as #[account(space = N)].",
    "keywords": "solana anchor error 2019 constraintspace, solana · anchor errors, why does anchor return error 2019 constraintspace",
    "lede": "The space constraint is an equality check on data length; Anchor reports 2019 when data_len() differs from the declared number.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2019 (ConstraintSpace) means an account's data length does not equal the number in a space constraint, written as #[account(space = N)]."
      },
      {
        "b": "Most common cause.",
        "t": "The account was created with an older struct layout and has a different length than the current space constant."
      },
      {
        "b": "The fix.",
        "t": "Check the account data length with getAccountInfo and compare it with 8 + INIT_SPACE."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "The space constraint is an equality check on data length; Anchor reports 2019 when data_len() differs from the declared number."
        ],
        "code": {
          "lines": [
            "#[account(space = 8 + 32 + 8)]",
            "pub record: Account<'info, Record>,",
            "",
            "// data length must equal exactly 48",
            "// 49 bytes after a realloc or old layout -> 2019"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The account was created with an older struct layout and has a different length than the current space constant.",
          "The space expression forgot the 8-byte Anchor discriminator.",
          "A realloc grew the account earlier and the constraint was not updated."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the account data length with getAccountInfo and compare it with 8 + INIT_SPACE.",
          "Use #[derive(InitSpace)] and the INIT_SPACE constant instead of a hand-counted number.",
          "Use space >= N style checks in the handler if the account may be larger than the minimum."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2019 ConstraintSpace?",
        "a": "Anchor error 2019 (ConstraintSpace) means an account's data length does not equal the number in a space constraint, written as #[account(space = N)]. Anchor compares the account's exact byte length with N, so a space that is one byte off or an account grown by realloc fails the check."
      },
      {
        "q": "Is space checked on init accounts?",
        "a": "Yes. With init Anchor allocates exactly the declared space. A mismatch between the struct size and the space slips until Borsh fails with 3003 or 3004."
      },
      {
        "q": "How is space calculated for a struct?",
        "a": "Add 8 bytes of discriminator plus the serialized size of each field; #[derive(InitSpace)] generates the constant for you."
      },
      {
        "q": "Does space include the discriminator?",
        "a": "The space attribute is the total account size, which includes the 8-byte discriminator when using init."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      },
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2020-constraintaccountisnone",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2020 ConstraintAccountIsNone?",
    "shortQ": "Anchor error 2020 (ConstraintAccountIsNone) means a constraint refers to an optional account in the Accounts struct that was passed as None. Anchor only reports this when a constraint needs that account to exist, for example a has_one or close target that is optional.",
    "title": "Anchor Error 2020: Optional Account Is None | AutoCat",
    "desc": "Anchor error 2020 (ConstraintAccountIsNone) means a constraint refers to an optional account in the Accounts struct that was passed as None.",
    "keywords": "solana anchor error 2020 constraintaccountisnone, solana · anchor errors, why does anchor return error 2020 constraintaccountisnone",
    "lede": "A field typed Option<Account<...>> may be omitted by the client; constraints on it cannot run, so Anchor returns 2020.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2020 (ConstraintAccountIsNone) means a constraint refers to an optional account in the Accounts struct that was passed as None."
      },
      {
        "b": "Most common cause.",
        "t": "The client omitted an optional account while a constraint on it required it."
      },
      {
        "b": "The fix.",
        "t": "Use Option only for accounts that are truly optional, and make constrained accounts required."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "A field typed Option<Account<...>> may be omitted by the client; constraints on it cannot run, so Anchor returns 2020."
        ],
        "code": {
          "lines": [
            "#[account(",
            "  mut,",
            "  close = receiver",
            ")]",
            "pub receiver: Option<AccountInfo<'info>>,",
            "",
            "// client sent null for receiver -> 2020"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client omitted an optional account while a constraint on it required it.",
          "The Accounts struct declares Option<Account> but the handler assumes the account is present.",
          "A remaining account that was expected as a fixed field is missing from the instruction."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use Option only for accounts that are truly optional, and make constrained accounts required.",
          "If the account is required, change the type to AccountInfo<'info> so a missing account fails earlier with a clear error.",
          "On the client, always pass the address for optional accounts that a constraint touches."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2020 ConstraintAccountIsNone?",
        "a": "Anchor error 2020 (ConstraintAccountIsNone) means a constraint refers to an optional account in the Accounts struct that was passed as None. Anchor only reports this when a constraint needs that account to exist, for example a has_one or close target that is optional."
      },
      {
        "q": "How do I pass None on the client?",
        "a": "Pass the program id or null in the accounts object, that is how Anchor encodes an omitted optional account."
      },
      {
        "q": "Why use Option at all?",
        "a": "It lets one instruction work with or without an account, for example an optional referrer or a token account. Any constraint on it must only be used when it is required."
      },
      {
        "q": "Is the error the same for a missing fixed account?",
        "a": "No. A missing required account usually gives AccountNotEnoughKeys (3005)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2500-requireviolated",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 2500 RequireViolated?",
    "shortQ": "Anchor error 2500 (RequireViolated) means a require!(condition) check in the handler evaluated to false. It is Anchor's assertion error; the message printed in the logs after the error line is the text you passed as the second argument, so read the logs to see which require! failed.",
    "title": "Anchor Error 2500 RequireViolated: require! Failed | AutoCat",
    "desc": "Anchor error 2500 (RequireViolated) means a require!(condition) check in the handler evaluated to false.",
    "keywords": "solana anchor error 2500 requireviolated, solana · anchor errors, why does anchor return error 2500 requireviolated",
    "lede": "require! returns ErrorCode::RequireViolated with your message when the condition is false, stopping the instruction before any state change commits.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2500 (RequireViolated) means a require!(condition) check in the handler evaluated to false."
      },
      {
        "b": "Most common cause.",
        "t": "The client passed an amount or parameter outside the documented range."
      },
      {
        "b": "The fix.",
        "t": "Read the log line after the error: it carries the message from the failed require!."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "require! returns ErrorCode::RequireViolated with your message when the condition is false, stopping the instruction before any state change commits."
        ],
        "code": {
          "lines": [
            "require!(amount > 0, PoolError::ZeroAmount);",
            "require!(clock.unix_timestamp < deadline, \"deadline passed\");",
            "",
            "// false -> Error Code: RequireViolated (2500)",
            "// logs show the message: \"deadline passed\""
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client passed an amount or parameter outside the documented range.",
          "A timestamp or slot deadline was compared with the wrong clock source.",
          "The condition reads an account field that was never initialized and is still zero."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the log line after the error: it carries the message from the failed require!.",
          "Add distinct messages to each require! so the failing check is unambiguous.",
          "For numeric bounds prefer require_eq!, require_neq! or custom error codes so the code narrows the fault."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 2500 RequireViolated?",
        "a": "Anchor error 2500 (RequireViolated) means a require!(condition) check in the handler evaluated to false. It is Anchor's assertion error; the message printed in the logs after the error line is the text you passed as the second argument, so read the logs to see which require! failed."
      },
      {
        "q": "Is require! the same as Rust assert!?",
        "a": "Similar, but require! returns an Anchor program error with the given message instead of panicking, so the transaction fails cleanly with 2500."
      },
      {
        "q": "What does require_eq! return?",
        "a": "require_eq!(a, b) returns 2501 RequireEqViolated, and require_neq! returns 2503 RequireNeqViolated; require_keys_eq! returns 2502."
      },
      {
        "q": "Why is my custom message missing?",
        "a": "If you pass an error code instead of a string, the message comes from the error enum. A plain string is logged as Program log lines right after the error."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      },
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2501-requireeqviolated",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "What does Anchor error 2501 RequireEqViolated mean?",
    "shortQ": "Anchor error 2501 (RequireEqViolated) means a require_eq!(a, b) check in the handler found the two values different. Anchor logs the message you passed, so the logs show which equality check failed and the two sides are the arguments you wrote.",
    "title": "Anchor Error 2501 RequireEqViolated: require_eq! Failed | AutoCat",
    "desc": "Anchor error 2501 (RequireEqViolated) means a require_eq!(a, b) check in the handler found the two values different.",
    "keywords": "solana anchor error 2501 requireeqviolated, solana · anchor errors, what does anchor error 2501 requireeqviolated mean",
    "lede": "require_eq! is an equality assertion; when the values differ Anchor returns ErrorCode::RequireEqViolated with your message.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2501 (RequireEqViolated) means a require_eq!(a, b) check in the handler found the two values different."
      },
      {
        "b": "Most common cause.",
        "t": "The client sent a bump, fee or authority value that differs from the stored value."
      },
      {
        "b": "The fix.",
        "t": "Log both sides with msg! before the check during testing to see the actual difference."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "require_eq! is an equality assertion; when the values differ Anchor returns ErrorCode::RequireEqViolated with your message."
        ],
        "code": {
          "lines": [
            "require_eq!(vault.bump, bump, VaultError::WrongBump);",
            "require_eq!(args.fee_bps, pool.fee_bps);",
            "",
            "// 300 != 250 -> Error Code: RequireEqViolated (2501)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client sent a bump, fee or authority value that differs from the stored value.",
          "One side is read from an account that was updated since the client cached it.",
          "A u64 value was compared with a value converted from UI units using the wrong decimals."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Log both sides with msg! before the check during testing to see the actual difference.",
          "Compare in base units after converting with the mint's decimals.",
          "Use require_eq! only for values that should be identical; use a range check for variable inputs."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Anchor error 2501 RequireEqViolated mean?",
        "a": "Anchor error 2501 (RequireEqViolated) means a require_eq!(a, b) check in the handler found the two values different. Anchor logs the message you passed, so the logs show which equality check failed and the two sides are the arguments you wrote."
      },
      {
        "q": "What is 2502 RequireKeysEqViolated?",
        "a": "It comes from require_keys_eq!(key_a, key_b), the Pubkey equality variant. 2501 is the generic require_eq!."
      },
      {
        "q": "Does the message appear in the transaction error?",
        "a": "The transaction error shows the code 2501; the message text is in the program log lines of the same transaction."
      },
      {
        "q": "Can I use a custom error instead?",
        "a": "Yes. Use a custom error code from #[error_code] (6000 and up) when the client needs to branch on the exact failure."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      },
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-2503-requireneqviolated",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "What does Anchor error 2503 RequireNeqViolated mean?",
    "shortQ": "Anchor error 2503 (RequireNeqViolated) means a require_neq!(a, b) check found the two values equal when the program expected them to differ. A common case is setting a new fee or owner that is the same as the current one, or re-initializing an account whose stored value already matches the input.",
    "title": "Anchor Error 2503 RequireNeqViolated: require_neq! Failed | AutoCat",
    "desc": "Anchor error 2503 (RequireNeqViolated) means a require_neq!(a, b) check found the two values equal when the program expected them to differ.",
    "keywords": "solana anchor error 2503 requireneqviolated, solana · anchor errors, what does anchor error 2503 requireneqviolated mean",
    "lede": "require_neq! is an inequality assertion; when the values match Anchor returns ErrorCode::RequireNeqViolated with your message.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 2503 (RequireNeqViolated) means a require_neq!(a, b) check found the two values equal when the program expected them to differ."
      },
      {
        "b": "Most common cause.",
        "t": "The client submitted the same value that is already stored, for example the same fee or authority."
      },
      {
        "b": "The fix.",
        "t": "Re-read the account and skip the transaction when the new value equals the stored one."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "require_neq! is an inequality assertion; when the values match Anchor returns ErrorCode::RequireNeqViolated with your message."
        ],
        "code": {
          "lines": [
            "require_neq!(args.new_owner, vault.owner, VaultError::SameOwner);",
            "require_neq!(args.fee_bps, pool.fee_bps);",
            "",
            "// new_owner == vault.owner -> Error Code: RequireNeqViolated (2503)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client submitted the same value that is already stored, for example the same fee or authority.",
          "The account was already updated by a previous transaction and the retry repeats it.",
          "An input defaulted to zero and the stored value was also zero."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Re-read the account and skip the transaction when the new value equals the stored one.",
          "Make the UI disable the submit button when nothing changed.",
          "If repeating must be allowed, use the check to return early with Ok(()) instead of failing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Anchor error 2503 RequireNeqViolated mean?",
        "a": "Anchor error 2503 (RequireNeqViolated) means a require_neq!(a, b) check found the two values equal when the program expected them to differ. A common case is setting a new fee or owner that is the same as the current one, or re-initializing an account whose stored value already matches the input."
      },
      {
        "q": "Is require_neq! about numbers only?",
        "a": "No. It works for any type that implements PartialEq, including Pubkey and enum variants. The keys-only form is require_keys_neq!."
      },
      {
        "q": "Why would a program forbid the same value?",
        "a": "It prevents pointless writes and events, and blocks a common status-farming pattern where the same value is submitted repeatedly."
      },
      {
        "q": "Can I tell the client which side failed?",
        "a": "Not from the 2503 code alone; the message passed as the third argument is printed in the log lines of the failed transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      },
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3001-accountdiscriminatornotfound",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3001 AccountDiscriminatorNotFound?",
    "shortQ": "Anchor error 3001 (AccountDiscriminatorNotFound) means the account exists but has fewer than 8 bytes of data, so Anchor could not read the discriminator of the account type it expected. A funded system account, a fresh keypair address that was never initialized, or a token account passed as a program account all produce this error.",
    "title": "Anchor Error 3001 AccountDiscriminatorNotFound: Account Too Small | AutoCat",
    "desc": "Anchor error 3001 (AccountDiscriminatorNotFound) means the account exists but has fewer than 8 bytes of data, so Anchor could not read the discriminator of the account type it expected.",
    "keywords": "solana anchor error 3001 accountdiscriminatornotfound, solana · anchor errors, why does anchor return error 3001 accountdiscriminatornotfound",
    "lede": "Anchor reads the first 8 bytes as the type discriminator; with no bytes to read it reports 3001 instead of a mismatch.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 3001 (AccountDiscriminatorNotFound) means the account exists but has fewer than 8 bytes of data, so Anchor could not read the discriminator of the account type it expected."
      },
      {
        "b": "Most common cause.",
        "t": "The account was funded with SOL but never initialized by the program."
      },
      {
        "b": "The fix.",
        "t": "Check getAccountInfo for the address; null means it does not exist (3012), 0 bytes means not initialized (3001)."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Anchor reads the first 8 bytes as the type discriminator; with no bytes to read it reports 3001 instead of a mismatch."
        ],
        "code": {
          "lines": [
            "const info = await connection.getAccountInfo(pubkey);",
            "console.log(info ? info.data.length : \"missing\");",
            "// 0 bytes -> 3001 AccountDiscriminatorNotFound",
            "// 8+ bytes wrong tag -> 3002"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account was funded with SOL but never initialized by the program.",
          "A SystemProgram account (wallet, PDA with no data) was passed where a program account is expected.",
          "An address derived with different seeds points at an empty account."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check getAccountInfo for the address; null means it does not exist (3012), 0 bytes means not initialized (3001).",
          "Run the program's init instruction for that address on the same cluster before the call.",
          "Confirm the seed values and program id the client used to derive the address."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3001 AccountDiscriminatorNotFound?",
        "a": "Anchor error 3001 (AccountDiscriminatorNotFound) means the account exists but has fewer than 8 bytes of data, so Anchor could not read the discriminator of the account type it expected. A funded system account, a fresh keypair address that was never initialized, or a token account passed as a program account all produce this error."
      },
      {
        "q": "How is 3001 different from 3012?",
        "a": "Both indicate a missing program account today. 3001 is the raw discriminator reader finding no bytes; 3012 is the type-level not-initialized error. Anchor versions may report either."
      },
      {
        "q": "Why is the account owned by the System Program?",
        "a": "Accounts created by transferring SOL stay system-owned with no data. Only the program's init sets the owner and writes the discriminator."
      },
      {
        "q": "Does an Anchor account need exactly 8 bytes to pass?",
        "a": "At least 8 bytes for the tag plus enough bytes for the Borsh fields; a short body after a valid tag fails with 3003."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      },
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3004-accountdidnotserialize",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3004 AccountDidNotSerialize?",
    "shortQ": "Anchor error 3004 (AccountDidNotSerialize) means Anchor could not write the account's updated data back on exit. The account's allocated space is smaller than the data the type needs, a field grew beyond its fixed space, or the account was not marked mutable so the write was refused.",
    "title": "Anchor Error 3004 AccountDidNotSerialize: Exit Write Failed | AutoCat",
    "desc": "Anchor error 3004 (AccountDidNotSerialize) means Anchor could not write the account's updated data back on exit.",
    "keywords": "solana anchor error 3004 accountdidnotserialize, solana · anchor errors, why does anchor return error 3004 accountdidnotserialize",
    "lede": "At the end of an instruction Anchor serializes each modified account into its existing bytes; if the data does not fit, it returns 3004.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 3004 (AccountDidNotSerialize) means Anchor could not write the account's updated data back on exit."
      },
      {
        "b": "Most common cause.",
        "t": "A String or Vec field grew past the space allocated at init."
      },
      {
        "b": "The fix.",
        "t": "Allocate space for the maximum string length plus a 4-byte length prefix, or use realloc with realloc::zero."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "At the end of an instruction Anchor serializes each modified account into its existing bytes; if the data does not fit, it returns 3004."
        ],
        "code": {
          "lines": [
            "// struct Note { title: String, body: String }",
            "// space = 8 + 4 + 64 + 4 + 256 = 336 bytes",
            "note.body = \"x\".repeat(300);",
            "// 300 > 256 -> serialized size exceeds account space -> 3004"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A String or Vec field grew past the space allocated at init.",
          "The account's space was sized for an older, smaller struct.",
          "The account was passed without mut, so the runtime prevented writing the updated bytes."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Allocate space for the maximum string length plus a 4-byte length prefix, or use realloc with realloc::zero.",
          "Validate input length in the handler before writing a String field.",
          "Mark the account mut in the Accounts struct and writable on the client."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3004 AccountDidNotSerialize?",
        "a": "Anchor error 3004 (AccountDidNotSerialize) means Anchor could not write the account's updated data back on exit. The account's allocated space is smaller than the data the type needs, a field grew beyond its fixed space, or the account was not marked mutable so the write was refused."
      },
      {
        "q": "Why does the error appear only on exit?",
        "a": "Anchor writes account data back after the handler returns Ok. Until then the in-memory struct can hold more data than the account space."
      },
      {
        "q": "Does realloc fix it?",
        "a": "Yes. Growing the account with realloc = new_size and the rent payer moves its data length up so Borsh can fit the new value."
      },
      {
        "q": "What is the difference from 3003?",
        "a": "3003 fails while reading the account at instruction start; 3004 fails while writing it at instruction end."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Why does Anchor init fail with insufficient lamports for rent?",
        "d": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3005-accountnotenoughkeys",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3005 AccountNotEnoughKeys?",
    "shortQ": "Anchor error 3005 (AccountNotEnoughKeys) means the transaction passed fewer accounts than the Accounts struct requires. Anchor consumes accounts in field order, so adding a field to the struct without updating the client, an optional account that came last, or a CPI that dropped an account all leave the struct short.",
    "title": "Anchor Error 3005 AccountNotEnoughKeys: Too Few Accounts Sent | AutoCat",
    "desc": "Anchor error 3005 (AccountNotEnoughKeys) means the transaction passed fewer accounts than the Accounts struct requires.",
    "keywords": "solana anchor error 3005 accountnotenoughkeys, solana · anchor errors, why does anchor return error 3005 accountnotenoughkeys",
    "lede": "The Accounts struct lists account fields in order; the generated try_accounts reads as many accounts as fields, and running out raises 3005.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 3005 (AccountNotEnoughKeys) means the transaction passed fewer accounts than the Accounts struct requires."
      },
      {
        "b": "Most common cause.",
        "t": "The program added an account field in a new version and the client still sends the old set."
      },
      {
        "b": "The fix.",
        "t": "Rebuild the instruction from the IDL's accounts list so all required keys are in order."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The Accounts struct lists account fields in order; the generated try_accounts reads as many accounts as fields, and running out raises 3005."
        ],
        "code": {
          "lines": [
            "#[derive(Accounts)]",
            "pub struct Update<'info> {",
            "  pub vault: Account<'info, Vault>,",
            "  pub authority: Signer<'info>,",
            "  pub system_program: Program<'info, System>,",
            "}",
            "",
            "// client sent 2 accounts to a 3-field struct -> 3005"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The program added an account field in a new version and the client still sends the old set.",
          "A hand-built CPI omits the trailing system_program or token_program account.",
          "An optional account in the middle was passed as None while a later field expected a key."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Rebuild the instruction from the IDL's accounts list so all required keys are in order.",
          "Check the IDL accounts array and the transaction's account keys count side by side.",
          "Put optional accounts at the end of the struct when designing a new instruction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3005 AccountNotEnoughKeys?",
        "a": "Anchor error 3005 (AccountNotEnoughKeys) means the transaction passed fewer accounts than the Accounts struct requires. Anchor consumes accounts in field order, so adding a field to the struct without updating the client, an optional account that came last, or a CPI that dropped an account all leave the struct short."
      },
      {
        "q": "Is the order of accounts important?",
        "a": "Yes. Anchor matches accounts by position in the struct, not by name, so a missing or extra key in the middle shifts the rest."
      },
      {
        "q": "What if the account is not needed?",
        "a": "Make it Option or remove it; Anchor has no way to skip a required field."
      },
      {
        "q": "Why did it fail only for one wallet?",
        "a": "That wallet's client may use an older build that sends one account fewer."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      },
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3006-accountnotmutable",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3006 AccountNotMutable?",
    "shortQ": "Anchor error 3006 (AccountNotMutable) means the program tried to change an account that the transaction marked read-only. It differs from ConstraintMut 2000 in where it comes from: the account type's own deserialization or the handler's write path checks the writable flag and reports 3006, while 2000 is the explicit #[account(mut)] constraint.",
    "title": "Anchor Error 3006 AccountNotMutable: Writable Flag Missing | AutoCat",
    "desc": "Anchor error 3006 (AccountNotMutable) means the program tried to change an account that the transaction marked read-only.",
    "keywords": "solana anchor error 3006 accountnotmutable, solana · anchor errors, why does anchor return error 3006 accountnotmutable",
    "lede": "The runtime marks accounts writable from the message header; a program write to a read-only account is refused and Anchor maps it to 3006.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 3006 (AccountNotMutable) means the program tried to change an account that the transaction marked read-only."
      },
      {
        "b": "Most common cause.",
        "t": "A client built the key list manually and set isWritable to false."
      },
      {
        "b": "The fix.",
        "t": "Use the IDL or a helper that marks writable accounts from the account list."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The runtime marks accounts writable from the message header; a program write to a read-only account is refused and Anchor maps it to 3006."
        ],
        "code": {
          "lines": [
            "// client built the instruction by hand:",
            "keys: [",
            "  { pubkey: config, isSigner: false, isWritable: false },  // needs true",
            "  { pubkey: signer, isSigner: true, isWritable: true }",
            "]",
            "// handler writes config -> 3006 AccountNotMutable"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A client built the key list manually and set isWritable to false.",
          "The account was passed as a remaining account or by address from a lookup table that lists it read-only.",
          "The fee payer was used as the mut account while the real target account stayed read-only."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the IDL or a helper that marks writable accounts from the account list.",
          "Inspect the instruction keys before sending: every account the handler writes needs isWritable: true.",
          "When the same key appears twice in a transaction, keep the writable entry."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3006 AccountNotMutable?",
        "a": "Anchor error 3006 (AccountNotMutable) means the program tried to change an account that the transaction marked read-only. It differs from ConstraintMut 2000 in where it comes from: the account type's own deserialization or the handler's write path checks the writable flag and reports 3006, while 2000 is the explicit #[account(mut)] constraint."
      },
      {
        "q": "How do I know if 3006 or 2000 is the cause?",
        "a": "2000 comes from the #[account(mut)] attribute; 3006 comes from the type or write path. Both mean the same: the account arrived read-only."
      },
      {
        "q": "Can a program make a read-only account writable?",
        "a": "No. Writable status is decided by the transaction; a program can only write accounts the caller marked writable."
      },
      {
        "q": "Does a CPI need to mark accounts writable?",
        "a": "Yes. In a CPI the caller passes the account metas; if the target program writes to an account, the inner call must mark it writable too."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3008-invalidprogramid",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3008 InvalidProgramId?",
    "shortQ": "Anchor error 3008 (InvalidProgramId) means an account typed as a program, such as Program<'info, Token>, has a key that does not match the program id that type expects. Passing the Token-2022 program where the classic SPL Token program is declared, or the System Program in the token slot, produces this error.",
    "title": "Anchor Error 3008 InvalidProgramId: Wrong Program Account | AutoCat",
    "desc": "Anchor error 3008 (InvalidProgramId) means an account typed as a program, such as Program, has a key that does not match the program id that type expects.",
    "keywords": "solana anchor error 3008 invalidprogramid, solana · anchor errors, why does anchor return error 3008 invalidprogramid",
    "lede": "Anchor compares the account key with the program id stored in the Program type; a different program account fails with 3008 before any CPI.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 3008 (InvalidProgramId) means an account typed as a program, such as Program<'info, Token>, has a key that does not match the program id that type expects."
      },
      {
        "b": "Most common cause.",
        "t": "The mint is Token-2022 and the client passed Token-2022 while the struct declares Program<Token>."
      },
      {
        "b": "The fix.",
        "t": "Pass the program that matches the struct: Token111111... for Token, TokenzQd... for Token-2022."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Anchor compares the account key with the program id stored in the Program type; a different program account fails with 3008 before any CPI."
        ],
        "code": {
          "lines": [
            "#[derive(Accounts)]",
            "pub struct Transfer<'info> {",
            "  pub token_program: Program<'info, Token>,",
            "  // Program<'info, Token2022> is a different type",
            "}",
            "",
            "// client passed Token-2022 for a Program<Token> field -> 3008"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The mint is Token-2022 and the client passed Token-2022 while the struct declares Program<Token>.",
          "The client passed the System Program account in the token_program field by mistake.",
          "The program was upgraded to support Token-2022 account types but the old client still sends the classic token program."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass the program that matches the struct: Token111111... for Token, TokenzQd... for Token-2022.",
          "Use Interface<'info, TokenInterface> and InterfaceAccount when one instruction must accept both programs.",
          "Pin program ids in your client so a wrong account cannot fill the slot."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3008 InvalidProgramId?",
        "a": "Anchor error 3008 (InvalidProgramId) means an account typed as a program, such as Program<'info, Token>, has a key that does not match the program id that type expects. Passing the Token-2022 program where the classic SPL Token program is declared, or the System Program in the token slot, produces this error."
      },
      {
        "q": "What is InterfaceAccount for?",
        "a": "The anchor_spl interface types accept either SPL Token or Token-2022 accounts and check the owner against both program ids."
      },
      {
        "q": "Can I accept both token programs in one instruction?",
        "a": "Yes, declare token_program as Interface<TokenInterface> and the token account as InterfaceAccount<TokenAccount>."
      },
      {
        "q": "Why did the error appear after a mint migration?",
        "a": "If the mint is owned by Token-2022, the instruction needs Token-2022 as the token program; the classic program id fails the Program id check."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3009-invalidprogramexecutable",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3009 InvalidProgramExecutable?",
    "shortQ": "Anchor error 3009 (InvalidProgramExecutable) means an account declared as a Program type is not executable. The account key exists on this cluster but it is an ordinary account, so it has no deployed bytecode; that happens with a program id from another cluster, a typo, or a program data account passed instead of the program account.",
    "title": "Anchor Error 3009: Program Account Has No Bytecode | AutoCat",
    "desc": "Anchor error 3009 (InvalidProgramExecutable) means an account declared as a Program type is not executable.",
    "keywords": "solana anchor error 3009 invalidprogramexecutable, solana · anchor errors, why does anchor return error 3009 invalidprogramexecutable",
    "lede": "The Program type checks the owner matches the expected loader and the executable flag is set; a non-executable account fails with 3009.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 3009 (InvalidProgramExecutable) means an account declared as a Program type is not executable."
      },
      {
        "b": "Most common cause.",
        "t": "The program id is from mainnet but the call runs on devnet, where the account exists or is empty and not executable."
      },
      {
        "b": "The fix.",
        "t": "Check the cluster endpoint matches the program id you expect."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The Program type checks the owner matches the expected loader and the executable flag is set; a non-executable account fails with 3009."
        ],
        "code": {
          "lines": [
            "const info = await connection.getAccountInfo(tokenProgramId);",
            "console.log(info.executable, info.owner.toBase58());",
            "// executable must be true for Program<'info, Token>",
            "// false -> 3009 InvalidProgramExecutable"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The program id is from mainnet but the call runs on devnet, where the account exists or is empty and not executable.",
          "The address is a typo of the program id and points at a normal wallet.",
          "A ProgramData (or buffer) account was passed instead of the program account."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the cluster endpoint matches the program id you expect.",
          "Read getAccountInfo and confirm executable is true and the owner is the expected loader.",
          "For upgradeable programs use the program id account, not the ProgramData account, as the Program field."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3009 InvalidProgramExecutable?",
        "a": "Anchor error 3009 (InvalidProgramExecutable) means an account declared as a Program type is not executable. The account key exists on this cluster but it is an ordinary account, so it has no deployed bytecode; that happens with a program id from another cluster, a typo, or a program data account passed instead of the program account."
      },
      {
        "q": "How is 3009 different from 3008?",
        "a": "3008 means the key differs from the expected program id. 3009 means the key matches a Program type's id but the account is not executable, for example on the wrong cluster."
      },
      {
        "q": "What owner should a token program have?",
        "a": "Classic programs are owned by the BPF Upgradeable Loader or the native loader; check executable and owner together."
      },
      {
        "q": "Can a program account be non-executable?",
        "a": "Only if the program was never deployed there. A deployed program id remains executable until the program is closed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3011-accountnotsystemowned",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3011 AccountNotSystemOwned?",
    "shortQ": "Anchor error 3011 (AccountNotSystemOwned) means an account the program wanted to initialize must be owned by the System Program, but it already has a different owner. Initialization can only take over a system account; an account already owned by another program cannot be initialized again.",
    "title": "Anchor Error 3011 AccountNotSystemOwned: Owner Is Not System | AutoCat",
    "desc": "Anchor error 3011 (AccountNotSystemOwned) means an account the program wanted to initialize must be owned by the System Program, but it already has a different owner.",
    "keywords": "solana anchor error 3011 accountnotsystemowned, solana · anchor errors, why does anchor return error 3011 accountnotsystemowned",
    "lede": "Anchor's init path checks owner == system_program before assigning the new owner and allocating space.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 3011 (AccountNotSystemOwned) means an account the program wanted to initialize must be owned by the System Program, but it already has a different owner."
      },
      {
        "b": "Most common cause.",
        "t": "The address was initialized earlier by this or another program and now has a program owner."
      },
      {
        "b": "The fix.",
        "t": "Close the old account or use a fresh seed so the address is an uninitialized system account."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Anchor's init path checks owner == system_program before assigning the new owner and allocating space."
        ],
        "code": {
          "lines": [
            "// init requires: account.owner == system_program::ID",
            "// account already owned by Token Program or another program",
            "// -> 3011 AccountNotSystemOwned"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The address was initialized earlier by this or another program and now has a program owner.",
          "The client reused an existing PDA that already holds data instead of a fresh address.",
          "The account is a token account or mint passed into an init field."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Close the old account or use a fresh seed so the address is an uninitialized system account.",
          "Check getAccountInfo: null or owner = System Program means it can be initialized.",
          "For repeatable flows use init_if_needed only where re-initialization is safe."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3011 AccountNotSystemOwned?",
        "a": "Anchor error 3011 (AccountNotSystemOwned) means an account the program wanted to initialize must be owned by the System Program, but it already has a different owner. Initialization can only take over a system account; an account already owned by another program cannot be initialized again."
      },
      {
        "q": "How is 3011 different from 3007?",
        "a": "3007 is about reading an account typed as this program's account when the owner is another program. 3011 is about creating one: init expects the System Program to own the account first."
      },
      {
        "q": "Can the owner be changed back to System?",
        "a": "Only the current owner may assign a new owner, and the data must be zeroed. A program can close its account back to the System Program as part of close."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3013-accountnotprogramdata",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3013 AccountNotProgramData?",
    "shortQ": "Anchor error 3013 (AccountNotProgramData) means an account the struct expected to be a ProgramData account, the account that holds an upgradeable program's bytecode and upgrade authority, is something else. It appears in upgrade or authority instructions when the program id account is passed instead of its ProgramData address.",
    "title": "Anchor Error 3013 AccountNotProgramData: Wrong Upgrade Account | AutoCat",
    "desc": "Anchor error 3013 (AccountNotProgramData) means an account the struct expected to be a ProgramData account, the account that holds an upgradeable program's bytecode and upgrade authority, is…",
    "keywords": "solana anchor error 3013 accountnotprogramdata, solana · anchor errors, why does anchor return error 3013 accountnotprogramdata",
    "lede": "Upgradeable programs keep their authority in a ProgramData account derived from the program id; Anchor checks the layout and owner before reading the authority.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 3013 (AccountNotProgramData) means an account the struct expected to be a ProgramData account, the account that holds an upgradeable program's bytecode and upgrade authority, is something else."
      },
      {
        "b": "Most common cause.",
        "t": "The client passed the program id account where the ProgramData account is required."
      },
      {
        "b": "The fix.",
        "t": "Pass the ProgramData address derived from the program id and the BPF Upgradeable Loader id."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Upgradeable programs keep their authority in a ProgramData account derived from the program id; Anchor checks the layout and owner before reading the authority."
        ],
        "code": {
          "lines": [
            "const [programData] = PublicKey.findProgramAddressSync(",
            "  [programId.toBuffer()],",
            "  new PublicKey(\"BPFLoaderUpgradeab1e11111111111111111111111\")",
            ");",
            "// upgrade authority lives at programData, not at programId"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client passed the program id account where the ProgramData account is required.",
          "The program is not upgradeable (owned by the BPF Loader, not Upgradeable), so no ProgramData account exists.",
          "The ProgramData address was derived with the wrong loader program id."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass the ProgramData address derived from the program id and the BPF Upgradeable Loader id.",
          "Check the program account's owner: only an upgradeable loader program has ProgramData.",
          "Verify the account's data begins with the ProgramData enum tag and holds the expected authority."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3013 AccountNotProgramData?",
        "a": "Anchor error 3013 (AccountNotProgramData) means an account the struct expected to be a ProgramData account, the account that holds an upgradeable program's bytecode and upgrade authority, is something else. It appears in upgrade or authority instructions when the program id account is passed instead of its ProgramData address."
      },
      {
        "q": "Where do I find the ProgramData address?",
        "a": "Read the program account's data: it is an enum with the Program variant holding the ProgramData pubkey, or derive it from the program id with the upgradeable loader id."
      },
      {
        "q": "What if the program is immutable?",
        "a": "A program deployed with the BPF Loader (non-upgradeable) has no ProgramData account, so instructions that need one cannot run against it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3017-accountduplicatereallocs",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 3017 AccountDuplicateReallocs?",
    "shortQ": "Anchor error 3017 (AccountDuplicateReallocs) means the same account appears in two realloc constraints within one Accounts struct, for example two fields that resolve to the same key. Anchor allows only one realloc per account per instruction, so the duplicate is rejected before any resize.",
    "title": "Anchor Error 3017 AccountDuplicateReallocs: Duplicate Realloc | AutoCat",
    "desc": "Anchor error 3017 (AccountDuplicateReallocs) means the same account appears in two realloc constraints within one Accounts struct, for example two fields that resolve to the same key.",
    "keywords": "solana anchor error 3017 accountduplicatereallocs, solana · anchor errors, why does anchor return error 3017 accountduplicatereallocs",
    "lede": "The realloc pass records each account key it resizes; a second realloc for the same key raises 3017.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 3017 (AccountDuplicateReallocs) means the same account appears in two realloc constraints within one Accounts struct, for example two fields that resolve to the same key."
      },
      {
        "b": "Most common cause.",
        "t": "Two struct fields use the same seeds or address, so both realloc constraints target one account."
      },
      {
        "b": "The fix.",
        "t": "Combine the two fields into one and do the resize in a single realloc attribute."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The realloc pass records each account key it resizes; a second realloc for the same key raises 3017."
        ],
        "code": {
          "lines": [
            "#[derive(Accounts)]",
            "pub struct Grow<'info> {",
            "  #[account(mut, realloc = 500, realloc::payer = payer)]",
            "  pub a: Account<'info, Record>,",
            "  #[account(mut, realloc = 500, realloc::payer = payer)]",
            "  pub b: Account<'info, Record>,  // same key as a -> 3017",
            "}"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Two struct fields use the same seeds or address, so both realloc constraints target one account.",
          "A composite Accounts struct includes the same account twice for different purposes.",
          "A client passed the same key for two fields that each declare a realloc."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Combine the two fields into one and do the resize in a single realloc attribute.",
          "Use one struct field for the account and read it through a different type if needed.",
          "Check that the two field addresses are distinct before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 3017 AccountDuplicateReallocs?",
        "a": "Anchor error 3017 (AccountDuplicateReallocs) means the same account appears in two realloc constraints within one Accounts struct, for example two fields that resolve to the same key. Anchor allows only one realloc per account per instruction, so the duplicate is rejected before any resize."
      },
      {
        "q": "Can one account be reallocated twice in a row in the handler?",
        "a": "Yes, the handler can call realloc manually more than once, but Anchor's declarative realloc attributes apply only once per account per instruction."
      },
      {
        "q": "What is the limit on realloc growth?",
        "a": "The runtime allows up to 10 MB per account, while Anchor's per-instruction growth cap returns 3016 when a realloc asks for too much at once."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Why does Anchor init fail with insufficient lamports for rent?",
        "d": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-4101-tryingtoinitpayerasprogramaccount",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 4101 TryingToInitPayerAsProgramAccount?",
    "shortQ": "Anchor error 4101 (TryingToInitPayerAsProgramAccount) means one account in the Accounts struct is used both as the init payer and as the program account being initialized. The payer pays rent and must be a signer owned by the System Program, while the initialized account gets a new owner and data, so they cannot be the same account.",
    "title": "Anchor Error 4101: Payer Is the Same as the Init Account | AutoCat",
    "desc": "Anchor error 4101 (TryingToInitPayerAsProgramAccount) means one account in the Accounts struct is used both as the init payer and as the program account being initialized.",
    "keywords": "solana anchor error 4101 tryingtoinitpayerasprogramaccount, solana · anchor errors, why does anchor return error 4101 tryingtoinitpayerasprogramaccount",
    "lede": "Anchor checks that the payer and the init target are distinct; the same key would have its owner changed while funding itself.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 4101 (TryingToInitPayerAsProgramAccount) means one account in the Accounts struct is used both as the init payer and as the program account being initialized."
      },
      {
        "b": "Most common cause.",
        "t": "A test keypair reused the payer keypair for both the payer and the new account."
      },
      {
        "b": "The fix.",
        "t": "Use a fresh keypair or a different PDA seed for the account being initialized."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Anchor checks that the payer and the init target are distinct; the same key would have its owner changed while funding itself."
        ],
        "code": {
          "lines": [
            "#[derive(Accounts)]",
            "pub struct InitThing<'info> {",
            "  #[account(init, payer = payer, space = 8 + 8)]",
            "  pub thing: Account<'info, Thing>,",
            "  #[account(mut)]",
            "  pub payer: Signer<'info>,",
            "}",
            "// client passed the same key for thing and payer -> 4101"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A test keypair reused the payer keypair for both the payer and the new account.",
          "The client derived the new PDA to the same address as the connected wallet.",
          "A seed expression produced the fee payer's public key by accident."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a fresh keypair or a different PDA seed for the account being initialized.",
          "Keep the payer as a separate wallet that only signs and pays.",
          "Derive the PDA with seeds that include the payer and a distinct constant so it cannot equal the payer."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 4101 TryingToInitPayerAsProgramAccount?",
        "a": "Anchor error 4101 (TryingToInitPayerAsProgramAccount) means one account in the Accounts struct is used both as the init payer and as the program account being initialized. The payer pays rent and must be a signer owned by the System Program, while the initialized account gets a new owner and data, so they cannot be the same account."
      },
      {
        "q": "Can a PDA be the fee payer?",
        "a": "No. The fee payer must be a signer, and a PDA is not a transaction signer; so a PDA can never pay for its own initialization."
      },
      {
        "q": "Is the error only for init?",
        "a": "The check applies to Anchor's init path; a handler that manually creates accounts must do the same distinctness check itself."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-4102-invalidnumericconversion",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 4102 InvalidNumericConversion?",
    "shortQ": "Anchor error 4102 (InvalidNumericConversion) means a numeric conversion or checked arithmetic helper inside Anchor could not represent the value in the target type. It appears when a u64 amount is converted to u32 or u128 to u64 and the number is too large, for example a token amount with 9 decimals converted to a smaller type.",
    "title": "Anchor Error 4102 InvalidNumericConversion: Checked Math Overflow | AutoCat",
    "desc": "Anchor error 4102 (InvalidNumericConversion) means a numeric conversion or checked arithmetic helper inside Anchor could not represent the value in the target type.",
    "keywords": "solana anchor error 4102 invalidnumericconversion, solana · anchor errors, why does anchor return error 4102 invalidnumericconversion",
    "lede": "Anchor's numeric helpers use checked conversions; values outside the target type's range return 4102 instead of wrapping silently.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 4102 (InvalidNumericConversion) means a numeric conversion or checked arithmetic helper inside Anchor could not represent the value in the target type."
      },
      {
        "b": "Most common cause.",
        "t": "A token amount in base units (for example 1,000 tokens at 9 decimals = 10^12) was cast into u32 or u16."
      },
      {
        "b": "The fix.",
        "t": "Keep amounts in u64 for base units and convert only after dividing by 10^decimals."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Anchor's numeric helpers use checked conversions; values outside the target type's range return 4102 instead of wrapping silently."
        ],
        "code": {
          "lines": [
            "let small: u32 = big_u64.try_into()?;",
            "// 5_000_000_000 does not fit in u32 (max 4_294_967_295)",
            "// -> 4102 InvalidNumericConversion"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A token amount in base units (for example 1,000 tokens at 9 decimals = 10^12) was cast into u32 or u16.",
          "A percentage or basis-point value was multiplied before dividing and overflowed the temporary type.",
          "An unchecked as cast would have wrapped and a helper rejects it instead."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep amounts in u64 for base units and convert only after dividing by 10^decimals.",
          "Use u128 for intermediate products and try_into the final value with a clear error.",
          "Scale values into the smallest unit that fits the declared type, such as basis points in u16."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 4102 InvalidNumericConversion?",
        "a": "Anchor error 4102 (InvalidNumericConversion) means a numeric conversion or checked arithmetic helper inside Anchor could not represent the value in the target type. It appears when a u64 amount is converted to u32 or u128 to u64 and the number is too large, for example a token amount with 9 decimals converted to a smaller type."
      },
      {
        "q": "Is 4102 the same as a Rust panic from overflow?",
        "a": "No. A panic surfaces as ProgramFailedToComplete with a compute error, while 4102 is a clean Anchor error from a checked numeric conversion."
      },
      {
        "q": "How do I avoid overflows in fee math?",
        "a": "Multiply in u128, divide before casting back, and round down explicitly so the result fits the stored field."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-1000-idlinstructionstub",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 1000 IdlInstructionStub?",
    "shortQ": "Anchor error 1000 (IdlInstructionStub) is returned by the generated IDL instruction handler when the program was built without the IDL feature. In Anchor it is a stub: the instruction exists in the program id but does nothing, and you see this error when running anchor idl init or anchor idl upgrade against a program compiled without idl-build.",
    "title": "Anchor Error 1000 IdlInstructionStub: IDL Instructions Not Built | AutoCat",
    "desc": "Anchor error 1000 (IdlInstructionStub) is returned by the generated IDL instruction handler when the program was built without the IDL feature.",
    "keywords": "solana anchor error 1000 idlinstructionstub, solana · anchor errors, why does anchor return error 1000 idlinstructionstub",
    "lede": "Anchor's IDL instructions are compiled behind a feature flag; a program built without it answers with the IdlInstructionStub error instead of writing an IDL account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 1000 (IdlInstructionStub) is returned by the generated IDL instruction handler when the program was built without the IDL feature."
      },
      {
        "b": "Most common cause.",
        "t": "The program was built without the idl-build feature, so the IDL instruction is a stub."
      },
      {
        "b": "The fix.",
        "t": "Rebuild and redeploy with the idl-build feature enabled, or publish the IDL off-chain with the newer Anchor workflow."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "Anchor's IDL instructions are compiled behind a feature flag; a program built without it answers with the IdlInstructionStub error instead of writing an IDL account."
        ],
        "code": {
          "lines": [
            "anchor idl init -f target/idl/my_program.json <PROGRAM_ID>",
            "// Error: Error Code: IdlInstructionStub. Error Number: 1000.",
            "",
            "// Cargo.toml:",
            "[features]",
            "idl-build = [\"anchor-lang/idl-build\"]"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The program was built without the idl-build feature, so the IDL instruction is a stub.",
          "The IDL account already exists and the instruction path differs in the deployed version.",
          "The Anchor version of the CLI and the program differ in how IDL instructions are stored."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Rebuild and redeploy with the idl-build feature enabled, or publish the IDL off-chain with the newer Anchor workflow.",
          "Check the program's IDL account before init with anchor idl fetch.",
          "Match the anchor CLI version to the anchor-lang version in Cargo.toml."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 1000 IdlInstructionStub?",
        "a": "Anchor error 1000 (IdlInstructionStub) is returned by the generated IDL instruction handler when the program was built without the IDL feature. In Anchor it is a stub: the instruction exists in the program id but does nothing, and you see this error when running anchor idl init or anchor idl upgrade against a program compiled without idl-build."
      },
      {
        "q": "Does Anchor 0.30 still store IDL on-chain?",
        "a": "Anchor 0.30 moved IDL management toward the IDL account tooling and build features; depending on the setup the on-chain instruction may be a stub."
      },
      {
        "q": "Why does anchor idl fetch work when init fails?",
        "a": "Fetch reads an existing IDL account or falls back to a local file, so it does not need the program's IDL instruction to be active."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      },
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-1001-idlinstructioninvalidprogram",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Errors",
    "question": "Why does Anchor return error 1001 IdlInstructionInvalidProgram?",
    "shortQ": "Anchor error 1001 (IdlInstructionInvalidProgram) is returned by an IDL instruction when the program account passed to it is not the program the IDL instruction belongs to. It is an administrative Anchor instruction error that appears when anchor idl init or upgrade is pointed at a program id whose IDL account was derived from a different program.",
    "title": "Anchor Error 1001 IdlInstructionInvalidProgram: Wrong Program | AutoCat",
    "desc": "Anchor error 1001 (IdlInstructionInvalidProgram) is returned by an IDL instruction when the program account passed to it is not the program the IDL instruction belongs to.",
    "keywords": "solana anchor error 1001 idlinstructioninvalidprogram, solana · anchor errors, why does anchor return error 1001 idlinstructioninvalidprogram",
    "lede": "The IDL instruction validates that the target program account is the program invoking it; a mismatched program account is rejected with 1001.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor error 1001 (IdlInstructionInvalidProgram) is returned by an IDL instruction when the program account passed to it is not the program the IDL instruction belongs to."
      },
      {
        "b": "Most common cause.",
        "t": "The command was given a program id that does not match the deployed IDL account's program."
      },
      {
        "b": "The fix.",
        "t": "Verify the program id with anchor keys list and pass that exact id to the IDL command."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The IDL instruction validates that the target program account is the program invoking it; a mismatched program account is rejected with 1001."
        ],
        "code": {
          "lines": [
            "anchor idl init -f target/idl/my_program.json <PROGRAM_ID>",
            "// Error Code: IdlInstructionInvalidProgram. Error Number: 1001.",
            "",
            "// the IDL account is derived as a PDA of the program id"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The command was given a program id that does not match the deployed IDL account's program.",
          "The IDL account address was derived for another program id.",
          "A copied deployment script still had the old program id in a variable."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Verify the program id with anchor keys list and pass that exact id to the IDL command.",
          "Check whether an IDL account already exists for that program before initializing again.",
          "Rebuild the deployment script from the keypair in target/deploy so the id cannot be stale."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor return error 1001 IdlInstructionInvalidProgram?",
        "a": "Anchor error 1001 (IdlInstructionInvalidProgram) is returned by an IDL instruction when the program account passed to it is not the program the IDL instruction belongs to. It is an administrative Anchor instruction error that appears when anchor idl init or upgrade is pointed at a program id whose IDL account was derived from a different program."
      },
      {
        "q": "Is this error about the IDL file?",
        "a": "No. The file is fine; the program account passed to the IDL instruction does not match the program that owns the IDL account address."
      },
      {
        "q": "What is the IDL account address?",
        "a": "It is a PDA derived from the program id and a fixed IDL seed; it is created on first init and holds the serialized IDL."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      }
    ]
  },
  {
    "slug": "solana-anchor-init-space-initspace-derive",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Accounts",
    "question": "How does Anchor's #[derive(InitSpace)] calculate account space?",
    "shortQ": "Anchor's #[derive(InitSpace)] adds an INIT_SPACE constant to a struct: for each field it uses the type's fixed Borsh size, and for String, Vec and Option it adds what the #[max_len] attributes declare. The account space in init is then 8 + INIT_SPACE. Without the attribute dynamic fields are rejected and the space must be hand-counted.",
    "title": "Anchor InitSpace: Computing Account Space with INIT_SPACE | AutoCat",
    "desc": "Anchor's #[derive(InitSpace)] adds an INIT_SPACE constant to a struct: for each field it uses the type's fixed Borsh size, and for String, Vec and Option it adds what the #[max_len] attributes…",
    "keywords": "solana anchor init space initspace, solana · anchor accounts, how does anchor's #[derive(initspace)] calculate account space",
    "lede": "Anchor expands the derive into a size calculation that mirrors Borsh encoding: fixed types take their byte size, dynamic types take their length prefix plus max_len.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor's #[derive(InitSpace)] adds an INIT_SPACE constant to a struct: for each field it uses the type's fixed Borsh size, and for String, Vec and Option it adds what the #[max_len] attributes declare."
      },
      {
        "b": "Most common cause.",
        "t": "A String or Vec field has no #[max_len] attribute, so the derive cannot pick a size."
      },
      {
        "b": "The fix.",
        "t": "Put the derive on the stored account struct and compute 8 + Struct::INIT_SPACE in the space expression."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Anchor expands the derive into a size calculation that mirrors Borsh encoding: fixed types take their byte size, dynamic types take their length prefix plus max_len."
        ],
        "code": {
          "lines": [
            "#[derive(AnchorSerialize, AnchorDeserialize, InitSpace)]",
            "pub struct Profile {",
            "  pub owner: Pubkey,          // 32",
            "  #[max_len(20)]",
            "  pub name: String,           // 4 + 20",
            "  pub score: u64,             // 8",
            "}",
            "#[account(init, payer = payer, space = 8 + Profile::INIT_SPACE)]"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A String or Vec field has no #[max_len] attribute, so the derive cannot pick a size.",
          "The struct used for space is missing the 8-byte Anchor discriminator.",
          "The type in the constraint differs from the stored type, so their INIT_SPACE values do not match."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Put the derive on the stored account struct and compute 8 + Struct::INIT_SPACE in the space expression.",
          "Add #[max_len(N)] to every dynamic field and validate the length in the handler.",
          "For large or unbounded data use realloc instead of allocating the maximum up front."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Anchor's #[derive(InitSpace)] calculate account space?",
        "a": "Anchor's #[derive(InitSpace)] adds an INIT_SPACE constant to a struct: for each field it uses the type's fixed Borsh size, and for String, Vec and Option it adds what the #[max_len] attributes declare. The account space in init is then 8 + INIT_SPACE. Without the attribute dynamic fields are rejected and the space must be hand-counted."
      },
      {
        "q": "Does INIT_SPACE count the discriminator?",
        "a": "No. INIT_SPACE covers only the struct fields; add the 8 discriminator bytes yourself as 8 + Struct::INIT_SPACE."
      },
      {
        "q": "What does #[max_len] do at runtime?",
        "a": "It is only a compile-time bound for INIT_SPACE. The handler must still check the string or vector length before storing, or the exit write can fail with 3004."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-invoke-signed-signer-seeds.html",
        "t": "How do I sign a CPI call on behalf of a PDA?",
        "d": "Call invoke_signed with the instruction, the account infos and the signer seeds that re-derive the PDA, including its bump byte. In Anchor…"
      },
      {
        "h": "/qa/solana-anchor-deploy-program-id-mismatch.html",
        "t": "Why does anchor deploy change my program ID or fail with 'program already in use'?",
        "d": "Anchor derives the program ID from the keypair in target/deploy and writes it into declare_id! and Anchor.toml; deploying with a different…"
      }
    ]
  },
  {
    "slug": "solana-anchor-accountloader-zero-copy-vs-account",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Accounts",
    "question": "When should I use AccountLoader zero-copy instead of Account in Anchor?",
    "shortQ": "Use AccountLoader when the account is large or accessed often: it borrows the bytes directly with #[account(zero_copy)] types instead of Borsh-deserializing the whole account into a stack struct. Use Account<'info, T> for small accounts where convenience outweighs the cost; AccountLoader has no discriminator written automatically until initialize runs.",
    "title": "Anchor AccountLoader vs Account: Zero-Copy Account Choice | AutoCat",
    "desc": "Use AccountLoader when the account is large or accessed often: it borrows the bytes directly with #[account(zero_copy)] types instead of Borsh-deserializing the whole account into a stack struct.",
    "keywords": "solana anchor accountloader zero copy, solana · anchor accounts, when should i use accountloader zero-copy instead of account in anchor",
    "lede": "Account copies and Borsh-decodes account data on every access, while AccountLoader gives a pointer to the zero-copy struct with alignment checks.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Use AccountLoader when the account is large or accessed often: it borrows the bytes directly with #[account(zero_copy)] types instead of Borsh-deserializing the whole account into a stack struct."
      },
      {
        "b": "Most common cause.",
        "t": "A large struct used with Account exceeds the 4 KB stack frame and fails with stack offset errors."
      },
      {
        "b": "The fix.",
        "t": "Use AccountLoader with #[account(zero_copy)] for accounts over a few KB or written often."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "Account copies and Borsh-decodes account data on every access, while AccountLoader gives a pointer to the zero-copy struct with alignment checks."
        ],
        "code": {
          "lines": [
            "#[account(zero_copy)]",
            "pub struct OrderBook { pub bids: [u64; 256], pub asks: [u64; 256] }",
            "",
            "pub book: AccountLoader<'info, OrderBook>,",
            "let mut book = ctx.accounts.book.load_mut()?;",
            "book.bids[0] = price;"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A large struct used with Account exceeds the 4 KB stack frame and fails with stack offset errors.",
          "An AccountLoader account was created without enough space or is not aligned to its struct.",
          "The type uses fixed arrays or repr(C) fields that Borsh Account cannot derive easily."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use AccountLoader with #[account(zero_copy)] for accounts over a few KB or written often.",
          "Use load() for reads and load_mut() for writes, and drop the guard before the next borrow.",
          "Allocate space with size_of::<T>() plus the discriminator and zero-initialize before use."
        ]
      }
    ],
    "faq": [
      {
        "q": "When should I use AccountLoader zero-copy instead of Account in Anchor?",
        "a": "Use AccountLoader when the account is large or accessed often: it borrows the bytes directly with #[account(zero_copy)] types instead of Borsh-deserializing the whole account into a stack struct. Use Account<'info, T> for small accounts where convenience outweighs the cost; AccountLoader has no discriminator written automatically until initialize runs."
      },
      {
        "q": "Can an AccountLoader type have dynamic fields?",
        "a": "No. Zero-copy types must be fixed size and alignment-safe, so no String, Vec or Option. Use collections inside fixed arrays instead."
      },
      {
        "q": "Why does load_mut fail with already borrowed?",
        "a": "A second load or load_mut while the first guard is alive hits the borrow rule. Scope the first guard in its own block before borrowing again."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-idl-account-not-found.html",
        "t": "Why does Anchor say “Account Not Found” or fail to load the IDL for my program?",
        "d": "Anchor's IDL is a JSON description a client needs to decode a program, and it is not stored on-chain unless the program published an IDL…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-rent-lamports-error.html",
        "t": "Why does Anchor init fail with insufficient lamports for rent?",
        "d": "Anchor's init constraint creates the account through the System Program and must fund it with the rent-exempt minimum for its size. If the…"
      }
    ]
  },
  {
    "slug": "solana-anchor-remaining-accounts-read-keys",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Accounts",
    "question": "How do I read remaining_accounts in an Anchor instruction?",
    "shortQ": "remaining_accounts is a slice on Context that holds every account the instruction passed after the Accounts struct's fields. Read it as ctx.remaining_accounts, check each account's key and owner yourself, and parse it with AccountInfo or try_from; Anchor does not validate remaining accounts for you, so an unchecked read is a common security hole.",
    "title": "Anchor remaining_accounts: Reading Optional Extra Accounts | AutoCat",
    "desc": "remaining_accounts is a slice on Context that holds every account the instruction passed after the Accounts struct's fields.",
    "keywords": "solana anchor remaining accounts read, solana · anchor accounts, how do i read remaining_accounts in an anchor instruction",
    "lede": "Anchor matches only the declared struct fields by position; anything extra lands in remaining_accounts in the order the client sent it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "remaining_accounts is a slice on Context that holds every account the instruction passed after the Accounts struct's fields."
      },
      {
        "b": "Most common cause.",
        "t": "The handler trusts remaining accounts without checking their owner or discriminator."
      },
      {
        "b": "The fix.",
        "t": "Check key, owner and writable flag for every remaining account before using it."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Anchor matches only the declared struct fields by position; anything extra lands in remaining_accounts in the order the client sent it."
        ],
        "code": {
          "lines": [
            "pub fn settle(ctx: Context<Settle>) -> Result<()> {",
            "  for ai in ctx.remaining_accounts {",
            "    require_keys_eq!(ai.owner, &ID, Error::BadAccount);",
            "    let data = Account::<Position>::try_from(ai)?;",
            "    msg!(\"{} {}\", ai.key(), data.amount);",
            "  }",
            "  Ok(())",
            "}"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The handler trusts remaining accounts without checking their owner or discriminator.",
          "The client sends remaining accounts in the wrong order, so the handler reads the wrong key.",
          "A remaining account is read-only when the handler writes to it, causing a runtime write failure."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check key, owner and writable flag for every remaining account before using it.",
          "Derive expected PDAs and compare them instead of trusting keys from the caller.",
          "Define the expected order and count in your docs and reject unexpected accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read remaining_accounts in an Anchor instruction?",
        "a": "remaining_accounts is a slice on Context that holds every account the instruction passed after the Accounts struct's fields. Read it as ctx.remaining_accounts, check each account's key and owner yourself, and parse it with AccountInfo or try_from; Anchor does not validate remaining accounts for you, so an unchecked read is a common security hole."
      },
      {
        "q": "How do I pass remaining accounts?",
        "a": "Add .remainingAccounts([{ pubkey, isSigner, isWritable }]) to the method builder; Anchor appends them after the declared accounts."
      },
      {
        "q": "Does Anchor check remaining accounts?",
        "a": "No. Account deserialization checks apply only to fields in the Accounts struct; remaining accounts need manual checks."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anchor-deploy-program-id-mismatch.html",
        "t": "Why does anchor deploy change my program ID or fail with 'program already in use'?",
        "d": "Anchor derives the program ID from the keypair in target/deploy and writes it into declare_id! and Anchor.toml; deploying with a different…"
      },
      {
        "h": "/qa/crypto-soldev-solana-anchor-idl-typescript-client.html",
        "t": "How do I generate an Anchor TypeScript client from an IDL?",
        "d": "Run anchor build; it writes the IDL to target/idl/&lt;program&gt;.json and TypeScript types to target/types/&lt;program&gt;.ts. In your…"
      }
    ]
  },
  {
    "slug": "solana-anchor-optional-account-option-pass-none",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Accounts",
    "question": "How do I pass an optional account as None in Anchor?",
    "shortQ": "An Option<Account<'info, T>> field is skipped when the client passes the program's own program id as that account's pubkey, or omits it from the accounts object in the IDL client. Anchor reads the program id marker as None, so the instruction can run without that account; any constraint on it then fails with 2020 ConstraintAccountIsNone.",
    "title": "Anchor Optional Accounts: Passing None from the Client | AutoCat",
    "desc": "An Option> field is skipped when the client passes the program's own program id as that account's pubkey, or omits it from the accounts object in the IDL client.",
    "keywords": "solana anchor optional account option, solana · anchor accounts, how do i pass an optional account as none in anchor",
    "lede": "Anchor encodes None at the account position as the program id of the current program, since that key can never be a real account the instruction needs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An Option<Account<'info, T>> field is skipped when the client passes the program's own program id as that account's pubkey, or omits it from the accounts object in the IDL client."
      },
      {
        "b": "Most common cause.",
        "t": "The client passed null or omitted the key in a hand-built instruction instead of the program id."
      },
      {
        "b": "The fix.",
        "t": "Pass program.programId (or omit the field in the IDL client) to encode None."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Anchor encodes None at the account position as the program id of the current program, since that key can never be a real account the instruction needs."
        ],
        "code": {
          "lines": [
            "// Anchor encodes None for an optional account as the program's own id",
            "await program.methods",
            "  .doThing()",
            "  .accounts({ optionalAccount: program.programId })",
            "  .rpc();",
            "",
            "// Rust side",
            "pub optional_account: Option<Account<'info, Config>>,"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client passed null or omitted the key in a hand-built instruction instead of the program id.",
          "A constraint on the optional account needs a real account, so passing None gives 2020.",
          "A field is Option in the struct but the handler unwraps it without checking."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass program.programId (or omit the field in the IDL client) to encode None.",
          "Only use Option when the instruction really works without the account.",
          "In the handler match on the Option and return a clear error if it is required at runtime."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I pass an optional account as None in Anchor?",
        "a": "An Option<Account<'info, T>> field is skipped when the client passes the program's own program id as that account's pubkey, or omits it from the accounts object in the IDL client. Anchor reads the program id marker as None, so the instruction can run without that account; any constraint on it then fails with 2020 ConstraintAccountIsNone."
      },
      {
        "q": "Is the marker the program id or a zero address?",
        "a": "It is the program id of the program being called. Anchor treats that key at an optional account position as None and passes no account to the deserializer."
      },
      {
        "q": "Can an optional account be writable?",
        "a": "It can be, but when it is present the client must mark it writable and the handler must check the writable flag before writing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      },
      {
        "h": "/qa/crypto-soldev-solana-anchor-idl-typescript-client.html",
        "t": "How do I generate an Anchor TypeScript client from an IDL?",
        "d": "Run anchor build; it writes the IDL to target/idl/&lt;program&gt;.json and TypeScript types to target/types/&lt;program&gt;.ts. In your…"
      }
    ]
  },
  {
    "slug": "solana-anchor-program-type-vs-uncheckedaccount",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Accounts",
    "question": "What is the difference between the Anchor Program type and UncheckedAccount?",
    "shortQ": "Program<'info, T> is a typed program account that verifies the key is the expected program id (for example Token or System) and that the account is executable. UncheckedAccount is a raw AccountInfo with no checks at all, so it is used for arbitrary CPI targets or data you parse yourself; it requires a /// CHECK: safety comment in Anchor 0.30.",
    "title": "Anchor Program vs UncheckedAccount: CPI Target Checks | AutoCat",
    "desc": "Program is a typed program account that verifies the key is the expected program id (for example Token or System) and that the account is executable.",
    "keywords": "solana anchor program type vs, solana · anchor accounts, what is the difference between program<t> and uncheckedaccount in anchor",
    "lede": "Anchor deserializes each field by type: Program<T> runs key and executable checks, while UncheckedAccount only ensures the account was passed and signed if marked.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Program<'info, T> is a typed program account that verifies the key is the expected program id (for example Token or System) and that the account is executable."
      },
      {
        "b": "Most common cause.",
        "t": "A CPI target typed as Program<T> fails with 3008/3009 when a different program is passed."
      },
      {
        "b": "The fix.",
        "t": "Use Program<'info, Token> (or the interface types) whenever the target program is known."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "Anchor deserializes each field by type: Program<T> runs key and executable checks, while UncheckedAccount only ensures the account was passed and signed if marked."
        ],
        "code": {
          "lines": [
            "pub token_program: Program<'info, Token>,      // key + executable checked",
            "/// CHECK: arbitrary target program, validated below",
            "pub target: UncheckedAccount<'info>,",
            "require!(target.key() == EXPECTED_TARGET);"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A CPI target typed as Program<T> fails with 3008/3009 when a different program is passed.",
          "UncheckedAccount is used for token accounts without checking the token program owner.",
          "Anchor 0.30 refuses to compile without the CHECK comment on UncheckedAccount."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use Program<'info, Token> (or the interface types) whenever the target program is known.",
          "For arbitrary CPI targets use UncheckedAccount and verify key and executable before the call.",
          "Add the /// CHECK: line explaining what the account must be."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between the Anchor Program type and UncheckedAccount?",
        "a": "Program<'info, T> is a typed program account that verifies the key is the expected program id (for example Token or System) and that the account is executable. UncheckedAccount is a raw AccountInfo with no checks at all, so it is used for arbitrary CPI targets or data you parse yourself; it requires a /// CHECK: safety comment in Anchor 0.30."
      },
      {
        "q": "What types cover both token programs?",
        "a": "Interface<'info, TokenInterface> and InterfaceAccount<'info, TokenAccount> accept both the classic SPL Token and Token-2022 programs."
      },
      {
        "q": "Does UncheckedAccount skip signature checks?",
        "a": "It skips all checks unless the signer attribute is added. That is the point, and the risk: the handler must check what it needs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-solana-anchor-idl-fetch-onchain.html",
        "t": "How do I fetch an Anchor program's IDL from the chain?",
        "d": "If the program's IDL was published on chain, run anchor idl fetch with the program ID and an output path; it downloads the stored IDL JSON…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-events-logs-emit-cpi.html",
        "t": "Why do my Anchor events not show up in transaction logs?",
        "d": "Anchor's emit! macro writes event data as base64 on Program data log lines, and clients decode it with the IDL event list rather than…"
      }
    ]
  },
  {
    "slug": "solana-anchor-sysvar-clock-account",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Accounts",
    "question": "How do I read the Clock sysvar in an Anchor program?",
    "shortQ": "Declare pub clock: Sysvar<'info, Clock> in the Accounts struct, or inside the handler call Clock::get()?, to read the slot, unix_timestamp, epoch and leader schedule epoch. The sysvar address is fixed (SysvarC1ock11111111111111111111111111111111), and the runtime updates its values every slot so they cannot be faked by a caller.",
    "title": "Anchor Clock Sysvar: Reading Slot and Unix Timestamp On-Chain | AutoCat",
    "desc": "Declare pub clock: Sysvar in the Accounts struct, or inside the handler call Clock::get()?, to read the slot, unix_timestamp, epoch and leader schedule epoch.",
    "keywords": "solana anchor sysvar clock account, solana · anchor accounts, how do i read the clock sysvar in an anchor program",
    "lede": "The clock sysvar is a read-only account the runtime keeps current; Anchor's Sysvar type checks the address before deserializing it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Declare pub clock: Sysvar<'info, Clock> in the Accounts struct, or inside the handler call Clock::get()?, to read the slot, unix_timestamp, epoch and leader schedule epoch."
      },
      {
        "b": "Most common cause.",
        "t": "The client passed a fake account with a clock-like address instead of the real sysvar, which the Sysvar type rejects."
      },
      {
        "b": "The fix.",
        "t": "Use the Sysvar<'info, Clock> type so Anchor checks the sysvar address."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The clock sysvar is a read-only account the runtime keeps current; Anchor's Sysvar type checks the address before deserializing it."
        ],
        "code": {
          "lines": [
            "pub clock: Sysvar<'info, Clock>,",
            "",
            "let now = ctx.accounts.clock.unix_timestamp;",
            "let slot = ctx.accounts.clock.slot;",
            "let epoch = ctx.accounts.clock.epoch;",
            "",
            "// or in the handler: let clock = Clock::get()?;"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client passed a fake account with a clock-like address instead of the real sysvar, which the Sysvar type rejects.",
          "A test compared unix_timestamp against local time and found a difference because the clock is the cluster's slot time.",
          "The handler used a stored timestamp and compared it with a slot number by mistake."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the Sysvar<'info, Clock> type so Anchor checks the sysvar address.",
          "Compare timestamps with unix_timestamp and slots with slot, never mixing the units.",
          "On a test validator use the Clock sysvar as-is and warp time with the validator tools when needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read the Clock sysvar in an Anchor program?",
        "a": "Declare pub clock: Sysvar<'info, Clock> in the Accounts struct, or inside the handler call Clock::get()?, to read the slot, unix_timestamp, epoch and leader schedule epoch. The sysvar address is fixed (SysvarC1ock11111111111111111111111111111111), and the runtime updates its values every slot so they cannot be faked by a caller."
      },
      {
        "q": "Can a caller manipulate the clock?",
        "a": "No. The runtime writes the cluster's clock sysvar for each slot; only a local test validator's admin can warp it."
      },
      {
        "q": "Is unix_timestamp exact?",
        "a": "It is approximate to the slot time and can drift slightly between validators, so allow a small margin in time-locked instructions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-solana-anchor-idl-fetch-onchain.html",
        "t": "How do I fetch an Anchor program's IDL from the chain?",
        "d": "If the program's IDL was published on chain, run anchor idl fetch with the program ID and an output path; it downloads the stored IDL JSON…"
      },
      {
        "h": "/qa/solana-anchor-idl-account-not-found.html",
        "t": "Why does Anchor say “Account Not Found” or fail to load the IDL for my program?",
        "d": "Anchor's IDL is a JSON description a client needs to decode a program, and it is not stored on-chain unless the program published an IDL…"
      }
    ]
  },
  {
    "slug": "solana-anchor-signed-pda-cpi-token-transfer",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor Accounts",
    "question": "How does a PDA signer transfer tokens in an Anchor CPI?",
    "shortQ": "A PDA-owned token account needs the PDA to sign the transfer through invoke_signed: fetch the bump from the account or ctx.bumps, build the Signer seeds with the same seeds array plus [bump], and pass them as the signer seeds. The runtime then accepts the PDA as authority for the token account without a transaction signature.",
    "title": "Anchor PDA Signer CPI: Token Transfer with invoke_signed | AutoCat",
    "desc": "A PDA-owned token account needs the PDA to sign the transfer through invoke_signed: fetch the bump from the account or ctx.bumps, build the Signer seeds with the same seeds array plus [bump], and…",
    "keywords": "solana anchor signed pda cpi, solana · anchor accounts, how does a pda signer transfer tokens in an anchor cpi",
    "lede": "CPI account signatures are granted by the runtime when invoke_signed derives the same PDA address from the program id and seed list.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A PDA-owned token account needs the PDA to sign the transfer through invoke_signed: fetch the bump from the account or ctx.bumps, build the Signer seeds with the same seeds array plus [bump], and pass them as the signer seeds."
      },
      {
        "b": "Most common cause.",
        "t": "The signer seeds do not match the seeds used to derive the PDA, so the CPI fails with missing signature."
      },
      {
        "b": "The fix.",
        "t": "Use the same seed bytes and program id as findProgramAddress, with the bump as the last seed."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "CPI account signatures are granted by the runtime when invoke_signed derives the same PDA address from the program id and seed list."
        ],
        "code": {
          "lines": [
            "let seeds: &[&[&[u8]]] = &[&[b\"vault\", &[vault.bump]]];",
            "let cpi = CpiContext::new_with_signer(",
            "  ctx.accounts.token_program.to_account_info(),",
            "  TransferChecked { from, mint, to, authority: vault_pda },",
            "  seeds,",
            ");",
            "transfer_checked(cpi, amount, mint.decimals)?;"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The signer seeds do not match the seeds used to derive the PDA, so the CPI fails with missing signature.",
          "The bump in seeds is not the canonical bump or the stored bump differs.",
          "The authority account passed to the token program is the token account itself instead of the PDA."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the same seed bytes and program id as findProgramAddress, with the bump as the last seed.",
          "Read bump from ctx.bumps (Anchor 0.29+) or the stored field; do not invent it.",
          "Build the token instruction with the PDA as its authority and the PDA's token account as from."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a PDA signer transfer tokens in an Anchor CPI?",
        "a": "A PDA-owned token account needs the PDA to sign the transfer through invoke_signed: fetch the bump from the account or ctx.bumps, build the Signer seeds with the same seeds array plus [bump], and pass them as the signer seeds. The runtime then accepts the PDA as authority for the token account without a transaction signature."
      },
      {
        "q": "Why does the PDA not need a normal signature?",
        "a": "PDA addresses are off the ed25519 curve, so they cannot sign. invoke_signed lets the owning program attest that the PDA is under its control."
      },
      {
        "q": "What is CpiContext::new_with_signer?",
        "a": "It wraps the target program, accounts and signer seeds for a CPI that requires a PDA signature, used with anchor_spl's transfer_checked."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-anchor-events-logs-emit-cpi.html",
        "t": "Why do my Anchor events not show up in transaction logs?",
        "d": "Anchor's emit! macro writes event data as base64 on Program data log lines, and clients decode it with the IDL event list rather than…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-close-lamports-target.html",
        "t": "Where do the lamports go when an Anchor account closes?",
        "d": "The close constraint transfers the account's remaining lamports to the account named in close = destination, marks the account closed by…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0x1-insufficient-funds",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0x1 InsufficientFunds?",
    "shortQ": "SPL Token custom error 0x1 (InsufficientFunds) means the transfer or burn amount is larger than the token account's balance in base units. It usually comes from using a UI amount (1.5 tokens) instead of base units (1,500,000 at six decimals), or from reading a stale balance after another transfer already spent the funds.",
    "title": "SPL Token Error 0x1 InsufficientFunds: Transfer Exceeds Balance | AutoCat",
    "desc": "SPL Token custom error 0x1 (InsufficientFunds) means the transfer or burn amount is larger than the token account's balance in base units.",
    "keywords": "solana spl token error 0x1, solana · spl token, why does spl token return custom program error 0x1 insufficientfunds",
    "lede": "The token program compares the amount argument with the source account's amount field and returns 1 when the amount is greater.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0x1 (InsufficientFunds) means the transfer or burn amount is larger than the token account's balance in base units."
      },
      {
        "b": "Most common cause.",
        "t": "The client passed a decimal UI amount instead of the integer amount in base units."
      },
      {
        "b": "The fix.",
        "t": "Convert with BigInt(amount * 10 ** decimals) and pass the integer to the token instruction."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The token program compares the amount argument with the source account's amount field and returns 1 when the amount is greater."
        ],
        "code": {
          "lines": [
            "// balance = 1_500_000 base units (1.5 USDC at 6 decimals)",
            "transfer(1.5)             -> 0x1 InsufficientFunds",
            "transfer(1_500_000)        -> ok",
            "transfer(1_500_001)        -> 0x1 InsufficientFunds"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client passed a decimal UI amount instead of the integer amount in base units.",
          "The source token account is not the wallet's largest account for that mint, so it holds less.",
          "Two transfers were built from the same cached balance and the second exceeds what is left."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Convert with BigInt(amount * 10 ** decimals) and pass the integer to the token instruction.",
          "Read the token account balance (getTokenAccountBalance) immediately before building the transfer.",
          "Sum all accounts for the mint if the wallet holds several token accounts for it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0x1 InsufficientFunds?",
        "a": "SPL Token custom error 0x1 (InsufficientFunds) means the transfer or burn amount is larger than the token account's balance in base units. It usually comes from using a UI amount (1.5 tokens) instead of base units (1,500,000 at six decimals), or from reading a stale balance after another transfer already spent the funds."
      },
      {
        "q": "Where is the 0x1 shown?",
        "a": "In the transaction meta err as InstructionError with Custom: 1, or in the wallet as 'insufficient funds' from the token program."
      },
      {
        "q": "Does the fee add to this balance?",
        "a": "No. SOL fees come from the fee payer's SOL balance; token balances are separate and the token program only compares its own amount field."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "How do I burn an SPL token and close the token account to get its rent back?",
        "d": "Burn the exact base-unit balance, then close the empty account to reclaim its rent"
      },
      {
        "h": "/qa/solana-token-2022-vs-spl-token-swap-fails.html",
        "t": "Why does a Token-2022 token show a balance but fail to swap?",
        "d": "Why a Token-2022 balance shows but the swap fails"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0x2-invalid-mint",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0x2 InvalidMint?",
    "shortQ": "SPL Token custom error 0x2 (InvalidMint) means the account passed as a mint is not a valid initialized mint for that token program. The account may have no data, be owned by the other token program (Token-2022 versus classic), or have the wrong account-type bytes for the instruction being run.",
    "title": "SPL Token Error 0x2 InvalidMint: Wrong Mint Account | AutoCat",
    "desc": "SPL Token custom error 0x2 (InvalidMint) means the account passed as a mint is not a valid initialized mint for that token program.",
    "keywords": "solana spl token error 0x2, solana · spl token, why does spl token return custom program error 0x2 invalidmint",
    "lede": "The token program checks the mint's owner, length (82 bytes for a classic mint) and initialization flag before reading supply or decimals.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0x2 (InvalidMint) means the account passed as a mint is not a valid initialized mint for that token program."
      },
      {
        "b": "Most common cause.",
        "t": "The mint is owned by Token-2022 and the instruction was built for the classic SPL Token program."
      },
      {
        "b": "The fix.",
        "t": "Read the mint account's owner to find which token program owns it, then build the instruction with that program id."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The token program checks the mint's owner, length (82 bytes for a classic mint) and initialization flag before reading supply or decimals."
        ],
        "code": {
          "lines": [
            "// classic SPL mint: owner = Tokenkeg..., 82 bytes, init flag = 1",
            "// Token-2022 mint: owner = TokenzQd..., 82+ bytes",
            "// passing a Token-2022 mint to the classic program -> 0x2 InvalidMint"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The mint is owned by Token-2022 and the instruction was built for the classic SPL Token program.",
          "The mint address is a wallet or a token account, not a mint.",
          "The mint account exists but was never initialized (is_initialized false)."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the mint account's owner to find which token program owns it, then build the instruction with that program id.",
          "Pass the mint's own address, not a token account address that holds that mint.",
          "For Token-2022 use the Token-2022 program for every instruction that touches the mint."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0x2 InvalidMint?",
        "a": "SPL Token custom error 0x2 (InvalidMint) means the account passed as a mint is not a valid initialized mint for that token program. The account may have no data, be owned by the other token program (Token-2022 versus classic), or have the wrong account-type bytes for the instruction being run."
      },
      {
        "q": "How do I tell SPL from Token-2022 from the RPC?",
        "a": "getAccountInfo returns the owner program id: Token111... is classic SPL Token, TokenzQd... is Token-2022."
      },
      {
        "q": "What is 0x3 MintMismatch then?",
        "a": "0x3 is a mint that is valid but differs from the token account's recorded mint; 0x2 is a mint account that is not valid at all."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "How do I burn an SPL token and close the token account to get its rent back?",
        "d": "Burn the exact base-unit balance, then close the empty account to reclaim its rent"
      },
      {
        "h": "/qa/solana-token-2022-vs-spl-token-swap-fails.html",
        "t": "Why does a Token-2022 token show a balance but fail to swap?",
        "d": "Why a Token-2022 balance shows but the swap fails"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0x3-mint-mismatch",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0x3 MintMismatch?",
    "shortQ": "SPL Token custom error 0x3 (MintMismatch) means the mint passed to an instruction is a valid mint, but it is not the mint recorded in the token account the instruction is using. TransferChecked, BurnChecked and MintToChecked check that the mint account equals the source or destination token account's mint field.",
    "title": "SPL Token Error 0x3 MintMismatch: Wrong Mint for Account | AutoCat",
    "desc": "SPL Token custom error 0x3 (MintMismatch) means the mint passed to an instruction is a valid mint, but it is not the mint recorded in the token account the instruction is using.",
    "keywords": "solana spl token error 0x3, solana · spl token, why does spl token return custom program error 0x3 mintmismatch",
    "lede": "Checked token instructions take the mint as a separate account for safety; the program verifies account.mint == mint.key() and returns 3 otherwise.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0x3 (MintMismatch) means the mint passed to an instruction is a valid mint, but it is not the mint recorded in the token account the instruction is using."
      },
      {
        "b": "Most common cause.",
        "t": "The client paired the source token account of one mint with a mint account for another."
      },
      {
        "b": "The fix.",
        "t": "Read the token account's mint field (getTokenAccountBalance or jsonParsed) and pass that exact mint."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Checked token instructions take the mint as a separate account for safety; the program verifies account.mint == mint.key() and returns 3 otherwise."
        ],
        "code": {
          "lines": [
            "// token account: mint = USDC",
            "transfer_checked(from = usdc_ata, mint = USDT, ...)",
            "// usdc_ata.mint != USDT -> 0x3 MintMismatch"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client paired the source token account of one mint with a mint account for another.",
          "The wallet holds several token accounts and the wrong one was picked.",
          "The mint address came from a stale list after a token relaunch."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the token account's mint field (getTokenAccountBalance or jsonParsed) and pass that exact mint.",
          "Derive the associated token account from the mint and owner so the pairing is guaranteed.",
          "Use the checked instruction variant only with the matching mint account."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0x3 MintMismatch?",
        "a": "SPL Token custom error 0x3 (MintMismatch) means the mint passed to an instruction is a valid mint, but it is not the mint recorded in the token account the instruction is using. TransferChecked, BurnChecked and MintToChecked check that the mint account equals the source or destination token account's mint field."
      },
      {
        "q": "What is the plain Transfer error for the same mistake?",
        "a": "Plain Transfer does not take a mint account, so it cannot raise 0x3; the risk moves to sending the wrong account."
      },
      {
        "q": "Is 0x3 also called TokenMintMismatch?",
        "a": "Yes, it is the MintMismatch variant of TokenError in spl-token, shown as custom error 3 or 0x3."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mint-account-82-byte-layout.html",
        "t": "Where do supply and decimals live in a Solana mint account?",
        "d": "Where supply and decimals live in an 82-byte mint"
      },
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "How do I burn an SPL token and close the token account to get its rent back?",
        "d": "Burn the exact base-unit balance, then close the empty account to reclaim its rent"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0x4-owner-mismatch",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0x4 OwnerMismatch?",
    "shortQ": "SPL Token custom error 0x4 (OwnerMismatch) means the authority signer passed to the instruction is not the token account's owner or an approved delegate for it. The account may belong to another wallet, the delegate may have been revoked, or the authority given is the owner of a different token account.",
    "title": "SPL Token Error 0x4 OwnerMismatch: Wrong Token Authority | AutoCat",
    "desc": "SPL Token custom error 0x4 (OwnerMismatch) means the authority signer passed to the instruction is not the token account's owner or an approved delegate for it.",
    "keywords": "solana spl token error 0x4, solana · spl token, why does spl token return custom program error 0x4 ownermismatch",
    "lede": "The token program compares the authority account with the stored owner (or checks its delegated amount) before applying any change.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0x4 (OwnerMismatch) means the authority signer passed to the instruction is not the token account's owner or an approved delegate for it."
      },
      {
        "b": "Most common cause.",
        "t": "The connected wallet is not the token account's owner, for example after switching wallets in the app."
      },
      {
        "b": "The fix.",
        "t": "Read the token account's owner field and connect that wallet, or pass the PDA as authority with its seeds."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The token program compares the authority account with the stored owner (or checks its delegated amount) before applying any change."
        ],
        "code": {
          "lines": [
            "// token account: owner = wallet_A",
            "transfer(authority = wallet_B) -> 0x4 OwnerMismatch",
            "// or delegate has delegated_amount = 0 after revoke -> 0x4"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The connected wallet is not the token account's owner, for example after switching wallets in the app.",
          "The approval for a delegate was revoked or spent, so the delegate no longer has a delegated amount.",
          "The token account passed is for a different owner than the signer, such as a PDA-owned vault."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the token account's owner field and connect that wallet, or pass the PDA as authority with its seeds.",
          "Re-approve the delegate with an allowance before the delegated transfer.",
          "Derive the ATA from the signer's wallet so the owner matches by construction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0x4 OwnerMismatch?",
        "a": "SPL Token custom error 0x4 (OwnerMismatch) means the authority signer passed to the instruction is not the token account's owner or an approved delegate for it. The account may belong to another wallet, the delegate may have been revoked, or the authority given is the owner of a different token account."
      },
      {
        "q": "How do I see the owner and delegate of a token account?",
        "a": "getAccountInfo with jsonParsed returns owner, delegate and delegatedAmount for each token account."
      },
      {
        "q": "What is the error when a frozen account blocks a transfer?",
        "a": "A frozen token account returns 0x11 AccountFrozen even if the authority is correct."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-vs-spl-token-swap-fails.html",
        "t": "Why does a Token-2022 token show a balance but fail to swap?",
        "d": "Why a Token-2022 balance shows but the swap fails"
      },
      {
        "h": "/qa/solana-token-approve-delegate-revoke.html",
        "t": "How do I approve or revoke a delegate on an SPL token account?",
        "d": "An SPL token approval names a delegate and an amount that the delegate can transfer from your token account — spl-token approve sets it,…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0x5-fixed-supply",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0x5 FixedSupply?",
    "shortQ": "SPL Token custom error 0x5 (FixedSupply) means the program tried to mint tokens on a mint whose mint authority is None. Once the mint authority is revoked the supply is fixed, and any MintTo or MintToChecked instruction fails with 0x5 regardless of who signs.",
    "title": "SPL Token Error 0x5 FixedSupply: Mint Authority Revoked | AutoCat",
    "desc": "SPL Token custom error 0x5 (FixedSupply) means the program tried to mint tokens on a mint whose mint authority is None.",
    "keywords": "solana spl token error 0x5, solana · spl token, why does spl token return custom program error 0x5 fixedsupply",
    "lede": "MintTo checks that the mint has a mint authority and that the authority signed; a None authority returns FixedSupply.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0x5 (FixedSupply) means the program tried to mint tokens on a mint whose mint authority is None."
      },
      {
        "b": "Most common cause.",
        "t": "The mint authority was revoked earlier to fix the supply, and the client still calls mint_to."
      },
      {
        "b": "The fix.",
        "t": "Read the mint's mint authority first; None means no further minting is possible."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "MintTo checks that the mint has a mint authority and that the authority signed; a None authority returns FixedSupply."
        ],
        "code": {
          "lines": [
            "// mint.mint_authority = None after revoke",
            "mint_to(authority = admin, amount = 1_000) -> 0x5 FixedSupply",
            "",
            "// check: spl-token display <MINT> | grep -i supply"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The mint authority was revoked earlier to fix the supply, and the client still calls mint_to.",
          "The mint was created with a revoked authority by a launchpad or a test.",
          "The team moved the mint authority to None and forgot to disable the minting button."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the mint's mint authority first; None means no further minting is possible.",
          "If more supply is needed, the only route is a new mint or a pre-existing allocation.",
          "Make the UI check mint_authority and hide minting when it is None."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0x5 FixedSupply?",
        "a": "SPL Token custom error 0x5 (FixedSupply) means the program tried to mint tokens on a mint whose mint authority is None. Once the mint authority is revoked the supply is fixed, and any MintTo or MintToChecked instruction fails with 0x5 regardless of who signs."
      },
      {
        "q": "Can a revoked mint authority be restored?",
        "a": "No. Setting the authority to None is permanent in SPL Token; there is no instruction to set it back."
      },
      {
        "q": "Does freeze authority also cause 0x5?",
        "a": "No. Freeze authority is separate; freezing a token account returns 0x11 AccountFrozen, and 0x5 is only the mint authority on minting."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-transferchecked-4-accounts.html",
        "t": "Why does TransferChecked take four accounts and Transfer three?",
        "d": "Transfer takes three accounts, TransferChecked four"
      },
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0x6-already-in-use",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0x6 AlreadyInUse?",
    "shortQ": "SPL Token custom error 0x6 (AlreadyInUse) means the token account or mint being initialized already has a non-zero state. InitializeMint or InitializeAccount only runs on fresh accounts; a retry after a successful initialization, a duplicated instruction in the same transaction, or an account created for another purpose triggers 0x6.",
    "title": "SPL Token Error 0x6 AlreadyInUse: Account Already Initialized | AutoCat",
    "desc": "SPL Token custom error 0x6 (AlreadyInUse) means the token account or mint being initialized already has a non-zero state.",
    "keywords": "solana spl token error 0x6, solana · spl token, why does spl token return custom program error 0x6 alreadyinuse",
    "lede": "Initialization checks the account's state byte is Uninitialized (0); finding Initialized or Frozen returns AlreadyInUse.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0x6 (AlreadyInUse) means the token account or mint being initialized already has a non-zero state."
      },
      {
        "b": "Most common cause.",
        "t": "The transaction was retried after the first submission succeeded, so the account is already initialized."
      },
      {
        "b": "The fix.",
        "t": "Check the account with getAccountInfo before initializing; skip initialization if it already has data."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Initialization checks the account's state byte is Uninitialized (0); finding Initialized or Frozen returns AlreadyInUse."
        ],
        "code": {
          "lines": [
            "// state byte at offset 108 for a token account; 0 = uninitialized",
            "initialize_account() on a state=1 account -> 0x6 AlreadyInUse",
            "",
            "// idempotent alternative: create_associated_token_account_idempotent"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transaction was retried after the first submission succeeded, so the account is already initialized.",
          "Two initialize instructions target the same account in one transaction.",
          "The account was created by the associated token account program before the manual initialize ran."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the account with getAccountInfo before initializing; skip initialization if it already has data.",
          "Use the idempotent ATA creation instruction when creating associated token accounts.",
          "Generate a fresh keypair for each new mint or token account."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0x6 AlreadyInUse?",
        "a": "SPL Token custom error 0x6 (AlreadyInUse) means the token account or mint being initialized already has a non-zero state. InitializeMint or InitializeAccount only runs on fresh accounts; a retry after a successful initialization, a duplicated instruction in the same transaction, or an account created for another purpose triggers 0x6."
      },
      {
        "q": "Is AlreadyInUse the same as the Anchor ATA init error?",
        "a": "Anchor's init constraint reports 2010/3000 when the account exists. The token program's 0x6 is its own AlreadyInUse check."
      },
      {
        "q": "How do I make token account creation safe to retry?",
        "a": "Create the associated token account with create_associated_token_account_idempotent, which succeeds when the account already exists."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-metadata-update-authority.html",
        "t": "Who can change my SPL token's name, symbol or logo, and how do I check the metadata update authority?",
        "d": "A token's name, symbol, logo URI and mutable flag live in its Metaplex Token Metadata account, and the update authority named there can…"
      },
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0x9-uninitialized-state",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0x9 UninitializedState?",
    "shortQ": "SPL Token custom error 0x9 (UninitializedState) means an instruction touched a token account or mint whose state byte is still Uninitialized. The account exists and may hold lamports, but InitializeAccount or InitializeMint never ran on it, so the token program refuses to read or mutate it.",
    "title": "SPL Token Error 0x9 UninitializedState: Account Not Initialized | AutoCat",
    "desc": "SPL Token custom error 0x9 (UninitializedState) means an instruction touched a token account or mint whose state byte is still Uninitialized.",
    "keywords": "solana spl token error 0x9, solana · spl token, why does spl token return custom program error 0x9 uninitializedstate",
    "lede": "The token program checks the state byte (offset 108 on a token account) at the start of most instructions; Uninitialized returns 9.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0x9 (UninitializedState) means an instruction touched a token account or mint whose state byte is still Uninitialized."
      },
      {
        "b": "Most common cause.",
        "t": "The account was funded with SOL but the initialize instruction was never sent."
      },
      {
        "b": "The fix.",
        "t": "Send the initialize instruction (initialize_account or initialize_mint) in the same transaction as creation."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The token program checks the state byte (offset 108 on a token account) at the start of most instructions; Uninitialized returns 9."
        ],
        "code": {
          "lines": [
            "// token account state byte: offset 108",
            "// 0 = Uninitialized, 1 = Initialized, 2 = Frozen",
            "transfer on a state=0 account -> 0x9 UninitializedState",
            "",
            "// fix: initialize_account before using it"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account was funded with SOL but the initialize instruction was never sent.",
          "A keypair address was funded then used as a token account without initialization.",
          "A create account instruction succeeded but the following initialize failed in the same transaction."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send the initialize instruction (initialize_account or initialize_mint) in the same transaction as creation.",
          "For associated token accounts, use create_associated_token_account which creates and initializes in one call.",
          "Read the account's data: a token account is 165 bytes for SPL Token, larger with Token-2022 extensions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0x9 UninitializedState?",
        "a": "SPL Token custom error 0x9 (UninitializedState) means an instruction touched a token account or mint whose state byte is still Uninitialized. The account exists and may hold lamports, but InitializeAccount or InitializeMint never ran on it, so the token program refuses to read or mutate it."
      },
      {
        "q": "What is the difference from 0x6 AlreadyInUse?",
        "a": "0x6 is the opposite state: the account was already initialized when the program expected a fresh one. 0x9 is reading an account that was never initialized."
      },
      {
        "q": "Can an account be uninitialized after being used?",
        "a": "No common instruction returns a token account to Uninitialized; closing an account removes its data entirely."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-freeze-authority-honeypot-risk.html",
        "t": "What happens when a Solana token keeps its freeze authority enabled?",
        "d": "A live freeze authority, and what it can do"
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0xd-invalid-state",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0xd InvalidState?",
    "shortQ": "SPL Token custom error 0xd (InvalidState) means the instruction is not allowed while the account is in its current state. Examples include thawing an account that is not frozen, freezing with the wrong authority path, or trying an operation that requires a specific account state such as an initialized mint that is not initialized.",
    "title": "SPL Token Error 0xd InvalidState: Operation Not Allowed in State | AutoCat",
    "desc": "SPL Token custom error 0xd (InvalidState) means the instruction is not allowed while the account is in its current state.",
    "keywords": "solana spl token error 0xd, solana · spl token, why does spl token return custom program error 0xd invalidstate",
    "lede": "Each token instruction validates the account state before acting; a state that does not permit the operation returns InvalidState (13, hex 0xd).",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0xd (InvalidState) means the instruction is not allowed while the account is in its current state."
      },
      {
        "b": "Most common cause.",
        "t": "The client called thaw_account on an account that was never frozen."
      },
      {
        "b": "The fix.",
        "t": "Read the token account state via jsonParsed (state: initialized or frozen) before calling freeze or thaw."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Each token instruction validates the account state before acting; a state that does not permit the operation returns InvalidState (13, hex 0xd)."
        ],
        "code": {
          "lines": [
            "// thaw_account on a state=Initialized (not frozen) account",
            "-> 0xd InvalidState",
            "// freeze_account when mint has no freeze authority",
            "-> 0xd InvalidState or 0x10 MintCannotFreeze"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client called thaw_account on an account that was never frozen.",
          "The instruction targets a mint with the wrong state (for example setting authority on an uninitialized mint).",
          "A CPI passed a token account where a mint was expected, and its state byte did not fit the expected values."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the token account state via jsonParsed (state: initialized or frozen) before calling freeze or thaw.",
          "Call freeze only with the mint's freeze authority; call thaw only on a frozen account.",
          "Check the account type: mint length 82 vs token account 165 on classic SPL Token."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0xd InvalidState?",
        "a": "SPL Token custom error 0xd (InvalidState) means the instruction is not allowed while the account is in its current state. Examples include thawing an account that is not frozen, freezing with the wrong authority path, or trying an operation that requires a specific account state such as an initialized mint that is not initialized."
      },
      {
        "q": "How does InvalidState differ from AccountFrozen?",
        "a": "AccountFrozen (0x11) is returned when a transfer touches a frozen account. InvalidState (0xd) is an operation that is invalid for the current state, such as thawing a non-frozen account."
      },
      {
        "q": "What is MintCannotFreeze 0x10?",
        "a": "It appears when freezing is requested but the mint has no freeze authority set, so no account can be frozen."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "How do I burn an SPL token and close the token account to get its rent back?",
        "d": "Burn the exact base-unit balance, then close the empty account to reclaim its rent"
      },
      {
        "h": "/qa/solana-token-2022-vs-spl-token-swap-fails.html",
        "t": "Why does a Token-2022 token show a balance but fail to swap?",
        "d": "Why a Token-2022 balance shows but the swap fails"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0x11-account-frozen",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0x11 AccountFrozen?",
    "shortQ": "SPL Token custom error 0x11 (AccountFrozen) means the token account's state is Frozen, so the token program blocks transfers, burns and most other operations on it. Only the mint's freeze authority can freeze an account, and only that authority can thaw it; a frozen balance still exists but cannot move.",
    "title": "SPL Token Error 0x11 AccountFrozen: Token Account Frozen | AutoCat",
    "desc": "SPL Token custom error 0x11 (AccountFrozen) means the token account's state is Frozen, so the token program blocks transfers, burns and most other operations on it.",
    "keywords": "solana spl token error 0x11, solana · spl token, why does spl token return custom program error 0x11 accountfrozen",
    "lede": "The token program checks the state byte at offset 108 and refuses any transfer from or to a frozen account with error 17 (0x11).",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0x11 (AccountFrozen) means the token account's state is Frozen, so the token program blocks transfers, burns and most other operations on it."
      },
      {
        "b": "Most common cause.",
        "t": "The mint's freeze authority froze the account, often as a compliance or honeypot control."
      },
      {
        "b": "The fix.",
        "t": "Check the account state with getAccountInfo jsonParsed; frozen accounts show state frozen."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "The token program checks the state byte at offset 108 and refuses any transfer from or to a frozen account with error 17 (0x11)."
        ],
        "code": {
          "lines": [
            "// token account state = Frozen (2)",
            "transfer(from = frozen_ata) -> 0x11 AccountFrozen",
            "",
            "// jsonParsed shows: \"state\": \"frozen\"",
            "// unfreeze: thaw_account signed by the mint freeze authority"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The mint's freeze authority froze the account, often as a compliance or honeypot control.",
          "The destination account is frozen, so receiving is blocked as well.",
          "The account was frozen during a migration and no thaw instruction was sent."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the account state with getAccountInfo jsonParsed; frozen accounts show state frozen.",
          "Ask the mint's freeze authority to sign thaw_account for that account.",
          "Before trading a token, check both the mint's freeze authority and the state of your token accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0x11 AccountFrozen?",
        "a": "SPL Token custom error 0x11 (AccountFrozen) means the token account's state is Frozen, so the token program blocks transfers, burns and most other operations on it. Only the mint's freeze authority can freeze an account, and only that authority can thaw it; a frozen balance still exists but cannot move."
      },
      {
        "q": "Does freezing affect the token balance?",
        "a": "No. The frozen account still holds its balance. The state flag only blocks operations until thawed."
      },
      {
        "q": "Can a frozen account be closed?",
        "a": "close_account requires the account state to be allowed and the amount to be zero; frozen accounts cannot move their tokens out first, so they usually stay frozen until thawed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "How do I burn an SPL token and close the token account to get its rent back?",
        "d": "Burn the exact base-unit balance, then close the empty account to reclaim its rent"
      },
      {
        "h": "/qa/solana-spl-token-metadata-update-authority.html",
        "t": "Who can change my SPL token's name, symbol or logo, and how do I check the metadata update authority?",
        "d": "A token's name, symbol, logo URI and mutable flag live in its Metaplex Token Metadata account, and the update authority named there can…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0x12-mint-decimals-mismatch",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0x12 MintDecimalsMismatch?",
    "shortQ": "SPL Token custom error 0x12 (MintDecimalsMismatch) means the decimals value passed to a checked instruction (transfer_checked, mint_to_checked, burn_checked) does not equal the decimals stored in the mint account. The mint account is right; the decimals argument in the instruction data is wrong, often hard-coded as 6 or 9 for a token that uses another value.",
    "title": "SPL Token Error 0x12 MintDecimalsMismatch: Wrong Decimals | AutoCat",
    "desc": "SPL Token custom error 0x12 (MintDecimalsMismatch) means the decimals value passed to a checked instruction (transfer_checked, mint_to_checked, burn_checked) does not equal the decimals stored in the…",
    "keywords": "solana spl token error 0x12, solana · spl token, why does spl token return custom program error 0x12 mintdecimalsmismatch",
    "lede": "Checked instructions carry the decimals in their instruction data so a wallet cannot be tricked about the value; the program compares it with mint.decimals and returns 18 (0x12) on a difference.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0x12 (MintDecimalsMismatch) means the decimals value passed to a checked instruction (transfer_checked, mint_to_checked, burn_checked) does not equal the decimals stored in the mint account."
      },
      {
        "b": "Most common cause.",
        "t": "The client hard-coded 6 decimals for all tokens and this mint uses 9."
      },
      {
        "b": "The fix.",
        "t": "Read the mint account's decimals and pass that exact byte to the checked instruction."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "Checked instructions carry the decimals in their instruction data so a wallet cannot be tricked about the value; the program compares it with mint.decimals and returns 18 (0x12) on a difference."
        ],
        "code": {
          "lines": [
            "// mint.decimals = 9",
            "transfer_checked(..., decimals = 6, ...)",
            "-> 0x12 MintDecimalsMismatch",
            "",
            "// read decimals: getAccountInfo jsonParsed -> info.decimals"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client hard-coded 6 decimals for all tokens and this mint uses 9.",
          "The mint was passed from one token while the decimals came from another.",
          "A copied instruction builder still has the old token's decimals constant."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the mint account's decimals and pass that exact byte to the checked instruction.",
          "Use the spl-token helpers that read decimals from the mint account before building the instruction.",
          "Store decimals with the mint metadata in your app instead of a global constant."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0x12 MintDecimalsMismatch?",
        "a": "SPL Token custom error 0x12 (MintDecimalsMismatch) means the decimals value passed to a checked instruction (transfer_checked, mint_to_checked, burn_checked) does not equal the decimals stored in the mint account. The mint account is right; the decimals argument in the instruction data is wrong, often hard-coded as 6 or 9 for a token that uses another value."
      },
      {
        "q": "Does plain Transfer check decimals?",
        "a": "No. Plain Transfer has no decimals argument and does not raise 0x12; checked variants do for that reason."
      },
      {
        "q": "Where is decimals stored in the mint?",
        "a": "At byte offset 44 in the 82-byte classic mint layout; getAccountInfo jsonParsed returns it as info.decimals."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-approve-delegate-revoke.html",
        "t": "How do I approve or revoke a delegate on an SPL token account?",
        "d": "An SPL token approval names a delegate and an amount that the delegate can transfer from your token account — spl-token approve sets it,…"
      },
      {
        "h": "/qa/solana-mint-account-82-byte-layout.html",
        "t": "Where do supply and decimals live in a Solana mint account?",
        "d": "Where supply and decimals live in an 82-byte mint"
      }
    ]
  },
  {
    "slug": "solana-spl-token-error-0xe-overflow",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "Why does SPL Token return custom program error 0xe Overflow?",
    "shortQ": "SPL Token custom error 0xe (Overflow) means an arithmetic operation in the token program exceeded the u64 range. The clearest case is minting an amount that would push the supply past 18,446,744,073,709,551,615 base units, or crediting a token account whose balance would exceed that limit.",
    "title": "SPL Token Error 0xe Overflow: Supply or Balance Overflow | AutoCat",
    "desc": "SPL Token custom error 0xe (Overflow) means an arithmetic operation in the token program exceeded the u64 range.",
    "keywords": "solana spl token error 0xe, solana · spl token, why does spl token return custom program error 0xe overflow",
    "lede": "The token program uses checked u64 arithmetic; any addition that would wrap returns Overflow (14, hex 0xe) instead of silently wrapping.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SPL Token custom error 0xe (Overflow) means an arithmetic operation in the token program exceeded the u64 range."
      },
      {
        "b": "Most common cause.",
        "t": "The decimals are high (for example 18) and the amount multiplies the whole-token count beyond u64 max."
      },
      {
        "b": "The fix.",
        "t": "Check supply + amount against u64::MAX before sending the mint instruction."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The token program uses checked u64 arithmetic; any addition that would wrap returns Overflow (14, hex 0xe) instead of silently wrapping."
        ],
        "code": {
          "lines": [
            "// u64 max = 18_446_744_073_709_551_615",
            "// at 9 decimals that is about 18.4 billion whole tokens",
            "mint_to(amount) where supply + amount > u64::MAX -> 0xe Overflow"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The decimals are high (for example 18) and the amount multiplies the whole-token count beyond u64 max.",
          "A mint_to adds the total supply again by mistake, doubling it past the limit.",
          "The amount was passed in base units with an extra 10^decimals multiplication."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check supply + amount against u64::MAX before sending the mint instruction.",
          "Use decimals that fit the token's economics; 18 decimals make overflow easier to reach on large supplies.",
          "Verify the amount units: base units already include the decimals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does SPL Token return custom program error 0xe Overflow?",
        "a": "SPL Token custom error 0xe (Overflow) means an arithmetic operation in the token program exceeded the u64 range. The clearest case is minting an amount that would push the supply past 18,446,744,073,709,551,615 base units, or crediting a token account whose balance would exceed that limit."
      },
      {
        "q": "Can a token account balance overflow separately?",
        "a": "Yes. A transfer that would push the destination balance past u64::MAX also fails with 0xe Overflow."
      },
      {
        "q": "Does Token-2022 have the same limit?",
        "a": "Its base amounts are also u64; extensions add their own fields but the supply and account amounts remain u64."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      },
      {
        "h": "/qa/solana-token-2022-vs-spl-token-swap-fails.html",
        "t": "Why does a Token-2022 token show a balance but fail to swap?",
        "d": "Why a Token-2022 balance shows but the swap fails"
      }
    ]
  },
  {
    "slug": "solana-spl-token-syncnative-wrapped-sol",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "How do I update a wrapped SOL balance with SPL Token SyncNative?",
    "shortQ": "A wrapped SOL account's balance only changes through token instructions, so after sending plain SOL to its address you must call the SyncNative instruction to set the token amount to the lamports held. SyncNative takes only the wrapped SOL account, has no data, and is what lets a wallet show the new balance for swapping.",
    "title": "SPL Token SyncNative: Updating Wrapped SOL Balance | AutoCat",
    "desc": "A wrapped SOL account's balance only changes through token instructions, so after sending plain SOL to its address you must call the SyncNative instruction to set the token amount to the lamports…",
    "keywords": "solana spl token syncnative wrapped, solana · spl token, how do i update a wrapped sol balance with spl token syncnative",
    "lede": "Wrapped SOL is a native token account: its amount is stored in the token account data and should equal lamports minus rent; SyncNative copies the current lamports into the amount field.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A wrapped SOL account's balance only changes through token instructions, so after sending plain SOL to its address you must call the SyncNative instruction to set the token amount to the lamports held."
      },
      {
        "b": "Most common cause.",
        "t": "SOL was sent to the wrapped SOL address without a SyncNative instruction, so the amount field is still old."
      },
      {
        "b": "The fix.",
        "t": "Send SyncNative right after the SOL transfer in the same transaction."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Wrapped SOL is a native token account: its amount is stored in the token account data and should equal lamports minus rent; SyncNative copies the current lamports into the amount field."
        ],
        "code": {
          "lines": [
            "// 1. SystemProgram.transfer lamports to the wSOL ATA",
            "// 2. SyncNative instruction (no data)",
            "const syncIx = createSyncNativeInstruction(wsolAccount);",
            "",
            "// or create + wrap + sync in one transaction",
            "// use createAssociatedTokenAccount + transfer + syncNative"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "SOL was sent to the wrapped SOL address without a SyncNative instruction, so the amount field is still old.",
          "The sender used a plain SOL transfer to an ATA that is owned by the token program.",
          "The wrapped SOL account was closed or thawed and the account is no longer initialized."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Send SyncNative right after the SOL transfer in the same transaction.",
          "Alternatively use the wrap helper that creates the account, transfers and syncs in one call.",
          "Close the wrapped account with CloseAccount to unwrap: lamports return to the owner."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I update a wrapped SOL balance with SPL Token SyncNative?",
        "a": "A wrapped SOL account's balance only changes through token instructions, so after sending plain SOL to its address you must call the SyncNative instruction to set the token amount to the lamports held. SyncNative takes only the wrapped SOL account, has no data, and is what lets a wallet show the new balance for swapping."
      },
      {
        "q": "What happens if I skip SyncNative?",
        "a": "The lamports sit in the token account but its amount field still shows the old value, so a swap or transfer sees the smaller old balance."
      },
      {
        "q": "How do I unwrap wrapped SOL?",
        "a": "Send a CloseAccount instruction signed by the token account owner; the token program returns all lamports to that owner."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-create-spl-token-cli.html",
        "t": "How do I create an SPL token on Solana with the spl-token CLI?",
        "d": "Install the Solana CLI and spl-token, fund a wallet with a little SOL for fees and rent, then run spl-token create-token, create the token…"
      },
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "Where does a token account keep its owner and its balance?",
        "d": "The 165 bytes of a token account, field by field"
      }
    ]
  },
  {
    "slug": "solana-spl-token-close-account-reclaim-rent",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "How do I reclaim rent by closing an SPL token account?",
    "shortQ": "CloseAccount empties a token account and returns its rent to a destination wallet, but only when the account's amount is zero. The owner must sign, the destination receives the lamports, and the account is removed; closing a wrapped SOL account also unwraps it by sending all lamports to the owner.",
    "title": "SPL Token CloseAccount: Reclaim Rent from Empty Accounts | AutoCat",
    "desc": "CloseAccount empties a token account and returns its rent to a destination wallet, but only when the account's amount is zero.",
    "keywords": "solana spl token close account, solana · spl token, how do i reclaim rent by closing an spl token account",
    "lede": "The token program zeroes the account data and moves its lamports to the destination after checking the amount is zero and the owner signed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "CloseAccount empties a token account and returns its rent to a destination wallet, but only when the account's amount is zero."
      },
      {
        "b": "Most common cause.",
        "t": "The token account still holds tokens, so close fails; transfer or burn them to zero first."
      },
      {
        "b": "The fix.",
        "t": "Check the token balance with getTokenAccountBalance; if it is not zero, transfer or burn first."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The token program zeroes the account data and moves its lamports to the destination after checking the amount is zero and the owner signed."
        ],
        "code": {
          "lines": [
            "const ix = createCloseAccountInstruction(",
            "  tokenAccount,   // account to close",
            "  destWallet,     // receives the rent",
            "  owner,          // signs",
            "  [], tokenProgramId",
            ");",
            "// amount must be 0, except for wrapped SOL which unwraps"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token account still holds tokens, so close fails; transfer or burn them to zero first.",
          "A delegate tries to close; only the owner can close an account.",
          "The wrapped SOL account holds lamports equal to its amount, so closing works without a zero amount."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the token balance with getTokenAccountBalance; if it is not zero, transfer or burn first.",
          "Sign the instruction with the token account owner.",
          "For wrapped SOL, skip the zero check: CloseAccount sends the lamports to the owner as unwrapping."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I reclaim rent by closing an SPL token account?",
        "a": "CloseAccount empties a token account and returns its rent to a destination wallet, but only when the account's amount is zero. The owner must sign, the destination receives the lamports, and the account is removed; closing a wrapped SOL account also unwraps it by sending all lamports to the owner."
      },
      {
        "q": "How much rent does a token account return?",
        "a": "The full rent-exempt deposit, typically about 0.00204 SOL for a classic 165-byte SPL token account; read it from the account's lamports."
      },
      {
        "q": "Can Token-2022 accounts be closed this way?",
        "a": "Yes with the Token-2022 program id; accounts with extensions are larger and may return more rent."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "How do I burn an SPL token and close the token account to get its rent back?",
        "d": "Burn the exact base-unit balance, then close the empty account to reclaim its rent"
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-approve-delegate-delegated-amount",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "How does SPL Token approve and delegate work with delegated_amount?",
    "shortQ": "Approve sets a delegate pubkey and a delegated_amount on a token account, letting that delegate transfer up to the allowance. Each delegated transfer reduces delegated_amount; Revoke clears both fields. The owner remains the owner, and the delegate can only spend what is left, so a revoke immediately stops further delegated transfers.",
    "title": "SPL Token Approve: Delegate Allowance and Revoke | AutoCat",
    "desc": "Approve sets a delegate pubkey and a delegated_amount on a token account, letting that delegate transfer up to the allowance.",
    "keywords": "solana spl token approve delegate, solana · spl token, how does spl token approve and delegate work with delegated_amount",
    "lede": "The token account stores an optional delegate and a u64 delegated_amount; the program checks that field on transfer when the authority is not the owner.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Approve sets a delegate pubkey and a delegated_amount on a token account, letting that delegate transfer up to the allowance."
      },
      {
        "b": "Most common cause.",
        "t": "An approval left a large delegated_amount open, and the delegate or a malicious program used it."
      },
      {
        "b": "The fix.",
        "t": "Revoke approvals when they are no longer needed, or keep delegated_amount small and short-lived."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The token account stores an optional delegate and a u64 delegated_amount; the program checks that field on transfer when the authority is not the owner."
        ],
        "code": {
          "lines": [
            "// token account fields after approve(delegate, 1_000_000)",
            "delegate = delegatePubkey",
            "delegated_amount = 1_000_000",
            "",
            "// after a delegated transfer of 400_000",
            "delegated_amount = 600_000",
            "",
            "// revoke: delegate = None, delegated_amount = 0"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An approval left a large delegated_amount open, and the delegate or a malicious program used it.",
          "The app calls approve on every swap and never revokes afterwards.",
          "A delegate expects the whole original amount, but earlier transfers already reduced delegated_amount."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Revoke approvals when they are no longer needed, or keep delegated_amount small and short-lived.",
          "Audit open token approvals with a revoke tool that lists delegate and delegated_amount.",
          "For a precise transfer use transfer from the owner, or set the allowance to the exact amount of the order."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does SPL Token approve and delegate work with delegated_amount?",
        "a": "Approve sets a delegate pubkey and a delegated_amount on a token account, letting that delegate transfer up to the allowance. Each delegated transfer reduces delegated_amount; Revoke clears both fields. The owner remains the owner, and the delegate can only spend what is left, so a revoke immediately stops further delegated transfers."
      },
      {
        "q": "Does the delegate become the owner?",
        "a": "No. The owner field stays the same; the delegate only has an allowance and loses it on revoke or when it reaches zero."
      },
      {
        "q": "What happens to the allowance after a transfer?",
        "a": "The token program subtracts the transferred amount from delegated_amount; when it reaches zero the delegate can no longer transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-metadata-update-authority.html",
        "t": "Who can change my SPL token's name, symbol or logo, and how do I check the metadata update authority?",
        "d": "A token's name, symbol, logo URI and mutable flag live in its Metaplex Token Metadata account, and the update authority named there can…"
      },
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      }
    ]
  },
  {
    "slug": "solana-spl-token-setauthority-authority-types",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL Token",
    "question": "What are the SPL Token SetAuthority authority types?",
    "shortQ": "SetAuthority changes one authority on a mint or token account: 0 MintTokens (mint authority), 1 FreezeAccount, 2 AccountOwner, 3 CloseAccount, and Token-2022 adds types such as 4 TransferFeeConfig, 5 WithheldAmount, 6 CloseMint. Passing None as the new authority revokes it permanently, which is how mint and freeze authorities are locked.",
    "title": "SPL Token SetAuthority: Mint, Freeze, Account Owner, Close | AutoCat",
    "desc": "SetAuthority changes one authority on a mint or token account: 0 MintTokens (mint authority), 1 FreezeAccount, 2 AccountOwner, 3 CloseAccount, and Token-2022 adds types such as 4 TransferFeeConfig, 5…",
    "keywords": "solana spl token setauthority authority, solana · spl token, what are the spl token setauthority authority types",
    "lede": "The instruction carries an authority type byte and an optional new authority; the program checks the old authority signed and then writes the new value.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SetAuthority changes one authority on a mint or token account: 0 MintTokens (mint authority), 1 FreezeAccount, 2 AccountOwner, 3 CloseAccount, and Token-2022 adds types such as 4 TransferFeeConfig, 5 WithheldAmount, 6 CloseMint."
      },
      {
        "b": "Most common cause.",
        "t": "The client used type 2 on a mint where only type 0 or 1 applies."
      },
      {
        "b": "The fix.",
        "t": "Pick the authority type that matches the account: 0/1 for mints, 2/3 for token accounts."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "The instruction carries an authority type byte and an optional new authority; the program checks the old authority signed and then writes the new value."
        ],
        "code": {
          "lines": [
            "// AuthorityType values",
            "0 MintTokens      -> mint authority",
            "1 FreezeAccount   -> freeze authority",
            "2 AccountOwner    -> token account owner",
            "3 CloseAccount    -> token account close authority",
            "4 TransferFeeConfig (Token-2022)",
            "// newAuthority = None -> revoke permanently"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client used type 2 on a mint where only type 0 or 1 applies.",
          "The wrong authority signed: revoking the mint authority needs the current mint authority signer.",
          "A Token-2022 extension authority (4-8) was sent to the classic token program, which does not know the type."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pick the authority type that matches the account: 0/1 for mints, 2/3 for token accounts.",
          "To give up control, pass None; the value is then stored as null and cannot be restored.",
          "Use the Token-2022 program id for extension authority types and the correct extension account."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the SPL Token SetAuthority authority types?",
        "a": "SetAuthority changes one authority on a mint or token account: 0 MintTokens (mint authority), 1 FreezeAccount, 2 AccountOwner, 3 CloseAccount, and Token-2022 adds types such as 4 TransferFeeConfig, 5 WithheldAmount, 6 CloseMint. Passing None as the new authority revokes it permanently, which is how mint and freeze authorities are locked."
      },
      {
        "q": "Can a revoked authority be restored?",
        "a": "No. Setting the new authority to None clears it permanently; there is no instruction to restore a revoked authority."
      },
      {
        "q": "Which authority type is used for a Token-2022 transfer fee?",
        "a": "Type 4 TransferFeeConfig applies on the mint; type 5 WithheldAmount controls who may collect withheld fees, and type 6 CloseMint is the mint close authority."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-transfer-fee-rounding-example",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "How is a Token-2022 transfer fee calculated and rounded?",
    "shortQ": "Token-2022 computes the transfer fee as ceil(amount × fee_bps / 10,000), capped at the configured maximum fee, and subtracts it from what the recipient receives. The fee is withheld inside the recipient's token account and later collected by the withdraw authority; a transfer of 1,000,000 with 250 bps (2.5%) charges 25,000, and the receiver gets 975,000.",
    "title": "Token-2022 Transfer Fee: Formula, Rounding and Max Cap | AutoCat",
    "desc": "Token-2022 computes the transfer fee as ceil(amount × fee_bps / 10,000), capped at the configured maximum fee, and subtracts it from what the recipient receives.",
    "keywords": "solana token 2022 transfer fee, solana · token-2022, how is a token-2022 transfer fee calculated and rounded",
    "lede": "The fee is calculated on the transfer amount before any balance change, rounded up to the nearest base unit and limited by the maximum fee set in the transfer fee config.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Token-2022 computes the transfer fee as ceil(amount × fee_bps / 10,000), capped at the configured maximum fee, and subtracts it from what the recipient receives."
      },
      {
        "b": "Most common cause.",
        "t": "The app calculates the fee in UI units and loses precision; fees are always computed on base units."
      },
      {
        "b": "The fix.",
        "t": "Read the transfer fee config from the mint and compute ceil(amount * bps / 10000), capped by max_fee."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The fee is calculated on the transfer amount before any balance change, rounded up to the nearest base unit and limited by the maximum fee set in the transfer fee config."
        ],
        "code": {
          "lines": [
            "fee = ceil(amount * fee_bps / 10_000)",
            "if fee > max_fee: fee = max_fee",
            "received = amount - fee",
            "",
            "amount = 1_000_000, fee_bps = 250",
            "fee = 25_000, received = 975_000"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The app calculates the fee in UI units and loses precision; fees are always computed on base units.",
          "A maximum fee cap makes the effective fee lower than the percentage on large transfers.",
          "The two transfer fee configs (older and newer) differ, and the newer one applies after the epoch."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the transfer fee config from the mint and compute ceil(amount * bps / 10000), capped by max_fee.",
          "For quotes show both the fee and the amount the recipient will actually receive.",
          "Use the transfer fee amount fields in transferChecked to know the fee withheld on the transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a Token-2022 transfer fee calculated and rounded?",
        "a": "Token-2022 computes the transfer fee as ceil(amount × fee_bps / 10,000), capped at the configured maximum fee, and subtracts it from what the recipient receives. The fee is withheld inside the recipient's token account and later collected by the withdraw authority; a transfer of 1,000,000 with 250 bps (2.5%) charges 25,000, and the receiver gets 975,000."
      },
      {
        "q": "Who receives the withheld fee?",
        "a": "It stays in the recipient's token account in a withheld amount and the mint's withdraw authority can collect it later with WithdrawWithheldTokens."
      },
      {
        "q": "Is there always a transfer fee on Token-2022?",
        "a": "Only if the mint has the TransferFeeConfig extension. A plain Token-2022 mint without it charges nothing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-transfer-hook-extra-account-meta.html",
        "t": "What is a transfer hook ExtraAccountMetaList PDA?",
        "d": "It is a program-derived account owned by your transfer hook program that lists the extra accounts the hook needs on every transfer, such as…"
      },
      {
        "h": "/qa/crypto-soldefi-t22-reallocate-account-extension.html",
        "t": "How do I add an account extension with the Reallocate instruction?",
        "d": "Send a Token-2022 Reallocate instruction for the token account, signed by its owner, to grow its data so it can hold the extra extension…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-transfer-hook-execute-discriminator",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "What is the Transfer Hook execute discriminator in Token-2022?",
    "shortQ": "A Token-2022 transfer hook program receives an Execute instruction whose discriminator is the first 8 bytes of sha256(\"spl-transfer-hook-interface:execute\"). The token program builds that inner instruction during every transfer and passes the source, mint, destination, owner and extra accounts; the hook program must implement that exact selector and return Ok to let the transfer complete.",
    "title": "Token-2022 Transfer Hook: Execute Instruction Discriminator | AutoCat",
    "desc": "A Token-2022 transfer hook program receives an Execute instruction whose discriminator is the first 8 bytes of sha256(\"spl-transfer-hook-interface:execute\").",
    "keywords": "solana token 2022 transfer hook, solana · token-2022, what is the transfer hook execute discriminator in token-2022",
    "lede": "The transfer hook interface defines Execute as the CPI the token program invokes; the discriminator is fixed by the interface crate, not by the hook author.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Token-2022 transfer hook program receives an Execute instruction whose discriminator is the first 8 bytes of sha256(\"spl-transfer-hook-interface:execute\")."
      },
      {
        "b": "Most common cause.",
        "t": "The hook program uses Anchor's default global:execute discriminator, but the token program calls the interface selector."
      },
      {
        "b": "The fix.",
        "t": "Use the spl-transfer-hook-interface crate's ExecuteInstruction and its discriminator rather than hashing names yourself."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The transfer hook interface defines Execute as the CPI the token program invokes; the discriminator is fixed by the interface crate, not by the hook author."
        ],
        "code": {
          "lines": [
            "sha256(\"spl-transfer-hook-interface:execute\")[0..8]",
            "= 1a1a... (from spl-transfer-hook-interface crate)",
            "",
            "// hook program entry",
            "#[interface]  // from spl-transfer-hook-interface",
            "pub fn execute(accounts: &[AccountInfo], amount: u64) -> ProgramResult { Ok(()) }"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The hook program uses Anchor's default global:execute discriminator, but the token program calls the interface selector.",
          "The hook returns an error and the transfer fails with a custom error from the hook program.",
          "The hook program id set in the mint's transfer hook extension differs from the deployed hook."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the spl-transfer-hook-interface crate's ExecuteInstruction and its discriminator rather than hashing names yourself.",
          "Log the accounts and amount inside the hook while testing, then return Ok for allowed transfers.",
          "Confirm the mint's transfer hook program id equals the deployed hook program id."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Transfer Hook execute discriminator in Token-2022?",
        "a": "A Token-2022 transfer hook program receives an Execute instruction whose discriminator is the first 8 bytes of sha256(\"spl-transfer-hook-interface:execute\"). The token program builds that inner instruction during every transfer and passes the source, mint, destination, owner and extra accounts; the hook program must implement that exact selector and return Ok to let the transfer complete."
      },
      {
        "q": "What happens if the hook program is missing?",
        "a": "The transfer fails because the token program cannot invoke it; the mint's transfer hook extension points to a program id that must be executable."
      },
      {
        "q": "Can a hook block a transfer?",
        "a": "Yes. The hook runs on every transfer, mint and burn, and returning an error reverts the whole transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-transfer-fee-payout-less.html",
        "t": "Why does a Token-2022 token quote one price but pay out less after the transfer fee?",
        "d": "A swap quote shows the gross amount the pool will send, but a Token-2022 transfer fee is withheld from the transferred amount on its way…"
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Which Token-2022 extensions should a memecoin buyer check before swapping?",
        "d": "Check the ones that can block or tax a sell — transfer hook, permanent delegate, freeze authority, default frozen account state,…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-scaled-ui-multiplier-zero",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "Why does a Token-2022 scaled UI amount show zero?",
    "shortQ": "Token-2022's scaled UI amount shows zero when the multiplier is zero, not set, or the effective timestamp has not reached the configured start. The multiplier is stored as an integer with 9 decimals of precision plus an effective timestamp; if the authority set it to 0, every UI amount the wallet displays becomes 0 even though the raw balance is unchanged.",
    "title": "Token-2022 Scaled UI Amount: Multiplier Zero or Unset | AutoCat",
    "desc": "Token-2022's scaled UI amount shows zero when the multiplier is zero, not set, or the effective timestamp has not reached the configured start.",
    "keywords": "solana token 2022 scaled ui, solana · token-2022, why does a token-2022 scaled ui amount show zero",
    "lede": "Wallets read uiAmount from the scaled UI extension, which multiplies the raw amount by the current multiplier; a multiplier of 0 yields 0.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Token-2022's scaled UI amount shows zero when the multiplier is zero, not set, or the effective timestamp has not reached the configured start."
      },
      {
        "b": "Most common cause.",
        "t": "The multiplier was initialized to 0 and never set by the authority."
      },
      {
        "b": "The fix.",
        "t": "Read the mint's scaled UI amount config: multiplier, new_multiplier and effective timestamp."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Wallets read uiAmount from the scaled UI extension, which multiplies the raw amount by the current multiplier; a multiplier of 0 yields 0."
        ],
        "code": {
          "lines": [
            "// multiplier stored with 9 decimals: 1_500_000_000 = 1.5x",
            "// 0 = everything shows 0",
            "// effective_timestamp in the future -> old multiplier still used",
            "",
            "uiAmount = rawAmount * multiplier"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The multiplier was initialized to 0 and never set by the authority.",
          "The authority scheduled a new multiplier with an effective timestamp in the future.",
          "The wallet does not support the scaled UI extension and reads a field that is empty."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the mint's scaled UI amount config: multiplier, new_multiplier and effective timestamp.",
          "Have the scaled UI amount authority set a non-zero multiplier with UpdateMultiplier.",
          "Confirm the wallet or dApp supports Token-2022 extensions; raw amount still shows the real balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Token-2022 scaled UI amount show zero?",
        "a": "Token-2022's scaled UI amount shows zero when the multiplier is zero, not set, or the effective timestamp has not reached the configured start. The multiplier is stored as an integer with 9 decimals of precision plus an effective timestamp; if the authority set it to 0, every UI amount the wallet displays becomes 0 even though the raw balance is unchanged."
      },
      {
        "q": "Does scaling change the actual balance?",
        "a": "No. The raw amount and supply stay the same; only the displayed UI amount is multiplied."
      },
      {
        "q": "Can the multiplier be negative?",
        "a": "No. It is a non-negative integer; scaling can only display a smaller or larger positive amount."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-reallocate-account-extension.html",
        "t": "How do I add an account extension with the Reallocate instruction?",
        "d": "Send a Token-2022 Reallocate instruction for the token account, signed by its owner, to grow its data so it can hold the extra extension…"
      },
      {
        "h": "/qa/solana-token-2022-metadata-pointer-vs-metaplex.html",
        "t": "What is the Token-2022 metadata pointer extension, and how does it differ from Metaplex metadata?",
        "d": "The metadata pointer is a Token-2022 extension that says where a mint's metadata lives — often on the mint itself in the TokenMetadata…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-interest-bearing-convert-amount",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "How does the Token-2022 interest-bearing extension convert balances?",
    "shortQ": "The interest-bearing extension stores an interest rate in basis points and converts raw balances to UI amounts with convert_to_ui_amount(amount) using continuous compounding: amount × e^(rate × elapsed_time / 10,000 / seconds_per_year). The displayed UI amount grows over time while the raw amount stays fixed, and transfers still move the raw amount.",
    "title": "Token-2022 Interest-Bearing: convert_to_ui_amount Math | AutoCat",
    "desc": "The interest-bearing extension stores an interest rate in basis points and converts raw balances to UI amounts with convert_to_ui_amount(amount) using continuous compounding: amount × e^(rate ×…",
    "keywords": "solana token 2022 interest bearing, solana · token-2022, how does the token-2022 interest-bearing extension convert balances",
    "lede": "The token program provides convert_to_ui_amount and the RPC exposes it; the formula uses the rate, the current unix timestamp and the initial amount.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The interest-bearing extension stores an interest rate in basis points and converts raw balances to UI amounts with convert_to_ui_amount(amount) using continuous compounding: amount × e^(rate × elapsed_time / 10,000 / seconds_per_year)."
      },
      {
        "b": "Most common cause.",
        "t": "The client multiplies the raw amount by the rate once instead of compounding by elapsed time."
      },
      {
        "b": "The fix.",
        "t": "Use convert_to_ui_amount from the spl-token-2022 crate or read the RPC's uiAmount which applies it."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The token program provides convert_to_ui_amount and the RPC exposes it; the formula uses the rate, the current unix timestamp and the initial amount."
        ],
        "code": {
          "lines": [
            "rate = 500 bps (5% per year)",
            "elapsed = now - initial_timestamp",
            "ui = amount * exp(rate / 10_000 * elapsed / 31_557_600)",
            "",
            "// 1,000,000 raw at 5% for one year ~ 1,051,271 ui"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client multiplies the raw amount by the rate once instead of compounding by elapsed time.",
          "The extension rate is in basis points, not a decimal; 500 means 5%.",
          "A wallet that ignores the extension shows the raw amount as the balance."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use convert_to_ui_amount from the spl-token-2022 crate or read the RPC's uiAmount which applies it.",
          "Store conversions in floating point or fixed point with enough precision for compounding.",
          "Treat the raw amount as the accounting truth for transfers and burns."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Token-2022 interest-bearing extension convert balances?",
        "a": "The interest-bearing extension stores an interest rate in basis points and converts raw balances to UI amounts with convert_to_ui_amount(amount) using continuous compounding: amount × e^(rate × elapsed_time / 10,000 / seconds_per_year). The displayed UI amount grows over time while the raw amount stays fixed, and transfers still move the raw amount."
      },
      {
        "q": "Can the interest rate change?",
        "a": "Yes, the mint's interest rate authority can update the rate; the conversion uses the stored rate with the elapsed time."
      },
      {
        "q": "Is this a yield product?",
        "a": "No. It is a display convention on a token; the rate is set by the mint authority and does not mean the token is a deposit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-invalid-extension-combination.html",
        "t": "Why does Token-2022 mint creation fail with InvalidExtensionCombination?",
        "d": "Token-2022 returns InvalidExtensionCombination (custom error 0x33, decimal 51) when the set of extensions on a mint conflicts. Known…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-payout-less.html",
        "t": "Why does a Token-2022 token quote one price but pay out less after the transfer fee?",
        "d": "A swap quote shows the gross amount the pool will send, but a Token-2022 transfer fee is withheld from the transferred amount on its way…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-confidential-proof-size",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "Why does a Token-2022 confidential transfer fail on proof size?",
    "shortQ": "Confidential transfers use zero-knowledge proofs (ElGamal ciphertexts and range proofs) stored in extra account space. A failure on proof size usually means the token account lacks the confidential transfer account extension, the proof bytes are over the account's allocated space, or the mint's confidential transfer config was not initialized with the auditors and authority the account expects.",
    "title": "Token-2022 Confidential Transfer: Proof and Account Size | AutoCat",
    "desc": "Confidential transfers use zero-knowledge proofs (ElGamal ciphertexts and range proofs) stored in extra account space.",
    "keywords": "solana token 2022 confidential proof, solana · token-2022, why does a token-2022 confidential transfer fail on proof size",
    "lede": "A confidential token account is much larger than a normal token account because it stores encrypted balances, and each transfer carries a proof of a fixed layout the program validates.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Confidential transfers use zero-knowledge proofs (ElGamal ciphertexts and range proofs) stored in extra account space."
      },
      {
        "b": "Most common cause.",
        "t": "The account was created for a mint without the confidential transfer extension."
      },
      {
        "b": "The fix.",
        "t": "Create the token account with the AccountDataSize instruction for the extensions enabled on the mint."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "A confidential token account is much larger than a normal token account because it stores encrypted balances, and each transfer carries a proof of a fixed layout the program validates."
        ],
        "code": {
          "lines": [
            "// plain token account: 165 bytes (classic)",
            "// confidential extension adds ciphertexts and proofs",
            "// account size from getAccountDataSize(mint, [ConfidentialTransferAccount])",
            "",
            "// enable: configure_account -> deposit -> apply_pending_balance"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The account was created for a mint without the confidential transfer extension.",
          "The proof or ciphertext length does not match the expected fixed size for the program version.",
          "The pending balance was never applied, so the available balance is still zero."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Create the token account with the AccountDataSize instruction for the extensions enabled on the mint.",
          "Run configure_account with the right authority and proof, then deposit and apply_pending_balance.",
          "Check spl-token-2022's version because proof formats changed between versions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Token-2022 confidential transfer fail on proof size?",
        "a": "Confidential transfers use zero-knowledge proofs (ElGamal ciphertexts and range proofs) stored in extra account space. A failure on proof size usually means the token account lacks the confidential transfer account extension, the proof bytes are over the account's allocated space, or the mint's confidential transfer config was not initialized with the auditors and authority the account expects."
      },
      {
        "q": "Are confidential transfer amounts visible on-chain?",
        "a": "The encrypted balances and proofs are on-chain, while the amount is not public; specific auditor keys can decrypt under the configured rules."
      },
      {
        "q": "Does the extension work with every wallet?",
        "a": "No. Many wallets do not support confidential transfer accounts and may hide or fail to show them."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-metadata-pointer-vs-metaplex.html",
        "t": "What is the Token-2022 metadata pointer extension, and how does it differ from Metaplex metadata?",
        "d": "The metadata pointer is a Token-2022 extension that says where a mint's metadata lives — often on the mint itself in the TokenMetadata…"
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "How do I list a Token-2022 mint's extensions from the RPC account data?",
        "d": "Call getAccountInfo on the mint with encoding jsonParsed and read the extensions array in the parsed mint, or decode the raw base64…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-group-pointer-member",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "What are Token-2022 token group pointer and group member pointers?",
    "shortQ": "The Token-2022 TokenGroup extension lets a mint declare a token group with a maximum size, and a member mint stores a GroupPointer (the group mint) and GroupMemberPointer (the member token account holding that membership). Group and member pointers are set with InitializeGroupPointer / UpdateGroupPointer and checked when adding members, so the group size limit is enforced on-chain.",
    "title": "Token-2022 Token Group: Group and Member Pointers | AutoCat",
    "desc": "The Token-2022 TokenGroup extension lets a mint declare a token group with a maximum size, and a member mint stores a GroupPointer (the group mint) and GroupMemberPointer (the member token account…",
    "keywords": "solana token 2022 group pointer, solana · token-2022, what are token-2022 token group pointer and group member pointers",
    "lede": "Group pointers live in the mint account as extension data; adding a member records the member address and increments the group size up to max_size.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Token-2022 TokenGroup extension lets a mint declare a token group with a maximum size, and a member mint stores a GroupPointer (the group mint) and GroupMemberPointer (the member token account holding that membership)."
      },
      {
        "b": "Most common cause.",
        "t": "The member pointer is updated to a different authority than the group authority the program expects."
      },
      {
        "b": "The fix.",
        "t": "Initialize both pointers with the same authority you plan to use for AddMember."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Group pointers live in the mint account as extension data; adding a member records the member address and increments the group size up to max_size."
        ],
        "code": {
          "lines": [
            "// group mint",
            "InitializeGroupPointer { authority, group_address: None }",
            "InitializeGroupMemberPointer { authority, member_address: Some(member) }",
            "AddMember / RemoveMember update size",
            "",
            "// size_limit = max members in the group"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The member pointer is updated to a different authority than the group authority the program expects.",
          "The group is full: max_size was reached and AddMember fails.",
          "The pointer is initialized on the mint but the group address is set to None."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Initialize both pointers with the same authority you plan to use for AddMember.",
          "Check group size against max_size before adding a member.",
          "Use UpdateGroupMemberPointer before adding when moving a membership to a new account."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Token-2022 token group pointer and group member pointers?",
        "a": "The Token-2022 TokenGroup extension lets a mint declare a token group with a maximum size, and a member mint stores a GroupPointer (the group mint) and GroupMemberPointer (the member token account holding that membership). Group and member pointers are set with InitializeGroupPointer / UpdateGroupPointer and checked when adding members, so the group size limit is enforced on-chain."
      },
      {
        "q": "Is the group extension the same as Metaplex collections?",
        "a": "No. It is a Token-2022 mint extension for fungible token groups, separate from Metaplex Core or Token Metadata NFT collections."
      },
      {
        "q": "Does the group limit count tokens?",
        "a": "It counts group members fixed at the mint level by max_size; the number of tokens held does not change membership."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-mint-close-authority.html",
        "t": "What is a Token-2022 mint close authority, and what happens if one is set?",
        "d": "MintCloseAuthority is a Token-2022 extension that lets the named address close the mint account once the token's supply is zero; it cannot…"
      },
      {
        "h": "/qa/crypto-soldefi-t22-invalid-extension-combination.html",
        "t": "Why does Token-2022 mint creation fail with InvalidExtensionCombination?",
        "d": "Token-2022 returns InvalidExtensionCombination (custom error 0x33, decimal 51) when the set of extensions on a mint conflicts. Known…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-extension-account-size-calculate",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "How do I calculate a Token-2022 account size with extensions?",
    "shortQ": "Token-2022 account space is the base size (165 bytes for a token account, 82 for a mint) plus space for each enabled extension. Call getAccountDataSize on the mint for the extension list, or use getMintLen and getAccountLen in spl-token-2022; creating an account with only the base size fails when the extension needs more room.",
    "title": "Token-2022 Account Size: getAccountDataSize for Extensions | AutoCat",
    "desc": "Token-2022 account space is the base size (165 bytes for a token account, 82 for a mint) plus space for each enabled extension.",
    "keywords": "solana token 2022 extension account, solana · token-2022, how do i calculate a token-2022 account size with extensions",
    "lede": "Each extension adds a fixed number of bytes to the account; the token program needs the full size at initialization and cannot extend an account afterwards without reallocation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Token-2022 account space is the base size (165 bytes for a token account, 82 for a mint) plus space for each enabled extension."
      },
      {
        "b": "Most common cause.",
        "t": "A token account was created with 165 bytes while the mint has transfer fee or memo transfer extensions."
      },
      {
        "b": "The fix.",
        "t": "Read the mint's extensions and compute the account size with getAccountLen before creating the token account."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "Each extension adds a fixed number of bytes to the account; the token program needs the full size at initialization and cannot extend an account afterwards without reallocation."
        ],
        "code": {
          "lines": [
            "// JS",
            "const len = getAccountLen([ExtensionType.TransferFeeConfig]);",
            "const mintLen = getMintLen([ExtensionType.TransferFeeConfig]);",
            "",
            "// RPC",
            "// getAccountDataSize(mint, [ExtensionType...]) -> bytes"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A token account was created with 165 bytes while the mint has transfer fee or memo transfer extensions.",
          "The mint's extensions were enabled after creation; extensions must be set when the mint is initialized.",
          "The client used the classic size for a Token-2022 account that needs extension data."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the mint's extensions and compute the account size with getAccountLen before creating the token account.",
          "Use AccountDataSize instruction from the token program to ask the chain for the exact number.",
          "Trim unused extensions from the mint at creation to keep rent lower."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate a Token-2022 account size with extensions?",
        "a": "Token-2022 account space is the base size (165 bytes for a token account, 82 for a mint) plus space for each enabled extension. Call getAccountDataSize on the mint for the extension list, or use getMintLen and getAccountLen in spl-token-2022; creating an account with only the base size fails when the extension needs more room."
      },
      {
        "q": "Can an extension be removed from a mint later?",
        "a": "Only extensions with a removal path and authority, such as metadata pointers; most mint extensions are fixed for the life of the mint."
      },
      {
        "q": "Why does my Token-2022 account cost more rent?",
        "a": "Extra extension bytes raise the rent-exempt deposit, so a larger account needs more lamports."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-permanent-delegate-risk.html",
        "t": "What is a Token-2022 permanent delegate, and why is it a risk?",
        "d": "The permanent delegate extension gives one address the power to transfer or burn any holder's tokens forever, and the extension cannot be…"
      },
      {
        "h": "/qa/crypto-soldefi-t22-transfer-fee-formula-rounding.html",
        "t": "How is the Token-2022 transfer fee calculated and rounded?",
        "d": "The fee is the transfer amount multiplied by the fee in basis points, divided by 10,000, rounded up to the next token unit, then capped at…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-default-account-state-init-frozen",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "Why are new Token-2022 accounts frozen by default?",
    "shortQ": "A Token-2022 mint with the DefaultAccountState extension set to Frozen creates every new token account in the frozen state. Holders cannot transfer until the freeze authority thaws each account with ThawAccount, which is a common compliance design and also a red flag for buyers because the issuer can block trading at will.",
    "title": "Token-2022 DefaultAccountState: New Accounts Frozen | AutoCat",
    "desc": "A Token-2022 mint with the DefaultAccountState extension set to Frozen creates every new token account in the frozen state.",
    "keywords": "solana token 2022 default account, solana · token-2022, why are new token-2022 accounts frozen by default",
    "lede": "The mint stores a default state byte; InitializeAccount copies it to the new account's state instead of the plain Initialized value.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Token-2022 mint with the DefaultAccountState extension set to Frozen creates every new token account in the frozen state."
      },
      {
        "b": "Most common cause.",
        "t": "The mint set the default account state to Frozen so every new account starts blocked."
      },
      {
        "b": "The fix.",
        "t": "Have the freeze authority sign thaw_account for the holder's account."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The mint stores a default state byte; InitializeAccount copies it to the new account's state instead of the plain Initialized value."
        ],
        "code": {
          "lines": [
            "// mint extension DefaultAccountState { state: Frozen }",
            "// new token account -> state = Frozen",
            "// until thaw_account signed by the mint freeze authority",
            "",
            "// check with getAccountInfo jsonParsed -> state"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The mint set the default account state to Frozen so every new account starts blocked.",
          "A holder created an account and never asked the freeze authority to thaw it.",
          "The freeze authority was revoked after accounts were created, leaving new accounts permanently frozen."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Have the freeze authority sign thaw_account for the holder's account.",
          "Read the mint's default account state before trading; Frozen means transfers will fail until thawed.",
          "For issuers, document the thaw process and keep the freeze authority with a multisig."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why are new Token-2022 accounts frozen by default?",
        "a": "A Token-2022 mint with the DefaultAccountState extension set to Frozen creates every new token account in the frozen state. Holders cannot transfer until the freeze authority thaws each account with ThawAccount, which is a common compliance design and also a red flag for buyers because the issuer can block trading at will."
      },
      {
        "q": "How do I change the default for future accounts?",
        "a": "UpdateDefaultAccountState signed by the mint's authority changes the default for accounts created afterwards; existing accounts keep their state."
      },
      {
        "q": "Is a frozen default the same as freezing all accounts?",
        "a": "No. Individual accounts created before the change keep their state; new ones get the new default."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-rent-larger-account.html",
        "t": "Why is a Token-2022 token account's rent higher than a 165-byte SPL account?",
        "d": "A classic SPL token account is a fixed 165 bytes. A Token-2022 token account adds extension data after the base layout, such as cpiGuard,…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-hook-check.html",
        "t": "What is a Token-2022 transfer hook, and how do I check whether a memecoin has one?",
        "d": "A transfer hook is a Token-2022 extension that names a program the token program calls on every transfer; that program can reject the…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-pausable-mint-transfer-blocked",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "Why are Token-2022 transfers blocked when the mint is paused?",
    "shortQ": "A Token-2022 mint with the Pausable extension has a pause authority that can pause all transfers of that mint with Pause. While paused, every Transfer, TransferChecked and transfer hook invoke fails, and only Unpause signed by the pause authority restores trading; this is a global switch that affects every holder.",
    "title": "Token-2022 Pausable Extension: Transfers Paused by Authority | AutoCat",
    "desc": "A Token-2022 mint with the Pausable extension has a pause authority that can pause all transfers of that mint with Pause.",
    "keywords": "solana token 2022 pausable mint, solana · token-2022, why are token-2022 transfers blocked when the mint is paused",
    "lede": "The pausable extension stores a paused flag on the mint; token instructions check it before executing any movement of that mint.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Token-2022 mint with the Pausable extension has a pause authority that can pause all transfers of that mint with Pause."
      },
      {
        "b": "Most common cause.",
        "t": "The mint's pause authority paused transfers, globally blocking every holder."
      },
      {
        "b": "The fix.",
        "t": "Check the mint's extensions for Pausable and the paused flag before trading or building a flow."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "The pausable extension stores a paused flag on the mint; token instructions check it before executing any movement of that mint."
        ],
        "code": {
          "lines": [
            "// mint extension Pausable { authority, paused }",
            "// paused = true -> transfers fail",
            "// Pause / Unpause signed by the pause authority",
            "",
            "// read: getAccountInfo jsonParsed -> extensions"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The mint's pause authority paused transfers, globally blocking every holder.",
          "The pause authority was set to an address the project no longer controls, so unpausing is impossible.",
          "A wallet hides the extension and shows a generic transfer failure."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the mint's extensions for Pausable and the paused flag before trading or building a flow.",
          "Ask the pause authority to sign Unpause.",
          "For issuers, set the pause authority to a multisig and publish the pause policy."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why are Token-2022 transfers blocked when the mint is paused?",
        "a": "A Token-2022 mint with the Pausable extension has a pause authority that can pause all transfers of that mint with Pause. While paused, every Transfer, TransferChecked and transfer hook invoke fails, and only Unpause signed by the pause authority restores trading; this is a global switch that affects every holder."
      },
      {
        "q": "Does pausing affect the balance?",
        "a": "No. Balances stay the same; only transfers and minting are blocked while paused."
      },
      {
        "q": "Is pausable available on classic SPL Token?",
        "a": "No. It is a Token-2022 extension only; classic SPL Token has no mint-level pause."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-default-account-state-frozen.html",
        "t": "What is Token-2022's default account state, and why is my new token account frozen?",
        "d": "Token-2022 can be created with a default account state of frozen, so every new holder's token account starts frozen until the freeze…"
      },
      {
        "h": "/qa/crypto-soldefi-t22-transfer-fee-formula-rounding.html",
        "t": "How is the Token-2022 transfer fee calculated and rounded?",
        "d": "The fee is the transfer amount multiplied by the fee in basis points, divided by 10,000, rounded up to the next token unit, then capped at…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-cpi-guard-blocked-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "Why does Token-2022 CPI Guard block a transfer inside a program?",
    "shortQ": "The CPI Guard extension on a Token-2022 token account blocks certain instructions when they are invoked through CPI by another program: transfers, approvals and closing initiated by a program fail unless the account owner signed directly. It is a safety feature that stops a malicious program from moving a user's tokens with a permission the user granted for something else.",
    "title": "Token-2022 CPI Guard: Blocking Program-Initiated Transfers | AutoCat",
    "desc": "The CPI Guard extension on a Token-2022 token account blocks certain instructions when they are invoked through CPI by another program: transfers, approvals and closing initiated by a program fail…",
    "keywords": "solana token 2022 cpi guard, solana · token-2022, why does token-2022 cpi guard block a transfer inside a program",
    "lede": "When CPI Guard is enabled, the token program inspects the call stack and the signer; a CPI instruction not signed by the owner is rejected.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The CPI Guard extension on a Token-2022 token account blocks certain instructions when they are invoked through CPI by another program: transfers, approvals and closing initiated by a program fail unless the account owner signed directly."
      },
      {
        "b": "Most common cause.",
        "t": "A DeFi program tries to move tokens from a guarded account during a CPI while the owner only signed the outer transaction."
      },
      {
        "b": "The fix.",
        "t": "Have the owner sign the specific token instruction directly, or use a program the account trusts with guard disabled."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "When CPI Guard is enabled, the token program inspects the call stack and the signer; a CPI instruction not signed by the owner is rejected."
        ],
        "code": {
          "lines": [
            "// token account extension: CpiGuard enabled",
            "// inside program A's CPI to token program:",
            "// Transfer from user's guarded account -> blocked",
            "",
            "// disable: DisableCpiGuard signed by account owner"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A DeFi program tries to move tokens from a guarded account during a CPI while the owner only signed the outer transaction.",
          "The account was created with CPI Guard enabled by default by a wallet or issuer.",
          "An approval from the user is not counted because the instruction came through a CPI."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Have the owner sign the specific token instruction directly, or use a program the account trusts with guard disabled.",
          "Disable CPI Guard on the account with the owner signature if the workflow needs program-driven transfers.",
          "Check the account's extensions before building a CPI flow around it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Token-2022 CPI Guard block a transfer inside a program?",
        "a": "The CPI Guard extension on a Token-2022 token account blocks certain instructions when they are invoked through CPI by another program: transfers, approvals and closing initiated by a program fail unless the account owner signed directly. It is a safety feature that stops a malicious program from moving a user's tokens with a permission the user granted for something else."
      },
      {
        "q": "Does CPI Guard block legitimate swaps?",
        "a": "Some aggregators fail on guarded accounts because they route through CPIs; the user can disable the guard with a direct instruction."
      },
      {
        "q": "Who can enable CPI Guard?",
        "a": "The account owner can enable or disable it with the token program's CPI Guard instructions."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-mint-close-authority.html",
        "t": "What is a Token-2022 mint close authority, and what happens if one is set?",
        "d": "MintCloseAuthority is a Token-2022 extension that lets the named address close the mint account once the token's supply is zero; it cannot…"
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "How do I list a Token-2022 mint's extensions from the RPC account data?",
        "d": "Call getAccountInfo on the mint with encoding jsonParsed and read the extensions array in the parsed mint, or decode the raw base64…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-required-memo-empty-memo",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token-2022",
    "question": "Why does a Token-2022 transfer fail with a required memo error?",
    "shortQ": "A token account with the MemoTransfer extension requires every incoming transfer to include a Memo instruction from the SPL Memo program. Without a memo in the same transaction the token program rejects the transfer, and the memo must be a valid UTF-8 string under the program's 566-byte limit.",
    "title": "Token-2022 Required Memo: Transfer Needs a Memo Instruction | AutoCat",
    "desc": "A token account with the MemoTransfer extension requires every incoming transfer to include a Memo instruction from the SPL Memo program.",
    "keywords": "solana token 2022 required memo, solana · token-2022, why does a token-2022 transfer fail with a required memo error",
    "lede": "With MemoTransfer enabled on the destination account, the token program scans the transaction's instructions for a memo from the memo program id before crediting.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A token account with the MemoTransfer extension requires every incoming transfer to include a Memo instruction from the SPL Memo program."
      },
      {
        "b": "Most common cause.",
        "t": "The transaction transfer lacks a memo instruction even though the destination account requires one."
      },
      {
        "b": "The fix.",
        "t": "Add a Memo instruction before the transfer in the same transaction."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "With MemoTransfer enabled on the destination account, the token program scans the transaction's instructions for a memo from the memo program id before crediting."
        ],
        "code": {
          "lines": [
            "// destination account extension: MemoTransfer { require_incoming_transfer_memo: true }",
            "// transaction must include:",
            "// Memo program instruction with UTF-8 text",
            "createMemoInstruction(\"payment 1234\", [signer.publicKey])"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transaction transfer lacks a memo instruction even though the destination account requires one.",
          "The memo is in the instruction data but was not sent to the SPL Memo program id.",
          "The memo is empty or not valid UTF-8 / too long."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add a Memo instruction before the transfer in the same transaction.",
          "Use createMemoInstruction from @solana/spl-memo so the program id and encoding are right.",
          "Read the destination account's MemoTransfer extension before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Token-2022 transfer fail with a required memo error?",
        "a": "A token account with the MemoTransfer extension requires every incoming transfer to include a Memo instruction from the SPL Memo program. Without a memo in the same transaction the token program rejects the transfer, and the memo must be a valid UTF-8 string under the program's 566-byte limit."
      },
      {
        "q": "Can the memo be removed?",
        "a": "The account owner can disable the requirement with a token instruction signed by them."
      },
      {
        "q": "Is the memo public?",
        "a": "Yes. Memo text is stored in the transaction and visible on-chain to anyone, so never put secrets in it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-metadata-pointer-vs-metaplex.html",
        "t": "What is the Token-2022 metadata pointer extension, and how does it differ from Metaplex metadata?",
        "d": "The metadata pointer is a Token-2022 extension that says where a mint's metadata lives — often on the mint itself in the TokenMetadata…"
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Which Token-2022 extensions should a memecoin buyer check before swapping?",
        "d": "Check the ones that can block or tax a sell — transfer hook, permanent delegate, freeze authority, default frozen account state,…"
      }
    ]
  },
  {
    "slug": "solana-pda-create-program-address-on-curve",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · PDA & ATA",
    "question": "Why does createProgramAddress fail with address on curve?",
    "shortQ": "createProgramAddress returns an error when the derived address happens to be a valid ed25519 public key (on curve), because a PDA must be off-curve so no private key can exist for it. findProgramAddress solves this by trying bumps from 255 down until the address is off-curve; calling createProgramAddress directly with a bump that yields an on-curve address fails.",
    "title": "Solana PDA: createProgramAddress InvalidSeeds On-Curve Error | AutoCat",
    "desc": "createProgramAddress returns an error when the derived address happens to be a valid ed25519 public key (on curve), because a PDA must be off-curve so no private key can exist for it.",
    "keywords": "solana pda create program address, solana · pda & ata, why does createprogramaddress fail with address on curve",
    "lede": "The runtime derives the hash of the seeds and program id and checks ed25519 curve membership; an on-curve result cannot be a PDA.",
    "short": [
      {
        "b": "The short answer.",
        "t": "createProgramAddress returns an error when the derived address happens to be a valid ed25519 public key (on curve), because a PDA must be off-curve so no private key can exist for it."
      },
      {
        "b": "Most common cause.",
        "t": "The code calls createProgramAddressSync with seeds that do not include a bump, and that address is on curve."
      },
      {
        "b": "The fix.",
        "t": "Use findProgramAddressSync (or find_program_address on-chain) so the canonical bump is found automatically."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "The runtime derives the hash of the seeds and program id and checks ed25519 curve membership; an on-curve result cannot be a PDA."
        ],
        "code": {
          "lines": [
            "const [pda, bump] = PublicKey.findProgramAddressSync(seeds, programId);",
            "// bump starts at 255 and decreases until the address is off curve",
            "",
            "// createProgramAddressSync(seeds, programId) throws:",
            "// 'Invalid seeds, address must fall off the curve'"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The code calls createProgramAddressSync with seeds that do not include a bump, and that address is on curve.",
          "A manually chosen bump is used instead of the one findProgramAddress returns.",
          "An off-chain script derives seeds in a different order than the on-chain program."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use findProgramAddressSync (or find_program_address on-chain) so the canonical bump is found automatically.",
          "Store the bump returned with the PDA and pass it when signing with invoke_signed.",
          "Keep seed order identical on client and program."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does createProgramAddress fail with address on curve?",
        "a": "createProgramAddress returns an error when the derived address happens to be a valid ed25519 public key (on curve), because a PDA must be off-curve so no private key can exist for it. findProgramAddress solves this by trying bumps from 255 down until the address is off-curve; calling createProgramAddress directly with a bump that yields an on-curve address fails."
      },
      {
        "q": "What is a canonical bump?",
        "a": "The first bump from 255 downward that produces an off-curve address; Anchor's `bump` without a value uses this canonical bump."
      },
      {
        "q": "Can a PDA be on curve at a lower bump?",
        "a": "Yes. For a given seed list, some bumps give on-curve addresses and are skipped; findProgramAddress returns the first off-curve one."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-findprogramaddress-canonical-bump.html",
        "t": "Why does findProgramAddress pick a bump your code did not expect?",
        "d": "findProgramAddress starts at bump 255 and counts down until it finds a seed combination whose hash lands off the ed25519 curve. That first…"
      },
      {
        "h": "/qa/solana-two-calls-token-accounts-both-programs.html",
        "t": "Why do I need two calls to list a wallet's token accounts?",
        "d": "Why one call misses a wallet's Token-2022 accounts"
      }
    ]
  },
  {
    "slug": "solana-pda-max-seeds-16",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · PDA & ATA",
    "question": "How many seeds can a Solana PDA have?",
    "shortQ": "A Solana PDA accepts at most 16 seeds and each seed is limited to 32 bytes. The bump byte is added as an extra seed by the runtime, so a seeds array of 16 items plus a bump is allowed, but 17 items fails the runtime check with MaxSeedLengthExceeded or InvalidSeeds.",
    "title": "Solana PDA Seeds Limit: 16 Seeds of Up to 32 Bytes | AutoCat",
    "desc": "A Solana PDA accepts at most 16 seeds and each seed is limited to 32 bytes. The bump byte is added as an extra seed by the runtime, so a seeds array of 16 items plus a bump is allowed, but 17 items…",
    "keywords": "solana pda max seeds 16, solana · pda & ata, how many seeds can a solana pda have",
    "lede": "The runtime's create_program_address counts the seed array length and the size of each seed before hashing with the program id.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Solana PDA accepts at most 16 seeds and each seed is limited to 32 bytes."
      },
      {
        "b": "Most common cause.",
        "t": "The program builds a seeds array with one entry per dynamic field and passes the limit of 16."
      },
      {
        "b": "The fix.",
        "t": "Hash long data into a 32-byte digest (for example sha256) and use that as one seed."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The runtime's create_program_address counts the seed array length and the size of each seed before hashing with the program id."
        ],
        "code": {
          "lines": [
            "// max 16 seeds, each <= 32 bytes",
            "seeds = [b\"pool\", mint.as_ref(), owner.as_ref(), &[bump]]",
            "",
            "// 17th seed -> InvalidSeeds / MaxSeedLengthExceeded",
            "// a seed of 33 bytes -> MaxSeedLengthExceeded"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The program builds a seeds array with one entry per dynamic field and passes the limit of 16.",
          "A string seed is encoded in UTF-8 and exceeds 32 bytes, especially with long names or emojis.",
          "The bump is passed separately and counted as the last seed by the runtime."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Hash long data into a 32-byte digest (for example sha256) and use that as one seed.",
          "Store dynamic long identifiers in the account data instead of deriving them into the PDA.",
          "Keep the seed list under 16 entries and each seed at or below 32 bytes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many seeds can a Solana PDA have?",
        "a": "A Solana PDA accepts at most 16 seeds and each seed is limited to 32 bytes. The bump byte is added as an extra seed by the runtime, so a seeds array of 16 items plus a bump is allowed, but 17 items fails the runtime check with MaxSeedLengthExceeded or InvalidSeeds."
      },
      {
        "q": "Does the bump count toward the 16 seeds?",
        "a": "Yes. The runtime appends the bump as one more seed, so a seeds array of 16 leaves no room for the bump when using find_program_address."
      },
      {
        "q": "What is MaxSeedLengthExceeded?",
        "a": "The error when any single seed is longer than 32 bytes, usually from a UTF-8 string that is too long."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-max-writable-accounts-lock.html",
        "t": "What causes 'Too many account locks' (TooManyAccountLocks) on Solana?",
        "d": "A transaction failed with TooManyAccountLocks because its message references more accounts than the cluster's lock limit. Since the…"
      },
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
        "d": "An associated token account has one fixed address, so a second create collides with the first"
      }
    ]
  },
  {
    "slug": "solana-ata-allow-owner-off-curve",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · PDA & ATA",
    "question": "How do I create an associated token account for a PDA owner?",
    "shortQ": "An associated token account owner is normally a wallet on the ed25519 curve. If the owner is a PDA (off curve), the client must pass allowOwnerOffCurve: true to getAssociatedTokenAddressSync or createAssociatedTokenAccount, otherwise the derivation throws; on-chain the token program's CreateIdempotent and the ATA program allow PDA owners by design.",
    "title": "Solana ATA for a PDA: allowOwnerOffCurve Explained | AutoCat",
    "desc": "An associated token account owner is normally a wallet on the ed25519 curve. If the owner is a PDA (off curve), the client must pass allowOwnerOffCurve: true to getAssociatedTokenAddressSync or…",
    "keywords": "solana ata allow owner off, solana · pda & ata, how do i create an associated token account for a pda owner",
    "lede": "The ATA address is derived from the owner, mint and token program; the client library rejects off-curve owners unless explicitly allowed to catch mistakes where an owner is a PDA.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An associated token account owner is normally a wallet on the ed25519 curve."
      },
      {
        "b": "Most common cause.",
        "t": "The client calls getAssociatedTokenAddressSync with a PDA owner and the default allowOwnerOffCurve false and throws."
      },
      {
        "b": "The fix.",
        "t": "Pass allowOwnerOffCurve true when the owner is a PDA."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The ATA address is derived from the owner, mint and token program; the client library rejects off-curve owners unless explicitly allowed to catch mistakes where an owner is a PDA."
        ],
        "code": {
          "lines": [
            "const ata = getAssociatedTokenAddressSync(",
            "  mint, pdaOwner, true, // allowOwnerOffCurve",
            "  TOKEN_PROGRAM_ID",
            ");",
            "",
            "const ix = createAssociatedTokenAccountIdempotentInstruction(",
            "  payer, ata, pdaOwner, mint);"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client calls getAssociatedTokenAddressSync with a PDA owner and the default allowOwnerOffCurve false and throws.",
          "The transaction is signed by the PDA as payer, which is impossible because a PDA cannot sign a transaction.",
          "The on-chain constraint derives the ATA with the wrong token program id."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass allowOwnerOffCurve true when the owner is a PDA.",
          "Keep a normal wallet as payer and let the PDA be the token account owner.",
          "Use the same token program id (classic or Token-2022) in the derivation and in the instruction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create an associated token account for a PDA owner?",
        "a": "An associated token account owner is normally a wallet on the ed25519 curve. If the owner is a PDA (off curve), the client must pass allowOwnerOffCurve: true to getAssociatedTokenAddressSync or createAssociatedTokenAccount, otherwise the derivation throws; on-chain the token program's CreateIdempotent and the ATA program allow PDA owners by design."
      },
      {
        "q": "Why does the library disallow it by default?",
        "a": "Most owners should be wallets; a PDA owner passed by accident usually means a wrong argument that would create an unreachable token account."
      },
      {
        "q": "Who can move tokens from a PDA-owned ATA?",
        "a": "Only the PDA can sign, so the owning program must CPIs transfer with invoke_signed using its seeds."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-findprogramaddress-canonical-bump.html",
        "t": "Why does findProgramAddress pick a bump your code did not expect?",
        "d": "findProgramAddress starts at bump 255 and counts down until it finds a seed combination whose hash lands off the ed25519 curve. That first…"
      },
      {
        "h": "/qa/solana-associated-token-account-derivation.html",
        "t": "How is an associated token account address derived, and why do two exist?",
        "d": "How an associated token account is derived"
      }
    ]
  },
  {
    "slug": "solana-ata-idempotent-create-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · PDA & ATA",
    "question": "What does createAssociatedTokenAccountIdempotent do?",
    "shortQ": "createAssociatedTokenAccountIdempotent creates the associated token account only if it does not exist and succeeds without error when it already does. It is the safe replacement for createAssociatedTokenAccount in flows that may retry, because the plain create fails when the account already exists and the idempotent version returns Ok.",
    "title": "Solana ATA Idempotent Create: Safe Retries Explained | AutoCat",
    "desc": "createAssociatedTokenAccountIdempotent creates the associated token account only if it does not exist and succeeds without error when it already does.",
    "keywords": "solana ata idempotent create instruction, solana · pda & ata, what does createassociatedtokenaccountidempotent do",
    "lede": "The idempotent instruction checks the account state: if it is already initialized with the right mint and owner it does nothing, otherwise it initializes it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "createAssociatedTokenAccountIdempotent creates the associated token account only if it does not exist and succeeds without error when it already does."
      },
      {
        "b": "Most common cause.",
        "t": "A retried transaction fails with account already exists when the plain create instruction is used."
      },
      {
        "b": "The fix.",
        "t": "Use the idempotent instruction whenever the same ATA may be created by a user, an airdrop or a bot."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "The idempotent instruction checks the account state: if it is already initialized with the right mint and owner it does nothing, otherwise it initializes it."
        ],
        "code": {
          "lines": [
            "// may fail if account exists",
            "createAssociatedTokenAccountInstruction(payer, ata, owner, mint)",
            "",
            "// safe to retry",
            "createAssociatedTokenAccountIdempotentInstruction(payer, ata, owner, mint)",
            "",
            "// anchor: associated_token::init_if_needed equivalent"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A retried transaction fails with account already exists when the plain create instruction is used.",
          "The idempotent instruction receives an existing account for a different mint and fails the check.",
          "The payer is missing or not a signer, so the account cannot be funded."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the idempotent instruction whenever the same ATA may be created by a user, an airdrop or a bot.",
          "Let a normal wallet pay; do not make the ATA owner the payer unless it is a signer.",
          "Verify the derived ATA address before sending so the instruction targets the right mint."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does createAssociatedTokenAccountIdempotent do?",
        "a": "createAssociatedTokenAccountIdempotent creates the associated token account only if it does not exist and succeeds without error when it already does. It is the safe replacement for createAssociatedTokenAccount in flows that may retry, because the plain create fails when the account already exists and the idempotent version returns Ok."
      },
      {
        "q": "Is the idempotent instruction always cheaper?",
        "a": "No. It runs the same create logic plus a check; the benefit is retry safety, not lower fees."
      },
      {
        "q": "What if the existing account belongs to another owner?",
        "a": "The instruction checks mint and owner and fails if they do not match the parameters."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-max-writable-accounts-lock.html",
        "t": "What causes 'Too many account locks' (TooManyAccountLocks) on Solana?",
        "d": "A transaction failed with TooManyAccountLocks because its message references more accounts than the cluster's lock limit. Since the…"
      },
      {
        "h": "/qa/solana-two-calls-token-accounts-both-programs.html",
        "t": "Why do I need two calls to list a wallet's token accounts?",
        "d": "Why one call misses a wallet's Token-2022 accounts"
      }
    ]
  },
  {
    "slug": "solana-ata-token-2022-address-different",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · PDA & ATA",
    "question": "Why is the Token-2022 ATA address different from the SPL Token address?",
    "shortQ": "An associated token account address depends on the owner, the mint and the token program id in its seeds. Token-2022 uses the program id TokenzQd... instead of Token111..., so the derived ATA is a different address even for the same wallet and mint; sending to the classic ATA for a Token-2022 mint creates an account in the wrong program and the transfer fails.",
    "title": "Token-2022 ATA Address: Why It Differs from SPL Token | AutoCat",
    "desc": "An associated token account address depends on the owner, the mint and the token program id in its seeds. Token-2022 uses the program id TokenzQd...",
    "keywords": "solana ata token 2022 address, solana · pda & ata, why is the token-2022 ata address different from the spl token address",
    "lede": "The ATA program derives the account from seeds [owner, token_program_id, mint]; changing the token program changes the hash and therefore the address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An associated token account address depends on the owner, the mint and the token program id in its seeds."
      },
      {
        "b": "Most common cause.",
        "t": "The client uses TOKEN_PROGRAM_ID for a mint owned by Token-2022."
      },
      {
        "b": "The fix.",
        "t": "Read the mint account's owner program id and pass that as tokenProgramId in the ATA derivation."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The ATA program derives the account from seeds [owner, token_program_id, mint]; changing the token program changes the hash and therefore the address."
        ],
        "code": {
          "lines": [
            "const ata = getAssociatedTokenAddressSync(",
            "  mint, owner, false,",
            "  TOKEN_2022_PROGRAM_ID   // not TOKEN_PROGRAM_ID",
            ");",
            "",
            "// wrong program id -> different address, account belongs to the other token program"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client uses TOKEN_PROGRAM_ID for a mint owned by Token-2022.",
          "A wallet shows a different token account address than the app expects because it reads the mint's owner program.",
          "Funds were sent to the classic ATA of a Token-2022 mint."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the mint account's owner program id and pass that as tokenProgramId in the ATA derivation.",
          "Use getAccountInfo on the mint to detect Token-2022 before deriving the address.",
          "Use the token program id consistently across derive, create and transfer instructions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the Token-2022 ATA address different from the SPL Token address?",
        "a": "An associated token account address depends on the owner, the mint and the token program id in its seeds. Token-2022 uses the program id TokenzQd... instead of Token111..., so the derived ATA is a different address even for the same wallet and mint; sending to the classic ATA for a Token-2022 mint creates an account in the wrong program and the transfer fails."
      },
      {
        "q": "Can one wallet have two ATAs for one mint?",
        "a": "Not canonical ones. A mint belongs to one token program, so it has one canonical ATA per owner under that program."
      },
      {
        "q": "What happens to tokens sent to the wrong-program ATA?",
        "a": "They are held in a token account owned by the other token program; recovering them requires that program's account and the mint match."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-two-calls-token-accounts-both-programs.html",
        "t": "Why do I need two calls to list a wallet's token accounts?",
        "d": "Why one call misses a wallet's Token-2022 accounts"
      },
      {
        "h": "/qa/crypto-soldev-findprogramaddress-canonical-bump.html",
        "t": "Why does findProgramAddress pick a bump your code did not expect?",
        "d": "findProgramAddress starts at bump 255 and counts down until it finds a seed combination whose hash lands off the ed25519 curve. That first…"
      }
    ]
  },
  {
    "slug": "solana-ata-rent-cost-lamports",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · PDA & ATA",
    "question": "How much SOL does an associated token account cost?",
    "shortQ": "A classic associated token account is 165 bytes and needs about 0.00203928 SOL of rent-exempt lamports (2,039,280 lamports at the 890,880 lamports per MB rate). Token-2022 accounts with extensions are larger and cost more; the deposit is refunded when the account is closed with CloseAccount.",
    "title": "Solana ATA Rent Cost: Lamports for Token Accounts | AutoCat",
    "desc": "A classic associated token account is 165 bytes and needs about 0.00203928 SOL of rent-exempt lamports (2,039,280 lamports at the 890,880 lamports per MB rate).",
    "keywords": "solana ata rent cost lamports, solana · pda & ata, how much sol does an associated token account cost",
    "lede": "Rent is a deposit based on account size; the token account size fixes the lamports that must stay in the account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A classic associated token account is 165 bytes and needs about 0.00203928 SOL of rent-exempt lamports (2,039,280 lamports at the 890,880 lamports per MB rate)."
      },
      {
        "b": "Most common cause.",
        "t": "The payer has too little SOL to cover the ATA rent plus the transaction fee."
      },
      {
        "b": "The fix.",
        "t": "Add the ATA rent to the payer's required balance before the transaction."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Rent is a deposit based on account size; the token account size fixes the lamports that must stay in the account."
        ],
        "code": {
          "lines": [
            "// classic ATA: 165 bytes",
            "getMinimumBalanceForRentExemption(165)",
            "-> 2039280 lamports (about 0.00204 SOL)",
            "",
            "// closing returns the lamports to the owner"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The payer has too little SOL to cover the ATA rent plus the transaction fee.",
          "The app assumes zero cost to create a token account and the transaction fails for insufficient lamports.",
          "Token-2022 extensions make the account larger and the rent higher than expected."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add the ATA rent to the payer's required balance before the transaction.",
          "Read the exact amount with getMinimumBalanceForRentExemption for the account size.",
          "Turn on account compression or close unused accounts to recover the deposit."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much SOL does an associated token account cost?",
        "a": "A classic associated token account is 165 bytes and needs about 0.00203928 SOL of rent-exempt lamports (2,039,280 lamports at the 890,880 lamports per MB rate). Token-2022 accounts with extensions are larger and cost more; the deposit is refunded when the account is closed with CloseAccount."
      },
      {
        "q": "Is the rent lost or refunded?",
        "a": "It is refundable: closing the token account sends its lamports to the destination you choose."
      },
      {
        "q": "Why is my Token-2022 ATA more expensive?",
        "a": "Extension data increases the account size, so the rent-exempt deposit is higher."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-createaccountwithseed-address.html",
        "t": "How does createAccountWithSeed derive the new address?",
        "d": "The new address is derived deterministically from three inputs: the base account's public key, a seed string you choose and the owner…"
      },
      {
        "h": "/qa/crypto-soldev-token-account-owner-token-program.html",
        "t": "Why is a token account's owner the Token Program, not my wallet?",
        "d": "On Solana the owner field of an account names the program allowed to modify its data, not the person who holds the tokens. Every SPL token…"
      }
    ]
  },
  {
    "slug": "solana-json-rpc-batch-request-array",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC",
    "question": "How do Solana JSON-RPC batch requests work?",
    "shortQ": "A Solana JSON-RPC server accepts a JSON array of request objects in one HTTP POST and returns an array of responses in the same order. Batching cuts the number of HTTP round trips for multiple reads such as several getAccountInfo calls, but each call still counts against the provider's rate limit and the server may cap the batch size or reject huge arrays.",
    "title": "Solana JSON-RPC Batching: One HTTP Request, Many Calls | AutoCat",
    "desc": "A Solana JSON-RPC server accepts a JSON array of request objects in one HTTP POST and returns an array of responses in the same order.",
    "keywords": "solana json rpc batch request, solana · rpc, how do solana json-rpc batch requests work",
    "lede": "Each element in the array has its own id; the response array matches by id, not by arrival order, so you map results by the id you sent.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Solana JSON-RPC server accepts a JSON array of request objects in one HTTP POST and returns an array of responses in the same order."
      },
      {
        "b": "Most common cause.",
        "t": "The provider counts each element as a separate request, so a batch of 100 still hits per-second limits."
      },
      {
        "b": "The fix.",
        "t": "Send small batches (5-20 calls) and check the provider's batch limits first."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Each element in the array has its own id; the response array matches by id, not by arrival order, so you map results by the id you sent."
        ],
        "code": {
          "lines": [
            "POST <rpc-endpoint>",
            "[",
            "  {\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getBalance\",\"params\":[\"<pubkey>\"]},",
            "  {\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"getSlot\"}",
            "]",
            "",
            "// response: [ {\"id\":1,...}, {\"id\":2,...} ]"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The provider counts each element as a separate request, so a batch of 100 still hits per-second limits.",
          "One failing call in the batch returns an error object for that id while other calls succeed.",
          "Some RPC providers disable or limit batches, returning a 413 or a JSON-RPC error for the array."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send small batches (5-20 calls) and check the provider's batch limits first.",
          "Map each response by its id instead of array position.",
          "Handle per-item errors: a response object may have an error field even when the HTTP status is 200."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Solana JSON-RPC batch requests work?",
        "a": "A Solana JSON-RPC server accepts a JSON array of request objects in one HTTP POST and returns an array of responses in the same order. Batching cuts the number of HTTP round trips for multiple reads such as several getAccountInfo calls, but each call still counts against the provider's rate limit and the server may cap the batch size or reject huge arrays."
      },
      {
        "q": "Is JSON-RPC batching faster than many requests?",
        "a": "Yes for latency: one HTTP round trip instead of several. It does not avoid rate limits because most providers count each item as a call."
      },
      {
        "q": "Can batches include sendTransaction?",
        "a": "Technically yes, but sending transactions in a batch makes failure handling harder because a transaction error is still a 200 response."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-getfeeformessage-fee-calc.html",
        "t": "How do I calculate a transaction fee from a compiled message?",
        "d": "Call getFeeForMessage with the base64-encoded compiled message. The RPC returns the fee in lamports for that message against the current…"
      },
      {
        "h": "/qa/crypto-soldev-websocket-ping-keepalive-idle.html",
        "t": "Why does my Solana WebSocket connection drop when idle?",
        "d": "Solana RPC WebSocket connections are terminated when they sit idle, often by the RPC server or a load balancer in front of it. Send a…"
      }
    ]
  },
  {
    "slug": "solana-sendtransaction-skippreflight-true",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC",
    "question": "What does skipPreflight: true in sendTransaction change?",
    "shortQ": "With skipPreflight: true the RPC node forwards the transaction to the leader without simulating it first. Sending is faster, but errors that preflight would have caught, such as a failing instruction or an invalid blockhash, surface only in the transaction's confirmation result; with the default false the node returns a -32002 preflight error before broadcasting.",
    "title": "Solana sendTransaction skipPreflight: Faster Send, Hidden Errors | AutoCat",
    "desc": "With skipPreflight: true the RPC node forwards the transaction to the leader without simulating it first.",
    "keywords": "solana sendtransaction skippreflight true, solana · rpc, what does skippreflight: true in sendtransaction change",
    "lede": "Preflight runs the transaction in a simulated bank; skipping it saves a simulation but removes the early error message.",
    "short": [
      {
        "b": "The short answer.",
        "t": "With skipPreflight: true the RPC node forwards the transaction to the leader without simulating it first."
      },
      {
        "b": "Most common cause.",
        "t": "Bots skip preflight to lower latency, then treat the signature status error as the error source."
      },
      {
        "b": "The fix.",
        "t": "Use skipPreflight true only when speed matters and you verify the signature status afterwards."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "Preflight runs the transaction in a simulated bank; skipping it saves a simulation but removes the early error message."
        ],
        "code": {
          "lines": [
            "await connection.sendRawTransaction(rawTx, {",
            "  skipPreflight: true,",
            "  preflightCommitment: \"confirmed\",",
            "  maxRetries: 3",
            "});",
            "",
            "// then poll getSignatureStatuses for the real outcome"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Bots skip preflight to lower latency, then treat the signature status error as the error source.",
          "A failing transaction is sent on-chain, consumes the fee, and shows its error only after confirmation.",
          "With skipPreflight false, a simulation error returns -32002 and nothing is broadcast."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use skipPreflight true only when speed matters and you verify the signature status afterwards.",
          "Keep preflight on for normal user transactions so errors come back before broadcast.",
          "When skipping, poll getSignatureStatuses until confirmed or failed and surface the on-chain error."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does skipPreflight: true in sendTransaction change?",
        "a": "With skipPreflight: true the RPC node forwards the transaction to the leader without simulating it first. Sending is faster, but errors that preflight would have caught, such as a failing instruction or an invalid blockhash, surface only in the transaction's confirmation result; with the default false the node returns a -32002 preflight error before broadcasting."
      },
      {
        "q": "Does skipping preflight lower fees?",
        "a": "No. The fee is set by the transaction's signatures, compute unit limit and price; a failed transaction still pays."
      },
      {
        "q": "What error does preflight return?",
        "a": "A JSON-RPC error with code -32002 and a data.logs array showing the simulated program logs."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      },
      {
        "h": "/qa/crypto-soldev-getblock-rewards-priority-fees.html",
        "t": "How do I read a block's fee and staking rewards from getBlock?",
        "d": "getBlock returns a rewards array next to the transactions. Each row names an account, the lamports credited, the post balance, a rewardType…"
      }
    ]
  },
  {
    "slug": "solana-simulatetransaction-replacerecentblockhash",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC",
    "question": "How do I simulate a Solana transaction with replaceRecentBlockhash?",
    "shortQ": "simulateTransaction accepts two useful flags: sigVerify: false skips signature verification so a transaction built with a dummy signer can be simulated, and replaceRecentBlockhash: true replaces the transaction's blockhash with the node's latest so an expired blockhash does not fail the simulation. The response returns logs, unitsConsumed and the error of the simulated run.",
    "title": "simulateTransaction: replaceRecentBlockhash and sigVerify Options | AutoCat",
    "desc": "simulateTransaction accepts two useful flags: sigVerify: false skips signature verification so a transaction built with a dummy signer can be simulated, and replaceRecentBlockhash: true replaces the…",
    "keywords": "solana simulatetransaction replacerecentblockhash, solana · rpc, how do i simulate a solana transaction with replacerecentblockhash",
    "lede": "The simulation runs the transaction against the current bank; the options let you test program logic without a valid recent blockhash or real signatures.",
    "short": [
      {
        "b": "The short answer.",
        "t": "simulateTransaction accepts two useful flags: sigVerify: false skips signature verification so a transaction built with a dummy signer can be simulated, and replaceRecentBlockhash: true replaces the transaction's blockhash with the node's latest so an expired blockhash does not fail the simulation."
      },
      {
        "b": "Most common cause.",
        "t": "Simulation fails with BlockhashNotFound because the blockhash was replaced by replaceRecentBlockhash in a way the caller did not expect."
      },
      {
        "b": "The fix.",
        "t": "Pass replaceRecentBlockhash true whenever you simulate a transaction built earlier than the last blockhash window."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The simulation runs the transaction against the current bank; the options let you test program logic without a valid recent blockhash or real signatures."
        ],
        "code": {
          "lines": [
            "const sim = await connection.simulateTransaction(tx, {",
            "  sigVerify: false,",
            "  replaceRecentBlockhash: true,",
            "  commitment: \"processed\",",
            "});",
            "console.log(sim.value.err, sim.value.unitsConsumed, sim.value.logs);"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Simulation fails with BlockhashNotFound because the blockhash was replaced by replaceRecentBlockhash in a way the caller did not expect.",
          "sigVerify false allows a simulated transaction whose signatures are invalid; this is for testing only.",
          "The simulation ran against a different commitment than the one the transaction will land with."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass replaceRecentBlockhash true whenever you simulate a transaction built earlier than the last blockhash window.",
          "Use sigVerify false only for dry-run checks; never to decide a transaction will succeed for a real signer.",
          "Read unitsConsumed from the simulation and add a margin when setting the compute unit limit."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I simulate a Solana transaction with replaceRecentBlockhash?",
        "a": "simulateTransaction accepts two useful flags: sigVerify: false skips signature verification so a transaction built with a dummy signer can be simulated, and replaceRecentBlockhash: true replaces the transaction's blockhash with the node's latest so an expired blockhash does not fail the simulation. The response returns logs, unitsConsumed and the error of the simulated run."
      },
      {
        "q": "Is a simulation a guarantee of success?",
        "a": "No. The bank can change between simulation and execution, and a simulation at processed commitment is not a lock on state."
      },
      {
        "q": "What does unitsConsumed tell me?",
        "a": "It is the compute units the simulated transaction actually used, the number to base setComputeUnitLimit on."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-getfeeformessage-fee-calc.html",
        "t": "How do I calculate a transaction fee from a compiled message?",
        "d": "Call getFeeForMessage with the base64-encoded compiled message. The RPC returns the fee in lamports for that message against the current…"
      },
      {
        "h": "/qa/crypto-soldev-getblocks-skipped-slot-gaps.html",
        "t": "Why does getBlocks skip numbers in its slot list?",
        "d": "getBlocks returns only slots that hold a confirmed block, and some slot numbers are skipped because the leader did not produce a block for…"
      }
    ]
  },
  {
    "slug": "solana-lastvalidblockheight-retry-until-expiry",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC",
    "question": "How do lastValidBlockHeight and blockhash expiry work in sendTransaction?",
    "shortQ": "getLatestBlockhash returns a blockhash and its lastValidBlockHeight. A transaction that uses that blockhash is valid until the cluster's block height passes that value, roughly 150 blocks later. Retry the same signed transaction until block height exceeds lastValidBlockHeight, then rebuild with a new blockhash instead of resending the old one.",
    "title": "Solana Blockhash Expiry: Retry Until lastValidBlockHeight | AutoCat",
    "desc": "getLatestBlockhash returns a blockhash and its lastValidBlockHeight. A transaction that uses that blockhash is valid until the cluster's block height passes that value, roughly 150 blocks later.",
    "keywords": "solana lastvalidblockheight retry until expiry, solana · rpc, how do lastvalidblockheight and blockhash expiry work in sendtransaction",
    "lede": "The runtime rejects a transaction whose blockhash is older than 150 blocks; the block height gives a concrete deadline to stop retrying.",
    "short": [
      {
        "b": "The short answer.",
        "t": "getLatestBlockhash returns a blockhash and its lastValidBlockHeight."
      },
      {
        "b": "Most common cause.",
        "t": "The client keeps resending after the block height passed the limit, and every send fails with BlockhashNotFound."
      },
      {
        "b": "The fix.",
        "t": "Track lastValidBlockHeight returned with the blockhash and stop retrying past it."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "The runtime rejects a transaction whose blockhash is older than 150 blocks; the block height gives a concrete deadline to stop retrying."
        ],
        "code": {
          "lines": [
            "const { blockhash, lastValidBlockHeight } =",
            "  await connection.getLatestBlockhash(\"confirmed\");",
            "tx.recentBlockhash = blockhash;",
            "",
            "// retry loop",
            "while (await connection.getBlockHeight(\"confirmed\") <= lastValidBlockHeight) {",
            "  // resend the same signed raw transaction",
            "}"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client keeps resending after the block height passed the limit, and every send fails with BlockhashNotFound.",
          "A new blockhash is put into an already signed transaction, invalidating the signature.",
          "The transaction was built once and reused hours later from a cache."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track lastValidBlockHeight returned with the blockhash and stop retrying past it.",
          "To keep trying, rebuild and re-sign the transaction with a fresh getLatestBlockhash result.",
          "Resend the identical signed bytes during the window; do not modify the message."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do lastValidBlockHeight and blockhash expiry work in sendTransaction?",
        "a": "getLatestBlockhash returns a blockhash and its lastValidBlockHeight. A transaction that uses that blockhash is valid until the cluster's block height passes that value, roughly 150 blocks later. Retry the same signed transaction until block height exceeds lastValidBlockHeight, then rebuild with a new blockhash instead of resending the old one."
      },
      {
        "q": "Is 150 blocks a fixed rule?",
        "a": "It is the blockhash validity length in the runtime (150 blocks), not a network parameter you can change per transaction."
      },
      {
        "q": "How long is 150 blocks in time?",
        "a": "About one minute at 400 ms slots, but skipped slots can stretch it in wall-clock time."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-getinflationrate-initial-annual.html",
        "t": "How do I read Solana's current inflation rate from RPC?",
        "d": "Call getInflationRate to get the cluster's annual inflation rate for an epoch, split into total, validator and foundation shares. The…"
      },
      {
        "h": "/qa/crypto-soldev-getepochschedule-warmup-slots.html",
        "t": "How do Solana epoch warmup slots work in getEpochSchedule?",
        "d": "getEpochSchedule returns slotsPerEpoch (432,000), leaderScheduleSlotOffset, and the warmup settings. Warmup describes the cluster's startup…"
      }
    ]
  },
  {
    "slug": "solana-rpc-withcontext-slot-staleness",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC",
    "question": "What does the context slot in getAccountInfo mean?",
    "shortQ": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and others return it. The slot is the bank the answer was read at, so two reads with the same slot are consistent with each other and a lower slot than you expected means the node is behind or served a cached answer.",
    "title": "Solana RPC withContext: The context Slot and Stale Reads | AutoCat",
    "desc": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and others return it.",
    "keywords": "solana rpc withcontext slot staleness, solana · rpc, what does the context slot in getaccountinfo mean",
    "lede": "The RPC node answers from a specific bank at a specific slot; the context records that slot so clients can detect stale or inconsistent reads.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and others return it."
      },
      {
        "b": "Most common cause.",
        "t": "Two reads (balance then account) come from different slots and the client treats them as one snapshot."
      },
      {
        "b": "The fix.",
        "t": "Compare context.slot across related reads or use minContextSlot to require a minimum bank."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The RPC node answers from a specific bank at a specific slot; the context records that slot so clients can detect stale or inconsistent reads."
        ],
        "code": {
          "lines": [
            "const res = await connection.getAccountInfo(pubkey);",
            "// connection returns the account directly, the raw RPC has:",
            "// { context: { slot: 312345678 }, value: { data: [...], lamports: ... } }",
            "",
            "// minContextSlot lets you refuse answers from older slots"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Two reads (balance then account) come from different slots and the client treats them as one snapshot.",
          "One provider load balancer routes requests to a lagging node with an older slot.",
          "The client ignores context and compares slot numbers across different commitment levels."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare context.slot across related reads or use minContextSlot to require a minimum bank.",
          "For consistent multi-account reads use getMultipleAccounts so all values come from one bank.",
          "Watch for lagging providers by tracking the context slot over time."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the context slot in getAccountInfo mean?",
        "a": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and others return it. The slot is the bank the answer was read at, so two reads with the same slot are consistent with each other and a lower slot than you expected means the node is behind or served a cached answer."
      },
      {
        "q": "How do I force a minimum slot?",
        "a": "Pass minContextSlot in the RPC params; the node returns an error instead of an answer from an older bank."
      },
      {
        "q": "Is context.slot the same as getSlot?",
        "a": "It is the slot of the bank that answered the request; getSlot returns the node's current processed slot, which is usually equal or higher."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-getfeeformessage-fee-calc.html",
        "t": "How do I calculate a transaction fee from a compiled message?",
        "d": "Call getFeeForMessage with the base64-encoded compiled message. The RPC returns the fee in lamports for that message against the current…"
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "How do I page through getSignaturesForAddress without missing rows?",
        "d": "Paging getSignaturesForAddress with before and until"
      }
    ]
  },
  {
    "slug": "solana-gettokenaccountsbyowner-filters",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC",
    "question": "Why does getTokenAccountsByOwner require a mint or programId filter?",
    "shortQ": "getTokenAccountsByOwner requires exactly one filter: { mint: <pubkey> } to list the owner's accounts for one mint, or { programId: <token program> } to list every token account of that token program. Without a filter the node would have to scan every token account owned by the address, so it returns an invalid params error.",
    "title": "Solana getTokenAccountsByOwner: Mint Filter vs ProgramId | AutoCat",
    "desc": "getTokenAccountsByOwner requires exactly one filter: { mint:  } to list the owner's accounts for one mint, or { programId:  } to list every token account of that token program.",
    "keywords": "solana gettokenaccountsbyowner filters, solana · rpc, why does gettokenaccountsbyowner require a mint or programid filter",
    "lede": "The RPC builds a getProgramAccounts scan on the token program with a memcmp filter on the owner field; the mint filter narrows it further to one mint.",
    "short": [
      {
        "b": "The short answer.",
        "t": "getTokenAccountsByOwner requires exactly one filter: { mint: <pubkey> } to list the owner's accounts for one mint, or { programId: <token program> } to list every token account of that token program."
      },
      {
        "b": "Most common cause.",
        "t": "Both mint and programId are passed, or neither, and the node rejects the request."
      },
      {
        "b": "The fix.",
        "t": "Pass either { mint } or { programId }, never both or neither."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The RPC builds a getProgramAccounts scan on the token program with a memcmp filter on the owner field; the mint filter narrows it further to one mint."
        ],
        "code": {
          "lines": [
            "const res = await connection.getParsedTokenAccountsByOwner(owner, {",
            "  mint: mintPubkey,",
            "});",
            "// or",
            "const all = await connection.getParsedTokenAccountsByOwner(owner, {",
            "  programId: TOKEN_PROGRAM_ID,",
            "});"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Both mint and programId are passed, or neither, and the node rejects the request.",
          "The owner holds Token-2022 accounts but the call filters only the classic token program id.",
          "The response is heavy for an owner with thousands of token accounts and the provider rate-limits it."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass either { mint } or { programId }, never both or neither.",
          "Query both token program ids separately to get classic and Token-2022 accounts.",
          "Use getParsedTokenAccountsByOwner to get decoded amount, mint and state fields without manual parsing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does getTokenAccountsByOwner require a mint or programId filter?",
        "a": "getTokenAccountsByOwner requires exactly one filter: { mint: <pubkey> } to list the owner's accounts for one mint, or { programId: <token program> } to list every token account of that token program. Without a filter the node would have to scan every token account owned by the address, so it returns an invalid params error."
      },
      {
        "q": "How do I list all tokens a wallet holds?",
        "a": "Call getParsedTokenAccountsByOwner once with the classic token program id and once with the Token-2022 program id, then filter out zero balances."
      },
      {
        "q": "Does the filter accept an Owner off curve?",
        "a": "Yes, the filter is just a 32-byte memcmp on the owner field; any pubkey works."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rpc-getprogramaccounts-disabled.html",
        "t": "Why does my Solana RPC return “getProgramAccounts is disabled”?",
        "d": "Many public and hosted Solana RPC providers disable or restrict getProgramAccounts because an unfiltered call can scan millions of…"
      },
      {
        "h": "/qa/crypto-soldev-getblock-rewards-priority-fees.html",
        "t": "How do I read a block's fee and staking rewards from getBlock?",
        "d": "getBlock returns a rewards array next to the transactions. Each row names an account, the lamports credited, the post balance, a rewardType…"
      }
    ]
  },
  {
    "slug": "solana-rpc-error-32002-transaction-simulation-failed",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC",
    "question": "What does JSON-RPC error -32002 Transaction simulation failed mean?",
    "shortQ": "JSON-RPC error -32002 (Transaction simulation failed) is the preflight failure from sendTransaction: the node simulated the transaction, an instruction failed, and the error object carries a data.logs array with the program logs and units consumed. The real cause is inside those logs or the data.err field, not in the -32002 code itself.",
    "title": "Solana RPC -32002: Transaction Simulation Failed and Its Logs | AutoCat",
    "desc": "JSON-RPC error -32002 (Transaction simulation failed) is the preflight failure from sendTransaction: the node simulated the transaction, an instruction failed, and the error object carries a…",
    "keywords": "solana rpc error 32002 transaction, solana · rpc, what does json-rpc error -32002 transaction simulation failed mean",
    "lede": "Before forwarding, the RPC runs the transaction; any instruction error becomes a -32002 response with the simulation logs attached.",
    "short": [
      {
        "b": "The short answer.",
        "t": "JSON-RPC error -32002 (Transaction simulation failed) is the preflight failure from sendTransaction: the node simulated the transaction, an instruction failed, and the error object carries a data.logs array with the program logs and units consumed."
      },
      {
        "b": "Most common cause.",
        "t": "A program instruction returned a custom error such as 0x1 or an Anchor code, visible in data.logs and data.err."
      },
      {
        "b": "The fix.",
        "t": "Read data.logs and data.err first: they show the program id and the instruction error index."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Before forwarding, the RPC runs the transaction; any instruction error becomes a -32002 response with the simulation logs attached."
        ],
        "code": {
          "lines": [
            "{",
            "  \"error\": {",
            "    \"code\": -32002,",
            "    \"message\": \"Transaction simulation failed: Error processing Instruction 0: custom program error: 0x1\",",
            "    \"data\": { \"logs\": [\"Program ... failed: custom program error: 0x1\"], \"err\": {...} }",
            "  }",
            "}"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A program instruction returned a custom error such as 0x1 or an Anchor code, visible in data.logs and data.err.",
          "The blockhash was expired or the fee payer had insufficient lamports for the fee.",
          "An account passed is read-only or missing, so the simulation fails before reaching the program body."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read data.logs and data.err first: they show the program id and the instruction error index.",
          "Re-run simulateTransaction yourself to get the same logs in a typed response.",
          "Fix the instruction or account list and simulate again before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does JSON-RPC error -32002 Transaction simulation failed mean?",
        "a": "JSON-RPC error -32002 (Transaction simulation failed) is the preflight failure from sendTransaction: the node simulated the transaction, an instruction failed, and the error object carries a data.logs array with the program logs and units consumed. The real cause is inside those logs or the data.err field, not in the -32002 code itself."
      },
      {
        "q": "Is -32002 an HTTP error?",
        "a": "No. It is a JSON-RPC error object in a 200 response body; the transport succeeded, the simulation did not."
      },
      {
        "q": "What if data is missing?",
        "a": "Some providers trim logs; call simulateTransaction directly with the same transaction to get the full logs array."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-program-signatures-getsignatures.html",
        "t": "How do I list recent transactions that touched a program address?",
        "d": "Call getSignaturesForAddress with the program's ID as the address. Any transaction that invoked the program includes its program ID in the…"
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      }
    ]
  },
  {
    "slug": "solana-rpc-error-32005-node-is-behind",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC",
    "question": "What does JSON-RPC error -32005 Node is behind mean?",
    "shortQ": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so it refuses to answer. It is a health warning about the endpoint; switching RPC provider, lowering commitment for that read, or retrying after a moment gives a current answer.",
    "title": "Solana RPC -32005 Node Is Behind: Stale RPC Endpoint | AutoCat",
    "desc": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so it refuses to answer.",
    "keywords": "solana rpc error 32005 node, solana · rpc, what does json-rpc error -32005 node is behind mean",
    "lede": "Before serving a request the node checks that its bank is within the allowed slot distance of the cluster's confirmed slot; beyond it returns -32005.",
    "short": [
      {
        "b": "The short answer.",
        "t": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so it refuses to answer."
      },
      {
        "b": "Most common cause.",
        "t": "The RPC provider's node is lagging or restarted and has not caught up to the cluster."
      },
      {
        "b": "The fix.",
        "t": "Switch to another RPC endpoint or provider, or retry with exponential backoff."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "Before serving a request the node checks that its bank is within the allowed slot distance of the cluster's confirmed slot; beyond it returns -32005."
        ],
        "code": {
          "lines": [
            "{ \"error\": { \"code\": -32005, \"message\": \"Node is behind by 123 slots\" } }",
            "",
            "// check node health",
            "await connection.getHealth()      // \"ok\"",
            "await connection.getSlot()        // compare with explorer slot"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The RPC provider's node is lagging or restarted and has not caught up to the cluster.",
          "The request asked for finalized commitment while the node is only at confirmed.",
          "A load balancer routes some requests to a lagging backend node."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Switch to another RPC endpoint or provider, or retry with exponential backoff.",
          "Check getHealth and compare getSlot with a public explorer before blaming your transaction.",
          "Use a commitment level the node can satisfy, and keep writes on a healthy endpoint."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does JSON-RPC error -32005 Node is behind mean?",
        "a": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so it refuses to answer. It is a health warning about the endpoint; switching RPC provider, lowering commitment for that read, or retrying after a moment gives a current answer."
      },
      {
        "q": "Does -32005 mean my transaction failed?",
        "a": "No. The request never reached a bank that could answer; the transaction was not simulated or sent on that call."
      },
      {
        "q": "Which codes are similar?",
        "a": "-32004 Block not available and -32009 Slot was skipped describe a missing block or slot rather than a lagging node."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-isblockhashvalid-before-send.html",
        "t": "How do I check whether a blockhash is still valid before sending?",
        "d": "Call isBlockhashValid with the blockhash and a commitment, then check the returned boolean. A blockhash in a transaction stays usable for…"
      },
      {
        "h": "/qa/crypto-soldev-getfirstavailableblock-min-ledger.html",
        "t": "What are getFirstAvailableBlock and minimumLedgerSlot for?",
        "d": "getFirstAvailableBlock returns the lowest slot for which this node can serve a block, and minimumLedgerSlot returns the lowest slot present…"
      }
    ]
  },
  {
    "slug": "solana-getblock-transactiondetails-mode",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC",
    "question": "What does getBlock transactionDetails: accounts return?",
    "shortQ": "getBlock takes transactionDetails: \"full\" for full transactions with account keys and instructions, \"accounts\" for a version with account keys and metadata but no instruction data, \"signatures\" for only signatures, and \"none\" for just block metadata. The lighter modes cut response size a lot for blocks with thousands of transactions, but you also need maxSupportedTransactionVersion: 0 to include versioned transactions.",
    "title": "Solana getBlock transactionDetails: full, accounts, signatures | AutoCat",
    "desc": "getBlock takes transactionDetails: \"full\" for full transactions with account keys and instructions, \"accounts\" for a version with account keys and metadata but no instruction…",
    "keywords": "solana getblock transactiondetails mode, solana · rpc, what does getblock transactiondetails: accounts return",
    "lede": "A block can hold thousands of transactions, so the RPC lets you choose how much of each transaction to return; account keys are the biggest cost.",
    "short": [
      {
        "b": "The short answer.",
        "t": "getBlock takes transactionDetails: \"full\" for full transactions with account keys and instructions, \"accounts\" for a version with account keys and metadata but no instruction data, \"signatures\" for only signatures, and \"none\" for just block metadata."
      },
      {
        "b": "Most common cause.",
        "t": "Without maxSupportedTransactionVersion the RPC errors on blocks that contain v0 transactions."
      },
      {
        "b": "The fix.",
        "t": "Pass maxSupportedTransactionVersion: 0 for any block that may include versioned transactions."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "A block can hold thousands of transactions, so the RPC lets you choose how much of each transaction to return; account keys are the biggest cost."
        ],
        "code": {
          "lines": [
            "const block = await connection.getBlock(slot, {",
            "  maxSupportedTransactionVersion: 0,",
            "  transactionDetails: \"accounts\",",
            "  rewards: false,",
            "});",
            "// \"full\" | \"accounts\" | \"signatures\" | \"none\""
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Without maxSupportedTransactionVersion the RPC errors on blocks that contain v0 transactions.",
          "transactionDetails full on a busy block produces a response of tens of megabytes and can time out.",
          "rewards true adds staking reward entries many callers do not need."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass maxSupportedTransactionVersion: 0 for any block that may include versioned transactions.",
          "Use accounts or signatures when you only need who transacted, and full only when you need instructions.",
          "Set rewards false unless you are computing validator rewards."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does getBlock transactionDetails: accounts return?",
        "a": "getBlock takes transactionDetails: \"full\" for full transactions with account keys and instructions, \"accounts\" for a version with account keys and metadata but no instruction data, \"signatures\" for only signatures, and \"none\" for just block metadata. The lighter modes cut response size a lot for blocks with thousands of transactions, but you also need maxSupportedTransactionVersion: 0 to include versioned transactions."
      },
      {
        "q": "Why does getBlock error on some slots?",
        "a": "Skipped slots have no block; getBlocks lists the slots that exist, and getBlock returns null or an error for the gaps."
      },
      {
        "q": "Does getBlock include failed transactions?",
        "a": "Yes, transactions that failed on-chain are included in the block; check each transaction's meta.err."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-getblockproduction-leader-slots.html",
        "t": "What does Solana getBlockProduction return for a validator?",
        "d": "getBlockProduction reports, per validator identity, how many leader slots it was assigned in a slot range and how many blocks it actually…"
      },
      {
        "h": "/qa/crypto-soldev-getblocks-skipped-slot-gaps.html",
        "t": "Why does getBlocks skip numbers in its slot list?",
        "d": "getBlocks returns only slots that hold a confirmed block, and some slot numbers are skipped because the leader did not produce a block for…"
      }
    ]
  },
  {
    "slug": "solana-mincontextslot-stale-account-read",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC",
    "question": "How does minContextSlot prevent stale Solana account reads?",
    "shortQ": "minContextSlot is an optional parameter on account and balance RPC methods: the node must answer from a bank at that slot or newer, and returns an error instead of an older cached value. Set it to the slot you last saw (for example from a previous context.slot) when a client reads state right after a write and must not see the old balance.",
    "title": "Solana minContextSlot: Requiring a Minimum Bank Slot | AutoCat",
    "desc": "minContextSlot is an optional parameter on account and balance RPC methods: the node must answer from a bank at that slot or newer, and returns an error instead of an older cached value.",
    "keywords": "solana mincontextslot stale account read, solana · rpc, how does mincontextslot prevent stale solana account reads",
    "lede": "An RPC provider may serve from a lagging replica; minContextSlot forces the node to wait for or reject a bank below the requested slot.",
    "short": [
      {
        "b": "The short answer.",
        "t": "minContextSlot is an optional parameter on account and balance RPC methods: the node must answer from a bank at that slot or newer, and returns an error instead of an older cached value."
      },
      {
        "b": "Most common cause.",
        "t": "The client reads immediately after a confirmed transaction and hits a node that is a few slots behind."
      },
      {
        "b": "The fix.",
        "t": "Pass minContextSlot equal to the slot from the transaction's confirmation or the previous context.slot."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "An RPC provider may serve from a lagging replica; minContextSlot forces the node to wait for or reject a bank below the requested slot."
        ],
        "code": {
          "lines": [
            "const res = await connection.getAccountInfo(pubkey, {",
            "  minContextSlot: lastSeenSlot,",
            "});",
            "// Connection methods accept the option via the config object",
            "",
            "// low-level RPC params: [pubkey, { encoding: \"base64\", minContextSlot: 312345678 }]"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client reads immediately after a confirmed transaction and hits a node that is a few slots behind.",
          "The provider has several replicas and the request lands on a lagging one.",
          "The option is passed to a method that does not support it and is silently ignored."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass minContextSlot equal to the slot from the transaction's confirmation or the previous context.slot.",
          "Retry the read when the node answers with a min context slot error.",
          "Combine with the right commitment for the read: confirmed for most wallet flows."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does minContextSlot prevent stale Solana account reads?",
        "a": "minContextSlot is an optional parameter on account and balance RPC methods: the node must answer from a bank at that slot or newer, and returns an error instead of an older cached value. Set it to the slot you last saw (for example from a previous context.slot) when a client reads state right after a write and must not see the old balance."
      },
      {
        "q": "Which methods support minContextSlot?",
        "a": "It is supported on getAccountInfo, getBalance, getTokenAccountBalance, getProgramAccounts and similar bank reads, as listed in the RPC docs."
      },
      {
        "q": "Does minContextSlot fix double spends?",
        "a": "No. It only makes a read reflect a bank at least that new; transaction ordering is handled by the runtime."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-web3js-v2-solana-kit-rpc.html",
        "t": "What replaced Connection in @solana/kit (web3.js v2)?",
        "d": "The @solana/kit library (formerly web3.js v2) replaces the Connection class with createSolanaRpc, a function that returns a typed client of…"
      },
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "What is the difference between processed, confirmed and finalized?",
        "d": "Processed, confirmed and finalized, compared"
      }
    ]
  },
  {
    "slug": "solana-max-compute-unit-limit-1400000",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Compute Units",
    "question": "What is the maximum compute unit limit for a Solana transaction?",
    "shortQ": "A Solana transaction can set a compute unit limit of at most 1,400,000 CU, and a block has a limit of 48,000,000 CU shared across its transactions. Without a ComputeBudget instruction a transaction gets 200,000 CU per instruction. Asking for more than 1.4 million fails the transaction or is capped, so very large transactions must be split.",
    "title": "Solana Compute Unit Limit: 1.4M per Transaction, 48M per Block | AutoCat",
    "desc": "A Solana transaction can set a compute unit limit of at most 1,400,000 CU, and a block has a limit of 48,000,000 CU shared across its transactions.",
    "keywords": "solana max compute unit limit, solana · compute units, what is the maximum compute unit limit for a solana transaction",
    "lede": "The runtime enforces a per-transaction ceiling and a per-block budget; setComputeUnitLimit above the ceiling is rejected.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Solana transaction can set a compute unit limit of at most 1,400,000 CU, and a block has a limit of 48,000,000 CU shared across its transactions."
      },
      {
        "b": "Most common cause.",
        "t": "A transaction asks for more than 1,400,000 CU in setComputeUnitLimit and is rejected."
      },
      {
        "b": "The fix.",
        "t": "Keep setComputeUnitLimit at or below 1,400,000 and split larger work into multiple transactions."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The runtime enforces a per-transaction ceiling and a per-block budget; setComputeUnitLimit above the ceiling is rejected."
        ],
        "code": {
          "lines": [
            "// limits",
            "per transaction: 1_400_000 CU",
            "per block:       48_000_000 CU",
            "default per instruction: 200_000 CU",
            "",
            "ComputeBudgetProgram.setComputeUnitLimit({ units: 1_400_000 })"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A transaction asks for more than 1,400,000 CU in setComputeUnitLimit and is rejected.",
          "A large transaction uses several heavy instructions that together exceed the per-block budget during congestion.",
          "The client sets a limit equal to the simulation result without margin and a small state change pushes it over."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep setComputeUnitLimit at or below 1,400,000 and split larger work into multiple transactions.",
          "Base the limit on simulateTransaction unitsConsumed plus a margin, not on the maximum.",
          "Reduce compute by using cheaper instructions, smaller account data or address lookup tables."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the maximum compute unit limit for a Solana transaction?",
        "a": "A Solana transaction can set a compute unit limit of at most 1,400,000 CU, and a block has a limit of 48,000,000 CU shared across its transactions. Without a ComputeBudget instruction a transaction gets 200,000 CU per instruction. Asking for more than 1.4 million fails the transaction or is capped, so very large transactions must be split."
      },
      {
        "q": "Does a higher limit cost more?",
        "a": "The priority fee is computed from the limit, so asking for more CU than needed costs more even if unused."
      },
      {
        "q": "Is the 48M block limit shared?",
        "a": "Yes. All transactions in a block share it; on a busy block a heavy transaction may fail to land because the block is full of compute."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-program-failed-to-complete-out-of-compute.html",
        "t": "What does “Program failed to complete: out of compute units” mean?",
        "d": "The program stopped because the compute budget ran out before it returned"
      },
      {
        "h": "/qa/crypto-soldev-unitsconsumed-compute-used.html",
        "t": "How do I read unitsConsumed to see compute units used?",
        "d": "simulateTransaction returns unitsConsumed in its result value, and a landed transaction reports the same figure as…"
      }
    ]
  },
  {
    "slug": "solana-compute-unit-price-formula-priority-fee",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Compute Units",
    "question": "How do compute unit price and priority fee convert to lamports?",
    "shortQ": "The priority fee in lamports is ceil(compute_unit_price_in_micro_lamports × compute_unit_limit / 1,000,000). setComputeUnitPrice is set in micro-lamports per CU; for example a limit of 200,000 CU at 1,000 micro-lamports per CU gives 200,000 × 1,000 / 1,000,000 = 200 lamports on top of the base fee of 5,000 lamports per signature.",
    "title": "Solana Priority Fee Formula: CU Limit x Price / 1,000,000 | AutoCat",
    "desc": "The priority fee in lamports is ceil(compute_unit_price_in_micro_lamports × compute_unit_limit / 1,000,000).",
    "keywords": "solana compute unit price formula, solana · compute units, how do compute unit price and priority fee convert to lamports",
    "lede": "The runtime multiplies the price per unit by the limit set for the transaction, not by the units actually used; the result is added to the base fee.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The priority fee in lamports is ceil(compute_unit_price_in_micro_lamports × compute_unit_limit / 1,000,000)."
      },
      {
        "b": "Most common cause.",
        "t": "The price is given in lamports per CU instead of micro-lamports, making the fee a million times smaller."
      },
      {
        "b": "The fix.",
        "t": "Quote the fee as ceil(price * limit / 1,000,000) + 5,000 per signature."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "The runtime multiplies the price per unit by the limit set for the transaction, not by the units actually used; the result is added to the base fee."
        ],
        "code": {
          "lines": [
            "priority_fee_lamports = ceil(unit_price_micro_lamports * cu_limit / 1_000_000)",
            "",
            "200,000 CU * 1,000 micro-lamports -> 200 lamports",
            "200,000 CU * 10,000 micro-lamports -> 2,000 lamports",
            "200,000 CU * 1,000,000 micro-lamports -> 200,000 lamports",
            "",
            "total fee = 5,000 * signatures + priority fee"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The price is given in lamports per CU instead of micro-lamports, making the fee a million times smaller.",
          "The limit is raised to 1.4M while estimating with 200k, so the fee is seven times larger than quoted.",
          "Two signatures in a transaction charge the base fee twice but the priority fee is on the limit only."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Quote the fee as ceil(price * limit / 1,000,000) + 5,000 per signature.",
          "Keep setComputeUnitLimit close to the simulated CU so the price applies to a smaller number.",
          "Read recent prices with getRecentPrioritizationFees and choose a percentile that fits your urgency."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do compute unit price and priority fee convert to lamports?",
        "a": "The priority fee in lamports is ceil(compute_unit_price_in_micro_lamports × compute_unit_limit / 1,000,000). setComputeUnitPrice is set in micro-lamports per CU; for example a limit of 200,000 CU at 1,000 micro-lamports per CU gives 200,000 × 1,000 / 1,000,000 = 200 lamports on top of the base fee of 5,000 lamports per signature."
      },
      {
        "q": "Is the priority fee charged on used or allowed compute?",
        "a": "On the limit set in the transaction. A transaction that uses 50k of its 200k limit still pays the priority fee for 200,000 CU."
      },
      {
        "q": "What is the base fee?",
        "a": "5,000 lamports per signature; a transaction with one signer pays 5,000 lamports plus the priority fee."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-computebudget-instruction-tags.html",
        "t": "What do the four ComputeBudget instruction tags mean?",
        "d": "Four ComputeBudget tags, and the bytes behind them"
      },
      {
        "h": "/qa/crypto-soldev-default-compute-unit-limit.html",
        "t": "How many compute units does a Solana instruction get by default?",
        "d": "Without a ComputeBudget instruction, each top-level instruction gets 200,000 compute units, and the transaction budget is that amount times…"
      }
    ]
  },
  {
    "slug": "solana-priority-fee-unused-compute-units",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Compute Units",
    "question": "Do I pay a priority fee for compute units my transaction does not use?",
    "shortQ": "Yes: the priority fee is computed from the compute unit limit set in the transaction, not from the units the transaction actually consumed. A transaction that sets 1,400,000 CU but only uses 30,000 still pays the price multiplied by 1,400,000; setting the limit close to the simulated usage lowers the fee without changing priority.",
    "title": "Solana Priority Fee: Charged on the Limit, Not Units Used | AutoCat",
    "desc": "Yes: the priority fee is computed from the compute unit limit set in the transaction, not from the units the transaction actually consumed.",
    "keywords": "solana priority fee unused compute, solana · compute units, do i pay a priority fee for compute units my transaction does not use",
    "lede": "The fee calculation uses the static limit in the message, because the payer is charged before the runtime knows the actual usage.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes: the priority fee is computed from the compute unit limit set in the transaction, not from the units the transaction actually consumed."
      },
      {
        "b": "Most common cause.",
        "t": "The client copies a large limit from an example or a wallet default instead of estimating."
      },
      {
        "b": "The fix.",
        "t": "Simulate the transaction, read unitsConsumed, and set the limit about 1.1-1.2 times that value."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "The fee calculation uses the static limit in the message, because the payer is charged before the runtime knows the actual usage."
        ],
        "code": {
          "lines": [
            "// limit 1_400_000, price 1_000 micro-lamports, used 30_000",
            "priority fee = 1_400_000 * 1_000 / 1_000_000 = 1_400 lamports",
            "",
            "// limit 40_000, same price",
            "priority fee = 40_000 * 1_000 / 1_000_000 = 40 lamports"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client copies a large limit from an example or a wallet default instead of estimating.",
          "Simulation used a simpler path than the real transaction, so the limit is oversized.",
          "The limit and the price were set by different layers and multiply together unexpectedly."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Simulate the transaction, read unitsConsumed, and set the limit about 1.1-1.2 times that value.",
          "After changing instructions or account list, re-simulate and update the limit.",
          "To raise priority, increase the price per CU rather than the limit."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I pay a priority fee for compute units my transaction does not use?",
        "a": "Yes: the priority fee is computed from the compute unit limit set in the transaction, not from the units the transaction actually consumed. A transaction that sets 1,400,000 CU but only uses 30,000 still pays the price multiplied by 1,400,000; setting the limit close to the simulated usage lowers the fee without changing priority."
      },
      {
        "q": "Does the runtime refund unused compute units?",
        "a": "No. The fee is charged on the limit; unused CU are not refunded."
      },
      {
        "q": "Is there a cost to a lower limit?",
        "a": "Only the risk of failing with ComputationalBudgetExceeded if the estimate was too low, so keep a margin."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-unitsconsumed-compute-used.html",
        "t": "How do I read unitsConsumed to see compute units used?",
        "d": "simulateTransaction returns unitsConsumed in its result value, and a landed transaction reports the same figure as…"
      },
      {
        "h": "/qa/solana-compute-unit-limit-exceeded.html",
        "t": "What does “exceeded maximum computation units” mean on Solana?",
        "d": "The transaction or one instruction ran out of its compute budget"
      }
    ]
  },
  {
    "slug": "solana-requestheapframe-32kb-256kb",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Compute Units",
    "question": "What does requestHeapFrame do and what is the heap limit?",
    "shortQ": "On Solana a program's heap starts at 32 KiB, and the ComputeBudget instruction requestHeapFrame raises it for that transaction up to 256 KiB (262,144 bytes). A program that allocates large vectors or serializes big accounts past the default heap fails with an allocator or heap error until the client adds a requestHeapFrame instruction before the program call.",
    "title": "Solana requestHeapFrame: Program Heap 32 KB to 256 KB | AutoCat",
    "desc": "On Solana a program's heap starts at 32 KiB, and the ComputeBudget instruction requestHeapFrame raises it for that transaction up to 256 KiB (262,144 bytes).",
    "keywords": "solana requestheapframe 32kb 256kb, solana · compute units, what does requestheapframe do and what is the heap limit",
    "lede": "The heap is separate from the 4 KB stack; requestHeapFrame changes the heap budget for all instructions in the transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Solana a program's heap starts at 32 KiB, and the ComputeBudget instruction requestHeapFrame raises it for that transaction up to 256 KiB (262,144 bytes)."
      },
      {
        "b": "Most common cause.",
        "t": "The program allocates a Vec bigger than 32 KiB without the client requesting more heap."
      },
      {
        "b": "The fix.",
        "t": "Add requestHeapFrame to the transaction with the bytes the program needs, up to 262,144."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The heap is separate from the 4 KB stack; requestHeapFrame changes the heap budget for all instructions in the transaction."
        ],
        "code": {
          "lines": [
            "import { ComputeBudgetProgram } from \"@solana/web3.js\";",
            "const ix = ComputeBudgetProgram.requestHeapFrame({ bytes: 256 * 1024 });",
            "",
            "// default: 32768 bytes, maximum: 262144 bytes"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The program allocates a Vec bigger than 32 KiB without the client requesting more heap.",
          "The requested heap exceeds 256 KiB and the runtime rejects the instruction.",
          "A large account parse copies data into a new buffer on the heap instead of a borrowed slice."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add requestHeapFrame to the transaction with the bytes the program needs, up to 262,144.",
          "Parse large accounts with zero-copy or slices to stay under the default heap.",
          "Measure actual heap use in a test validator before shipping."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does requestHeapFrame do and what is the heap limit?",
        "a": "On Solana a program's heap starts at 32 KiB, and the ComputeBudget instruction requestHeapFrame raises it for that transaction up to 256 KiB (262,144 bytes). A program that allocates large vectors or serializes big accounts past the default heap fails with an allocator or heap error until the client adds a requestHeapFrame instruction before the program call."
      },
      {
        "q": "Does requestHeapFrame cost compute units?",
        "a": "The instruction itself is cheap, but a bigger heap can raise the cost of allocations; the fee comes from the limit and price, not the frame size directly."
      },
      {
        "q": "Is the heap limit the same as the stack limit?",
        "a": "No. The stack is 4 KiB per frame and cannot be raised; the heap is the allocator space and requestHeapFrame raises it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-compute-unit-limit-exceeded.html",
        "t": "What does “exceeded maximum computation units” mean on Solana?",
        "d": "The transaction or one instruction ran out of its compute budget"
      },
      {
        "h": "/qa/crypto-soldev-default-compute-unit-limit.html",
        "t": "How many compute units does a Solana instruction get by default?",
        "d": "Without a ComputeBudget instruction, each top-level instruction gets 200,000 compute units, and the transaction budget is that amount times…"
      }
    ]
  },
  {
    "slug": "solana-setloadedaccountsdatasizelimit-64mb",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Compute Units",
    "question": "What does setLoadedAccountsDataSizeLimit control?",
    "shortQ": "setLoadedAccountsDataSizeLimit caps the total account data a transaction may load, in bytes, with a default of 64 MB. A transaction that touches accounts whose combined data exceeds the cap fails during loading; setting a lower limit makes that failure happen sooner and can reduce wasted compute, while the maximum is the runtime's 64 MB ceiling.",
    "title": "Solana setLoadedAccountsDataSizeLimit: Account Data Loading Cap | AutoCat",
    "desc": "setLoadedAccountsDataSizeLimit caps the total account data a transaction may load, in bytes, with a default of 64 MB.",
    "keywords": "solana setloadedaccountsdatasizelimit 64mb, solana · compute units, what does setloadedaccountsdatasizelimit control",
    "lede": "Before executing instructions the runtime loads each account's data; the limit bounds that total so a transaction cannot pull unbounded account data.",
    "short": [
      {
        "b": "The short answer.",
        "t": "setLoadedAccountsDataSizeLimit caps the total account data a transaction may load, in bytes, with a default of 64 MB."
      },
      {
        "b": "Most common cause.",
        "t": "A transaction includes many large accounts (program data, lookup tables) and sums past the default limit."
      },
      {
        "b": "The fix.",
        "t": "Leave the default unless you have measured the loaded data size; set a value above the sum of your accounts."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Before executing instructions the runtime loads each account's data; the limit bounds that total so a transaction cannot pull unbounded account data."
        ],
        "code": {
          "lines": [
            "ComputeBudgetProgram.setLoadedAccountsDataSizeLimit(64 * 1024 * 1024);",
            "",
            "// default: 64 MB (67,108,864 bytes)",
            "// sum of loaded account data > limit -> transaction error"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A transaction includes many large accounts (program data, lookup tables) and sums past the default limit.",
          "The client sets a tiny limit to save compute and normal transactions fail to load their accounts.",
          "Large accounts are passed as writable when only one field is read, inflating the loaded bytes."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Leave the default unless you have measured the loaded data size; set a value above the sum of your accounts.",
          "Pass accounts as read-only and use dataSlice in reads where possible to keep loaded data small.",
          "Split transactions that legitimately need more than 64 MB of account data."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does setLoadedAccountsDataSizeLimit control?",
        "a": "setLoadedAccountsDataSizeLimit caps the total account data a transaction may load, in bytes, with a default of 64 MB. A transaction that touches accounts whose combined data exceeds the cap fails during loading; setting a lower limit makes that failure happen sooner and can reduce wasted compute, while the maximum is the runtime's 64 MB ceiling."
      },
      {
        "q": "How do I measure loaded account data?",
        "a": "simulateTransaction's unitsConsumed and logs show heavy loading, and each account's data length is visible from getAccountInfo; the total is the sum of lengths."
      },
      {
        "q": "Is this limit about compute units?",
        "a": "No. It limits bytes of account data loaded, which indirectly affects compute and fees."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-priority-fee-next-block-how-much.html",
        "t": "How much priority fee does a Solana swap need to land in the next block?",
        "d": "There is no fixed number — read the recent prioritization fees for the accounts your swap writes, take a percentile of the non-zero values…"
      },
      {
        "h": "/qa/solana-compute-unit-limit-exceeded.html",
        "t": "What does “exceeded maximum computation units” mean on Solana?",
        "d": "The transaction or one instruction ran out of its compute budget"
      }
    ]
  },
  {
    "slug": "solana-computebudget-program-id-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Compute Units",
    "question": "Which program id do ComputeBudget instructions use?",
    "shortQ": "ComputeBudget instructions are sent to the ComputeBudget program at ComputeBudget111111111111111111111111111111. Each instruction is a single byte tag plus optional data: setComputeUnitLimit, setComputeUnitPrice, requestHeapFrame and setLoadedAccountsDataSizeLimit. Clients build them with ComputeBudgetProgram helpers instead of hand-encoding the tag byte.",
    "title": "Solana ComputeBudget Program Id: ComputeBudget111... | AutoCat",
    "desc": "ComputeBudget instructions are sent to the ComputeBudget program at ComputeBudget111111111111111111111111111111.",
    "keywords": "solana computebudget program id instruction, solana · compute units, which program id do computebudget instructions use",
    "lede": "The runtime reads the first instruction data byte and treats the rest as a u32 or u64; a wrong program id makes it an unknown program error.",
    "short": [
      {
        "b": "The short answer.",
        "t": "ComputeBudget instructions are sent to the ComputeBudget program at ComputeBudget111111111111111111111111111111."
      },
      {
        "b": "Most common cause.",
        "t": "A hand-built instruction uses the wrong program id or the wrong tag byte, so the runtime rejects it."
      },
      {
        "b": "The fix.",
        "t": "Use the ComputeBudgetProgram helpers from @solana/web3.js to build the instructions."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "The runtime reads the first instruction data byte and treats the rest as a u32 or u64; a wrong program id makes it an unknown program error."
        ],
        "code": {
          "lines": [
            "// program id",
            "ComputeBudget111111111111111111111111111111",
            "",
            "// JS helpers",
            "ComputeBudgetProgram.setComputeUnitLimit({ units: 250_000 })",
            "ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 5_000 })",
            "ComputeBudgetProgram.requestHeapFrame({ bytes: 65_536 })"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A hand-built instruction uses the wrong program id or the wrong tag byte, so the runtime rejects it.",
          "The data bytes are big-endian instead of little-endian.",
          "More than one limit instruction sets conflicting values."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the ComputeBudgetProgram helpers from @solana/web3.js to build the instructions.",
          "Put the compute budget instructions at the start of the transaction.",
          "Inspect the serialized instruction with a decoder before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which program id do ComputeBudget instructions use?",
        "a": "ComputeBudget instructions are sent to the ComputeBudget program at ComputeBudget111111111111111111111111111111. Each instruction is a single byte tag plus optional data: setComputeUnitLimit, setComputeUnitPrice, requestHeapFrame and setLoadedAccountsDataSizeLimit. Clients build them with ComputeBudgetProgram helpers instead of hand-encoding the tag byte."
      },
      {
        "q": "Are compute budget instructions free?",
        "a": "They are very cheap but still count toward the transaction's compute limit and size."
      },
      {
        "q": "Can they be combined with other instructions?",
        "a": "Yes. A transaction usually starts with ComputeBudget instructions followed by the program instruction they budget for."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-unitsconsumed-compute-used.html",
        "t": "How do I read unitsConsumed to see compute units used?",
        "d": "simulateTransaction returns unitsConsumed in its result value, and a landed transaction reports the same figure as…"
      },
      {
        "h": "/qa/solana-priority-fee-local-fee-market.html",
        "t": "What is a local fee market on Solana, and why does your fee depend on the accounts you write?",
        "d": "Solana executes transactions in parallel unless they write to the same account, so demand on one hot account — a popular token mint, a…"
      }
    ]
  },
  {
    "slug": "solana-simulate-to-estimate-compute-units",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Compute Units",
    "question": "How do I estimate compute units with simulateTransaction?",
    "shortQ": "Build the transaction with a temporary compute unit limit, call simulateTransaction, and read value.unitsConsumed: that is the CU the simulated run used. Set the real limit to unitsConsumed plus a margin of roughly 10-20% (or at least 10,000 CU for small transactions) so normal variance does not fail it. Re-simulate after changing accounts or instructions.",
    "title": "Solana CU Estimation: simulateTransaction unitsConsumed + Margin | AutoCat",
    "desc": "Build the transaction with a temporary compute unit limit, call simulateTransaction, and read value.unitsConsumed: that is the CU the simulated run used.",
    "keywords": "solana simulate to estimate compute, solana · compute units, how do i estimate compute units with simulatetransaction",
    "lede": "The simulation runs the same program with a measurement of compute usage; the limit you ship is a static number in setComputeUnitLimit.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Build the transaction with a temporary compute unit limit, call simulateTransaction, and read value.unitsConsumed: that is the CU the simulated run used."
      },
      {
        "b": "Most common cause.",
        "t": "The client reuses one fixed limit for every user and fails when an account has more data."
      },
      {
        "b": "The fix.",
        "t": "Simulate with the real accounts and a recent blockhash, replacing it if needed, and read unitsConsumed."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The simulation runs the same program with a measurement of compute usage; the limit you ship is a static number in setComputeUnitLimit."
        ],
        "code": {
          "lines": [
            "const tx = new Transaction().add(",
            "  ComputeBudgetProgram.setComputeUnitLimit({ units: 1_400_000 }),",
            "  programIx",
            ");",
            "const sim = await connection.simulateTransaction(tx);",
            "const cu = sim.value.unitsConsumed;",
            "const limit = Math.ceil(cu * 1.2);"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client reuses one fixed limit for every user and fails when an account has more data.",
          "The simulation runs without the latest blockhash or with sigVerify on, so it fails before producing unitsConsumed.",
          "The estimate comes from a small test account while production touches larger accounts."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Simulate with the real accounts and a recent blockhash, replacing it if needed, and read unitsConsumed.",
          "Add 10-20% margin and round up to a clean number.",
          "Cache per instruction set and re-simulate when accounts change."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I estimate compute units with simulateTransaction?",
        "a": "Build the transaction with a temporary compute unit limit, call simulateTransaction, and read value.unitsConsumed: that is the CU the simulated run used. Set the real limit to unitsConsumed plus a margin of roughly 10-20% (or at least 10,000 CU for small transactions) so normal variance does not fail it. Re-simulate after changing accounts or instructions."
      },
      {
        "q": "What if unitsConsumed is undefined?",
        "a": "The simulation failed or the provider omitted the field; read value.err and value.logs to see why."
      },
      {
        "q": "Can I simulate with a fake signer?",
        "a": "Yes, with sigVerify: false and replaceRecentBlockhash: true, for measuring compute only."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-priority-fee-to-validator-simd-0096.html",
        "t": "Who receives the Solana priority fee, and is any of it burned any more?",
        "d": "Who receives the Solana priority fee"
      },
      {
        "h": "/qa/solana-priority-fee-failed-transaction-charged.html",
        "t": "Do I still pay the priority fee when a Solana transaction fails?",
        "d": "Yes — if the transaction is included in a block and fails, the fee payer still pays the base fee and the priority fee on the compute unit…"
      }
    ]
  },
  {
    "slug": "solana-computationalbudgetexceeded-error",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Compute Units",
    "question": "How do I fix ComputationalBudgetExceeded on Solana?",
    "shortQ": "ComputationalBudgetExceeded means the transaction ran out of compute units before finishing: the limit set in the transaction was lower than the program needed, or the program ran an instruction whose cost exceeded the remaining budget. The fix is to simulate to read unitsConsumed, raise the limit to cover it, or reduce the program's work.",
    "title": "Solana ComputationalBudgetExceeded: Causes and Fixes | AutoCat",
    "desc": "ComputationalBudgetExceeded means the transaction ran out of compute units before finishing: the limit set in the transaction was lower than the program needed, or the program ran an instruction…",
    "keywords": "solana computationalbudgetexceeded error, solana · compute units, how do i fix computationalbudgetexceeded on solana",
    "lede": "Every instruction consumes CU; when the remaining budget reaches zero the runtime stops execution and reports the compute budget error for that instruction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "ComputationalBudgetExceeded means the transaction ran out of compute units before finishing: the limit set in the transaction was lower than the program needed, or the program ran an instruction whose cost exceeded the remaining budget."
      },
      {
        "b": "Most common cause.",
        "t": "The compute unit limit was set too low (for example 200,000) for a heavy program call."
      },
      {
        "b": "The fix.",
        "t": "Simulate and read unitsConsumed, then set the limit above it with margin."
      }
    ],
    "blocks": [
      {
        "h": "What the check does",
        "p": [
          "Every instruction consumes CU; when the remaining budget reaches zero the runtime stops execution and reports the compute budget error for that instruction."
        ],
        "code": {
          "lines": [
            "// log",
            "Program <id> failed: computational budget exceeded",
            "// meta.err: InstructionError [0, \"ComputationalBudgetExceeded\"]",
            "",
            "ComputeBudgetProgram.setComputeUnitLimit({ units: unitsConsumed * 1.2 })"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The compute unit limit was set too low (for example 200,000) for a heavy program call.",
          "The program does extra work on larger accounts, such as copying data or loops over many accounts.",
          "Several instructions together exceed the transaction limit even though each fits."
        ]
      },
      {
        "h": "Fixes that hold",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Simulate and read unitsConsumed, then set the limit above it with margin.",
          "Reduce work: fewer iterations, smaller data copies, simpler math or split into two transactions.",
          "If the required CU exceeds 1.4M, redesign the flow into multiple transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I fix ComputationalBudgetExceeded on Solana?",
        "a": "ComputationalBudgetExceeded means the transaction ran out of compute units before finishing: the limit set in the transaction was lower than the program needed, or the program ran an instruction whose cost exceeded the remaining budget. The fix is to simulate to read unitsConsumed, raise the limit to cover it, or reduce the program's work."
      },
      {
        "q": "Does the transaction pay a fee when it fails this way?",
        "a": "Yes, the fee payer is charged the base fee and the priority fee for the limit set."
      },
      {
        "q": "What is the difference from ProgramFailedToComplete?",
        "a": "ProgramFailedToComplete is a generic program failure; ComputationalBudgetExceeded specifically means the CU limit was hit."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-priority-fee-local-fee-market.html",
        "t": "What is a local fee market on Solana, and why does your fee depend on the accounts you write?",
        "d": "Solana executes transactions in parallel unless they write to the same account, so demand on one hot account — a popular token mint, a…"
      },
      {
        "h": "/qa/solana-computebudget-instruction-tags.html",
        "t": "What do the four ComputeBudget instruction tags mean?",
        "d": "Four ComputeBudget tags, and the bytes behind them"
      }
    ]
  },
  {
    "slug": "solana-system-transfer-compute-units-cost",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Compute Units",
    "question": "How many compute units does a simple SOL transfer use?",
    "shortQ": "A SystemProgram.transfer costs about 150 compute units, plus a small signature verification cost, so a plain SOL transfer needs far less than the default 200,000 CU. That is why a simple transfer can set a limit around a few thousand CU and pay almost no priority fee, while token swaps and account creation need tens of thousands or more.",
    "title": "Solana SOL Transfer Compute Units: 150 CU per System Transfer | AutoCat",
    "desc": "A SystemProgram.transfer costs about 150 compute units, plus a small signature verification cost, so a plain SOL transfer needs far less than the default 200,000 CU.",
    "keywords": "solana system transfer compute units, solana · compute units, how many compute units does a simple sol transfer use",
    "lede": "Each built-in instruction has a fixed CU cost; transfers to the System Program are among the cheapest instructions on the network.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A SystemProgram.transfer costs about 150 compute units, plus a small signature verification cost, so a plain SOL transfer needs far less than the default 200,000 CU."
      },
      {
        "b": "Most common cause.",
        "t": "The wallet sets a 200,000 CU limit out of habit and pays extra priority fee on a simple transfer."
      },
      {
        "b": "The fix.",
        "t": "For a transfer-only transaction set a limit close to the simulated unitsConsumed plus margin (for example 3,000-10,000)."
      }
    ],
    "blocks": [
      {
        "h": "How the runtime handles it",
        "p": [
          "Each built-in instruction has a fixed CU cost; transfers to the System Program are among the cheapest instructions on the network."
        ],
        "code": {
          "lines": [
            "// approximate compute cost",
            "SystemProgram.transfer:  ~150 CU",
            "// plus per-signature verification cost",
            "// default budget without ComputeBudget ix: 200_000 CU"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet sets a 200,000 CU limit out of habit and pays extra priority fee on a simple transfer.",
          "The client assumes a token transfer is as cheap as a SOL transfer; SPL token transfers cost thousands of CU.",
          "A transaction includes several instructions and the total CU is much larger than one transfer."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "For a transfer-only transaction set a limit close to the simulated unitsConsumed plus margin (for example 3,000-10,000).",
          "Use simulateTransaction to measure the actual cost of the transaction you built.",
          "Add priority fee through the price per CU, not by inflating the limit."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many compute units does a simple SOL transfer use?",
        "a": "A SystemProgram.transfer costs about 150 compute units, plus a small signature verification cost, so a plain SOL transfer needs far less than the default 200,000 CU. That is why a simple transfer can set a limit around a few thousand CU and pay almost no priority fee, while token swaps and account creation need tens of thousands or more."
      },
      {
        "q": "Are compute units the same as lamports?",
        "a": "No. Compute units measure program work; lamports are the fee. The two connect only through the priority fee formula price × limit / 1,000,000."
      },
      {
        "q": "Does a token transfer cost more than SOL?",
        "a": "Yes. SPL Token and Token-2022 transfers run program instructions and cost thousands of CU, well above a System transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-computebudget-instruction-tags.html",
        "t": "What do the four ComputeBudget instruction tags mean?",
        "d": "Four ComputeBudget tags, and the bytes behind them"
      },
      {
        "h": "/qa/solana-priority-fee-cu-limit-explained.html",
        "t": "How is a Solana priority fee calculated, and why does a high CU limit overpay?",
        "d": "How a Solana priority fee is calculated"
      }
    ]
  },
  {
    "slug": "solana-cpi-compute-units-shared-caller-budget",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Compute Units",
    "question": "Do CPI calls get their own compute unit budget?",
    "shortQ": "No: a cross-program invocation shares the caller's compute unit budget: the inner program's instructions, account loading and the invoke overhead all come out of the same transaction limit. Nesting is limited too: the runtime instruction stack allows a max CPI depth of 4, so a program that chains calls past that fails with the call depth limit.",
    "title": "Solana CPI Compute Units: The Caller Pays the Inner Budget | AutoCat",
    "desc": "No: a cross-program invocation shares the caller's compute unit budget: the inner program's instructions, account loading and the invoke overhead all come out of the same transaction limit.",
    "keywords": "solana cpi compute units shared, solana · compute units, do cpi calls get their own compute unit budget",
    "lede": "The runtime tracks compute in one counter per transaction and one call stack; each CPI pushes a frame on that stack and consumes from the same budget.",
    "short": [
      {
        "b": "The short answer.",
        "t": "No: a cross-program invocation shares the caller's compute unit budget: the inner program's instructions, account loading and the invoke overhead all come out of the same transaction limit."
      },
      {
        "b": "Most common cause.",
        "t": "The caller sets a limit for its own code but the inner CPI costs push the total past it."
      },
      {
        "b": "The fix.",
        "t": "Estimate the full transaction with simulation so the limit includes every CPI."
      }
    ],
    "blocks": [
      {
        "h": "What triggers it",
        "p": [
          "The runtime tracks compute in one counter per transaction and one call stack; each CPI pushes a frame on that stack and consumes from the same budget."
        ],
        "code": {
          "lines": [
            "// tx limit 200_000 CU",
            "// outer program:     40_000 CU",
            "//   CPI to token:    6_000 CU",
            "//   CPI to hook:    12_000 CU",
            "// total charged to the one transaction budget",
            "",
            "// CPI depth limit: 4 nested calls (stack of 5 with the outer)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The caller sets a limit for its own code but the inner CPI costs push the total past it.",
          "A recursive CPI chain hits the instruction stack depth limit and fails.",
          "Inner programs load large accounts, which counts against the shared budget."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Estimate the full transaction with simulation so the limit includes every CPI.",
          "Keep CPI chains shallow and pass only the accounts the inner program needs.",
          "Split very deep flows into separate transactions where state can be checkpointed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do CPI calls get their own compute unit budget?",
        "a": "No: a cross-program invocation shares the caller's compute unit budget: the inner program's instructions, account loading and the invoke overhead all come out of the same transaction limit. Nesting is limited too: the runtime instruction stack allows a max CPI depth of 4, so a program that chains calls past that fails with the call depth limit."
      },
      {
        "q": "Can an inner program raise the compute limit?",
        "a": "No. ComputeBudget instructions apply to the transaction and must be sent by the transaction signer, not by a program."
      },
      {
        "q": "Does the caller pay for the inner program's failure?",
        "a": "Yes. A failed CPI fails the whole transaction and the fee is charged on the transaction's limit."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-priority-fee-cu-limit-explained.html",
        "t": "How is a Solana priority fee calculated, and why does a high CU limit overpay?",
        "d": "How a Solana priority fee is calculated"
      },
      {
        "h": "/qa/solana-priority-fee-local-fee-market.html",
        "t": "What is a local fee market on Solana, and why does your fee depend on the accounts you write?",
        "d": "Solana executes transactions in parallel unless they write to the same account, so demand on one hot account — a popular token mint, a…"
      }
    ]
  }
];
