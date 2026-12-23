#!/usr/bin/env node
/* =====================================================================
   Batch 53 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000-b for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch41-50.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "solana-anchor-custom-error-6000-mapping",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How do Anchor custom error numbers 6000 and above map to my error enum?",
    "shortQ": "Anchor assigns custom errors starting at 6000, in the order the variants are declared in the error enum, and adds the enum's offset to the base number. A client sees the number in the program logs and maps it back by reading the same enum order from the IDL, so inserting a variant in the middle shifts every later code.",
    "title": "Anchor Custom Error 6000+ Enum Mapping | AutoCat",
    "desc": "Anchor assigns custom errors starting at 6000, in the order the variants are declared in the error enum, and adds the enum's offset to the base number.",
    "keywords": "solana anchor custom error 6000, solana · anchor & programs, how do anchor custom error numbers 6000 and above map to my error enum",
    "lede": "The number is a positional offset from the 6000 base, so the enum order is the real contract between program and client.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Anchor assigns custom errors starting at 6000, in the order the variants are declared in the error enum, and adds the enum's offset to the base number."
      },
      {
        "b": "Most common cause.",
        "t": "A new error variant was inserted at the top of the enum and every existing code moved down by one."
      },
      {
        "b": "The fix.",
        "t": "Keep the enum order append-only once the program is deployed."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The number is a positional offset from the 6000 base, so the enum order is the real contract between program and client."
        ],
        "code": {
          "lines": [
            "#[error_code]",
            "pub enum SwapError {",
            "  SlippageExceeded,   // 6000",
            "  PoolPaused,         // 6001",
            "}",
            "// logs: custom program error: 0x1770 -> 6000"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A new error variant was inserted at the top of the enum and every existing code moved down by one.",
          "The client looked up the number in an old IDL and showed the wrong message.",
          "The error number was read from the message text instead of the instruction error code."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep the enum order append-only once the program is deployed.",
          "Read the error number from the IDL and map it to the enum variant and message.",
          "Use an explicit error mapping table in the client rather than hardcoded strings in many places."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Anchor custom error numbers 6000 and above map to my error enum?",
        "a": "Anchor assigns custom errors starting at 6000, in the order the variants are declared in the error enum, and adds the enum's offset to the base number. A client sees the number in the program logs and maps it back by reading the same enum order from the IDL, so inserting a variant in the middle shifts every later code."
      },
      {
        "q": "Where does the error code appear?",
        "a": "In the transaction logs as a custom program error with the decimal number and its hex form."
      },
      {
        "q": "Can I choose my own numbers?",
        "a": "The enum variants are numbered by order unless you use a custom error code attribute carefully."
      },
      {
        "q": "Why 6000?",
        "a": "Anchor's error enum offsets custom program errors from a base of 6000 to avoid colliding with runtime errors."
      }
    ],
    "links": [
      {
        "h": "/errors/custom-program-error-0x1770.html",
        "t": "Custom program error 0x1770",
        "d": "Error 6000 is the first custom error an Anchor program returns."
      },
      {
        "h": "/qa/solana-anchor-error-3003-accountdidnotdeserialize.html",
        "t": "What causes Anchor error 3003 AccountDidNotDeserialize?",
        "d": "Anchor error 3003 (AccountDidNotDeserialize) means the account's data could not be read as the Rust type the struct expects. The 8-byte…"
      },
      {
        "h": "/qa/solana-anchor-error-2006-constraintseeds.html",
        "t": "Why does Anchor return error 2006 ConstraintSeeds?",
        "d": "Anchor error 2006 (ConstraintSeeds) means an account declared with seeds in the Accounts struct did not hash to the account key that was…"
      }
    ]
  },
  {
    "slug": "solana-anchor-declare-id-pda-derivation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "What does the declare_id macro affect besides the program id check?",
    "shortQ": "The declare_id macro sets the program id that Anchor checks against the executing program, and it is also the program id that the IDL and client use when deriving program addresses for accounts. If the declared id does not match the deployed program id, the program fails its own id check or the client's PDA derivation produces different addresses than the program expects.",
    "title": "Anchor declare_id Macro: Program ID and PDA Seeds | AutoCat",
    "desc": "The declare_id macro sets the program id that Anchor checks against the executing program, and it is also the program id that the IDL and client use when deriving program addresses for accounts.",
    "keywords": "solana anchor declare id pda, solana · anchor & programs, what does the declare_id macro affect besides the program id check",
    "lede": "The declared id is both an identity check at runtime and an input to the PDA derivation used by clients and seeds constraints.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The declare_id macro sets the program id that Anchor checks against the executing program, and it is also the program id that the IDL and client use when deriving program addresses for accounts."
      },
      {
        "b": "Why it happens.",
        "t": "The program was deployed at a new id but declare_id! was not updated and the id check failed."
      },
      {
        "b": "What to do.",
        "t": "Always update declare_id! when the program id changes and rebuild."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The declared id is both an identity check at runtime and an input to the PDA derivation used by clients and seeds constraints."
        ],
        "code": {
          "lines": [
            "declare_id!(\"Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS\");",
            "// seeds constraint derivation uses the program id at run time",
            "// client: findProgramAddressSync(seeds, programId)",
            "// mismatch -> error / different PDA"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The program was deployed at a new id but declare_id! was not updated and the id check failed.",
          "The client used a different program id than declare_id! and derived a different PDA.",
          "The same seed list produced two addresses because the program id changed between environments."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Always update declare_id! when the program id changes and rebuild.",
          "Read the program id from the IDL in the client instead of hardcoding it.",
          "Check the deployed program id with solana program show before deploying a new build."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the declare_id macro affect besides the program id check?",
        "a": "The declare_id macro sets the program id that Anchor checks against the executing program, and it is also the program id that the IDL and client use when deriving program addresses for accounts. If the declared id does not match the deployed program id, the program fails its own id check or the client's PDA derivation produces different addresses than the program expects."
      },
      {
        "q": "Can a program run without declare_id!?",
        "a": "The macro is required for Anchor programs because it defines the program id used by the generated code."
      },
      {
        "q": "Why does the PDA change with the program id?",
        "a": "The program id is part of the seed namespace for PDAs, so a different program id yields a different address."
      },
      {
        "q": "Does the client IDL contain the program id?",
        "a": "Yes, the IDL metadata includes the program id, address and metadata fields."
      }
    ],
    "links": [
      {
        "h": "/errors/instruction-error-account-not-executable.html",
        "t": "Account not executable",
        "d": "The program id points at an account that holds no program."
      },
      {
        "h": "/qa/crypto-soldev-public-rpc-rate-limit-403.html",
        "t": "Why does api.mainnet-beta.solana.com rate-limit or block requests?",
        "d": "api.mainnet-beta.solana.com is a shared public endpoint with no API key, so it applies per-IP rate limits and blocks abusive traffic with…"
      },
      {
        "h": "/qa/crypto-soldev-fee-payer-first-signer.html",
        "t": "Which signer pays the fee on a Solana transaction?",
        "d": "The fee payer is the first signer and the first account key in the message, identified by feePayer before compiling. Its lamports are used…"
      }
    ]
  },
  {
    "slug": "solana-anchor-event-cpi-2201",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "What is Anchor's event CPI error 2201 and how do I fix it?",
    "shortQ": "Anchor's event-cpi error is returned when the self CPI used to emit an event fails, usually because the event call was sent to the wrong program id, the event authority account was wrong, or the event struct could not be serialized. On newer Anchor versions events are written with a self-invoke to the program id, so the program id passed in the accounts must match the executing program.",
    "title": "Anchor Error 2201: Event CPI Failed | AutoCat",
    "desc": "Anchor's event-cpi error is returned when the self CPI used to emit an event fails, usually because the event call was sent to the wrong program id, the event authority account was wrong, or the…",
    "keywords": "solana anchor event cpi 2201, solana · anchor & programs, what is anchor's event cpi error 2201 and how do i fix it",
    "lede": "Anchor emits events through a CPI back into itself using the event authority, so a wrong program id or event account breaks it.",
    "short": [
      {
        "b": "In short.",
        "t": "Anchor's event-cpi error is returned when the self CPI used to emit an event fails, usually because the event call was sent to the wrong program id, the event authority account was wrong, or the event struct could not be serialized."
      },
      {
        "b": "Usual trigger.",
        "t": "The event authority account was not the expected PDA of the program."
      },
      {
        "b": "How to resolve it.",
        "t": "Let Anchor's emit! or event-cpi helpers build the event accounts instead of hand passing them."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Anchor emits events through a CPI back into itself using the event authority, so a wrong program id or event account breaks it."
        ],
        "code": {
          "lines": [
            "emit!(SwapEvent { amount, price });",
            "// anchor self-CPI: accounts include event_authority PDA and program id",
            "// error 2201 -> event CPI failed",
            "// check: program id in the CPI matches declare_id!"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The event authority account was not the expected PDA of the program.",
          "The program id account passed to the CPI differed from declare_id!.",
          "The event struct contained a type that could not be serialized by the generated event code."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Let Anchor's emit! or event-cpi helpers build the event accounts instead of hand passing them.",
          "Verify the program id and event authority PDA for the event CPI.",
          "Simplify the event struct fields if serialization is the failing step."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Anchor's event CPI error 2201 and how do I fix it?",
        "a": "Anchor's event-cpi error is returned when the self CPI used to emit an event fails, usually because the event call was sent to the wrong program id, the event authority account was wrong, or the event struct could not be serialized. On newer Anchor versions events are written with a self-invoke to the program id, so the program id passed in the accounts must match the executing program."
      },
      {
        "q": "Are events stored on chain?",
        "a": "No, they are written to the transaction logs through the self CPI and read by the client from logs."
      },
      {
        "q": "Does emitting an event cost compute?",
        "a": "Yes, the self CPI adds a small compute cost and account loading on top of the transaction's own compute budget."
      },
      {
        "q": "Can I emit an event from a CPI caller?",
        "a": "Events are emitted by the program that defines them, via its own event authority."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-account-discriminator-mismatch-3002.html",
        "t": "Anchor error 3002 discriminator mismatch",
        "d": "The account's first 8 bytes do not match the expected account type."
      },
      {
        "h": "/qa/crypto-soldev-logssubscribe-mentions-wallet.html",
        "t": "How do I watch a wallet's swaps with logsSubscribe and mentions?",
        "d": "Call logsSubscribe over the WebSocket with a filter object whose mentions array holds the wallet address. The RPC then pushes a…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-realloc-zero-init.html",
        "t": "How do I grow an Anchor account safely with realloc?",
        "d": "Use the realloc constraint on a mutable account with a payer and the new byte size, for example #[account(mut, realloc = 8 + new_size,…"
      }
    ]
  },
  {
    "slug": "solana-anchor-realloc-exceeds-limit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "Why does Anchor realloc fail with account realloc exceeds limit?",
    "shortQ": "An account reallocated past the runtime limit, which is 10,240 bytes per account unless the program's loader supports larger accounts, fails with an realloc error or account space error. Anchor's realloc constraint adds the new size, and growing an account past 10 KB also requires extra rent lamports that the transaction must transfer.",
    "title": "Anchor Realloc Exceeds Limit: Account Size Cap | AutoCat",
    "desc": "An account reallocated past the runtime limit, which is 10,240 bytes per account unless the program's loader supports larger accounts, fails with an realloc error or account space error.",
    "keywords": "solana anchor realloc exceeds limit, solana · anchor & programs, why does anchor realloc fail with account realloc exceeds limit",
    "lede": "The runtime caps account growth for the standard program loader, and realloc must also keep the account rent-exempt.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An account reallocated past the runtime limit, which is 10,240 bytes per account unless the program's loader supports larger accounts, fails with an realloc error or account space error."
      },
      {
        "b": "Common trigger.",
        "t": "The account was grown in one step by more than 10,240 bytes."
      },
      {
        "b": "What fixes it.",
        "t": "Grow in steps of 10,240 bytes or less per instruction."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The runtime caps account growth for the standard program loader, and realloc must also keep the account rent-exempt."
        ],
        "code": {
          "lines": [
            "// runtime limit",
            "const MAX_PERMITTED_DATA_INCREASE: usize = 10240;",
            "// realloc +10240 max growth per instruction",
            "// must also fund the new rent: system transfer before realloc",
            "#[account(mut, realloc = new_size, realloc::payer = payer, realloc::zero = false)]"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The account was grown in one step by more than 10,240 bytes.",
          "The payer did not have enough lamports for the new rent-exempt minimum.",
          "realloc::zero was false and the new bytes kept old data the code assumed was zeroed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Grow in steps of 10,240 bytes or less per instruction.",
          "Fund the rent for the new size from the payer in the same instruction.",
          "Set realloc::zero to true if the new space needs to start zeroed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor realloc fail with account realloc exceeds limit?",
        "a": "An account reallocated past the runtime limit, which is 10,240 bytes per account unless the program's loader supports larger accounts, fails with an realloc error or account space error. Anchor's realloc constraint adds the new size, and growing an account past 10 KB also requires extra rent lamports that the transaction must transfer."
      },
      {
        "q": "What is the account size limit?",
        "a": "The runtime allows a single account up to 10 MB but each realloc instruction can grow it by at most 10,240 bytes."
      },
      {
        "q": "Does a grow need new rent?",
        "a": "Yes, increasing the account size raises its rent-exempt minimum and the payer must cover it."
      },
      {
        "q": "Can an account shrink?",
        "a": "Yes, shrinking frees lamports which can be returned to the owner if the program handles it."
      }
    ],
    "links": [
      {
        "h": "/errors/custom-program-error-0x1770.html",
        "t": "Custom program error 0x1770",
        "d": "Error 6000 is the first custom error an Anchor program returns."
      },
      {
        "h": "/qa/solana-anchor-error-3017-accountduplicatereallocs.html",
        "t": "Why does Anchor return error 3017 AccountDuplicateReallocs?",
        "d": "Anchor error 3017 (AccountDuplicateReallocs) means the same account appears in two realloc constraints within one Accounts struct, for…"
      },
      {
        "h": "/qa/crypto-soldev-pda-canonical-bump-signing.html",
        "t": "Why must a PDA be signed with its canonical bump seed?",
        "d": "When a program signs for a PDA with invoke_signed, the runtime re-derives the address from the signer seeds you supply. The seeds must…"
      }
    ]
  },
  {
    "slug": "solana-anchor-accountinfo-lifetimes",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "What are the AccountInfo lifetimes in an Anchor Accounts struct for?",
    "shortQ": "A field typed as AccountInfo<'info> or a typed account such as Account<'info, MyState> carries the lifetime of the transaction's account data, so the struct can borrow the data for as long as the instruction runs without copying it. Adding a new struct or helper that stores account references requires the lifetime parameter, which is why Anchor contexts are usually parametrized with the Accounts struct's own lifetime.",
    "title": "Anchor AccountInfo Lifetimes Explained | AutoCat",
    "desc": "A field typed as AccountInfo or a typed account such as Account carries the lifetime of the transaction's account data, so the struct can borrow the data for as long as the instruction runs without…",
    "keywords": "solana anchor accountinfo lifetimes, solana · anchor & programs, what are the accountinfo lifetimes in an anchor accounts struct for",
    "lede": "The lifetime ties the borrowed account data to the instruction context, which is what lets Anchor hand out references without cloning.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A field typed as AccountInfo<'info> or a typed account such as Account<'info, MyState> carries the lifetime of the transaction's account data, so the struct can borrow the data for as long as the instruction runs without copying it."
      },
      {
        "b": "Most common cause.",
        "t": "A helper struct holding an AccountInfo was declared without a lifetime and failed to compile."
      },
      {
        "b": "The fix.",
        "t": "Add the 'info lifetime parameter to any struct or function that borrows account data."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The lifetime ties the borrowed account data to the instruction context, which is what lets Anchor hand out references without cloning."
        ],
        "code": {
          "lines": [
            "#[derive(Accounts)]",
            "pub struct Update<'info> {",
            "  #[account(mut)] pub state: Account<'info, MyState>,",
            "  pub authority: Signer<'info>,",
            "  pub system_program: Program<'info, System>,",
            "}"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A helper struct holding an AccountInfo was declared without a lifetime and failed to compile.",
          "The instruction returned a reference to account data after the context was dropped.",
          "Lifetimes were elided incorrectly in a CPI helper and the compiler asked for an explicit bound."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add the 'info lifetime parameter to any struct or function that borrows account data.",
          "Keep account references inside the instruction's scope and copy values you need to return.",
          "Use typed accounts such as Account<'info, T> instead of raw AccountInfo when you can."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the AccountInfo lifetimes in an Anchor Accounts struct for?",
        "a": "A field typed as AccountInfo<'info> or a typed account such as Account<'info, MyState> carries the lifetime of the transaction's account data, so the struct can borrow the data for as long as the instruction runs without copying it. Adding a new struct or helper that stores account references requires the lifetime parameter, which is why Anchor contexts are usually parametrized with the Accounts struct's own lifetime."
      },
      {
        "q": "Is the lifetime a runtime cost?",
        "a": "No, it is a compile-time borrow check with no runtime effect."
      },
      {
        "q": "Why does Anchor add 'info everywhere?",
        "a": "The generated code passes account references tied to the transaction's account data."
      },
      {
        "q": "Do I need to name lifetimes in instructions?",
        "a": "Contexts carry the lifetime; you only need to name it when your own types hold references."
      }
    ],
    "links": [
      {
        "h": "/errors/custom-program-error-0x1770.html",
        "t": "Custom program error 0x1770",
        "d": "Error 6000 is the first custom error an Anchor program returns."
      },
      {
        "h": "/qa/crypto-soldev-solana-block-height-expired-retry.html",
        "t": "What should my code do when the block height has expired?",
        "d": "Once the cluster's block height passes the lastValidBlockHeight returned with your blockhash, the transaction can never land. First check…"
      },
      {
        "h": "/qa/solana-anchor-error-2017-constraintmintfreezeauthority.html",
        "t": "Why does Anchor return error 2017 ConstraintMintFreezeAuthority?",
        "d": "Anchor error 2017 (ConstraintMintFreezeAuthority) means the mint's freeze authority does not match the account named in the constraint.…"
      }
    ]
  },
  {
    "slug": "solana-anchor-constraint-both-token-programs",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How do I make an Anchor account constraint accept both SPL Token and Token-2022?",
    "shortQ": "Anchor's token account types are program-specific, so a field typed TokenAccount only accepts classic SPL Token accounts and a Token2022 typed account only accepts Token-2022. To accept both, use InterfaceAccount<TokenAccount> from anchor-spl, or check the owner program in code, because the generic interface types validate whatever token program owns the account.",
    "title": "Anchor: Accept SPL Token and Token-2022 Accounts | AutoCat",
    "desc": "Anchor's token account types are program-specific, so a field typed TokenAccount only accepts classic SPL Token accounts and a Token2022 typed account only accepts Token-2022.",
    "keywords": "solana anchor constraint both token, solana · anchor & programs, how do i make an anchor account constraint accept both spl token and token-2022",
    "lede": "The interface account types in anchor-spl wrap either token program, while the type parameter decides which program id is enforced.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Anchor's token account types are program-specific, so a field typed TokenAccount only accepts classic SPL Token accounts and a Token2022 typed account only accepts Token-2022."
      },
      {
        "b": "Why it happens.",
        "t": "The struct used TokenAccount and the Token-2022 account failed the owner check."
      },
      {
        "b": "What to do.",
        "t": "Use the token_interface types from anchor-spl for the mint, token accounts and program."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The interface account types in anchor-spl wrap either token program, while the type parameter decides which program id is enforced."
        ],
        "code": {
          "lines": [
            "use anchor_spl::token_interface::{TokenAccount, TokenInterface, TransferChecked};",
            "pub struct Swap<'info> {",
            "  pub mint: InterfaceAccount<'info, Mint>,",
            "  pub token_program: Interface<'info, TokenInterface>,",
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
          "The struct used TokenAccount and the Token-2022 account failed the owner check.",
          "The token program account was typed as Program<Token> and only the classic program id was accepted.",
          "The transfer helper used classic SPL Token CPI and failed on a Token-2022 mint."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the token_interface types from anchor-spl for the mint, token accounts and program.",
          "Call the interface transfer helper so the CPI targets whichever program owns the account.",
          "Check the mint's token program when you need to branch for extensions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I make an Anchor account constraint accept both SPL Token and Token-2022?",
        "a": "Anchor's token account types are program-specific, so a field typed TokenAccount only accepts classic SPL Token accounts and a Token2022 typed account only accepts Token-2022. To accept both, use InterfaceAccount<TokenAccount> from anchor-spl, or check the owner program in code, because the generic interface types validate whatever token program owns the account."
      },
      {
        "q": "Do interface types skip validation?",
        "a": "They still validate the account layout, but they accept accounts owned by either the classic SPL Token or Token-2022 program."
      },
      {
        "q": "What does the program type check?",
        "a": "Interface<TokenInterface> accepts both program ids instead of only one."
      },
      {
        "q": "Does transferChecked work for both?",
        "a": "The interface version selects the right token program instruction for the account it is given."
      }
    ],
    "links": [
      {
        "h": "/errors/custom-program-error-0x1770.html",
        "t": "Custom program error 0x1770",
        "d": "Error 6000 is the first custom error an Anchor program returns."
      },
      {
        "h": "/qa/solana-anchor-error-3004-accountdidnotserialize.html",
        "t": "Why does Anchor return error 3004 AccountDidNotSerialize?",
        "d": "Anchor error 3004 (AccountDidNotSerialize) means Anchor could not write the account's updated data back on exit. The account's allocated…"
      },
      {
        "h": "/qa/solana-anchor-error-2501-requireeqviolated.html",
        "t": "What does Anchor error 2501 RequireEqViolated mean?",
        "d": "Anchor error 2501 (RequireEqViolated) means a require_eq!(a, b) check in the handler found the two values different. Anchor logs the…"
      }
    ]
  },
  {
    "slug": "solana-anchor-duplicate-mutable-accounts",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "Why does Anchor reject an instruction that passes the same account twice?",
    "shortQ": "Anchor's generated account validation checks that two mutable accounts of the same type are not the same address unless the struct explicitly allows it, which catches a confused-deputy bug where a caller passes one account for both roles. The fix is either to pass distinct accounts or to declare the constraint allowing duplicates when it is intentional.",
    "title": "Anchor Duplicate Mutable Accounts Error | AutoCat",
    "desc": "Anchor's generated account validation checks that two mutable accounts of the same type are not the same address unless the struct explicitly allows it, which catches a confused-deputy bug where a…",
    "keywords": "solana anchor duplicate mutable accounts, solana · anchor & programs, why does anchor reject an instruction that passes the same account twice",
    "lede": "Two constraints on one address with different roles let a caller violate an invariant such as source equals destination in a transfer.",
    "short": [
      {
        "b": "In short.",
        "t": "Anchor's generated account validation checks that two mutable accounts of the same type are not the same address unless the struct explicitly allows it, which catches a confused-deputy bug where a caller passes one account for both roles."
      },
      {
        "b": "Usual trigger.",
        "t": "A caller passed the same account for the from and to roles to exploit a missing check."
      },
      {
        "b": "How to resolve it.",
        "t": "Pass distinct accounts for the two roles in the instruction."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Two constraints on one address with different roles let a caller violate an invariant such as source equals destination in a transfer."
        ],
        "code": {
          "lines": [
            "// generated check (simplified)",
            "if from.key() == to.key() { return Err(ErrorCode::ConstraintDuplicateMutableAccount.into()); }",
            "// intentional? add constraint:",
            "#[account(mut)] pub a: Account<'info, A>,",
            "#[account(mut, constraint = a.key() != b.key() || true)] pub b: Account<'info, A>"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A caller passed the same account for the from and to roles to exploit a missing check.",
          "A test reused the same account for two roles and the program rejected it.",
          "The struct declares two mutable accounts of one type and the code really needed the same address."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass distinct accounts for the two roles in the instruction.",
          "If the same account is intentional, add an explicit constraint allowing it with a reason.",
          "Keep invariants in the program, not only in the client, to prevent this class of bug."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor reject an instruction that passes the same account twice?",
        "a": "Anchor's generated account validation checks that two mutable accounts of the same type are not the same address unless the struct explicitly allows it, which catches a confused-deputy bug where a caller passes one account for both roles. The fix is either to pass distinct accounts or to declare the constraint allowing duplicates when it is intentional."
      },
      {
        "q": "Is this a runtime or compile-time check?",
        "a": "It is a runtime check generated by Anchor from the Accounts struct and its constraints."
      },
      {
        "q": "Does it apply to read-only accounts?",
        "a": "The duplicate check applies to mutable accounts of the same type."
      },
      {
        "q": "Can I disable it?",
        "a": "There is no global switch; the struct's constraints decide whether the pair is allowed."
      }
    ],
    "links": [
      {
        "h": "/errors/custom-program-error-0x1770.html",
        "t": "Custom program error 0x1770",
        "d": "Error 6000 is the first custom error an Anchor program returns."
      },
      {
        "h": "/qa/crypto-soldev-createaccountwithseed-address.html",
        "t": "How does createAccountWithSeed derive the new address?",
        "d": "The new address is derived deterministically from three inputs: the base account's public key, a seed string you choose and the owner…"
      },
      {
        "h": "/qa/crypto-soldev-mincontextslot-stale-reads.html",
        "t": "What does minContextSlot do in a Solana RPC request?",
        "d": "minContextSlot tells the RPC not to serve a read until its bank is at least at that slot, or wait for it. It prevents reading stale state…"
      }
    ]
  },
  {
    "slug": "solana-anchor-test-provider-env-url",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How do I point anchor test at a specific cluster or RPC endpoint?",
    "shortQ": "anchor test starts a local validator by default and runs the TypeScript tests with a provider that reads ANCHOR_PROVIDER_URL and ANCHOR_WALLET from the environment. To target a different endpoint, run with --provider.cluster or export ANCHOR_PROVIDER_URL, and skip the local validator with --skip-local-validator when you point at devnet or a fork.",
    "title": "Anchor Test: Provider URL and Cluster Options | AutoCat",
    "desc": "anchor test starts a local validator by default and runs the TypeScript tests with a provider that reads ANCHOR_PROVIDER_URL and ANCHOR_WALLET from the environment.",
    "keywords": "solana anchor test provider env, solana · anchor & programs, how do i point anchor test at a specific cluster or rpc endpoint",
    "lede": "The test runner decides whether to start a validator, and the client provider chooses its endpoint from the flag or environment variable.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "anchor test starts a local validator by default and runs the TypeScript tests with a provider that reads ANCHOR_PROVIDER_URL and ANCHOR_WALLET from the environment."
      },
      {
        "b": "Common trigger.",
        "t": "The test tried to connect to localhost while the validator was not running."
      },
      {
        "b": "What fixes it.",
        "t": "Pass --provider.cluster with the cluster name or --skip-local-validator for a remote endpoint."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The test runner decides whether to start a validator, and the client provider chooses its endpoint from the flag or environment variable."
        ],
        "code": {
          "lines": [
            "anchor test",
            "anchor test --provider.cluster devnet",
            "anchor test --skip-local-validator --provider.cluster <devnet RPC URL>",
            "export ANCHOR_PROVIDER_URL=<url> ANCHOR_WALLET=~/.config/solana/id.json"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The test tried to connect to localhost while the validator was not running.",
          "The wallet path was not set in the environment and the provider failed to sign.",
          "The local validator was started even though the command pointed at devnet."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass --provider.cluster with the cluster name or --skip-local-validator for a remote endpoint.",
          "Set ANCHOR_PROVIDER_URL and ANCHOR_WALLET in the test environment.",
          "Use anchor.toml provider settings for defaults and flags for overrides."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I point anchor test at a specific cluster or RPC endpoint?",
        "a": "anchor test starts a local validator by default and runs the TypeScript tests with a provider that reads ANCHOR_PROVIDER_URL and ANCHOR_WALLET from the environment. To target a different endpoint, run with --provider.cluster or export ANCHOR_PROVIDER_URL, and skip the local validator with --skip-local-validator when you point at devnet or a fork."
      },
      {
        "q": "What is the default cluster?",
        "a": "By default anchor test starts a local validator on localhost and points the provider at it."
      },
      {
        "q": "Which wallet does it use?",
        "a": "The keypair named by ANCHOR_WALLET, or the default Solana CLI keypair path."
      },
      {
        "q": "Can I fork mainnet with anchor test?",
        "a": "Yes, by configuring a cloned validator snapshot or using a local fork tool with the same provider URL."
      }
    ],
    "links": [
      {
        "h": "/errors/compute-budget-exceeded.html",
        "t": "Compute budget exceeded",
        "d": "The transaction ran past the compute unit limit it set."
      },
      {
        "h": "/qa/crypto-soldev-borsh-io-error-deserialization.html",
        "t": "What does BorshIoError mean in a Solana program?",
        "d": "BorshIoError means the program tried to deserialize account or instruction bytes with Borsh and the data did not match the expected…"
      },
      {
        "h": "/qa/solana-anchor-error-100-instructionmissing.html",
        "t": "Why does an Anchor program return error 100 InstructionMissing?",
        "d": "Anchor error 100 (InstructionMissing) means the entry point received fewer than 8 bytes of instruction data, so it could not read the…"
      }
    ]
  },
  {
    "slug": "solana-anchor-solana-bankrun-speed-tests",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "What is solana-bankrun and how does it speed up Anchor tests?",
    "shortQ": "solana-bankrun runs the Solana runtime in process in Node or Bun without a validator process or websocket, so Anchor tests execute slots synchronously and much faster than against a local validator. It plugs into Anchor via the bankrun provider and supports loading accounts from mainnet so a test can use real program state.",
    "title": "solana-bankrun: Fast Anchor Tests | AutoCat",
    "desc": "solana-bankrun runs the Solana runtime in process in Node or Bun without a validator process or websocket, so Anchor tests execute slots synchronously and much faster than against a local validator.",
    "keywords": "solana anchor solana bankrun speed, solana · anchor & programs, what is solana-bankrun and how does it speed up anchor tests",
    "lede": "Bankrun embeds the bank instead of running a validator server, removing the process startup and RPC round trips from every test.",
    "short": [
      {
        "b": "The short answer.",
        "t": "solana-bankrun runs the Solana runtime in process in Node or Bun without a validator process or websocket, so Anchor tests execute slots synchronously and much faster than against a local validator."
      },
      {
        "b": "Most common cause.",
        "t": "The test used a validator feature not implemented in bankrun and an instruction failed."
      },
      {
        "b": "The fix.",
        "t": "Use BankrunProvider for Anchor clients so the provider talks to the in-process bank."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Bankrun embeds the bank instead of running a validator server, removing the process startup and RPC round trips from every test."
        ],
        "code": {
          "lines": [
            "const ctx = await start(program, [], [systemProgram]);",
            "await ctx.banksClient.processTransaction(tx);",
            "// anchor: provider = new BankrunProvider(ctx)",
            "// preload accounts: startup accounts array"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The test used a validator feature not implemented in bankrun and an instruction failed.",
          "The program account was not loaded into the bank and the transaction complained about a missing program.",
          "The bankrun client API was mixed with a standard AnchorProvider and signing failed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use BankrunProvider for Anchor clients so the provider talks to the in-process bank.",
          "Preload the program and any mainnet accounts in the startup config.",
          "Keep an integration test against a real validator for features bankrun does not model."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is solana-bankrun and how does it speed up Anchor tests?",
        "a": "solana-bankrun runs the Solana runtime in process in Node or Bun without a validator process or websocket, so Anchor tests execute slots synchronously and much faster than against a local validator. It plugs into Anchor via the bankrun provider and supports loading accounts from mainnet so a test can use real program state."
      },
      {
        "q": "Is bankrun faster than anchor test?",
        "a": "Yes, it avoids starting a validator and waiting for slots, so tests run much faster."
      },
      {
        "q": "Can it load mainnet accounts?",
        "a": "Yes, you can pass account data or a fetch config to the startup call and bankrun loads those accounts into the bank."
      },
      {
        "q": "Does it support every sysvar?",
        "a": "It supports most common sysvars but may differ on edge features from full validators."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-account-discriminator-mismatch-3002.html",
        "t": "Anchor error 3002 discriminator mismatch",
        "d": "The account's first 8 bytes do not match the expected account type."
      },
      {
        "h": "/qa/crypto-soldev-solana-node-docker-version-sync.html",
        "t": "Which Agave validator version matches the mainnet feature set?",
        "d": "Run the latest Agave release that the cluster recommends, normally the current stable release installed via agave-install or the documented…"
      },
      {
        "h": "/qa/crypto-soldev-sysvar-clock-slot-timestamp.html",
        "t": "How do I read the slot and timestamp inside a Solana program?",
        "d": "Read the Clock sysvar: Clock::get()? in Rust returns slot, epoch, unix_timestamp, epoch_start_timestamp and leader_schedule_epoch. The…"
      }
    ]
  },
  {
    "slug": "solana-anchor-litesvm-vs-bankrun",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "What is the difference between LiteSVM and solana-bankrun for Solana tests?",
    "shortQ": "LiteSVM is a lightweight Solana virtual machine implemented in Rust and wrapped for JS, designed for fast deterministic tests with program loading and account cloning, while solana-bankrun embeds the Solana runtime directly in Node. Both remove the validator process; LiteSVM is also usable from Rust tests directly and has its own coverage of sysvars and builtins that you should check for the instructions you test.",
    "title": "LiteSVM vs solana-bankrun: Which to Use | AutoCat",
    "desc": "LiteSVM is a lightweight Solana virtual machine implemented in Rust and wrapped for JS, designed for fast deterministic tests with program loading and account cloning, while solana-bankrun embeds the…",
    "keywords": "solana anchor litesvm vs bankrun, solana · anchor & programs, what is the difference between litesvm and solana-bankrun for solana tests",
    "lede": "Both run programs in process; the differences are which runtime they embed and which language bindings they expose.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "LiteSVM is a lightweight Solana virtual machine implemented in Rust and wrapped for JS, designed for fast deterministic tests with program loading and account cloning, while solana-bankrun embeds the Solana runtime directly in Node."
      },
      {
        "b": "Why it happens.",
        "t": "A test relied on a sysvar or builtin that one runtime emulates differently."
      },
      {
        "b": "What to do.",
        "t": "Pick one runtime per test suite and load every program and sysvar the instructions touch."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Both run programs in process; the differences are which runtime they embed and which language bindings they expose."
        ],
        "table": {
          "head": [
            "Item",
            "LiteSVM",
            "solana-bankrun"
          ],
          "rows": [
            [
              "Runtime",
              "Rust VM implementation",
              "Embedded Solana bank"
            ],
            [
              "JS binding",
              "Yes",
              "Native"
            ],
            [
              "Rust tests",
              "Yes",
              "Not the primary focus"
            ],
            [
              "Cloning",
              "Accounts and programs",
              "Accounts and programs"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A test relied on a sysvar or builtin that one runtime emulates differently.",
          "The project used Rust for the program and JS for tests and tried to mix runtimes in one test.",
          "An account cloned from mainnet had an owner program not loaded in the VM."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pick one runtime per test suite and load every program and sysvar the instructions touch.",
          "Run the same key tests against a real validator to catch emulation gaps.",
          "Use the same runtime helper library for both Rust and JS tests where possible."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between LiteSVM and solana-bankrun for Solana tests?",
        "a": "LiteSVM is a lightweight Solana virtual machine implemented in Rust and wrapped for JS, designed for fast deterministic tests with program loading and account cloning, while solana-bankrun embeds the Solana runtime directly in Node. Both remove the validator process; LiteSVM is also usable from Rust tests directly and has its own coverage of sysvars and builtins that you should check for the instructions you test."
      },
      {
        "q": "Which one is faster?",
        "a": "Both are fast; measure with your own suite since the difference depends on the features you use."
      },
      {
        "q": "Does LiteSVM support mainnet cloning?",
        "a": "It supports loading accounts and programs from RPC so tests can use real state."
      },
      {
        "q": "Can I run both in one project?",
        "a": "You can, but keep tests independent so emulation differences do not leak between them."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-constraint-seeds-2006.html",
        "t": "Anchor error 2006 constraint seeds",
        "d": "The PDA passed does not match the seeds declared in the struct."
      },
      {
        "h": "/qa/crypto-soldev-different-commitment-per-method.html",
        "t": "Why do Solana RPC methods accept different commitment levels?",
        "d": "Commitment tells a node which confirmation level to read state at: processed, confirmed or finalized. Each RPC method decides whether that…"
      },
      {
        "h": "/qa/crypto-soldev-gettokenaccountbalance-vs-account.html",
        "t": "Why is getTokenAccountBalance simpler than parsing account data?",
        "d": "getTokenAccountBalance takes a token account address and returns the balance already decoded as amount, decimals, uiAmount and…"
      }
    ]
  },
  {
    "slug": "solana-anchor-pda-account-init-create",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How do I initialize an account at a PDA in Anchor?",
    "shortQ": "To create an account at a PDA, Anchor's init constraint needs the seeds and bump in the attribute, and the fee payer has to be a signer that funds the rent. Anchor generates the system program create instruction for the PDA and the space and owner program are taken from the account type you annotate.",
    "title": "Anchor PDA Account Init: seeds, bump, payer | AutoCat",
    "desc": "To create an account at a PDA, Anchor's init constraint needs the seeds and bump in the attribute, and the fee payer has to be a signer that funds the rent.",
    "keywords": "solana anchor pda account init, solana · anchor & programs, how do i initialize an account at a pda in anchor",
    "lede": "A PDA has no private key, so it can only be created by a program CPI that signs with the seeds, which is what Anchor's init constraint generates.",
    "short": [
      {
        "b": "In short.",
        "t": "To create an account at a PDA, Anchor's init constraint needs the seeds and bump in the attribute, and the fee payer has to be a signer that funds the rent."
      },
      {
        "b": "Usual trigger.",
        "t": "The payer was not marked mut or signer and the create instruction failed."
      },
      {
        "b": "How to resolve it.",
        "t": "Use the init constraint with the same seeds and let Anchor derive the canonical bump."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "A PDA has no private key, so it can only be created by a program CPI that signs with the seeds, which is what Anchor's init constraint generates."
        ],
        "code": {
          "lines": [
            "#[derive(Accounts)]",
            "#[instruction(seed: u64)]",
            "pub struct InitPool<'info> {",
            "  #[account(init, payer = payer, space = 8 + Pool::LEN, seeds = [b\"pool\", seed.to_le_bytes().as_ref()], bump)]",
            "  pub pool: Account<'info, Pool>,",
            "  #[account(mut)] pub payer: Signer<'info>,",
            "  pub system_program: Program<'info, System>,",
            "}"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The payer was not marked mut or signer and the create instruction failed.",
          "The seeds in the constraint did not match the seeds the client used to derive the address.",
          "The space calculation forgot the 8-byte discriminator and the account was too small."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the init constraint with the same seeds and let Anchor derive the canonical bump.",
          "Mark the payer mutable and a signer and include the system program account.",
          "Include the 8-byte discriminator in the space or use the account's INIT_SPACE constant."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I initialize an account at a PDA in Anchor?",
        "a": "To create an account at a PDA, Anchor's init constraint needs the seeds and bump in the attribute, and the fee payer has to be a signer that funds the rent. Anchor generates the system program create instruction for the PDA and the space and owner program are taken from the account type you annotate."
      },
      {
        "q": "Where does the bump come from?",
        "a": "Anchor derives the canonical bump for the seeds when the constraint does not specify one."
      },
      {
        "q": "Can the PDA pay for its own creation?",
        "a": "No, a PDA has no lamports before it exists, so a signer payer funds the account."
      },
      {
        "q": "Do I need the system program account?",
        "a": "Yes, creating a PDA account is a CPI to the System Program, so the system program account must be in the struct."
      }
    ],
    "links": [
      {
        "h": "/errors/compute-budget-exceeded.html",
        "t": "Compute budget exceeded",
        "d": "The transaction ran past the compute unit limit it set."
      },
      {
        "h": "/qa/crypto-soldev-getinflationrate-initial-annual.html",
        "t": "How do I read Solana's current inflation rate from RPC?",
        "d": "Call getInflationRate to get the cluster's annual inflation rate for an epoch, split into total, validator and foundation shares. The…"
      },
      {
        "h": "/qa/crypto-soldev-max-writable-accounts-lock.html",
        "t": "What causes 'Too many account locks' (TooManyAccountLocks) on Solana?",
        "d": "A transaction failed with TooManyAccountLocks because its message references more accounts than the cluster's lock limit. Since the…"
      }
    ]
  },
  {
    "slug": "solana-anchor-has-one-multiple-accounts",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How does Anchor's has_one constraint work with several accounts?",
    "shortQ": "The has_one constraint compares a field on the annotated account with the key of another account named after the field, such as has_one = authority on a Pool requires the account struct to have an authority account with the same key. Multiple has_one constraints can be listed for several fields, and each field name must match an account field in the same Accounts struct.",
    "title": "Anchor has_one Across Multiple Accounts | AutoCat",
    "desc": "The has_one constraint compares a field on the annotated account with the key of another account named after the field, such as has_one = authority on a Pool requires the account struct to have an…",
    "keywords": "solana anchor has one multiple, solana · anchor & programs, how does anchor's has_one constraint work with several accounts",
    "lede": "has_one is shorthand for an equality check between an account field and a key of another account in the same context.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The has_one constraint compares a field on the annotated account with the key of another account named after the field, such as has_one = authority on a Pool requires the account struct to have an authority account with the same key."
      },
      {
        "b": "Common trigger.",
        "t": "The struct's account field was named differently from the has_one field, so Anchor could not find it."
      },
      {
        "b": "What fixes it.",
        "t": "Name the account field exactly as the has_one field on the account struct."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "has_one is shorthand for an equality check between an account field and a key of another account in the same context."
        ],
        "code": {
          "lines": [
            "#[account(has_one = authority, has_one = mint)]",
            "pub pool: Account<'info, Pool>,",
            "pub authority: Signer<'info>,",
            "pub mint: Account<'info, Mint>,",
            "// checks pool.authority == authority.key() && pool.mint == mint.key()"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The struct's account field was named differently from the has_one field, so Anchor could not find it.",
          "The authority account was not a signer in the transaction and the check failed.",
          "A second has_one referenced a field that does not exist on the account type."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Name the account field exactly as the has_one field on the account struct.",
          "Make sure the referenced account is present and, if it should sign, typed as Signer.",
          "Keep the constraint list on one line with commas or repeated attributes consistently."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Anchor's has_one constraint work with several accounts?",
        "a": "The has_one constraint compares a field on the annotated account with the key of another account named after the field, such as has_one = authority on a Pool requires the account struct to have an authority account with the same key. Multiple has_one constraints can be listed for several fields, and each field name must match an account field in the same Accounts struct."
      },
      {
        "q": "Does has_one require a signature?",
        "a": "It only compares keys; signature checking comes from the referenced account's type such as Signer."
      },
      {
        "q": "Can it compare to a nested account?",
        "a": "The constraint compares the key in the field with a top-level account field in the struct."
      },
      {
        "q": "What error does a failure return?",
        "a": "It fails with Anchor's ConstraintHasOne error, which is one of the generated constraint error codes."
      }
    ],
    "links": [
      {
        "h": "/errors/instruction-error-account-not-executable.html",
        "t": "Account not executable",
        "d": "The program id points at an account that holds no program."
      },
      {
        "h": "/qa/crypto-soldev-gettransactioncount-block-count.html",
        "t": "What does getTransactionCount count on Solana?",
        "d": "getTransactionCount returns the cumulative number of transactions the ledger has processed up to the node's current point. It is a running…"
      },
      {
        "h": "/qa/solana-anchor-error-3006-accountnotmutable.html",
        "t": "Why does Anchor return error 3006 AccountNotMutable?",
        "d": "Anchor error 3006 (AccountNotMutable) means the program tried to change an account that the transaction marked read-only. It differs from…"
      }
    ]
  },
  {
    "slug": "solana-anchor-cpi-signed-sol-transfer",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How do I send SOL from a PDA with Anchor's invoke_signed?",
    "shortQ": "A PDA can send SOL only if the program signs for it, so the program builds a System Program transfer instruction from the PDA as source and calls invoke_signed with the PDA's seeds and bump. The transaction does not include the PDA as a signer; the runtime accepts the signature because the program id and seeds reproduce the PDA.",
    "title": "Anchor: Send SOL from a PDA with invoke_signed | AutoCat",
    "desc": "A PDA can send SOL only if the program signs for it, so the program builds a System Program transfer instruction from the PDA as source and calls invoke_signed with the PDA's seeds and bump.",
    "keywords": "solana anchor cpi signed sol, solana · anchor & programs, how do i send sol from a pda with anchor's invoke_signed",
    "lede": "A PDA has no key, so its signature is simulated by invoke_signed using the same seeds and bump that derived it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A PDA can send SOL only if the program signs for it, so the program builds a System Program transfer instruction from the PDA as source and calls invoke_signed with the PDA's seeds and bump."
      },
      {
        "b": "Most common cause.",
        "t": "The transfer was sent with invoke instead of invoke_signed, so the PDA signature check failed."
      },
      {
        "b": "The fix.",
        "t": "Call invoke_signed with the exact seeds and canonical bump used to derive the PDA."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "A PDA has no key, so its signature is simulated by invoke_signed using the same seeds and bump that derived it."
        ],
        "code": {
          "lines": [
            "let seeds = &[b\"vault\".as_ref(), &[ctx.bumps.vault]];",
            "let cpi = CpiContext::new_with_signer(",
            "  ctx.accounts.system_program.to_account_info(),",
            "  SystemTransfer { from: ctx.accounts.vault.to_account_info(), to: ctx.accounts.to.to_account_info() },",
            "  &[seeds]);",
            "system_program::transfer(cpi, amount)?;"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transfer was sent with invoke instead of invoke_signed, so the PDA signature check failed.",
          "The seeds used in invoke_signed did not match the seeds that derived the PDA.",
          "The vault account was typed as a Signer in the struct, which a PDA can never satisfy."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Call invoke_signed with the exact seeds and canonical bump used to derive the PDA.",
          "Type the PDA account as SystemAccount or UncheckedAccount, not Signer.",
          "Verify the PDA with find_program_address in your tests before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I send SOL from a PDA with Anchor's invoke_signed?",
        "a": "A PDA can send SOL only if the program signs for it, so the program builds a System Program transfer instruction from the PDA as source and calls invoke_signed with the PDA's seeds and bump. The transaction does not include the PDA as a signer; the runtime accepts the signature because the program id and seeds reproduce the PDA."
      },
      {
        "q": "Can a PDA pay transaction fees?",
        "a": "No, only the fee payer signs and a PDA cannot be a fee payer."
      },
      {
        "q": "What does the bump do in the seeds?",
        "a": "It selects the off-curve address that the runtime accepts as a valid program-signed PDA."
      },
      {
        "q": "Does the System Program accept a signed PDA transfer?",
        "a": "Yes, the System Program accepts the PDA as a signer when invoke_signed supplies the correct seeds and bump."
      }
    ],
    "links": [
      {
        "h": "/errors/custom-program-error-0x1770.html",
        "t": "Custom program error 0x1770",
        "d": "Error 6000 is the first custom error an Anchor program returns."
      },
      {
        "h": "/qa/crypto-soldev-websocket-ping-keepalive-idle.html",
        "t": "Why does my Solana WebSocket connection drop when idle?",
        "d": "Solana RPC WebSocket connections are terminated when they sit idle, often by the RPC server or a load balancer in front of it. Send a…"
      },
      {
        "h": "/qa/solana-anchor-error-3009-invalidprogramexecutable.html",
        "t": "Why does Anchor return error 3009 InvalidProgramExecutable?",
        "d": "Anchor error 3009 (InvalidProgramExecutable) means an account declared as a Program type is not executable. The account key exists on this…"
      }
    ]
  },
  {
    "slug": "solana-anchor-client-bn-u64-conversion",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "Why do Anchor TypeScript clients use BN for u64 values and how do I convert them?",
    "shortQ": "Anchor's TypeScript client encodes and decodes 64-bit integers as BN objects because JavaScript numbers lose precision above 2^53, so a u64 argument arrives as a BN and a returned u64 is a BN too. Convert with new BN(amount) or BN from a string when building arguments, and use toString or toNumber for display, not for large values.",
    "title": "Anchor TS Client: BN for u64 Conversion | AutoCat",
    "desc": "Anchor's TypeScript client encodes and decodes 64-bit integers as BN objects because JavaScript numbers lose precision above 2^53, so a u64 argument arrives as a BN and a returned u64 is a BN too.",
    "keywords": "solana anchor client bn u64, solana · anchor & programs, why do anchor typescript clients use bn for u64 values and how do i convert them",
    "lede": "The BN type keeps arbitrary precision integers in JS, matching Rust's u64 and i64 layout that a native number cannot hold.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Anchor's TypeScript client encodes and decodes 64-bit integers as BN objects because JavaScript numbers lose precision above 2^53, so a u64 argument arrives as a BN and a returned u64 is a BN too."
      },
      {
        "b": "Why it happens.",
        "t": "A JavaScript number was passed for a u64 and lost precision above 2^53."
      },
      {
        "b": "What to do.",
        "t": "Add @coral-xyz/anchor and bn.js as dependencies and create BN from a string for large values."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The BN type keeps arbitrary precision integers in JS, matching Rust's u64 and i64 layout that a native number cannot hold."
        ],
        "code": {
          "lines": [
            "const amount = new BN(\"1000000000\"); // 1 SOL in lamports",
            "await program.methods.deposit(amount).rpc();",
            "const state = await program.account.pool.fetch(pda);",
            "console.log(state.total.toString());   // do not use toNumber on large values"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A JavaScript number was passed for a u64 and lost precision above 2^53.",
          "The returned BN was compared with a number using equality and the comparison failed.",
          "The client used toNumber on a value larger than the safe integer range."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add @coral-xyz/anchor and bn.js as dependencies and create BN from a string for large values.",
          "Use BN arithmetic (add, sub, mul, div) for token amounts and lamports.",
          "Format BN values with toString for display and avoid toNumber except for small values."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do Anchor TypeScript clients use BN for u64 values and how do I convert them?",
        "a": "Anchor's TypeScript client encodes and decodes 64-bit integers as BN objects because JavaScript numbers lose precision above 2^53, so a u64 argument arrives as a BN and a returned u64 is a BN too. Convert with new BN(amount) or BN from a string when building arguments, and use toString or toNumber for display, not for large values."
      },
      {
        "q": "Is BN the same as bigint?",
        "a": "They are different types; Anchor's client uses BN from bn.js, so convert bigint with new BN(value.toString())."
      },
      {
        "q": "What about u8 and u16?",
        "a": "Small integers decode as plain JavaScript numbers, while 64-bit and larger values use BN."
      },
      {
        "q": "Can I show a SOL amount from BN?",
        "a": "Convert with toString, divide by 1e9 using BN or format manually, then display."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-constraint-seeds-2006.html",
        "t": "Anchor error 2006 constraint seeds",
        "d": "The PDA passed does not match the seeds declared in the struct."
      },
      {
        "h": "/qa/solana-anchor-error-3009-invalidprogramexecutable.html",
        "t": "Why does Anchor return error 3009 InvalidProgramExecutable?",
        "d": "Anchor error 3009 (InvalidProgramExecutable) means an account declared as a Program type is not executable. The account key exists on this…"
      },
      {
        "h": "/qa/solana-anchor-sysvar-clock-account.html",
        "t": "How do I read the Clock sysvar in an Anchor program?",
        "d": "Declare pub clock: Sysvar<'info, Clock> in the Accounts struct, or inside the handler call Clock::get()?, to read the slot, unix_timestamp,…"
      }
    ]
  },
  {
    "slug": "solana-anchor-bump-store-or-canonical",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "Should I store the PDA bump on chain or always use the canonical bump?",
    "shortQ": "The canonical bump from find_program_address is always the highest valid bump for those seeds, and Anchor's seeds and bump constraints derive it on the fly, so you do not need to store it for most accounts. You only need to store a bump when you used a non-canonical bump or when you want to save the derivation work, and a stored bump must be validated against the seeds.",
    "title": "Anchor PDA Bump: Stored vs Canonical | AutoCat",
    "desc": "The canonical bump from find_program_address is always the highest valid bump for those seeds, and Anchor's seeds and bump constraints derive it on the fly, so you do not need to store it for most…",
    "keywords": "solana anchor bump store or, solana · anchor & programs, should i store the pda bump on chain or always use the canonical bump",
    "lede": "Canonical bumps make derivation deterministic, while a stored bump is an optimization or a legacy choice that must be checked.",
    "short": [
      {
        "b": "In short.",
        "t": "The canonical bump from find_program_address is always the highest valid bump for those seeds, and Anchor's seeds and bump constraints derive it on the fly, so you do not need to store it for most accounts."
      },
      {
        "b": "Usual trigger.",
        "t": "A stored bump was accepted without checking it still matched the seeds and a fake PDA passed."
      },
      {
        "b": "How to resolve it.",
        "t": "Use find_program_address for the canonical bump and let Anchor's bump constraint derive it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Canonical bumps make derivation deterministic, while a stored bump is an optimization or a legacy choice that must be checked."
        ],
        "code": {
          "lines": [
            "// canonical on the fly",
            "let (pda, bump) = Pubkey::find_program_address(&[b\"pool\", seed], program_id);",
            "// stored bump field",
            "#[account] pub struct Pool { pub bump: u8 }",
            "// validate: constraint = pool.key() == Pubkey::create_program_address(&[seeds, &[pool.bump]], program_id)?"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A stored bump was accepted without checking it still matched the seeds and a fake PDA passed.",
          "A non-canonical bump was stored and a later canonical derivation produced another address.",
          "The client derived a bump with create_program_address on its own and got a non-canonical address."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use find_program_address for the canonical bump and let Anchor's bump constraint derive it.",
          "If you store a bump, re-derive with create_program_address and compare with the account key.",
          "Never accept a client-supplied bump without checking it against the seeds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I store the PDA bump on chain or always use the canonical bump?",
        "a": "The canonical bump from find_program_address is always the highest valid bump for those seeds, and Anchor's seeds and bump constraints derive it on the fly, so you do not need to store it for most accounts. You only need to store a bump when you used a non-canonical bump or when you want to save the derivation work, and a stored bump must be validated against the seeds."
      },
      {
        "q": "Is the canonical bump always the same?",
        "a": "Yes, find_program_address returns the highest bump that produces a valid off-curve address."
      },
      {
        "q": "Does storing the bump save compute?",
        "a": "A little, since it skips the search, but the runtime cost is small."
      },
      {
        "q": "What error shows a bad bump?",
        "a": "ConstraintSeeds or an invalid seeds error when the derived address does not match."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-account-discriminator-mismatch-3002.html",
        "t": "Anchor error 3002 discriminator mismatch",
        "d": "The account's first 8 bytes do not match the expected account type."
      },
      {
        "h": "/qa/crypto-soldev-rpc-provider-das-websocket-compare.html",
        "t": "Which Solana RPC providers support DAS and WebSockets?",
        "d": "Most paid Solana RPC providers offer WebSockets and standard JSON-RPC, but the Digital Asset Standard (DAS) API for NFTs and compressed…"
      },
      {
        "h": "/qa/solana-anchor-error-2000-constraintmut.html",
        "t": "Why does Anchor return error 2000 ConstraintMut on an account?",
        "d": "Anchor error 2000 (ConstraintMut) fires when an account marked mut in the Accounts struct was not passed as writable in the transaction, so…"
      }
    ]
  },
  {
    "slug": "solana-anchor-token-interface-crate",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "What is the SPL Token Interface crate used for?",
    "shortQ": "The spl-token-interface crate provides types and account structures shared by SPL Token and Token-2022, so a program can read a mint or token account and build transfers without hardcoding one token program id. Anchor's anchor-spl token_interface module wraps these types for account validation and CPI helpers.",
    "title": "SPL Token Interface Crate: Both Token Programs | AutoCat",
    "desc": "The spl-token-interface crate provides types and account structures shared by SPL Token and Token-2022, so a program can read a mint or token account and build transfers without hardcoding one token…",
    "keywords": "solana anchor token interface crate, solana · anchor & programs, what is the spl token interface crate used for",
    "lede": "The interface crate is the common surface between the two token programs, which is what lets one program handle both.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The spl-token-interface crate provides types and account structures shared by SPL Token and Token-2022, so a program can read a mint or token account and build transfers without hardcoding one token program id."
      },
      {
        "b": "Common trigger.",
        "t": "The program imported spl-token only and could not read Token-2022 accounts."
      },
      {
        "b": "What fixes it.",
        "t": "Use spl-token-interface or anchor_spl::token_interface for code that must support both programs."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The interface crate is the common surface between the two token programs, which is what lets one program handle both."
        ],
        "code": {
          "lines": [
            "use spl_token_interface::{state::Mint, state::Account};",
            "pub fn read_mint(mint: &AccountInfo) -> Result<Mint> {",
            "  Mint::unpack(&mint.data.borrow())",
            "}"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The program imported spl-token only and could not read Token-2022 accounts.",
          "The interface types were used with the classic program id and the CPI rejected Token-2022 accounts.",
          "The extension fields of a Token-2022 account were read with the classic layout and offsets were off."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use spl-token-interface or anchor_spl::token_interface for code that must support both programs.",
          "Pass the token program account from the transaction and check it against the allowed program ids.",
          "Decode Token-2022 extensions separately when you need their fields."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the SPL Token Interface crate used for?",
        "a": "The spl-token-interface crate provides types and account structures shared by SPL Token and Token-2022, so a program can read a mint or token account and build transfers without hardcoding one token program id. Anchor's anchor-spl token_interface module wraps these types for account validation and CPI helpers."
      },
      {
        "q": "Does the interface crate include extensions?",
        "a": "It shares the base account layout; specific Token-2022 extensions are read from the TLV data separately."
      },
      {
        "q": "Which program id do its instructions use?",
        "a": "Calls go to the token program account you pass, which can be either the classic or Token-2022 id."
      },
      {
        "q": "Is it the same as anchor-spl?",
        "a": "anchor-spl re-exports and wraps these types for Anchor account validation and CPI."
      }
    ],
    "links": [
      {
        "h": "/errors/custom-program-error-0x1770.html",
        "t": "Custom program error 0x1770",
        "d": "Error 6000 is the first custom error an Anchor program returns."
      },
      {
        "h": "/qa/solana-anchor-error-2010-constraintassociatedinit.html",
        "t": "Why does Anchor return error 2010 ConstraintAssociatedInit?",
        "d": "Anchor error 2010 (ConstraintAssociatedInit) is the init form of the associated token account constraint: Anchor tried to create the ATA…"
      },
      {
        "h": "/qa/solana-anchor-optional-account-option-pass-none.html",
        "t": "How do I pass an optional account as None in Anchor?",
        "d": "An Option<Account<'info, T>> field is skipped when the client passes the program's own program id as that account's pubkey, or omits it…"
      }
    ]
  },
  {
    "slug": "solana-anchor-spl-token-2022-anchor-cpi",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How do I call Token-2022 instructions from an Anchor program?",
    "shortQ": "To call Token-2022 from Anchor, import the token_2022 module from anchor-spl and pass the Token-2022 program id as the token program account in the instruction and in the CPI context. The classic token module builds CPIs against the classic program id, so using it on a Token-2022 mint fails with a program id mismatch or invalid account owner.",
    "title": "Anchor CPI to Token-2022 Instructions | AutoCat",
    "desc": "To call Token-2022 from Anchor, import the token_2022 module from anchor-spl and pass the Token-2022 program id as the token program account in the instruction and in the CPI context.",
    "keywords": "solana anchor spl token 2022, solana · anchor & programs, how do i call token-2022 instructions from an anchor program",
    "lede": "The CPI context carries the target program account, and Token-2022 uses a different program id than the classic token program.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To call Token-2022 from Anchor, import the token_2022 module from anchor-spl and pass the Token-2022 program id as the token program account in the instruction and in the CPI context."
      },
      {
        "b": "Most common cause.",
        "t": "The struct used anchor_spl::token types and the Token-2022 mint account failed validation."
      },
      {
        "b": "The fix.",
        "t": "Import the token_2022 module and type the program account as Program<Token2022>."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The CPI context carries the target program account, and Token-2022 uses a different program id than the classic token program."
        ],
        "code": {
          "lines": [
            "use anchor_spl::token_2022::{transfer_checked, TransferChecked, Token2022};",
            "let cpi = CpiContext::new(ctx.accounts.token_program.to_account_info(),",
            "  TransferChecked { from, mint, to, authority });",
            "transfer_checked(cpi, amount, decimals)?;"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The struct used anchor_spl::token types and the Token-2022 mint account failed validation.",
          "The token program account passed in the transaction was the classic program id.",
          "The mint account was passed as a token account in the transfer accounts."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Import the token_2022 module and type the program account as Program<Token2022>.",
          "Pass the Token-2022 program id account in the transaction.",
          "Use the token_interface types if one instruction must accept both token programs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I call Token-2022 instructions from an Anchor program?",
        "a": "To call Token-2022 from Anchor, import the token_2022 module from anchor-spl and pass the Token-2022 program id as the token program account in the instruction and in the CPI context. The classic token module builds CPIs against the classic program id, so using it on a Token-2022 mint fails with a program id mismatch or invalid account owner."
      },
      {
        "q": "Are the account orders the same as SPL Token?",
        "a": "Yes, most instructions mirror the classic layouts, with some extensions adding extra accounts."
      },
      {
        "q": "What about transfer hooks?",
        "a": "A mint with a transfer hook needs the extra accounts in the CPI list, so check the extensions."
      },
      {
        "q": "Can I test with the classic program first?",
        "a": "Yes, but switch types and program ids before testing a Token-2022 mint."
      }
    ],
    "links": [
      {
        "h": "/errors/instruction-error-account-not-executable.html",
        "t": "Account not executable",
        "d": "The program id points at an account that holds no program."
      },
      {
        "h": "/qa/crypto-soldev-account-data-slice-large-account.html",
        "t": "How do I fetch only part of a large Solana account's data?",
        "d": "Pass a dataSlice config with offset and length to getAccountInfo, for example dataSlice: { offset: 0, length: 64 }. The RPC returns just…"
      },
      {
        "h": "/qa/crypto-soldev-rpc-provider-das-websocket-compare.html",
        "t": "Which Solana RPC providers support DAS and WebSockets?",
        "d": "Most paid Solana RPC providers offer WebSockets and standard JSON-RPC, but the Digital Asset Standard (DAS) API for NFTs and compressed…"
      }
    ]
  },
  {
    "slug": "solana-anchor-is-signer-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How do I require a signature in an Anchor instruction without using Signer?",
    "shortQ": "The usual way to require a signature is to type the account as Signer<'info>, which makes Anchor verify is_signer during validation. When the account type must be more general, such as a token account authority, you can call account_info.is_signer in the handler or use a constraint such as constraint = authority.is_signer to reject unsigned callers.",
    "title": "Anchor Signer Check Alternatives | AutoCat",
    "desc": "The usual way to require a signature is to type the account as Signer, which makes Anchor verify is_signer during validation.",
    "keywords": "solana anchor is signer check, solana · anchor & programs, how do i require a signature in an anchor instruction without using signer",
    "lede": "Signature checking is just the is_signer flag on the account meta, and Anchor exposes it as a type or as a field on the raw account.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The usual way to require a signature is to type the account as Signer<'info>, which makes Anchor verify is_signer during validation."
      },
      {
        "b": "Why it happens.",
        "t": "The authority was typed as UncheckedAccount and the handler never checked is_signer, so anyone could pass the key."
      },
      {
        "b": "What to do.",
        "t": "Prefer Signer<'info> for signer accounts unless you need a raw account type."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Signature checking is just the is_signer flag on the account meta, and Anchor exposes it as a type or as a field on the raw account."
        ],
        "code": {
          "lines": [
            "pub authority: Signer<'info>,   // Anchor enforces is_signer",
            "// or raw",
            "if !ctx.accounts.authority.is_signer { return Err(MyError::MissingSignature.into()); }",
            "// or constraint",
            "#[account(constraint = authority.is_signer)] pub authority: AccountInfo<'info>"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The authority was typed as UncheckedAccount and the handler never checked is_signer, so anyone could pass the key.",
          "The signer flag was lost in a CPI where the caller did not forward the signer privilege.",
          "A PDA was expected to sign but is_signer is false for a PDA on the outer transaction."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Prefer Signer<'info> for signer accounts unless you need a raw account type.",
          "Add an explicit is_signer check or constraint for any authority passed as a raw account.",
          "For PDAs, sign with invoke_signed in the CPI instead of expecting is_signer on the outer transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I require a signature in an Anchor instruction without using Signer?",
        "a": "The usual way to require a signature is to type the account as Signer<'info>, which makes Anchor verify is_signer during validation. When the account type must be more general, such as a token account authority, you can call account_info.is_signer in the handler or use a constraint such as constraint = authority.is_signer to reject unsigned callers."
      },
      {
        "q": "Does a PDA have is_signer true?",
        "a": "No, a PDA is not a transaction signer; it can only sign through invoke_signed inside a CPI."
      },
      {
        "q": "Is the Signer account type checked before the handler?",
        "a": "Yes, Anchor validates it during account deserialization before the instruction body runs."
      },
      {
        "q": "What error is returned if it fails?",
        "a": "A signature verification or constraint signer error from Anchor or the runtime."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-constraint-seeds-2006.html",
        "t": "Anchor error 2006 constraint seeds",
        "d": "The PDA passed does not match the seeds declared in the struct."
      },
      {
        "h": "/qa/crypto-soldev-transaction-size-check-1232.html",
        "t": "How do I measure a Solana transaction's serialized size?",
        "d": "Serialize the transaction and check the byte length. A Solana transaction, legacy or versioned, must fit in a 1232-byte packet, which…"
      },
      {
        "h": "/qa/crypto-soldev-getparsedtransaction-token-balances.html",
        "t": "Why do parsed token balances differ from raw getTransaction amounts?",
        "d": "With jsonParsed encoding the RPC adds preTokenBalances and postTokenBalances with mint, owner and uiTokenAmount already decoded. Raw…"
      }
    ]
  },
  {
    "slug": "solana-anchor-close-constraint-rent",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "What does Anchor's close constraint do with the account's lamports?",
    "shortQ": "The close constraint closes the account at the end of the instruction and transfers its remaining lamports to the target account named in the attribute, such as close = destination. It also sets the account's data length to zero and its discriminator to cleared, which is why a closed account cannot be revived with the old data.",
    "title": "Anchor #[account(close)]: Rent Destination | AutoCat",
    "desc": "The close constraint closes the account at the end of the instruction and transfers its remaining lamports to the target account named in the attribute, such as close = destination.",
    "keywords": "solana anchor close constraint rent, solana · anchor & programs, what does anchor's close constraint do with the account's lamports",
    "lede": "Closing is an end-of-instruction action in Anchor that drains the lamports and wipes the account data.",
    "short": [
      {
        "b": "In short.",
        "t": "The close constraint closes the account at the end of the instruction and transfers its remaining lamports to the target account named in the attribute, such as close = destination."
      },
      {
        "b": "Usual trigger.",
        "t": "The target account was not marked mut and the lamport transfer failed."
      },
      {
        "b": "How to resolve it.",
        "t": "Mark the receiving account mutable in the struct."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Closing is an end-of-instruction action in Anchor that drains the lamports and wipes the account data."
        ],
        "code": {
          "lines": [
            "#[account(mut, close = authority)]",
            "pub pool: Account<'info, Pool>,",
            "#[account(mut)] pub authority: Signer<'info>,",
            "// after handler: lamports -> authority, data zeroed"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The target account was not marked mut and the lamport transfer failed.",
          "The handler kept using the account after the close in the same instruction and read zeroed data.",
          "The account was expected to be closed immediately in the handler, but the close happens after it returns."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Mark the receiving account mutable in the struct.",
          "Finish all reads and writes before the handler returns; the close runs after.",
          "Check that the closed account no longer exists on chain in tests."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Anchor's close constraint do with the account's lamports?",
        "a": "The close constraint closes the account at the end of the instruction and transfers its remaining lamports to the target account named in the attribute, such as close = destination. It also sets the account's data length to zero and its discriminator to cleared, which is why a closed account cannot be revived with the old data."
      },
      {
        "q": "Where do the lamports go?",
        "a": "To the account named after close in the attribute, which must be writable."
      },
      {
        "q": "Is the discriminator cleared?",
        "a": "Yes, Anchor zeroes the account data and discriminator so it cannot be deserialized as the old type."
      },
      {
        "q": "Can the same address be reinitialized?",
        "a": "It can be created again as a new account with fresh rent, because the old account is closed."
      }
    ],
    "links": [
      {
        "h": "/errors/instruction-error-account-not-executable.html",
        "t": "Account not executable",
        "d": "The program id points at an account that holds no program."
      },
      {
        "h": "/qa/crypto-soldev-getblocks-skipped-slot-gaps.html",
        "t": "Why does getBlocks skip numbers in its slot list?",
        "d": "getBlocks returns only slots that hold a confirmed block, and some slot numbers are skipped because the leader did not produce a block for…"
      },
      {
        "h": "/qa/solana-anchor-error-102-instructiondidnotdeserialize.html",
        "t": "Why does Anchor return error 102 InstructionDidNotDeserialize?",
        "d": "Anchor error 102 (InstructionDidNotDeserialize) means the discriminator matched a handler, but the argument bytes after it could not be…"
      }
    ]
  },
  {
    "slug": "solana-anchor-provider-commitment-confirm-options",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How do I set the commitment level for an AnchorProvider?",
    "shortQ": "An AnchorProvider takes a connection, a wallet and an opts object with preflightCommitment, commitment and skipPreflight, and those options apply to the transactions the provider sends and the reads it makes. Leaving preflightCommitment at the default can mean the provider simulates at one commitment and confirms at another, so set both to the same level you want.",
    "title": "AnchorProvider: Commitment and Confirm Options | AutoCat",
    "desc": "An AnchorProvider takes a connection, a wallet and an opts object with preflightCommitment, commitment and skipPreflight, and those options apply to the transactions the provider sends and the reads…",
    "keywords": "solana anchor provider commitment confirm, solana · anchor & programs, how do i set the commitment level for an anchorprovider",
    "lede": "Provider options are passed down to the connection and the send call, so the commitment used for simulation and confirmation should match.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An AnchorProvider takes a connection, a wallet and an opts object with preflightCommitment, commitment and skipPreflight, and those options apply to the transactions the provider sends and the reads it makes."
      },
      {
        "b": "Common trigger.",
        "t": "preflightCommitment was omitted while commitment was confirmed, so estimates used a different level."
      },
      {
        "b": "What fixes it.",
        "t": "Set commitment and preflightCommitment to the same value in the provider options."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "Provider options are passed down to the connection and the send call, so the commitment used for simulation and confirmation should match."
        ],
        "code": {
          "lines": [
            "const provider = new AnchorProvider(connection, wallet, {",
            "  commitment: 'confirmed',",
            "  preflightCommitment: 'confirmed',",
            "  skipPreflight: false,",
            "});"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "preflightCommitment was omitted while commitment was confirmed, so estimates used a different level.",
          "skipPreflight was set true in tests and failing transactions silently returned signatures.",
          "The connection was created with one commitment and the provider overrode it with another."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set commitment and preflightCommitment to the same value in the provider options.",
          "Keep skipPreflight false during development to surface errors.",
          "Create the Connection with the same commitment you pass to the provider."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set the commitment level for an AnchorProvider?",
        "a": "An AnchorProvider takes a connection, a wallet and an opts object with preflightCommitment, commitment and skipPreflight, and those options apply to the transactions the provider sends and the reads it makes. Leaving preflightCommitment at the default can mean the provider simulates at one commitment and confirms at another, so set both to the same level you want."
      },
      {
        "q": "Which commitment should I use?",
        "a": "confirmed is a common default for apps, while finalized is for irreversible accounting."
      },
      {
        "q": "Does commitment change the fee?",
        "a": "No, it only changes how settled the state must be before a call returns."
      },
      {
        "q": "What does skipPreflight do?",
        "a": "It skips the provider's simulation before sending, which hides preflight errors."
      }
    ],
    "links": [
      {
        "h": "/errors/instruction-error-account-not-executable.html",
        "t": "Account not executable",
        "d": "The program id points at an account that holds no program."
      },
      {
        "h": "/qa/crypto-soldev-stack-offset-4096-exceeded.html",
        "t": "Why does build-sbf fail with 'stack offset of 4096 exceeded'?",
        "d": "Solana SBF programs have a 4,096-byte stack frame limit per function. If a function allocates more local stack space, the compiler or…"
      },
      {
        "h": "/qa/crypto-soldev-public-rpc-rate-limit-403.html",
        "t": "Why does api.mainnet-beta.solana.com rate-limit or block requests?",
        "d": "api.mainnet-beta.solana.com is a shared public endpoint with no API key, so it applies per-IP rate limits and blocks abusive traffic with…"
      }
    ]
  },
  {
    "slug": "solana-anchor-cpi-accounts-list",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How do I pass accounts to a CPI in Anchor?",
    "shortQ": "A CPI in Anchor needs a CpiContext with the target program account and a struct of the accounts the callee expects, filled with AccountInfo values from your own accounts. The order and flags must match the callee's instruction accounts, and privileged flags such as signer or writable only carry over when the caller itself has them.",
    "title": "Anchor CPI: Building CpiContext Accounts | AutoCat",
    "desc": "A CPI in Anchor needs a CpiContext with the target program account and a struct of the accounts the callee expects, filled with AccountInfo values from your own accounts.",
    "keywords": "solana anchor cpi accounts list, solana · anchor & programs, how do i pass accounts to a cpi in anchor",
    "lede": "The CPI account list is built from the caller's AccountInfo objects in the order the callee declares, with privileges inherited from the outer transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A CPI in Anchor needs a CpiContext with the target program account and a struct of the accounts the callee expects, filled with AccountInfo values from your own accounts."
      },
      {
        "b": "Most common cause.",
        "t": "The account order in the CPI struct did not match the callee's instruction accounts."
      },
      {
        "b": "The fix.",
        "t": "Build the CPI account struct with the callee's exact account order and names."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The CPI account list is built from the caller's AccountInfo objects in the order the callee declares, with privileges inherited from the outer transaction."
        ],
        "code": {
          "lines": [
            "let cpi_accounts = Transfer { from: a.to_account_info(), to: b.to_account_info(), authority: c.to_account_info() };",
            "let cpi_ctx = CpiContext::new(ctx.accounts.token_program.to_account_info(), cpi_accounts);",
            "token::transfer(cpi_ctx, amount)?;"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account order in the CPI struct did not match the callee's instruction accounts.",
          "A writable account was passed as read-only in the outer transaction, so the CPI could not write it.",
          "The program account in the CpiContext was the wrong program id."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Build the CPI account struct with the callee's exact account order and names.",
          "Make sure every account the callee writes is writable in the outer instruction.",
          "Use the Anchor-provided CPI helper structs so the accounts match the program."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I pass accounts to a CPI in Anchor?",
        "a": "A CPI in Anchor needs a CpiContext with the target program account and a struct of the accounts the callee expects, filled with AccountInfo values from your own accounts. The order and flags must match the callee's instruction accounts, and privileged flags such as signer or writable only carry over when the caller itself has them."
      },
      {
        "q": "Can a CPI add accounts not in the outer transaction?",
        "a": "No, every account the CPI uses must already be in the caller's account list."
      },
      {
        "q": "Does a CPI cost extra compute?",
        "a": "Yes, the instructions and account loading come out of the same transaction compute budget."
      },
      {
        "q": "What happens if a signer is missing in the CPI?",
        "a": "The callee sees is_signer false and its signature check fails."
      }
    ],
    "links": [
      {
        "h": "/errors/custom-program-error-0x1770.html",
        "t": "Custom program error 0x1770",
        "d": "Error 6000 is the first custom error an Anchor program returns."
      },
      {
        "h": "/qa/crypto-soldev-solana-node-docker-version-sync.html",
        "t": "Which Agave validator version matches the mainnet feature set?",
        "d": "Run the latest Agave release that the cluster recommends, normally the current stable release installed via agave-install or the documented…"
      },
      {
        "h": "/qa/crypto-soldev-sysvar-clock-slot-timestamp.html",
        "t": "How do I read the slot and timestamp inside a Solana program?",
        "d": "Read the Clock sysvar: Clock::get()? in Rust returns slot, epoch, unix_timestamp, epoch_start_timestamp and leader_schedule_epoch. The…"
      }
    ]
  },
  {
    "slug": "solana-anchor-transfer-upgrade-authority",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "How do I transfer or revoke the upgrade authority of an Anchor program?",
    "shortQ": "An Anchor program deployed with the upgradeable loader has an upgrade authority, and transferring it is a BPF Loader Upgradeable instruction, often done with solana program deploy or a wallet multisig. Moving the authority to a multisig or program-derived address is standard practice, and setting it to none makes the program immutable but is irreversible.",
    "title": "Transfer Anchor Program Upgrade Authority | AutoCat",
    "desc": "An Anchor program deployed with the upgradeable loader has an upgrade authority, and transferring it is a BPF Loader Upgradeable instruction, often done with solana program deploy or a wallet…",
    "keywords": "solana anchor transfer upgrade authority, solana · anchor & programs, how do i transfer or revoke the upgrade authority of an anchor program",
    "lede": "Upgrade authority is a loader account field, not a program-specific feature, so any tool that builds the loader instruction can change it.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An Anchor program deployed with the upgradeable loader has an upgrade authority, and transferring it is a BPF Loader Upgradeable instruction, often done with solana program deploy or a wallet multisig."
      },
      {
        "b": "Why it happens.",
        "t": "The authority was revoked before a bug fix was deployed and the program could no longer be upgraded."
      },
      {
        "b": "What to do.",
        "t": "Transfer the authority to a multisig or governance and test signing with it."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Upgrade authority is a loader account field, not a program-specific feature, so any tool that builds the loader instruction can change it."
        ],
        "code": {
          "lines": [
            "solana program set-upgrade-authority <programId> --new-upgrade-authority <pubkey>",
            "// revoke (immutable): --final",
            "solana program show <programId>   // see Upgrade Authority field"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The authority was revoked before a bug fix was deployed and the program could no longer be upgraded.",
          "The new authority was a single wallet with no backup and the key was lost.",
          "The instruction was built with the wrong loader program id and failed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Transfer the authority to a multisig or governance and test signing with it.",
          "Only revoke with --final when you are certain no upgrade will be needed.",
          "Confirm the authority change with solana program show."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I transfer or revoke the upgrade authority of an Anchor program?",
        "a": "An Anchor program deployed with the upgradeable loader has an upgrade authority, and transferring it is a BPF Loader Upgradeable instruction, often done with solana program deploy or a wallet multisig. Moving the authority to a multisig or program-derived address is standard practice, and setting it to none makes the program immutable but is irreversible."
      },
      {
        "q": "Can the upgrade authority be restored after revocation?",
        "a": "No, setting the authority to none is permanent for that program."
      },
      {
        "q": "Who can upgrade the program?",
        "a": "Only the current upgrade authority can deploy a new buffer and upgrade."
      },
      {
        "q": "Does the program id change when the authority changes?",
        "a": "No, the program id stays the same; only the authority field changes."
      }
    ],
    "links": [
      {
        "h": "/errors/instruction-error-account-not-executable.html",
        "t": "Account not executable",
        "d": "The program id points at an account that holds no program."
      },
      {
        "h": "/qa/crypto-soldev-getslotleaders-upcoming-leaders.html",
        "t": "How do I get the upcoming block producers with getSlotLeaders?",
        "d": "Call getSlotLeaders with a start slot and a limit from 1 to 5,000. It returns the validator identity pubkeys scheduled to produce each…"
      },
      {
        "h": "/qa/solana-anchor-idl-account-not-found.html",
        "t": "Why does Anchor say “Account Not Found” or fail to load the IDL for my program?",
        "d": "Anchor's IDL is a JSON description a client needs to decode a program, and it is not stored on-chain unless the program published an IDL…"
      }
    ]
  },
  {
    "slug": "solana-anchor-account-discriminator-collision",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "Can two Anchor account types share the same 8-byte discriminator?",
    "shortQ": "Anchor's discriminator is the first 8 bytes of sha256 of the account type name prefixed with account:, so two types with the same name in different modules collide. That is why the account type name matters: renaming a type changes its discriminator and invalidates existing accounts, and two types named the same make deserialization ambiguous.",
    "title": "Anchor Account Discriminator Collisions | AutoCat",
    "desc": "Anchor's discriminator is the first 8 bytes of sha256 of the account type name prefixed with account:, so two types with the same name in different modules collide.",
    "keywords": "solana anchor account discriminator collision, solana · anchor & programs, can two anchor account types share the same 8-byte discriminator",
    "lede": "The discriminator is a hash of the type's name only, so the module path is not part of it and names must be unique.",
    "short": [
      {
        "b": "In short.",
        "t": "Anchor's discriminator is the first 8 bytes of sha256 of the account type name prefixed with account:, so two types with the same name in different modules collide."
      },
      {
        "b": "Usual trigger.",
        "t": "Two account structs named Pool in different modules both accepted each other's accounts."
      },
      {
        "b": "How to resolve it.",
        "t": "Use unique account type names across the program and treat the name as permanent once deployed."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The discriminator is a hash of the type's name only, so the module path is not part of it and names must be unique."
        ],
        "code": {
          "lines": [
            "discriminator = sha256(\"account:Pool\")[0..8]",
            "// Pool in module a and Pool in module b -> same discriminator",
            "// rename the type changes all existing account discriminators"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Two account structs named Pool in different modules both accepted each other's accounts.",
          "An account struct was renamed and all previously initialized accounts became unreadable.",
          "The IDL accounts list was confused by duplicate names."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use unique account type names across the program and treat the name as permanent once deployed.",
          "Keep a migration plan if a type must be renamed, since the discriminator changes.",
          "Check the IDL accounts section for duplicate names before deployment."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can two Anchor account types share the same 8-byte discriminator?",
        "a": "Anchor's discriminator is the first 8 bytes of sha256 of the account type name prefixed with account:, so two types with the same name in different modules collide. That is why the account type name matters: renaming a type changes its discriminator and invalidates existing accounts, and two types named the same make deserialization ambiguous."
      },
      {
        "q": "Is the discriminator in the IDL?",
        "a": "Yes, the IDL lists the discriminator bytes for every account type, alongside its name and layout."
      },
      {
        "q": "Can I set a custom discriminator?",
        "a": "Newer Anchor versions expose an explicit discriminator attribute if you need one."
      },
      {
        "q": "What error does a mismatch cause?",
        "a": "Error 3002 account discriminator mismatch or 3001 discriminator not found."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-constraint-seeds-2006.html",
        "t": "Anchor error 2006 constraint seeds",
        "d": "The PDA passed does not match the seeds declared in the struct."
      },
      {
        "h": "/qa/solana-anchor-error-3013-accountnotprogramdata.html",
        "t": "Why does Anchor return error 3013 AccountNotProgramData?",
        "d": "Anchor error 3013 (AccountNotProgramData) means an account the struct expected to be a ProgramData account, the account that holds an…"
      },
      {
        "h": "/qa/crypto-soldev-pda-canonical-bump-signing.html",
        "t": "Why must a PDA be signed with its canonical bump seed?",
        "d": "When a program signs for a PDA with invoke_signed, the runtime re-derives the address from the signer seeds you supply. The seeds must…"
      }
    ]
  },
  {
    "slug": "solana-anchor-serialize-borsh-vs-zero-copy",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "What is the difference between AnchorSerialize and zero-copy accounts in Anchor?",
    "shortQ": "Most Anchor accounts derive Borsh serialization and are read into a Rust struct on entry and written back on exit, while zero-copy accounts use repr C or Pod layouts and are mapped directly from the account buffer for larger data and cheaper updates. Zero-copy accounts need careful alignment and size fields, and they cannot hold types Borsh would normally handle such as dynamic vectors.",
    "title": "Anchor Borsh vs Zero-Copy Accounts | AutoCat",
    "desc": "Most Anchor accounts derive Borsh serialization and are read into a Rust struct on entry and written back on exit, while zero-copy accounts use repr C or Pod layouts and are mapped directly from the…",
    "keywords": "solana anchor serialize borsh vs, solana · anchor & programs, what is the difference between anchorserialize and zero-copy accounts in anchor",
    "lede": "Borsh deserializes into memory, zero-copy borrows the account bytes directly, and each choice has size and safety rules.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Most Anchor accounts derive Borsh serialization and are read into a Rust struct on entry and written back on exit, while zero-copy accounts use repr C or Pod layouts and are mapped directly from the account buffer for larger data and cheaper updates."
      },
      {
        "b": "Common trigger.",
        "t": "A zero-copy struct contained a Vec or String and the derive failed."
      },
      {
        "b": "What fixes it.",
        "t": "Use zero-copy only for large fixed-size data that does not need dynamic fields."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Borsh deserializes into memory, zero-copy borrows the account bytes directly, and each choice has size and safety rules."
        ],
        "table": {
          "head": [
            "Item",
            "Borsh Account",
            "Zero-copy"
          ],
          "rows": [
            [
              "Layout",
              "AnchorSerialize/Borsh",
              "repr C or Pod, fixed size"
            ],
            [
              "Cost",
              "Serializes per instruction",
              "Direct memory borrow"
            ],
            [
              "Dynamic data",
              "Vec, String allowed",
              "Fixed-size fields only"
            ]
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A zero-copy struct contained a Vec or String and the derive failed.",
          "A zero-copy account grew beyond the size the layout expected and the data was misread.",
          "A Borsh account was large and every instruction paid serialization cost."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use zero-copy only for large fixed-size data that does not need dynamic fields.",
          "Keep padding and alignment in mind and validate the account's size on load.",
          "Use Borsh accounts for anything with lists or strings."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between AnchorSerialize and zero-copy accounts in Anchor?",
        "a": "Most Anchor accounts derive Borsh serialization and are read into a Rust struct on entry and written back on exit, while zero-copy accounts use repr C or Pod layouts and are mapped directly from the account buffer for larger data and cheaper updates. Zero-copy accounts need careful alignment and size fields, and they cannot hold types Borsh would normally handle such as dynamic vectors."
      },
      {
        "q": "Does zero-copy skip the discriminator?",
        "a": "No, the account still carries Anchor's 8-byte discriminator before the data."
      },
      {
        "q": "Can I change a zero-copy layout later?",
        "a": "It is as hard as any layout change, so version the account and migrate."
      },
      {
        "q": "Why is zero-copy faster?",
        "a": "It avoids serializing and copying the whole account for every instruction."
      }
    ],
    "links": [
      {
        "h": "/errors/instruction-error-account-not-executable.html",
        "t": "Account not executable",
        "d": "The program id points at an account that holds no program."
      },
      {
        "h": "/qa/crypto-soldev-anchor-test-validator-port-busy.html",
        "t": "Why does anchor test fail saying the validator port is in use?",
        "d": "anchor test starts its own solana-test-validator on the default RPC port 8899 unless told otherwise, so an already running validator or a…"
      },
      {
        "h": "/qa/crypto-soldev-extend-program-account-limit.html",
        "t": "How do I deploy a Solana program bigger than one account limit?",
        "d": "Program bytecode lives in a program data account sized at deploy time. If the program grows beyond that allocation, deploy with the…"
      }
    ]
  },
  {
    "slug": "solana-anchor-program-size-limit-deploy",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Anchor & Programs",
    "question": "Why does my Anchor program fail to deploy with a program too large error?",
    "shortQ": "The BPF loader limits how much program data can be deployed in one step, and an Anchor program build can exceed the limit with large dependencies or debug data, so the deploy fails with a program too large or exceeds account size error. Deploying in chunks with the upgradeable loader or reducing binary size by enabling the release profile and stripping debug symbols fixes it.",
    "title": "Anchor Program Too Large: Deploy Size Limits | AutoCat",
    "desc": "The BPF loader limits how much program data can be deployed in one step, and an Anchor program build can exceed the limit with large dependencies or debug data, so the deploy fails with a program too…",
    "keywords": "solana anchor program size limit, solana · anchor & programs, why does my anchor program fail to deploy with a program too large error",
    "lede": "Program code lives in an executable account with a size cap, so the compiled .so file has to fit in the loader's limit.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The BPF loader limits how much program data can be deployed in one step, and an Anchor program build can exceed the limit with large dependencies or debug data, so the deploy fails with a program too large or exceeds account size error."
      },
      {
        "b": "Most common cause.",
        "t": "The program was built in debug mode with debug symbols and was much larger than the release build."
      },
      {
        "b": "The fix.",
        "t": "Build with --release and strip debug symbols before deploying."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Program code lives in an executable account with a size cap, so the compiled .so file has to fit in the loader's limit."
        ],
        "code": {
          "lines": [
            "// check the build",
            "cargo build-sbf --release",
            "ls -la target/deploy/*.so   // size in bytes",
            "// large program -> deploy with buffer in chunks (solana program deploy handles it)",
            "// shrink: strip debug, no default features, remove logs in release"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The program was built in debug mode with debug symbols and was much larger than the release build.",
          "A large dependency such as a full IDL or serde feature set was compiled into the program.",
          "The deploy attempted to write the whole program in one transaction without the buffer flow."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Build with --release and strip debug symbols before deploying.",
          "Reduce dependencies and features to shrink the binary.",
          "Use solana program deploy with a buffer, which writes the program in multiple transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Anchor program fail to deploy with a program too large error?",
        "a": "The BPF loader limits how much program data can be deployed in one step, and an Anchor program build can exceed the limit with large dependencies or debug data, so the deploy fails with a program too large or exceeds account size error. Deploying in chunks with the upgradeable loader or reducing binary size by enabling the release profile and stripping debug symbols fixes it."
      },
      {
        "q": "What is the program size cap?",
        "a": "The BPF loader caps the program account size for upgrades and new deploys, so the compiled .so must fit."
      },
      {
        "q": "Does the IDL count toward the program size?",
        "a": "No, the IDL is a separate client-side JSON file, not deployed with the program unless embedded."
      },
      {
        "q": "Can I deploy in parts?",
        "a": "Yes, solana program deploy writes to a buffer account in chunks and then upgrades the program."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-account-discriminator-mismatch-3002.html",
        "t": "Anchor error 3002 discriminator mismatch",
        "d": "The account's first 8 bytes do not match the expected account type."
      },
      {
        "h": "/qa/crypto-soldev-getparsedtransaction-token-balances.html",
        "t": "Why do parsed token balances differ from raw getTransaction amounts?",
        "d": "With jsonParsed encoding the RPC adds preTokenBalances and postTokenBalances with mint, owner and uiTokenAmount already decoded. Raw…"
      },
      {
        "h": "/qa/solana-anchor-error-3008-invalidprogramid.html",
        "t": "Why does Anchor return error 3008 InvalidProgramId?",
        "d": "Anchor error 3008 (InvalidProgramId) means an account typed as a program, such as Program<'info, Token>, has a key that does not match the…"
      }
    ]
  },
  {
    "slug": "solana-lookup-table-max-addresses-256",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "How many addresses can one Solana address lookup table hold?",
    "shortQ": "An address lookup table holds up to 256 addresses, each at a one-byte index, and a version 0 transaction references the table by its account key and lists the index bytes in its lookup section. When a table is full, create another one and reference both in the transaction, since the index is per table.",
    "title": "Address Lookup Table Max 256 Addresses | AutoCat",
    "desc": "An address lookup table holds up to 256 addresses, each at a one-byte index, and a version 0 transaction references the table by its account key and lists the index bytes in its lookup section.",
    "keywords": "solana lookup table max addresses, solana · transactions & lookup tables, how many addresses can one solana address lookup table hold",
    "lede": "The lookup table is a vector of addresses with a u8 index bound, which is why the cap is 256 entries per table.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An address lookup table holds up to 256 addresses, each at a one-byte index, and a version 0 transaction references the table by its account key and lists the index bytes in its lookup section."
      },
      {
        "b": "Why it happens.",
        "t": "The table filled up and the extend instruction failed at the limit."
      },
      {
        "b": "What to do.",
        "t": "Create a second table once a table reaches 256 addresses and reference both in the transaction."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The lookup table is a vector of addresses with a u8 index bound, which is why the cap is 256 entries per table."
        ],
        "code": {
          "lines": [
            "// lookup table account",
            "addresses: Vec<Pubkey>,  max 256",
            "index: u8 per address (0-255)",
            "message v0: addressTableLookups[{ tableKey, writableIndexes, readonlyIndexes }]"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The table filled up and the extend instruction failed at the limit.",
          "The client looked up the index in the wrong table when two tables were referenced.",
          "An index over 255 was encoded where a single byte was expected."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Create a second table once a table reaches 256 addresses and reference both in the transaction.",
          "Store the table and index together when caching lookups.",
          "Extend tables in batches that respect the per-instruction and per-slot limits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many addresses can one Solana address lookup table hold?",
        "a": "An address lookup table holds up to 256 addresses, each at a one-byte index, and a version 0 transaction references the table by its account key and lists the index bytes in its lookup section. When a table is full, create another one and reference both in the transaction, since the index is per table."
      },
      {
        "q": "Can a transaction reference several tables?",
        "a": "Yes, the v0 message has an addressTableLookups array with one entry per table referenced."
      },
      {
        "q": "Is the index global across tables?",
        "a": "No, the index is within each table, so the message specifies which table each index belongs to."
      },
      {
        "q": "Can old addresses be removed?",
        "a": "You can extend a table; to remove entries you create a new table and deactivate the old one."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/crypto-soldev-create-address-lookup-table.html",
        "t": "How do I create and extend an address lookup table?",
        "d": "Build a createLookupTable instruction with the authority, payer and a recent slot, sign and send it, then send an extendLookupTable…"
      },
      {
        "h": "/qa/solana-versioned-transaction-legacy-wallet.html",
        "t": "Why does my wallet reject a versioned (v0) transaction?",
        "d": "A legacy-only wallet cannot parse the v0 message format, so it cannot sign it"
      }
    ]
  },
  {
    "slug": "solana-lookup-table-extend-addresses",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "How do I add addresses to an existing lookup table?",
    "shortQ": "Adding addresses to an existing table uses the ExtendLookupTable instruction with the table account, the authority signer and the new addresses, and the addresses are appended at the next indexes. The extension is limited per instruction and per slot, and a freshly extended table has to be warmed up for a slot before a transaction can use the new entries.",
    "title": "Extend a Solana Address Lookup Table | AutoCat",
    "desc": "Adding addresses to an existing table uses the ExtendLookupTable instruction with the table account, the authority signer and the new addresses, and the addresses are appended at the next indexes.",
    "keywords": "solana lookup table extend addresses, solana · transactions & lookup tables, how do i add addresses to an existing lookup table",
    "lede": "The table grows by appending addresses at the end of its vector, and the authority must sign the extend instruction.",
    "short": [
      {
        "b": "In short.",
        "t": "Adding addresses to an existing table uses the ExtendLookupTable instruction with the table account, the authority signer and the new addresses, and the addresses are appended at the next indexes."
      },
      {
        "b": "Usual trigger.",
        "t": "More addresses were sent than the instruction allows in one call and the extend failed."
      },
      {
        "b": "How to resolve it.",
        "t": "Split large address lists into several extend instructions or transactions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The table grows by appending addresses at the end of its vector, and the authority must sign the extend instruction."
        ],
        "code": {
          "lines": [
            "AddressLookupTableProgram.extendLookupTable({",
            "  lookupTable: table, authority, payer, addresses: [a, b, c]",
            "})",
            "// new indexes start at previous length",
            "// wait 1 slot before using the new entries"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "More addresses were sent than the instruction allows in one call and the extend failed.",
          "The authority signing the extend was not the table's authority.",
          "The transaction tried to use the new addresses in the same slot and they were not active yet."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Split large address lists into several extend instructions or transactions.",
          "Sign with the table's current authority and fund the extension with a payer.",
          "Use the new entries only after the table has been active for at least one slot."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I add addresses to an existing lookup table?",
        "a": "Adding addresses to an existing table uses the ExtendLookupTable instruction with the table account, the authority signer and the new addresses, and the addresses are appended at the next indexes. The extension is limited per instruction and per slot, and a freshly extended table has to be warmed up for a slot before a transaction can use the new entries."
      },
      {
        "q": "Does extending cost rent?",
        "a": "Yes, the table account grows and needs more lamports to stay rent-exempt, paid by the payer."
      },
      {
        "q": "Can I extend someone else's table?",
        "a": "No, the extend instruction requires the table authority's signature."
      },
      {
        "q": "Which slot do the new entries become usable?",
        "a": "The table's slot field advances on its own, so wait until the activation slot passes."
      }
    ],
    "links": [
      {
        "h": "/errors/transaction-expired-nonce.html",
        "t": "Transaction expired nonce",
        "d": "A durable nonce was already advanced or is no longer valid."
      },
      {
        "h": "/qa/solana-versioned-transaction-legacy-wallet.html",
        "t": "Why does my wallet reject a versioned (v0) transaction?",
        "d": "A legacy-only wallet cannot parse the v0 message format, so it cannot sign it"
      },
      {
        "h": "/qa/solana-transaction-fee-how-much.html",
        "t": "How much does a Solana transaction cost in 2026?",
        "d": "Every Solana transaction pays a base fee of 5,000 lamports (0.000005 SOL) per signature plus an optional priority fee set in micro-lamports…"
      }
    ]
  },
  {
    "slug": "solana-lookup-table-authority-close-transfer",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "Who can close or transfer authority of a lookup table?",
    "shortQ": "The lookup table's authority is set when the table is created and only that authority can extend, freeze, transfer or deactivate it, while closing requires the table to be deactivated and the cooldown slot to have passed. Transferring authority to a program or multisig is how a team keeps control after the deployer wallet is retired.",
    "title": "Lookup Table Authority: Close and Transfer | AutoCat",
    "desc": "The lookup table's authority is set when the table is created and only that authority can extend, freeze, transfer or deactivate it, while closing requires the table to be deactivated and the…",
    "keywords": "solana lookup table authority close, solana · transactions & lookup tables, who can close or transfer authority of a lookup table",
    "lede": "Authority is a single key field on the table account, and the close path enforces a deactivation cooldown.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The lookup table's authority is set when the table is created and only that authority can extend, freeze, transfer or deactivate it, while closing requires the table to be deactivated and the cooldown slot to have passed."
      },
      {
        "b": "Common trigger.",
        "t": "The authority key was lost and the table can no longer be extended or closed."
      },
      {
        "b": "What fixes it.",
        "t": "Store the table authority in a multisig or program-controlled key."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Authority is a single key field on the table account, and the close path enforces a deactivation cooldown."
        ],
        "code": {
          "lines": [
            "// authority roles",
            "extend, freeze: authority signer",
            "deactivate: authority -> cooldown ~512 slots",
            "close: only after cooldown, lamports to destination",
            "// transfer: AddressLookupTableProgram.createLookupTable or authority op? authority stays"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The authority key was lost and the table can no longer be extended or closed.",
          "The close was attempted during the cooldown and failed.",
          "The table was deactivated by a program then a new instruction tried to extend it."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Store the table authority in a multisig or program-controlled key.",
          "Wait out the deactivation cooldown before closing.",
          "Keep a list of tables you own so unused ones can be closed and their rent recovered."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can close or transfer authority of a lookup table?",
        "a": "The lookup table's authority is set when the table is created and only that authority can extend, freeze, transfer or deactivate it, while closing requires the table to be deactivated and the cooldown slot to have passed. Transferring authority to a program or multisig is how a team keeps control after the deployer wallet is retired."
      },
      {
        "q": "Is closing a lookup table permissioned?",
        "a": "Only the table authority can deactivate and close it, after the cooldown period."
      },
      {
        "q": "What happens to the rent on close?",
        "a": "The remaining lamports go to the destination specified in the close instruction."
      },
      {
        "q": "Can a table be reactivated after deactivation?",
        "a": "No, once deactivated it can only be closed; create a new table instead."
      }
    ],
    "links": [
      {
        "h": "/errors/blockhash-not-found-expired.html",
        "t": "Blockhash not found",
        "d": "The recent blockhash expired before the transaction landed."
      },
      {
        "h": "/qa/crypto-soldev-versioned-transaction-base64-send.html",
        "t": "How do I serialize a VersionedTransaction to base64 for sendTransaction?",
        "d": "Call tx.serialize() on the VersionedTransaction to get Uint8Array bytes, convert them to base64 with Buffer.from(bytes).toString(\"base64\"),…"
      },
      {
        "h": "/qa/solana-v0-loaded-addresses-index-mapping.html",
        "t": "Which account does index 44 mean in a v0 transaction?",
        "d": "Mapping an account index through address table lookups"
      }
    ]
  },
  {
    "slug": "solana-lookup-table-freeze-authority",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "What does freezing an address lookup table do?",
    "shortQ": "Freezing a lookup table permanently locks it at its current set of addresses, so it can still be used in transactions but can no longer be extended or have its authority changed. Teams freeze a table when the addresses are final so nobody, including the team, can alter what the index bytes resolve to.",
    "title": "Freezing an Address Lookup Table | AutoCat",
    "desc": "Freezing a lookup table permanently locks it at its current set of addresses, so it can still be used in transactions but can no longer be extended or have its authority changed.",
    "keywords": "solana lookup table freeze authority, solana · transactions & lookup tables, what does freezing an address lookup table do",
    "lede": "A frozen table is read-only: its address list is fixed and the authority cannot extend or modify it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Freezing a lookup table permanently locks it at its current set of addresses, so it can still be used in transactions but can no longer be extended or have its authority changed."
      },
      {
        "b": "Most common cause.",
        "t": "The team extended the table after it was frozen and the instruction failed."
      },
      {
        "b": "The fix.",
        "t": "Add every address the table will ever need before freezing it."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "A frozen table is read-only: its address list is fixed and the authority cannot extend or modify it."
        ],
        "code": {
          "lines": [
            "AddressLookupTableProgram.freezeLookupTable({ lookupTable, authority })",
            "// after freeze",
            "extend -> error",
            "// transactions still resolve the frozen entries"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The team extended the table after it was frozen and the instruction failed.",
          "A table was frozen before the last addresses needed by a transaction were added.",
          "The user expected freezing to close the table or recover rent."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add every address the table will ever need before freezing it.",
          "Freeze only after the deployment has been verified in production.",
          "Keep the table account open; freezing does not close it or return rent."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does freezing an address lookup table do?",
        "a": "Freezing a lookup table permanently locks it at its current set of addresses, so it can still be used in transactions but can no longer be extended or have its authority changed. Teams freeze a table when the addresses are final so nobody, including the team, can alter what the index bytes resolve to."
      },
      {
        "q": "Can a frozen table be unfrozen?",
        "a": "No, freezing is permanent: the table's address list stays fixed forever and no further extension is possible."
      },
      {
        "q": "Can a frozen table be closed?",
        "a": "A frozen table still can be deactivated and closed after the cooldown, which removes its addresses."
      },
      {
        "q": "Does freezing change the rent?",
        "a": "No, freezing does not close the account and does not change its rent deposit; the table simply cannot be extended."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-lamports-for-rent.html",
        "t": "Insufficient lamports for rent",
        "d": "The account cannot cover its rent-exempt minimum."
      },
      {
        "h": "/qa/solana-fee-payer-priority-fee-sponsored.html",
        "t": "Who pays the priority fee when a dApp pays the fee for my transaction?",
        "d": "The fee payer is always the first signer in the transaction — when a dApp sponsors a transaction it signs as fee payer, pays the…"
      },
      {
        "h": "/qa/solana-alt-lookup-table-not-found.html",
        "t": "What does “AddressTableLookupNotFound” or “lookup table not found” mean on Solana?",
        "d": "A versioned transaction names a lookup table account that the runtime cannot load for that slot"
      }
    ]
  },
  {
    "slug": "solana-lookup-table-warmup-slot",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "Why does a transaction fail to use a lookup table created in the same slot?",
    "shortQ": "A newly created or extended lookup table needs one slot to become active, so a transaction that references it in the same slot fails because the entry's slot field has not yet reached the current slot. Wait a slot or two after creating or extending the table before building transactions that look up through it.",
    "title": "Lookup Table Warmup Slot Requirement | AutoCat",
    "desc": "A newly created or extended lookup table needs one slot to become active, so a transaction that references it in the same slot fails because the entry's slot field has not yet reached the current…",
    "keywords": "solana lookup table warmup slot, solana · transactions & lookup tables, why does a transaction fail to use a lookup table created in the same slot",
    "lede": "The table stores the slot when it was last changed, and the runtime refuses to use entries until a later slot.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A newly created or extended lookup table needs one slot to become active, so a transaction that references it in the same slot fails because the entry's slot field has not yet reached the current slot."
      },
      {
        "b": "Why it happens.",
        "t": "The table was created and used in the same transaction sequence on the same slot."
      },
      {
        "b": "What to do.",
        "t": "Wait at least one slot after creating or extending a table before using it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The table stores the slot when it was last changed, and the runtime refuses to use entries until a later slot."
        ],
        "code": {
          "lines": [
            "// table account has",
            "slot: u64  // last extension slot",
            "// runtime check: current slot > table.slot",
            "// create at slot N -> usable from N+1",
            "// extend at slot N -> new entries usable from N+1"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The table was created and used in the same transaction sequence on the same slot.",
          "An extension added addresses and the transaction was sent right after without waiting.",
          "A test used a bankrun slot counter that was not advanced between create and use."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait at least one slot after creating or extending a table before using it.",
          "In tests advance the slot explicitly or use a separate transaction so the slot changes.",
          "If a transaction must run immediately, put the extra addresses as static keys instead."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a transaction fail to use a lookup table created in the same slot?",
        "a": "A newly created or extended lookup table needs one slot to become active, so a transaction that references it in the same slot fails because the entry's slot field has not yet reached the current slot. Wait a slot or two after creating or extending the table before building transactions that look up through it."
      },
      {
        "q": "Does the table's slot change on every use?",
        "a": "No, it changes when the table is extended or created, which is the slot compared against."
      },
      {
        "q": "How long is one slot?",
        "a": "Roughly 400 milliseconds on mainnet, so waiting a slot is fast."
      },
      {
        "q": "What error appears?",
        "a": "The runtime reports an invalid address lookup table or account not found for the index."
      }
    ],
    "links": [
      {
        "h": "/errors/transaction-expired-nonce.html",
        "t": "Transaction expired nonce",
        "d": "A durable nonce was already advanced or is no longer valid."
      },
      {
        "h": "/qa/solana-instruction-error-index.html",
        "t": "In InstructionError: [4, { Custom: 95 }], which instruction failed?",
        "d": "How to read the number in an InstructionError"
      },
      {
        "h": "/qa/solana-base-fee-5000-lamports-signature.html",
        "t": "Why is every Solana fee a multiple of 5,000 lamports?",
        "d": "The 5,000 lamports nobody sets and everybody pays"
      }
    ]
  },
  {
    "slug": "solana-durable-nonce-account-rent",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "How much rent does a durable nonce account need?",
    "shortQ": "A durable nonce account is a system account of 80 bytes, so its rent-exempt deposit is about 0.0011 SOL at the December 2026 rate of 2,575 lamports per byte on 208 charged bytes, and it also needs a little extra for fees. If its balance falls below that minimum, the advance instruction fails because the nonce account must stay rent exempt.",
    "title": "Durable Nonce Account Rent and Size | AutoCat",
    "desc": "A durable nonce account is a system account of 80 bytes, so its rent-exempt deposit is about 0.0011 SOL at the December 2026 rate of 2,575 lamports per byte on 208 charged bytes, and it also needs a…",
    "keywords": "solana durable nonce account rent, solana · transactions & lookup tables, how much rent does a durable nonce account need",
    "lede": "The nonce account is a system-owned account with a fixed data size, so its rent is just the formula for 80 bytes.",
    "short": [
      {
        "b": "In short.",
        "t": "A durable nonce account is a system account of 80 bytes, so its rent-exempt deposit is about 0.0011 SOL at the December 2026 rate of 2,575 lamports per byte on 208 charged bytes, and it also needs a little extra for fees."
      },
      {
        "b": "Usual trigger.",
        "t": "The nonce account was funded using an old rent figure and a later advance failed for rent."
      },
      {
        "b": "How to resolve it.",
        "t": "Fund the nonce account with getMinimumBalanceForRentExemption(80) plus a small buffer."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The nonce account is a system-owned account with a fixed data size, so its rent is just the formula for 80 bytes."
        ],
        "code": {
          "lines": [
            "nonce account: 80 bytes data + 128 overhead = 208 charged bytes",
            "208 x 2,575 = 535,600 lamports (Dec 2026 rate)",
            "// getMinimumBalanceForRentExemption(80) for the current value",
            "// keep a small buffer for the advance tx fee"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The nonce account was funded using an old rent figure and a later advance failed for rent.",
          "The account was drained below the minimum when lamports were pulled from it.",
          "The create and initialize costs were forgotten and the account was underfunded."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fund the nonce account with getMinimumBalanceForRentExemption(80) plus a small buffer.",
          "Do not withdraw lamports from the nonce account below its rent-exempt minimum.",
          "Close the nonce account to recover the deposit when it is no longer needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much rent does a durable nonce account need?",
        "a": "A durable nonce account is a system account of 80 bytes, so its rent-exempt deposit is about 0.0011 SOL at the December 2026 rate of 2,575 lamports per byte on 208 charged bytes, and it also needs a little extra for fees. If its balance falls below that minimum, the advance instruction fails because the nonce account must stay rent exempt."
      },
      {
        "q": "Can the nonce account pay for its own fees?",
        "a": "The fee payer pays the transaction fee; the nonce account only needs to stay rent-exempt."
      },
      {
        "q": "Is the rent refundable?",
        "a": "Yes, when the nonce account is closed its remaining lamports return to the authority."
      },
      {
        "q": "Does every nonce need its own account?",
        "a": "Yes, each nonce value lives in a separate nonce account with its own authority."
      }
    ],
    "links": [
      {
        "h": "/errors/sanitize-failure.html",
        "t": "Sanitize failure",
        "d": "The transaction failed the runtime's structural checks before execution."
      },
      {
        "h": "/qa/solana-simulate-to-estimate-compute-units.html",
        "t": "How do I estimate compute units with simulateTransaction?",
        "d": "Build the transaction with a temporary compute unit limit, call simulateTransaction, and read value.unitsConsumed: that is the CU the…"
      },
      {
        "h": "/qa/solana-base-fee-5000-lamports-signature.html",
        "t": "Why is every Solana fee a multiple of 5,000 lamports?",
        "d": "The 5,000 lamports nobody sets and everybody pays"
      }
    ]
  },
  {
    "slug": "solana-durable-nonce-create-initialize",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "How do I create and initialize a durable nonce account?",
    "shortQ": "Creating a durable nonce takes two steps: a System Program createAccount for an 80-byte account owned by the System Program, then the SystemProgram initializeNonceAccount instruction, which sets the nonce authority and stores the starting nonce value. The nonce value is then read from the account data and used as the transaction's blockhash.",
    "title": "Create and Initialize a Durable Nonce Account | AutoCat",
    "desc": "Creating a durable nonce takes two steps: a System Program createAccount for an 80-byte account owned by the System Program, then the SystemProgram initializeNonceAccount instruction, which sets the…",
    "keywords": "solana durable nonce create initialize, solana · transactions & lookup tables, how do i create and initialize a durable nonce account",
    "lede": "The nonce account is a system account with a fixed layout; initialization writes the authority and the first nonce value.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Creating a durable nonce takes two steps: a System Program createAccount for an 80-byte account owned by the System Program, then the SystemProgram initializeNonceAccount instruction, which sets the nonce authority and stores the starting nonce value."
      },
      {
        "b": "Common trigger.",
        "t": "Only the createAccount step was run, so the account had no nonce and the advance failed."
      },
      {
        "b": "What fixes it.",
        "t": "Send createAccount and nonceInitialize, then read the nonce value from the account."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The nonce account is a system account with a fixed layout; initialization writes the authority and the first nonce value."
        ],
        "code": {
          "lines": [
            "1. SystemProgram.createAccount({ from, newAccount: nonce, lamports: rent80, space: 80, programId: SystemProgram })",
            "2. SystemProgram.nonceInitialize({ noncePubkey: nonce, authorizedPubkey: authority })",
            "3. read nonce value from the account data (offset 4..36 base58)",
            "// use nonce value as the transaction blockhash with nonceAdvance first"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only the createAccount step was run, so the account had no nonce and the advance failed.",
          "The authority was set to the wrong key and the advance could not be signed.",
          "The account size was set to a value other than 80 and the nonce account rejected the initialize."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Send createAccount and nonceInitialize, then read the nonce value from the account.",
          "Set the authority to the key that will sign every advance and use transaction.",
          "Keep a note of the nonce value so you can rebuild a transaction with it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create and initialize a durable nonce account?",
        "a": "Creating a durable nonce takes two steps: a System Program createAccount for an 80-byte account owned by the System Program, then the SystemProgram initializeNonceAccount instruction, which sets the nonce authority and stores the starting nonce value. The nonce value is then read from the account data and used as the transaction's blockhash."
      },
      {
        "q": "What size must the nonce account be?",
        "a": "The nonce account must be exactly 80 bytes of data and owned by the System Program, or the initialize instruction rejects it."
      },
      {
        "q": "Who can advance the nonce?",
        "a": "Only the authority stored in the account can sign the advance instruction."
      },
      {
        "q": "Can the authority be changed?",
        "a": "Yes, there is an instruction to change the nonce authority while it is set."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-v0-loaded-addresses-index-mapping.html",
        "t": "Which account does index 44 mean in a v0 transaction?",
        "d": "Mapping an account index through address table lookups"
      },
      {
        "h": "/qa/crypto-soldev-transaction-size-check-1232.html",
        "t": "How do I measure a Solana transaction's serialized size?",
        "d": "Serialize the transaction and check the byte length. A Solana transaction, legacy or versioned, must fit in a 1232-byte packet, which…"
      }
    ]
  },
  {
    "slug": "solana-durable-nonce-advance-invalid-nonce",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "Why does a durable nonce advance fail with an invalid nonce?",
    "shortQ": "The advance instruction fails when the nonce value passed in the transaction does not match the value currently stored in the nonce account, which happens when the same nonce was already used by a landed transaction or when the client cached an old value. It also fails if the nonce account is not at instruction index zero or the authority did not sign.",
    "title": "Durable Nonce Invalid: Wrong Value or Order | AutoCat",
    "desc": "The advance instruction fails when the nonce value passed in the transaction does not match the value currently stored in the nonce account, which happens when the same nonce was already used by a…",
    "keywords": "solana durable nonce advance invalid, solana · transactions & lookup tables, why does a durable nonce advance fail with an invalid nonce",
    "lede": "A nonce is single-use state in the account; once a transaction advances it, the old value is invalid for every later transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The advance instruction fails when the nonce value passed in the transaction does not match the value currently stored in the nonce account, which happens when the same nonce was already used by a landed transaction or when the client cached an old value."
      },
      {
        "b": "Most common cause.",
        "t": "The client reused a nonce value that had already been consumed by an earlier transaction."
      },
      {
        "b": "The fix.",
        "t": "Re-read the nonce value from the account before building each transaction."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A nonce is single-use state in the account; once a transaction advances it, the old value is invalid for every later transaction."
        ],
        "code": {
          "lines": [
            "// nonce account data",
            "version(4) | state(4) | nonce(32 base58) | authority(32)",
            "// after a landed tx advanced it, the stored nonce changes",
            "// re-read the new value before building the next tx"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client reused a nonce value that had already been consumed by an earlier transaction.",
          "The advance instruction was not at index zero and the nonce check rejected the transaction.",
          "The authority signature was missing so the advance could not run."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Re-read the nonce value from the account before building each transaction.",
          "Place the advance instruction at index zero and sign with the nonce authority.",
          "After a failed attempt, check whether the transaction actually landed before keeping the old nonce."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a durable nonce advance fail with an invalid nonce?",
        "a": "The advance instruction fails when the nonce value passed in the transaction does not match the value currently stored in the nonce account, which happens when the same nonce was already used by a landed transaction or when the client cached an old value. It also fails if the nonce account is not at instruction index zero or the authority did not sign."
      },
      {
        "q": "Does a failed transaction consume the nonce?",
        "a": "If the transaction landed and failed, the nonce still advanced; if it never landed, the nonce is unchanged."
      },
      {
        "q": "How do I get a fresh nonce?",
        "a": "Send an advance instruction in a new transaction or read the current stored value."
      },
      {
        "q": "Can two transactions share a nonce?",
        "a": "No, only one transaction can consume a given nonce value; after it lands, the stored nonce changes."
      }
    ],
    "links": [
      {
        "h": "/errors/blockhash-not-found-expired.html",
        "t": "Blockhash not found",
        "d": "The recent blockhash expired before the transaction landed."
      },
      {
        "h": "/qa/solana-fee-payer-priority-fee-sponsored.html",
        "t": "Who pays the priority fee when a dApp pays the fee for my transaction?",
        "d": "The fee payer is always the first signer in the transaction — when a dApp sponsors a transaction it signs as fee payer, pays the…"
      },
      {
        "h": "/qa/solana-transaction-fee-how-much.html",
        "t": "How much does a Solana transaction cost in 2026?",
        "d": "Every Solana transaction pays a base fee of 5,000 lamports (0.000005 SOL) per signature plus an optional priority fee set in micro-lamports…"
      }
    ]
  },
  {
    "slug": "solana-compile-v0-message-lookup-tables",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "How do I compile a version 0 message that uses address lookup tables?",
    "shortQ": "With @solana/web3.js the helper TransactionMessage.compileToV0Message takes the lookup tables you pass and moves matching account keys into the lookup section instead of the static key list, then the message is signed with a version 0 transaction. The compute budget instructions remain static, so they stay in the message header and count toward the fee.",
    "title": "Compile a v0 Message with Lookup Tables | AutoCat",
    "desc": "With @solana/web3.js the helper TransactionMessage.compileToV0Message takes the lookup tables you pass and moves matching account keys into the lookup section instead of the static key list, then the…",
    "keywords": "solana compile v0 message lookup, solana · transactions & lookup tables, how do i compile a version 0 message that uses address lookup tables",
    "lede": "Compiling a v0 message moves accounts into a lookup section so the transaction fits under the size cap.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "With @solana/web3.js the helper TransactionMessage.compileToV0Message takes the lookup tables you pass and moves matching account keys into the lookup section instead of the static key list, then the message is signed with a version 0 transaction."
      },
      {
        "b": "Why it happens.",
        "t": "The lookup table account passed to compileToV0Message was not fetched or was stale."
      },
      {
        "b": "What to do.",
        "t": "Fetch the lookup table account and pass it to compileToV0Message before signing."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Compiling a v0 message moves accounts into a lookup section so the transaction fits under the size cap."
        ],
        "code": {
          "lines": [
            "const messageV0 = new TransactionMessage({",
            "  payerKey, recentBlockhash, instructions",
            "}).compileToV0Message([lookupTableAccount]);",
            "const tx = new VersionedTransaction(messageV0);",
            "tx.sign([signer]); // sendRawTransaction"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The lookup table account passed to compileToV0Message was not fetched or was stale.",
          "The transaction was signed as a legacy transaction and the v0 message could not be serialized as one.",
          "The payer or a signer key ended up in the lookup section, which is not allowed for signers."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Fetch the lookup table account and pass it to compileToV0Message before signing.",
          "Use VersionedTransaction to sign and send, not the legacy Transaction class.",
          "Keep signer and fee payer keys out of lookup tables; they must be static keys."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I compile a version 0 message that uses address lookup tables?",
        "a": "With @solana/web3.js the helper TransactionMessage.compileToV0Message takes the lookup tables you pass and moves matching account keys into the lookup section instead of the static key list, then the message is signed with a version 0 transaction. The compute budget instructions remain static, so they stay in the message header and count toward the fee."
      },
      {
        "q": "Can a signer be in a lookup table?",
        "a": "No, signer accounts must be static keys in the message header."
      },
      {
        "q": "Does compileToV0Message use every table passed?",
        "a": "It uses the tables to resolve keys it can move; unused tables may still appear if the helper includes them."
      },
      {
        "q": "Do I still need the blockhash?",
        "a": "Yes, the v0 message still needs a recent blockhash unless it uses a durable nonce."
      }
    ],
    "links": [
      {
        "h": "/errors/blockhash-not-found-expired.html",
        "t": "Blockhash not found",
        "d": "The recent blockhash expired before the transaction landed."
      },
      {
        "h": "/qa/solana-base-fee-5000-lamports-signature.html",
        "t": "Why is every Solana fee a multiple of 5,000 lamports?",
        "d": "The 5,000 lamports nobody sets and everybody pays"
      },
      {
        "h": "/qa/solana-sendtransaction-skippreflight-true.html",
        "t": "What does skipPreflight: true in sendTransaction change?",
        "d": "With skipPreflight: true the RPC node forwards the transaction to the leader without simulating it first. Sending is faster, but errors…"
      }
    ]
  },
  {
    "slug": "solana-sendrawtransaction-base64-encoding",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "Why does sendRawTransaction reject my transaction string?",
    "shortQ": "sendRawTransaction expects the serialized transaction as base64 by default, so a base58 string or a JSON array of bytes is rejected as invalid encoding. Encode the signed transaction bytes with Buffer.toString('base64') and pass the option { encoding: 'base58' } only if you really have a base58 string.",
    "title": "sendRawTransaction: Base64 vs Base58 Encoding | AutoCat",
    "desc": "sendRawTransaction expects the serialized transaction as base64 by default, so a base58 string or a JSON array of bytes is rejected as invalid encoding.",
    "keywords": "solana sendrawtransaction base64 encoding, solana · transactions & lookup tables, why does sendrawtransaction reject my transaction string",
    "lede": "The RPC decodes the string in the encoding you name, and a mismatch fails before the transaction reaches the runtime.",
    "short": [
      {
        "b": "In short.",
        "t": "sendRawTransaction expects the serialized transaction as base64 by default, so a base58 string or a JSON array of bytes is rejected as invalid encoding."
      },
      {
        "b": "Usual trigger.",
        "t": "The transaction was serialized with tx.serialize() and passed as a Buffer instead of a string."
      },
      {
        "b": "How to resolve it.",
        "t": "Convert the serialized bytes to a base64 string and send it with default options."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The RPC decodes the string in the encoding you name, and a mismatch fails before the transaction reaches the runtime."
        ],
        "code": {
          "lines": [
            "// web3.js",
            "const raw = tx.serialize().toString('base64');",
            "await connection.sendRawTransaction(raw);",
            "// or explicitly: sendRawTransaction(raw, { encoding: 'base64' })",
            "// base58 works only with { encoding: 'base58' }"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transaction was serialized with tx.serialize() and passed as a Buffer instead of a string.",
          "A base58 transaction string was sent without setting the encoding option.",
          "The signed transaction was a VersionedTransaction and the client called the legacy serialize method."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Convert the serialized bytes to a base64 string and send it with default options.",
          "For VersionedTransaction, sign and serialize as versioned bytes then base64 encode.",
          "Set the encoding option to match the string format you actually use."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does sendRawTransaction reject my transaction string?",
        "a": "sendRawTransaction expects the serialized transaction as base64 by default, so a base58 string or a JSON array of bytes is rejected as invalid encoding. Encode the signed transaction bytes with Buffer.toString('base64') and pass the option { encoding: 'base58' } only if you really have a base58 string."
      },
      {
        "q": "Is base64 the default encoding?",
        "a": "Yes, sendRawTransaction expects base64 unless you specify base58 in the options."
      },
      {
        "q": "What does it return?",
        "a": "It returns the transaction signature as a base58 string, not a confirmation."
      },
      {
        "q": "Why invalid params?",
        "a": "An encoding mismatch or a malformed string fails the RPC parameter validation."
      }
    ],
    "links": [
      {
        "h": "/errors/blockhash-not-found-expired.html",
        "t": "Blockhash not found",
        "d": "The recent blockhash expired before the transaction landed."
      },
      {
        "h": "/qa/crypto-soldev-alt-deactivate-cooldown.html",
        "t": "How long after deactivation is a lookup table unusable?",
        "d": "When the authority sends a deactivate instruction, the lookup table enters a cooldown of 512 slots, about three and a half minutes. Until…"
      },
      {
        "h": "/qa/solana-versioned-transaction-legacy-wallet.html",
        "t": "Why does my wallet reject a versioned (v0) transaction?",
        "d": "A legacy-only wallet cannot parse the v0 message format, so it cannot sign it"
      }
    ]
  },
  {
    "slug": "solana-transaction-too-large-shrink",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "What makes a Solana transaction too large and how do I shrink it?",
    "shortQ": "A transaction message must serialize to 1,232 bytes or fewer, and it grows with every account key, instruction and data byte, so too many accounts or long instruction data push it over the limit. Move non-signer accounts into an address lookup table, split the work across multiple transactions, or shorten the instruction data.",
    "title": "Solana Transaction Too Large: Causes and Fixes | AutoCat",
    "desc": "A transaction message must serialize to 1,232 bytes or fewer, and it grows with every account key, instruction and data byte, so too many accounts or long instruction data push it over the limit.",
    "keywords": "solana transaction too large shrink, solana · transactions & lookup tables, what makes a solana transaction too large and how do i shrink it",
    "lede": "The 1,232-byte cap covers the entire serialized message: keys, recent blockhash, instructions and lookup entries.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A transaction message must serialize to 1,232 bytes or fewer, and it grows with every account key, instruction and data byte, so too many accounts or long instruction data push it over the limit."
      },
      {
        "b": "Common trigger.",
        "t": "The instruction listed dozens of accounts and the message exceeded 1,232 bytes."
      },
      {
        "b": "What fixes it.",
        "t": "Use a version 0 transaction with an address lookup table for non-signer accounts."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The 1,232-byte cap covers the entire serialized message: keys, recent blockhash, instructions and lookup entries."
        ],
        "code": {
          "lines": [
            "size limit = 1,232 bytes per transaction message",
            "// reduce size",
            "1. address lookup table for non-signer accounts",
            "2. fewer instructions per tx",
            "3. shorter instruction data / fewer writable keys",
            "const bytes = message.serialize().length;"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The instruction listed dozens of accounts and the message exceeded 1,232 bytes.",
          "The instruction data contained a long memo or large vector.",
          "The transaction carried several instructions that each needed their own accounts."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a version 0 transaction with an address lookup table for non-signer accounts.",
          "Split the work into multiple transactions or move some data off chain.",
          "Measure the compiled message size in your client before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "What makes a Solana transaction too large and how do I shrink it?",
        "a": "A transaction message must serialize to 1,232 bytes or fewer, and it grows with every account key, instruction and data byte, so too many accounts or long instruction data push it over the limit. Move non-signer accounts into an address lookup table, split the work across multiple transactions, or shorten the instruction data."
      },
      {
        "q": "Is the 1,232-byte limit per transaction?",
        "a": "Yes, the 1,232-byte cap applies to the serialized message of each transaction individually."
      },
      {
        "q": "Does a lookup table help with signer keys?",
        "a": "No, signers remain static keys and always count toward the size."
      },
      {
        "q": "What error is returned?",
        "a": "A transaction too large or invalid transaction error before execution."
      }
    ],
    "links": [
      {
        "h": "/errors/sanitize-failure.html",
        "t": "Sanitize failure",
        "d": "The transaction failed the runtime's structural checks before execution."
      },
      {
        "h": "/qa/crypto-soldev-messagev0-lookup-keys-order.html",
        "t": "How are lookup table keys ordered in a v0 message?",
        "d": "A version-0 message builds its account list as staticAccountKeys first, then all writable addresses loaded from the lookup tables in lookup…"
      },
      {
        "h": "/qa/solana-simulate-to-estimate-compute-units.html",
        "t": "How do I estimate compute units with simulateTransaction?",
        "d": "Build the transaction with a temporary compute unit limit, call simulateTransaction, and read value.unitsConsumed: that is the CU the…"
      }
    ]
  },
  {
    "slug": "solana-transaction-instruction-failure-atomic",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "If one instruction in a Solana transaction fails, do the earlier ones revert?",
    "shortQ": "A Solana transaction is atomic: if any instruction returns an error, every state change from the whole transaction is rolled back and the transaction is marked failed with the instruction index in the error. Only the fee is charged, and the error names which instruction failed so the client can decode the program error for that index.",
    "title": "Solana Transaction Atomicity: All Instructions Revert | AutoCat",
    "desc": "A Solana transaction is atomic: if any instruction returns an error, every state change from the whole transaction is rolled back and the transaction is marked failed with the instruction index in…",
    "keywords": "solana transaction instruction failure atomic, solana · transactions & lookup tables, if one instruction in a solana transaction fails, do the earlier ones revert",
    "lede": "The runtime applies all account changes only if every instruction succeeds, so a partial success is not a state the chain stores.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Solana transaction is atomic: if any instruction returns an error, every state change from the whole transaction is rolled back and the transaction is marked failed with the instruction index in the error."
      },
      {
        "b": "Most common cause.",
        "t": "The client assumed a failed transaction still applied its earlier instructions."
      },
      {
        "b": "The fix.",
        "t": "Read the instruction index from the error and decode that instruction's program error."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The runtime applies all account changes only if every instruction succeeds, so a partial success is not a state the chain stores."
        ],
        "code": {
          "lines": [
            "// instruction error",
            "{ InstructionError: [ 2, { Custom: 6001 } ] }",
            "// index 2 -> third instruction failed",
            "// all changes reverted, fee charged",
            "meta.err = { InstructionError: [...] }"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client assumed a failed transaction still applied its earlier instructions.",
          "The instruction index in the error was ignored and the wrong program error was looked up.",
          "An expected failure in a conditional instruction reverted the setup instructions too."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the instruction index from the error and decode that instruction's program error.",
          "Move work that may fail into a separate transaction when earlier steps must persist.",
          "Simulate the transaction to see a failing instruction's logs before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "If one instruction in a Solana transaction fails, do the earlier ones revert?",
        "a": "A Solana transaction is atomic: if any instruction returns an error, every state change from the whole transaction is rolled back and the transaction is marked failed with the instruction index in the error. Only the fee is charged, and the error names which instruction failed so the client can decode the program error for that index."
      },
      {
        "q": "Is the fee still charged on failure?",
        "a": "Yes, the fee for the compute used by the failed transaction is charged."
      },
      {
        "q": "Does the error include the failing instruction?",
        "a": "Yes, InstructionError carries the index and the inner program error."
      },
      {
        "q": "Are logs available for failed transactions?",
        "a": "Yes, the transaction meta keeps the logs up to the failure for debugging."
      }
    ],
    "links": [
      {
        "h": "/errors/transaction-expired-nonce.html",
        "t": "Transaction expired nonce",
        "d": "A durable nonce was already advanced or is no longer valid."
      },
      {
        "h": "/qa/crypto-soldev-versioned-tx-max-accounts.html",
        "t": "How many accounts can a v0 transaction load with lookup tables?",
        "d": "A version-0 message addresses up to 256 account keys because each key index is a single byte. In practice the cluster's account lock limit…"
      },
      {
        "h": "/qa/solana-fee-payer-priority-fee-sponsored.html",
        "t": "Who pays the priority fee when a dApp pays the fee for my transaction?",
        "d": "The fee payer is always the first signer in the transaction — when a dApp sponsors a transaction it signs as fee payer, pays the…"
      }
    ]
  },
  {
    "slug": "solana-transaction-same-blockhash-twice",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "Can I send two different transactions with the same recent blockhash?",
    "shortQ": "Yes, several transactions can use the same recent blockhash as long as they are different transactions with different signatures; the blockhash is just the recent-slot reference and the transaction's signature is what prevents duplicate processing. The one exception is a durable nonce, where one nonce value can only be consumed by a single transaction.",
    "title": "Same Blockhash for Multiple Transactions | AutoCat",
    "desc": "Yes, several transactions can use the same recent blockhash as long as they are different transactions with different signatures; the blockhash is just the recent-slot reference and the transaction's…",
    "keywords": "solana transaction same blockhash twice, solana · transactions & lookup tables, can i send two different transactions with the same recent blockhash",
    "lede": "A blockhash identifies a recent slot for expiry, not a single-use token, so multiple transactions can reference it.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Yes, several transactions can use the same recent blockhash as long as they are different transactions with different signatures; the blockhash is just the recent-slot reference and the transaction's signature is what prevents duplicate processing."
      },
      {
        "b": "Why it happens.",
        "t": "A retry rebuilt the same transaction bytes and the second copy was rejected as already processed."
      },
      {
        "b": "What to do.",
        "t": "Use the same blockhash for different transactions if you need them in the same window."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "A blockhash identifies a recent slot for expiry, not a single-use token, so multiple transactions can reference it."
        ],
        "code": {
          "lines": [
            "// both valid, different signatures",
            "tx1 = sign(message(blockhash H, ix1))",
            "tx2 = sign(message(blockhash H, ix2))",
            "// only an identical transaction is rejected as already processed",
            "// durable nonce consumes the value once"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A retry rebuilt the same transaction bytes and the second copy was rejected as already processed.",
          "The two transactions were identical except for the signature and were treated as duplicates.",
          "A durable nonce was reused for two different transactions and the second failed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the same blockhash for different transactions if you need them in the same window.",
          "Make each retried transaction distinct (new blockhash or changed instruction data).",
          "For durable nonces, use one nonce value per transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I send two different transactions with the same recent blockhash?",
        "a": "Yes, several transactions can use the same recent blockhash as long as they are different transactions with different signatures; the blockhash is just the recent-slot reference and the transaction's signature is what prevents duplicate processing. The one exception is a durable nonce, where one nonce value can only be consumed by a single transaction."
      },
      {
        "q": "What happens when an identical transaction is sent twice?",
        "a": "The second is rejected as already processed once the first is in the ledger."
      },
      {
        "q": "Does sharing a blockhash cause a conflict?",
        "a": "No, sharing a blockhash causes no conflict as long as the transactions and their signatures are different."
      },
      {
        "q": "Why do retries fail as already processed?",
        "a": "The runtime has seen the same signature before, so it rejects the duplicate."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-lamports-for-rent.html",
        "t": "Insufficient lamports for rent",
        "d": "The account cannot cover its rent-exempt minimum."
      },
      {
        "h": "/qa/solana-simulate-transaction-passes-onchain-fails.html",
        "t": "Why does a simulation pass when the same transaction fails on-chain?",
        "d": "Why a simulation disagrees with the chain"
      },
      {
        "h": "/qa/solana-base-fee-5000-lamports-signature.html",
        "t": "Why is every Solana fee a multiple of 5,000 lamports?",
        "d": "The 5,000 lamports nobody sets and everybody pays"
      }
    ]
  },
  {
    "slug": "solana-transaction-rebuild-before-expiry",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "How long should I wait before rebuilding a transaction with a fresh blockhash?",
    "shortQ": "Rebuild a transaction when the chain's block height passes the lastValidBlockHeight returned with its blockhash, or when a simulation or status check shows the blockhash is no longer valid. Before that, keep polling the signature status; rebranding the transaction too early can create two valid transactions that both land, while waiting too long simply fails with blockhash not found.",
    "title": "When to Rebuild a Solana Transaction | AutoCat",
    "desc": "Rebuild a transaction when the chain's block height passes the lastValidBlockHeight returned with its blockhash, or when a simulation or status check shows the blockhash is no longer valid.",
    "keywords": "solana transaction rebuild before expiry, solana · transactions & lookup tables, how long should i wait before rebuilding a transaction with a fresh blockhash",
    "lede": "A transaction stays valid until the block height passes the lastValidBlockHeight of its blockhash, so that height is the deadline for a retry decision.",
    "short": [
      {
        "b": "In short.",
        "t": "Rebuild a transaction when the chain's block height passes the lastValidBlockHeight returned with its blockhash, or when a simulation or status check shows the blockhash is no longer valid."
      },
      {
        "b": "Usual trigger.",
        "t": "The client rebuilt too early while the first transaction was still live and both landed."
      },
      {
        "b": "How to resolve it.",
        "t": "Compare getBlockHeight with lastValidBlockHeight before rebuilding."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A transaction stays valid until the block height passes the lastValidBlockHeight of its blockhash, so that height is the deadline for a retry decision."
        ],
        "code": {
          "lines": [
            "const { value: { blockhash, lastValidBlockHeight } } = await connection.getLatestBlockhash();",
            "// send tx with blockhash",
            "// poll",
            "const height = await connection.getBlockHeight();",
            "if (height > lastValidBlockHeight) rebuild();"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client rebuilt too early while the first transaction was still live and both landed.",
          "The client kept resending past lastValidBlockHeight and every retry failed.",
          "The expiry was measured against getSlot instead of getBlockHeight."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare getBlockHeight with lastValidBlockHeight before rebuilding.",
          "Stop resending when the transaction confirms or the height passes the deadline.",
          "On retry, build a fresh transaction rather than resizing the old one."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long should I wait before rebuilding a transaction with a fresh blockhash?",
        "a": "Rebuild a transaction when the chain's block height passes the lastValidBlockHeight returned with its blockhash, or when a simulation or status check shows the blockhash is no longer valid. Before that, keep polling the signature status; rebranding the transaction too early can create two valid transactions that both land, while waiting too long simply fails with blockhash not found."
      },
      {
        "q": "Is one minute enough to wait?",
        "a": "The window is roughly 150 blocks or about a minute to a minute and a half, so check the height rather than a clock."
      },
      {
        "q": "What error shows expiry?",
        "a": "Blockhash not found is returned when the transaction arrives after its blockhash expired."
      },
      {
        "q": "Can I reuse the same signature after rebuilding?",
        "a": "A rebuilt transaction has different bytes and therefore a new signature."
      }
    ],
    "links": [
      {
        "h": "/errors/transaction-expired-nonce.html",
        "t": "Transaction expired nonce",
        "d": "A durable nonce was already advanced or is no longer valid."
      },
      {
        "h": "/qa/crypto-soldev-messagev0-lookup-keys-order.html",
        "t": "How are lookup table keys ordered in a v0 message?",
        "d": "A version-0 message builds its account list as staticAccountKeys first, then all writable addresses loaded from the lookup tables in lookup…"
      },
      {
        "h": "/qa/solana-simulate-transaction-passes-onchain-fails.html",
        "t": "Why does a simulation pass when the same transaction fails on-chain?",
        "d": "Why a simulation disagrees with the chain"
      }
    ]
  },
  {
    "slug": "solana-transaction-account-not-writable-error",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "Why does a Solana transaction fail with account not writable?",
    "shortQ": "An account is writable only when the message marks it writable, and the runtime rejects a program that tries to change lamports or data of an account that was passed read-only. Hand-built instructions, lookup tables that load an account as read-only, or an account that the instruction's key list marked non-writable all cause this error.",
    "title": "Solana Account Not Writable Error Causes | AutoCat",
    "desc": "An account is writable only when the message marks it writable, and the runtime rejects a program that tries to change lamports or data of an account that was passed read-only.",
    "keywords": "solana transaction account not writable, solana · transactions & lookup tables, why does a solana transaction fail with account not writable",
    "lede": "Writability is decided by the message header and lookup table flags, not by the program that wants to write.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An account is writable only when the message marks it writable, and the runtime rejects a program that tries to change lamports or data of an account that was passed read-only."
      },
      {
        "b": "Common trigger.",
        "t": "The account was loaded from a lookup table with readonlyIndexes instead of writableIndexes."
      },
      {
        "b": "What fixes it.",
        "t": "Mark the account writable in the message or move it to writableIndexes in the lookup table."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Writability is decided by the message header and lookup table flags, not by the program that wants to write."
        ],
        "code": {
          "lines": [
            "// error",
            "InstructionError: [ixIndex, 'ReadonlyDataModified']  or program 'account not writable'",
            "// check message account flags",
            "message.isAccountWritable(index)",
            "// lookup table entries: writableIndexes vs readonlyIndexes"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The account was loaded from a lookup table with readonlyIndexes instead of writableIndexes.",
          "A hand-built instruction put the account in the read-only portion of the account keys.",
          "The program's Accounts struct marked it mut while the transaction passed it read-only."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Mark the account writable in the message or move it to writableIndexes in the lookup table.",
          "Let the IDL or Anchor client build the instruction key flags.",
          "Inspect the compiled message's writable flags before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Solana transaction fail with account not writable?",
        "a": "An account is writable only when the message marks it writable, and the runtime rejects a program that tries to change lamports or data of an account that was passed read-only. Hand-built instructions, lookup tables that load an account as read-only, or an account that the instruction's key list marked non-writable all cause this error."
      },
      {
        "q": "Does a read-only account cost less?",
        "a": "Yes, read-only accounts avoid write locks and allow more parallelism, so they can be cheaper."
      },
      {
        "q": "Can a program change a read-only account?",
        "a": "No, the runtime rejects any lamport or data change on a read-only account."
      },
      {
        "q": "How do I make an account writable in a v0 transaction?",
        "a": "Put its index in the lookup table's writableIndexes or keep it as a static writable key."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-lamports-for-rent.html",
        "t": "Insufficient lamports for rent",
        "d": "The account cannot cover its rent-exempt minimum."
      },
      {
        "h": "/qa/crypto-soldev-versioned-tx-max-accounts.html",
        "t": "How many accounts can a v0 transaction load with lookup tables?",
        "d": "A version-0 message addresses up to 256 account keys because each key index is a single byte. In practice the cluster's account lock limit…"
      },
      {
        "h": "/qa/crypto-soldev-messagev0-lookup-keys-order.html",
        "t": "How are lookup table keys ordered in a v0 message?",
        "d": "A version-0 message builds its account list as staticAccountKeys first, then all writable addresses loaded from the lookup tables in lookup…"
      }
    ]
  },
  {
    "slug": "solana-reserialize-transaction-signature-mismatch",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "Why does signature verification fail after I deserialize and reserialize a transaction?",
    "shortQ": "A Solana signature covers the exact serialized message bytes, so deserializing and reserializing a transaction with a different library or options can reorder keys or change compact-u16 encodings and break the signature. Keep the signed bytes as they are, or rebuild and sign again from the instructions rather than mutating the transaction after signing.",
    "title": "Signature Mismatch After Reserialize | AutoCat",
    "desc": "A Solana signature covers the exact serialized message bytes, so deserializing and reserializing a transaction with a different library or options can reorder keys or change compact-u16 encodings and…",
    "keywords": "solana reserialize transaction signature mismatch, solana · transactions & lookup tables, why does signature verification fail after i deserialize and reserialize a transaction",
    "lede": "Signing is over the message bytes, so any change to the serialized message after signing invalidates the signature.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Solana signature covers the exact serialized message bytes, so deserializing and reserializing a transaction with a different library or options can reorder keys or change compact-u16 encodings and break the signature."
      },
      {
        "b": "Most common cause.",
        "t": "The transaction was deserialized with a library that defaults to legacy mode and lost v0 lookup sections."
      },
      {
        "b": "The fix.",
        "t": "Never modify a signed transaction; rebuild from instructions and sign again."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "Signing is over the message bytes, so any change to the serialized message after signing invalidates the signature."
        ],
        "code": {
          "lines": [
            "// signing input = serialized message",
            "const sig = nacl.sign.detached(message.serialize(), secretKey)",
            "// after signing: do not modify",
            "// to change it: rebuild and re-sign"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transaction was deserialized with a library that defaults to legacy mode and lost v0 lookup sections.",
          "A new compute budget instruction was added after the signature was made.",
          "The recent blockhash was changed after signing to extend the transaction's life."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Never modify a signed transaction; rebuild from instructions and sign again.",
          "Keep the same library for signing and serialization.",
          "Use simulate with sigVerify false when testing message changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does signature verification fail after I deserialize and reserialize a transaction?",
        "a": "A Solana signature covers the exact serialized message bytes, so deserializing and reserializing a transaction with a different library or options can reorder keys or change compact-u16 encodings and break the signature. Keep the signed bytes as they are, or rebuild and sign again from the instructions rather than mutating the transaction after signing."
      },
      {
        "q": "What error appears?",
        "a": "Signature verification failed or a sanitize error from the runtime when the signature does not cover the message."
      },
      {
        "q": "Can I add a signature without invalidating others?",
        "a": "Yes, adding another signer's signature to a partial transaction is fine as long as the message bytes stay the same."
      },
      {
        "q": "Does changing the blockhash require a new signature?",
        "a": "Yes, the blockhash is part of the message so the signature must be redone."
      }
    ],
    "links": [
      {
        "h": "/errors/sanitize-failure.html",
        "t": "Sanitize failure",
        "d": "The transaction failed the runtime's structural checks before execution."
      },
      {
        "h": "/qa/solana-durable-nonce-already-used.html",
        "t": "Why does a durable nonce transaction fail with “nonce already used” or an expired blockhash?",
        "d": "Every durable nonce transaction advances the nonce account to a new value, so the old value can never be used twice and must be re-read…"
      },
      {
        "h": "/qa/solana-durable-nonce-first-instruction.html",
        "t": "Why must AdvanceNonceAccount be the first instruction?",
        "d": "Why the nonce advance has to be instruction zero"
      }
    ]
  },
  {
    "slug": "solana-fee-payer-sponsored-transaction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "Can one wallet pay fees for another wallet's transaction on Solana?",
    "shortQ": "Yes. The first signer in a transaction is the fee payer, so a sponsor can fund the fee while another key authorizes the action: the sponsor sets its address as fee payer, both sign, and the sponsor pays the base fee and priority fee. This is the pattern behind gasless onboarding and fee-relay services on Solana.",
    "title": "Sponsored Fees: A Fee Payer for Another Wallet | AutoCat",
    "desc": "Yes. The first signer in a transaction is the fee payer, so a sponsor can fund the fee while another key authorizes the action: the sponsor sets its address as fee payer, both sign, and the sponsor…",
    "keywords": "solana fee payer sponsored transaction, solana · transactions & lookup tables, can one wallet pay fees for another wallet's transaction on solana",
    "lede": "The fee payer is simply the first signer in the message, so a sponsor and an authority can share one transaction.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Yes. The first signer in a transaction is the fee payer, so a sponsor can fund the fee while another key authorizes the action: the sponsor sets its address as fee payer, both sign, and the sponsor…."
      },
      {
        "b": "Why it happens.",
        "t": "The sponsor address was placed after the authority in the signer list and became the authority instead of the fee payer."
      },
      {
        "b": "What to do.",
        "t": "Put the sponsor as the first signer (fee payer) and the authority second."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The fee payer is simply the first signer in the message, so a sponsor and an authority can share one transaction."
        ],
        "code": {
          "lines": [
            "// key order",
            "[ sponsor (fee payer, signer, writable), authority (signer, writable?), ... ]",
            "// both sign the message",
            "// fee charged to sponsor; authority authorizes the instruction"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The sponsor address was placed after the authority in the signer list and became the authority instead of the fee payer.",
          "The transaction was not signed by both keys and failed signature verification.",
          "The sponsor's balance covered the base fee but not the priority fee."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Put the sponsor as the first signer (fee payer) and the authority second.",
          "Collect signatures from both keys before sending.",
          "Fund the sponsor for both base and priority fee, and the rent for any accounts created."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can one wallet pay fees for another wallet's transaction on Solana?",
        "a": "Yes. The first signer in a transaction is the fee payer, so a sponsor can fund the fee while another key authorizes the action: the sponsor sets its address as fee payer, both sign, and the sponsor pays the base fee and priority fee. This is the pattern behind gasless onboarding and fee-relay services on Solana."
      },
      {
        "q": "Can the fee payer be read-only?",
        "a": "No, the fee payer must be writable because its lamports are debited."
      },
      {
        "q": "Who pays for a new token account?",
        "a": "The fee payer funds the rent for accounts created in the transaction."
      },
      {
        "q": "Is this the same as a relayer?",
        "a": "Yes, a relayer is a service that sponsors the fee and submits the signed transaction."
      }
    ],
    "links": [
      {
        "h": "/errors/blockhash-not-found-expired.html",
        "t": "Blockhash not found",
        "d": "The recent blockhash expired before the transaction landed."
      },
      {
        "h": "/qa/solana-blockhash-not-found-150-blocks.html",
        "t": "Why does a transaction fail with BlockhashNotFound after a minute?",
        "d": "Why a blockhash expires after about a minute"
      },
      {
        "h": "/qa/crypto-soldev-messagev0-lookup-keys-order.html",
        "t": "How are lookup table keys ordered in a v0 message?",
        "d": "A version-0 message builds its account list as staticAccountKeys first, then all writable addresses loaded from the lookup tables in lookup…"
      }
    ]
  },
  {
    "slug": "solana-transaction-max-signers",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "How many signers can a Solana transaction have?",
    "shortQ": "The message header stores the signer count in one byte, and the practical limit is much lower because each signer adds a 64-byte signature and a 32-byte key to the 1,232-byte transaction cap. In practice a transaction rarely has more than a handful of signers, since every signer must also sign before the transaction is sent.",
    "title": "Solana Transaction Signer Limit | AutoCat",
    "desc": "The message header stores the signer count in one byte, and the practical limit is much lower because each signer adds a 64-byte signature and a 32-byte key to the 1,232-byte transaction cap.",
    "keywords": "solana transaction max signers, solana · transactions & lookup tables, how many signers can a solana transaction have",
    "lede": "Signatures and signer keys are counted in the message, so the size limit and the header byte together bound the signer count.",
    "short": [
      {
        "b": "In short.",
        "t": "The message header stores the signer count in one byte, and the practical limit is much lower because each signer adds a 64-byte signature and a 32-byte key to the 1,232-byte transaction cap."
      },
      {
        "b": "Usual trigger.",
        "t": "Many transaction-level signers were added and the transaction exceeded the size limit."
      },
      {
        "b": "How to resolve it.",
        "t": "Keep transaction signers to the fee payer and the few authorities that must sign."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Signatures and signer keys are counted in the message, so the size limit and the header byte together bound the signer count."
        ],
        "code": {
          "lines": [
            "// message header",
            "numRequiredSignatures: u8",
            "// per signer cost: 64-byte signature + 32-byte key",
            "// 1,232-byte cap -> few signers in practice",
            "// multisig program members do not all need to be tx signers"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Many transaction-level signers were added and the transaction exceeded the size limit.",
          "A program multisig was expected to sign at the transaction level when its signatures are passed as instruction data.",
          "More signers were required than collected and signature verification failed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep transaction signers to the fee payer and the few authorities that must sign.",
          "Use a multisig program whose member approvals are passed as instruction accounts or data.",
          "Count 96 bytes per extra signer when checking if a transaction still fits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many signers can a Solana transaction have?",
        "a": "The message header stores the signer count in one byte, and the practical limit is much lower because each signer adds a 64-byte signature and a 32-byte key to the 1,232-byte transaction cap. In practice a transaction rarely has more than a handful of signers, since every signer must also sign before the transaction is sent."
      },
      {
        "q": "Does a multisig member count as a transaction signer?",
        "a": "Not necessarily; in a multisig program the members are signers on the instruction, which means they are transaction signers too."
      },
      {
        "q": "What is the header byte limit?",
        "a": "The numRequiredSignatures field is a u8, but the 1,232-byte size cap binds first."
      },
      {
        "q": "Can a PDA be a signer?",
        "a": "A PDA can only sign via invoke_signed inside a program, not as an outer transaction signer."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-lamports-for-rent.html",
        "t": "Insufficient lamports for rent",
        "d": "The account cannot cover its rent-exempt minimum."
      },
      {
        "h": "/qa/solana-alt-lookup-table-not-found.html",
        "t": "What does “AddressTableLookupNotFound” or “lookup table not found” mean on Solana?",
        "d": "A versioned transaction names a lookup table account that the runtime cannot load for that slot"
      },
      {
        "h": "/qa/crypto-soldev-transaction-too-large-lookup.html",
        "t": "Why is my transaction too large even after adding a lookup table?",
        "d": "A lookup table only compresses account keys that are actually in the table, and only when you compile a version-0 message that references…"
      }
    ]
  },
  {
    "slug": "solana-read-lookup-tables-used-transaction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "How do I read which lookup tables a transaction used?",
    "shortQ": "A version 0 transaction's message has an addressTableLookups array, and each entry lists the lookup table account key plus the writable and read-only indexes it loaded. With @solana/web3.js you can read getAddressLookupTable for each table key to map an index back to an actual account address.",
    "title": "Read Lookup Tables from a v0 Transaction | AutoCat",
    "desc": "A version 0 transaction's message has an addressTableLookups array, and each entry lists the lookup table account key plus the writable and read-only indexes it loaded.",
    "keywords": "solana read lookup tables used, solana · transactions & lookup tables, how do i read which lookup tables a transaction used",
    "lede": "The message stores table keys and index bytes, so resolving an index to an address requires fetching the table account.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A version 0 transaction's message has an addressTableLookups array, and each entry lists the lookup table account key plus the writable and read-only indexes it loaded."
      },
      {
        "b": "Common trigger.",
        "t": "The client tried to read the transaction's loaded addresses from the static key list only."
      },
      {
        "b": "What fixes it.",
        "t": "Iterate addressTableLookups and fetch each table to resolve the indexes."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The message stores table keys and index bytes, so resolving an index to an address requires fetching the table account."
        ],
        "code": {
          "lines": [
            "const msg = tx.message;",
            "msg.addressTableLookups.forEach(l => {",
            "  // l.accountKey, l.writableIndexes, l.readonlyIndexes",
            "});",
            "const table = await connection.getAddressLookupTable(accountKey);",
            "const address = table.value.state.addresses[index];"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client tried to read the transaction's loaded addresses from the static key list only.",
          "The lookup table account was deactivated and getAddressLookupTable returned null.",
          "The index was treated as an index into the static keys instead of into the lookup table."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Iterate addressTableLookups and fetch each table to resolve the indexes.",
          "Handle a null table account for tables that were closed after the transaction.",
          "Map writable and read-only indexes separately when reconstructing the loaded account list."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read which lookup tables a transaction used?",
        "a": "A version 0 transaction's message has an addressTableLookups array, and each entry lists the lookup table account key plus the writable and read-only indexes it loaded. With @solana/web3.js you can read getAddressLookupTable for each table key to map an index back to an actual account address."
      },
      {
        "q": "Are the lookup entries ordered?",
        "a": "Yes, the loaded addresses follow the static keys in order, with writable indexes before read-only ones."
      },
      {
        "q": "Can a closed table still be resolved?",
        "a": "A closed table returns null, so you need an indexer or archive to resolve old transactions."
      },
      {
        "q": "Does the transaction show table addresses in the explorer?",
        "a": "Explorers that understand v0 messages resolve them from the table account."
      }
    ],
    "links": [
      {
        "h": "/errors/blockhash-not-found-expired.html",
        "t": "Blockhash not found",
        "d": "The recent blockhash expired before the transaction landed."
      },
      {
        "h": "/qa/crypto-soldev-versioned-transaction-base64-send.html",
        "t": "How do I serialize a VersionedTransaction to base64 for sendTransaction?",
        "d": "Call tx.serialize() on the VersionedTransaction to get Uint8Array bytes, convert them to base64 with Buffer.from(bytes).toString(\"base64\"),…"
      },
      {
        "h": "/qa/solana-simulate-to-estimate-compute-units.html",
        "t": "How do I estimate compute units with simulateTransaction?",
        "d": "Build the transaction with a temporary compute unit limit, call simulateTransaction, and read value.unitsConsumed: that is the CU the…"
      }
    ]
  },
  {
    "slug": "solana-simulation-account-in-use-error",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "What does an AccountInUse error mean during simulation?",
    "shortQ": "AccountInUse means the transaction was simulated against a bank where an account it wants to lock is already locked by another transaction in the same slot. Simulation of a transaction that would follow a pending one can show this even though it will execute fine later, so simulate against the latest state or retry the simulation after the slot advances.",
    "title": "Solana AccountInUse: Simulation vs Execution | AutoCat",
    "desc": "AccountInUse means the transaction was simulated against a bank where an account it wants to lock is already locked by another transaction in the same slot.",
    "keywords": "solana simulation account in use, solana · transactions & lookup tables, what does an accountinuse error mean during simulation",
    "lede": "The runtime locks writable accounts per transaction, and a simulation sees those locks, so a conflict with a pending transaction shows as AccountInUse.",
    "short": [
      {
        "b": "The short answer.",
        "t": "AccountInUse means the transaction was simulated against a bank where an account it wants to lock is already locked by another transaction in the same slot."
      },
      {
        "b": "Most common cause.",
        "t": "A pending transaction that writes the same account was still in the same slot."
      },
      {
        "b": "The fix.",
        "t": "Retry the simulation on the next slot or after the conflicting transaction lands."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The runtime locks writable accounts per transaction, and a simulation sees those locks, so a conflict with a pending transaction shows as AccountInUse."
        ],
        "code": {
          "lines": [
            "// error",
            "AccountInUse",
            "// cause: another tx in the same slot locked a writable account",
            "// fix: simulate again after the slot or with replaceRecentBlockhash"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A pending transaction that writes the same account was still in the same slot.",
          "The transaction was simulated as if it followed a bundle member that had not executed.",
          "A high-throughput bot simulated and sent in the same slot with conflicting accounts."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Retry the simulation on the next slot or after the conflicting transaction lands.",
          "Simulate with replaceRecentBlockhash to run against the latest bank.",
          "Sequence transactions that write the same accounts instead of simulating them together."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does an AccountInUse error mean during simulation?",
        "a": "AccountInUse means the transaction was simulated against a bank where an account it wants to lock is already locked by another transaction in the same slot. Simulation of a transaction that would follow a pending one can show this even though it will execute fine later, so simulate against the latest state or retry the simulation after the slot advances."
      },
      {
        "q": "Does AccountInUse mean the transaction is invalid?",
        "a": "No, it is a lock conflict at simulation time, not a program error."
      },
      {
        "q": "Can a real transaction hit it too?",
        "a": "Transactions are scheduled to avoid lock conflicts, but a simulation can observe them."
      },
      {
        "q": "Is it different from AccountBorrowFailed?",
        "a": "AccountBorrowFailed occurs inside a program when it tries to borrow the same account twice."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/crypto-soldev-transaction-too-large-lookup.html",
        "t": "Why is my transaction too large even after adding a lookup table?",
        "d": "A lookup table only compresses account keys that are actually in the table, and only when you compile a version-0 message that references…"
      },
      {
        "h": "/qa/solana-simulate-to-estimate-compute-units.html",
        "t": "How do I estimate compute units with simulateTransaction?",
        "d": "Build the transaction with a temporary compute unit limit, call simulateTransaction, and read value.unitsConsumed: that is the CU the…"
      }
    ]
  },
  {
    "slug": "solana-durable-nonce-multisig-authority",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "Can a durable nonce authority be a multisig or a PDA?",
    "shortQ": "Yes. The nonce authority is just a public key checked as a signer on the advance instruction, so a multisig program or a PDA can be the authority: a multisig signs through its members and a PDA signs only through invoke_signed in a CPI from its program. The catch is that the advance may then need the multisig's member signatures or a program invocation in the same transaction.",
    "title": "Durable Nonce Authority: Multisig and PDA | AutoCat",
    "desc": "Yes. The nonce authority is just a public key checked as a signer on the advance instruction, so a multisig program or a PDA can be the authority: a multisig signs through its members and a PDA signs…",
    "keywords": "solana durable nonce multisig authority, solana · transactions & lookup tables, can a durable nonce authority be a multisig or a pda",
    "lede": "The authority field is compared with the signer of the advance instruction, so any signer type including a multisig or CPI-signed PDA works.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Yes. The nonce authority is just a public key checked as a signer on the advance instruction, so a multisig program or a PDA can be the authority: a multisig signs through its members and a PDA signs…."
      },
      {
        "b": "Why it happens.",
        "t": "The authority was a PDA and the advance instruction tried to sign it outside a program CPI."
      },
      {
        "b": "What to do.",
        "t": "Use a multisig program as authority if multiple people should control the nonce."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The authority field is compared with the signer of the advance instruction, so any signer type including a multisig or CPI-signed PDA works."
        ],
        "code": {
          "lines": [
            "// nonce account authority = multisig program account or PDA",
            "nonceAdvance { nonce, recentBlockhashes, authority }",
            "// advance must be signed by the authority (or program-signed via invoke_signed)",
            "// multisig: members sign the instruction as accounts"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The authority was a PDA and the advance instruction tried to sign it outside a program CPI.",
          "A multisig authority needed all member signatures in the transaction and the size limit was reached.",
          "The authority key was changed without updating every service that signs the advance."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a multisig program as authority if multiple people should control the nonce.",
          "For a PDA authority, send the advance from the program that owns the PDA via invoke_signed.",
          "Update all signers when the nonce authority changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a durable nonce authority be a multisig or a PDA?",
        "a": "Yes. The nonce authority is just a public key checked as a signer on the advance instruction, so a multisig program or a PDA can be the authority: a multisig signs through its members and a PDA signs only through invoke_signed in a CPI from its program. The catch is that the advance may then need the multisig's member signatures or a program invocation in the same transaction."
      },
      {
        "q": "Does the nonce authority sign the whole transaction?",
        "a": "It signs the advance instruction as a transaction signer, which means it also signs the transaction."
      },
      {
        "q": "Can a PDA authority be used with a client?",
        "a": "Only through a program that signs for the PDA; a client cannot sign for it directly."
      },
      {
        "q": "Does changing the authority change the nonce?",
        "a": "No, the stored nonce value stays the same when the authority changes."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-lamports-for-rent.html",
        "t": "Insufficient lamports for rent",
        "d": "The account cannot cover its rent-exempt minimum."
      },
      {
        "h": "/qa/crypto-soldev-versioned-tx-max-accounts.html",
        "t": "How many accounts can a v0 transaction load with lookup tables?",
        "d": "A version-0 message addresses up to 256 account keys because each key index is a single byte. In practice the cluster's account lock limit…"
      },
      {
        "h": "/qa/crypto-soldev-messagev0-lookup-keys-order.html",
        "t": "How are lookup table keys ordered in a v0 message?",
        "d": "A version-0 message builds its account list as staticAccountKeys first, then all writable addresses loaded from the lookup tables in lookup…"
      }
    ]
  },
  {
    "slug": "solana-transaction-exceeds-account-lock-limit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "What is the would exceed account lock limit error?",
    "shortQ": "The runtime limits how many writable accounts can be locked by transactions in one slot, and a transaction that would push the slot past the limit is rejected with a WouldExceedAccountLockLimit error. Reducing the number of writable accounts, using read-only accounts where possible, or sending fewer parallel transactions at once resolves it.",
    "title": "Solana Account Lock Limit Error | AutoCat",
    "desc": "The runtime limits how many writable accounts can be locked by transactions in one slot, and a transaction that would push the slot past the limit is rejected with a WouldExceedAccountLockLimit error.",
    "keywords": "solana transaction exceeds account lock, solana · transactions & lookup tables, what is the would exceed account lock limit error",
    "lede": "Writable account locks in a slot are a finite resource, so many parallel transactions touching different accounts can hit the cap.",
    "short": [
      {
        "b": "In short.",
        "t": "The runtime limits how many writable accounts can be locked by transactions in one slot, and a transaction that would push the slot past the limit is rejected with a WouldExceedAccountLockLimit error."
      },
      {
        "b": "Usual trigger.",
        "t": "A bot sent many transactions in one slot, each locking several writable accounts."
      },
      {
        "b": "How to resolve it.",
        "t": "Make read-only any account the transaction does not write."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "Writable account locks in a slot are a finite resource, so many parallel transactions touching different accounts can hit the cap."
        ],
        "code": {
          "lines": [
            "// error",
            "WouldExceedAccountLockLimit",
            "// causes: too many transactions in one slot with many writable accounts",
            "// fix: fewer writable accounts or lower parallelism",
            "// read-only accounts do not need write locks"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A bot sent many transactions in one slot, each locking several writable accounts.",
          "A transaction included writable accounts that only needed to be read.",
          "A batch pipeline pushed all its transactions into the same slot."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Make read-only any account the transaction does not write.",
          "Spread the transactions across slots instead of sending them all at once.",
          "Reduce the number of accounts per transaction with lookup tables and by splitting work."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the would exceed account lock limit error?",
        "a": "The runtime limits how many writable accounts can be locked by transactions in one slot, and a transaction that would push the slot past the limit is rejected with a WouldExceedAccountLockLimit error. Reducing the number of writable accounts, using read-only accounts where possible, or sending fewer parallel transactions at once resolves it."
      },
      {
        "q": "Is this error per transaction or per slot?",
        "a": "It is a per-slot limit on the writable accounts locked across the transactions in that slot."
      },
      {
        "q": "Does a lookup table reduce it?",
        "a": "It does not reduce the number of writable accounts, only message size, so you still need fewer writable accounts."
      },
      {
        "q": "What is the limit?",
        "a": "The runtime has a fixed lock limit per slot that can change with software versions."
      }
    ],
    "links": [
      {
        "h": "/errors/transaction-expired-nonce.html",
        "t": "Transaction expired nonce",
        "d": "A durable nonce was already advanced or is no longer valid."
      },
      {
        "h": "/qa/solana-simulate-transaction-passes-onchain-fails.html",
        "t": "Why does a simulation pass when the same transaction fails on-chain?",
        "d": "Why a simulation disagrees with the chain"
      },
      {
        "h": "/qa/crypto-soldev-transaction-too-large-lookup.html",
        "t": "Why is my transaction too large even after adding a lookup table?",
        "d": "A lookup table only compresses account keys that are actually in the table, and only when you compile a version-0 message that references…"
      }
    ]
  },
  {
    "slug": "solana-compiled-message-writable-flags-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "How do I check which accounts are writable in a compiled message?",
    "shortQ": "After compiling the message, the header's numReadonlySignedAccounts and numReadonlyUnsignedAccounts fields plus the account keys array decide writability: the first numRequiredSignatures keys are signers, and within the signers and unsigned keys the read-only ones come last. Lookup table entries also carry writable and read-only indexes lists, so the message object is the source of truth for flags.",
    "title": "Checking Writable Flags in a Compiled Message | AutoCat",
    "desc": "After compiling the message, the header's numReadonlySignedAccounts and numReadonlyUnsignedAccounts fields plus the account keys array decide writability: the first numRequiredSignatures keys are…",
    "keywords": "solana compiled message writable flags, solana · transactions & lookup tables, how do i check which accounts are writable in a compiled message",
    "lede": "The message header encodes counts of read-only accounts at the edges of each group, and the compiled message exposes helpers to read those flags.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "After compiling the message, the header's numReadonlySignedAccounts and numReadonlyUnsignedAccounts fields plus the account keys array decide writability: the first numRequiredSignatures keys are signers, and within the signers and unsigned keys the read-only ones come last."
      },
      {
        "b": "Common trigger.",
        "t": "The key position was assumed to imply writability and the message actually marked it read-only."
      },
      {
        "b": "What fixes it.",
        "t": "Use the message helpers to check writable and signer flags instead of guessing from position."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The message header encodes counts of read-only accounts at the edges of each group, and the compiled message exposes helpers to read those flags."
        ],
        "code": {
          "lines": [
            "// @solana/web3.js helpers",
            "message.isAccountWritable(index)",
            "message.isAccountSigner(index)",
            "// header counts",
            "numRequiredSignatures, numReadonlySignedAccounts, numReadonlyUnsignedAccounts",
            "// v0 lookup: writableIndexes vs readonlyIndexes"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The key position was assumed to imply writability and the message actually marked it read-only.",
          "The lookup table's writableIndexes list was not updated after the account was changed to writable.",
          "The header counts were misread so a signer was mistaken for a non-signer."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the message helpers to check writable and signer flags instead of guessing from position.",
          "Set the key flags in the instruction and let the compiler build the header.",
          "Check writableIndexes for accounts loaded through lookup tables."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check which accounts are writable in a compiled message?",
        "a": "After compiling the message, the header's numReadonlySignedAccounts and numReadonlyUnsignedAccounts fields plus the account keys array decide writability: the first numRequiredSignatures keys are signers, and within the signers and unsigned keys the read-only ones come last. Lookup table entries also carry writable and read-only indexes lists, so the message object is the source of truth for flags."
      },
      {
        "q": "Where are the header counts set?",
        "a": "They are computed from the account metas when the message is compiled."
      },
      {
        "q": "Do lookup tables change the header?",
        "a": "Lookup-loaded accounts are not in the header counts; their flags come from the lookup entries."
      },
      {
        "q": "Can a signer be read-only?",
        "a": "Yes, a signer can be read-only if it does not pay fees or modify its account."
      }
    ],
    "links": [
      {
        "h": "/errors/transaction-expired-nonce.html",
        "t": "Transaction expired nonce",
        "d": "A durable nonce was already advanced or is no longer valid."
      },
      {
        "h": "/qa/solana-instruction-error-index.html",
        "t": "In InstructionError: [4, { Custom: 95 }], which instruction failed?",
        "d": "How to read the number in an InstructionError"
      },
      {
        "h": "/qa/solana-versioned-transaction-v0-address-lookup-table.html",
        "t": "Why does a v0 transaction need an address lookup table to fit?",
        "d": "Why a v0 transaction needs an address lookup table"
      }
    ]
  },
  {
    "slug": "solana-transaction-confirm-polling-strategy",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "What is the right way to poll for a Solana transaction confirmation?",
    "shortQ": "After sending, poll getSignatureStatuses with the signature and check the confirmationStatus and err fields until it is confirmed or finalized, rather than sleeping a fixed time and assuming success. Stop when the signature reports an error or when the block height passes the lastValidBlockHeight, and treat a null status as not seen yet.",
    "title": "Polling Solana Transaction Confirmation | AutoCat",
    "desc": "After sending, poll getSignatureStatuses with the signature and check the confirmationStatus and err fields until it is confirmed or finalized, rather than sleeping a fixed time and assuming success.",
    "keywords": "solana transaction confirm polling strategy, solana · transactions & lookup tables, what is the right way to poll for a solana transaction confirmation",
    "lede": "The status call reports the commitment level and any error for a signature, and that is the authoritative record of whether the transaction landed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "After sending, poll getSignatureStatuses with the signature and check the confirmationStatus and err fields until it is confirmed or finalized, rather than sleeping a fixed time and assuming success."
      },
      {
        "b": "Most common cause.",
        "t": "The client slept a fixed time and assumed the transaction landed without checking the signature."
      },
      {
        "b": "The fix.",
        "t": "Poll getSignatureStatuses and check both confirmationStatus and err."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The status call reports the commitment level and any error for a signature, and that is the authoritative record of whether the transaction landed."
        ],
        "code": {
          "lines": [
            "const [status] = (await connection.getSignatureStatuses([sig])).value;",
            "if (status?.err) fail(status.err);",
            "if (status?.confirmationStatus === 'confirmed' || 'finalized') done;",
            "// null -> not seen yet",
            "// timeout: block height > lastValidBlockHeight"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client slept a fixed time and assumed the transaction landed without checking the signature.",
          "A null status was treated as failure and the transaction was resent.",
          "The status check did not look at the err field and a failed transaction counted as confirmed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Poll getSignatureStatuses and check both confirmationStatus and err.",
          "Use the block height deadline to decide when the transaction has expired.",
          "Subscribe to signatureSubscribe or use a websocket for lower latency confirmation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the right way to poll for a Solana transaction confirmation?",
        "a": "After sending, poll getSignatureStatuses with the signature and check the confirmationStatus and err fields until it is confirmed or finalized, rather than sleeping a fixed time and assuming success. Stop when the signature reports an error or when the block height passes the lastValidBlockHeight, and treat a null status as not seen yet."
      },
      {
        "q": "What does null status mean?",
        "a": "The node has not seen the signature yet; keep polling until confirmation or expiry."
      },
      {
        "q": "Should I wait for finalized?",
        "a": "Use confirmed for most apps and finalized for irreversible accounting."
      },
      {
        "q": "Is a websocket faster than polling?",
        "a": "Yes, signatureSubscribe notifies on status changes instead of you polling repeatedly."
      }
    ],
    "links": [
      {
        "h": "/errors/sanitize-failure.html",
        "t": "Sanitize failure",
        "d": "The transaction failed the runtime's structural checks before execution."
      },
      {
        "h": "/qa/solana-simulate-to-estimate-compute-units.html",
        "t": "How do I estimate compute units with simulateTransaction?",
        "d": "Build the transaction with a temporary compute unit limit, call simulateTransaction, and read value.unitsConsumed: that is the CU the…"
      },
      {
        "h": "/qa/solana-simulate-sell-before-buy-token.html",
        "t": "How do I simulate a sell on a Solana token before buying it?",
        "d": "Build a sell transaction for the amount you would hold — through a router quote or the DEX SDK — and run it through simulateTransaction…"
      }
    ]
  },
  {
    "slug": "solana-transaction-system-assign-allocate",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Transactions & Lookup Tables",
    "question": "What do the System Program allocate and assign instructions do?",
    "shortQ": "allocate sets the data size of a system-owned account and assign changes its owner program, and both are only allowed while the account is still owned by the System Program. A program that will own the account is typically assigned after creation, or the System Program's createAccount does allocate, assign and fund in one instruction.",
    "title": "System Program allocate and assign Explained | AutoCat",
    "desc": "allocate sets the data size of a system-owned account and assign changes its owner program, and both are only allowed while the account is still owned by the System Program.",
    "keywords": "solana transaction system assign allocate, solana · transactions & lookup tables, what do the system program allocate and assign instructions do",
    "lede": "allocate and assign are the building blocks createAccount uses to size an account and hand it to a program owner.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "allocate sets the data size of a system-owned account and assign changes its owner program, and both are only allowed while the account is still owned by the System Program."
      },
      {
        "b": "Why it happens.",
        "t": "The account was already owned by another program and allocate failed because only a system-owned account can use it."
      },
      {
        "b": "What to do.",
        "t": "Use createAccount for new accounts; use allocate and assign only for existing system-owned accounts."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "allocate and assign are the building blocks createAccount uses to size an account and hand it to a program owner."
        ],
        "code": {
          "lines": [
            "SystemProgram.allocate({ accountPubkey, space })",
            "SystemProgram.assign({ accountPubkey, programId })",
            "// order matters: allocate + assign while system owned",
            "// createAccount does: transfer lamports + allocate + assign"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The account was already owned by another program and allocate failed because only a system-owned account can use it.",
          "assign was called before allocate and the data size ended up wrong for the program layout.",
          "The program assumed it could assign an account that the System Program no longer owned."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use createAccount for new accounts; use allocate and assign only for existing system-owned accounts.",
          "Give the account the size first, then assign it to the program that will use it.",
          "Let the program initialize the data only after ownership has moved."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do the System Program allocate and assign instructions do?",
        "a": "allocate sets the data size of a system-owned account and assign changes its owner program, and both are only allowed while the account is still owned by the System Program. A program that will own the account is typically assigned after creation, or the System Program's createAccount does allocate, assign and fund in one instruction."
      },
      {
        "q": "Can a program re-assign its own accounts?",
        "a": "A program can assign an account it owns using its own assign instruction if it supports it."
      },
      {
        "q": "Does allocate change the rent?",
        "a": "Yes, allocating a larger data size raises the account's rent-exempt minimum, so it needs more lamports."
      },
      {
        "q": "Is assign transferable to any program?",
        "a": "While system owned, assign can set any program id as the new owner."
      }
    ],
    "links": [
      {
        "h": "/errors/sanitize-failure.html",
        "t": "Sanitize failure",
        "d": "The transaction failed the runtime's structural checks before execution."
      },
      {
        "h": "/qa/solana-simulate-to-estimate-compute-units.html",
        "t": "How do I estimate compute units with simulateTransaction?",
        "d": "Build the transaction with a temporary compute unit limit, call simulateTransaction, and read value.unitsConsumed: that is the CU the…"
      },
      {
        "h": "/qa/solana-instruction-error-index.html",
        "t": "In InstructionError: [4, { Custom: 95 }], which instruction failed?",
        "d": "How to read the number in an InstructionError"
      }
    ]
  },
  {
    "slug": "solana-kit-package-rename-address-types",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "What is @solana/kit and how does it relate to @solana/web3.js v2?",
    "shortQ": "The modular packages that were published as @solana/web3.js v2 were later consolidated under @solana/kit, which exports the RPC client, transaction builders and address types in tree-shakable modules. Most v2 examples still map one to one to kit, but the package name and some exports changed, so import from @solana/kit rather than the old v2 package.",
    "title": "@solana/kit: The web3.js v2 Successor | AutoCat",
    "desc": "The modular packages that were published as @solana/web3.js v2 were later consolidated under @solana/kit, which exports the RPC client, transaction builders and address types in tree-shakable modules.",
    "keywords": "solana kit package rename address, solana · solana kit & web3.js, what is @solana/kit and how does it relate to @solana/web3.js v2",
    "lede": "Kit is the renamed and restructured successor to the modular web3.js v2 packages, keeping the functional API style.",
    "short": [
      {
        "b": "In short.",
        "t": "The modular packages that were published as @solana/web3.js v2 were later consolidated under @solana/kit, which exports the RPC client, transaction builders and address types in tree-shakable modules."
      },
      {
        "b": "Usual trigger.",
        "t": "Code imported from an old web3.js v2 package name that was replaced by @solana/kit."
      },
      {
        "b": "How to resolve it.",
        "t": "Install @solana/kit and the matching @solana-program/* helper packages."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Kit is the renamed and restructured successor to the modular web3.js v2 packages, keeping the functional API style."
        ],
        "code": {
          "lines": [
            "import { createSolanaRpc, createSolanaRpcSubscriptions, address, pipe } from '@solana/kit';",
            "const rpc = createSolanaRpc('<RPC endpoint URL>');",
            "// old: @solana/web3.js@2.0 alpha packages",
            "// new: @solana/kit + @solana-program/* helpers"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Code imported from an old web3.js v2 package name that was replaced by @solana/kit.",
          "The project mixed web3.js v1 classes such as PublicKey with kit's branded address type.",
          "A helper package was expected inside @solana/kit but is published separately under @solana-program."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Install @solana/kit and the matching @solana-program/* helper packages.",
          "Change old v2 imports to @solana/kit and check the renamed exports.",
          "Keep one API style per module; do not mix v1 classes and kit functions in the same object."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is @solana/kit and how does it relate to @solana/web3.js v2?",
        "a": "The modular packages that were published as @solana/web3.js v2 were later consolidated under @solana/kit, which exports the RPC client, transaction builders and address types in tree-shakable modules. Most v2 examples still map one to one to kit, but the package name and some exports changed, so import from @solana/kit rather than the old v2 package."
      },
      {
        "q": "Is @solana/web3.js v2 deprecated?",
        "a": "The v2 line was refactored into @solana/kit, so new code should use the kit package name."
      },
      {
        "q": "Does kit work in the browser?",
        "a": "Yes, it is a set of ES modules that can be bundled for browser and Node or Bun."
      },
      {
        "q": "Is web3.js v1 still supported?",
        "a": "v1 still works and many apps use it, but new projects usually start on kit."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/crypto-soldev-gettransactioncount-block-count.html",
        "t": "What does getTransactionCount count on Solana?",
        "d": "getTransactionCount returns the cumulative number of transactions the ledger has processed up to the node's current point. It is a running…"
      },
      {
        "h": "/qa/crypto-soldev-jsonparsed-token-2022-fail.html",
        "t": "Why does jsonParsed fail on a Token-2022 account?",
        "d": "jsonParsed output for Token-2022 depends on the RPC node supporting that extension's decoder. Older nodes or providers without Token-2022…"
      }
    ]
  },
  {
    "slug": "solana-kit-address-branded-type",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "What is the Address type in @solana/kit?",
    "shortQ": "In @solana/kit an Address is a branded string type, so a plain string cannot be passed where an address is expected until it is cast with the address() helper or comes from a verified source. The brand is a compile-time check only; it does not validate the base58 at runtime beyond the helper's format check, so an invalid address still has to be caught when the RPC rejects it.",
    "title": "@solana/kit Address Type: What It Is | AutoCat",
    "desc": "In @solana/kit an Address is a branded string type, so a plain string cannot be passed where an address is expected until it is cast with the address() helper or comes from a verified source.",
    "keywords": "solana kit address branded type, solana · solana kit & web3.js, what is the address type in @solana/kit",
    "lede": "The branded type makes TypeScript refuse any string as an address unless it was produced by the conversion helper.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "In @solana/kit an Address is a branded string type, so a plain string cannot be passed where an address is expected until it is cast with the address() helper or comes from a verified source."
      },
      {
        "b": "Common trigger.",
        "t": "A plain string was passed to an RPC method and TypeScript rejected it as not assignable to Address."
      },
      {
        "b": "What fixes it.",
        "t": "Cast strings with the address() helper once at the boundary of your code."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The branded type makes TypeScript refuse any string as an address unless it was produced by the conversion helper."
        ],
        "code": {
          "lines": [
            "import { address, Address } from '@solana/kit';",
            "const owner = address('7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU');",
            "// const bad: Address = '7xK...'; // compile error",
            "// decode: address(base58String)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A plain string was passed to an RPC method and TypeScript rejected it as not assignable to Address.",
          "The address helper was given a non-base58 string and it threw at the conversion.",
          "A v1 PublicKey was used where an Address string was expected."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Cast strings with the address() helper once at the boundary of your code.",
          "Store addresses as Address typed values and convert from PublicKey with toBase58 and address().",
          "Validate user input in a try block around the address conversion."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Address type in @solana/kit?",
        "a": "In @solana/kit an Address is a branded string type, so a plain string cannot be passed where an address is expected until it is cast with the address() helper or comes from a verified source. The brand is a compile-time check only; it does not validate the base58 at runtime beyond the helper's format check, so an invalid address still has to be caught when the RPC rejects it."
      },
      {
        "q": "Does the brand validate the checksum?",
        "a": "Solana addresses have no checksum; the helper checks the base58 format and length."
      },
      {
        "q": "Can I pass an Address to a v1 API?",
        "a": "Convert it back with toBase58 or new PublicKey(address) at the boundary."
      },
      {
        "q": "Is Address a string at runtime?",
        "a": "Yes, it is a string at runtime; the brand exists only for the type checker."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/crypto-soldev-helius-webhook-setup-auth.html",
        "t": "How do I set up a Helius webhook for incoming transfers?",
        "d": "Create a webhook with the Helius API: POST /v0/webhooks with your API key, the webhookURL, the transactionTypes to send, the…"
      },
      {
        "h": "/qa/crypto-soldev-messagev0-lookup-keys-order.html",
        "t": "How are lookup table keys ordered in a v0 message?",
        "d": "A version-0 message builds its account list as staticAccountKeys first, then all writable addresses loaded from the lookup tables in lookup…"
      }
    ]
  },
  {
    "slug": "solana-kit-create-rpc-transport",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I create an RPC client with @solana/kit and configure its transport?",
    "shortQ": "In @solana/kit you create an RPC client with createSolanaRpc for HTTP and createSolanaRpcSubscriptions for websockets, each taking a URL string and optional transport options. For a custom fetch or retry behaviour you pass a transport factory to createDefaultRpcTransport, which lets you control headers, timeouts and retries per request.",
    "title": "@solana/kit RPC Client and Transport Setup | AutoCat",
    "desc": "In @solana/kit you create an RPC client with createSolanaRpc for HTTP and createSolanaRpcSubscriptions for websockets, each taking a URL string and optional transport options.",
    "keywords": "solana kit create rpc transport, solana · solana kit & web3.js, how do i create an rpc client with @solana/kit and configure its transport",
    "lede": "Kit separates the HTTP RPC client from the websocket subscriptions client, and both accept a custom transport built from a factory.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In @solana/kit you create an RPC client with createSolanaRpc for HTTP and createSolanaRpcSubscriptions for websockets, each taking a URL string and optional transport options."
      },
      {
        "b": "Most common cause.",
        "t": "The websocket URL was passed to createSolanaRpc and HTTP calls failed on the ws protocol."
      },
      {
        "b": "The fix.",
        "t": "Use createSolanaRpc for the HTTP endpoint and createSolanaRpcSubscriptions for the websocket endpoint."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "Kit separates the HTTP RPC client from the websocket subscriptions client, and both accept a custom transport built from a factory."
        ],
        "code": {
          "lines": [
            "import { createSolanaRpc, createSolanaRpcSubscriptions, createDefaultRpcTransport } from '@solana/kit';",
            "const rpc = createSolanaRpc('<mainnet RPC URL>');",
            "const subs = createSolanaRpcSubscriptions('<mainnet websocket URL>');",
            "const transport = createDefaultRpcTransport({ url: '...', headers: {...} });",
            "const rpc2 = createSolanaRpc({ transport });"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The websocket URL was passed to createSolanaRpc and HTTP calls failed on the ws protocol.",
          "A custom transport was returned from the factory without calling it and the client threw.",
          "The provider required an API key header and the default fetch transport did not include it."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use createSolanaRpc for the HTTP endpoint and createSolanaRpcSubscriptions for the websocket endpoint.",
          "Pass the transport factory result to createDefaultRpcTransport when you need custom headers.",
          "Read the provider's dashboard for the exact HTTP and websocket endpoints."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create an RPC client with @solana/kit and configure its transport?",
        "a": "In @solana/kit you create an RPC client with createSolanaRpc for HTTP and createSolanaRpcSubscriptions for websockets, each taking a URL string and optional transport options. For a custom fetch or retry behaviour you pass a transport factory to createDefaultRpcTransport, which lets you control headers, timeouts and retries per request."
      },
      {
        "q": "Do I need a websocket connection for reads?",
        "a": "No, only for subscriptions; plain reads use the HTTP RPC client."
      },
      {
        "q": "Can I add retries per request?",
        "a": "The transport options and a wrapper around the transport can retry, while the client methods accept abort signals."
      },
      {
        "q": "Does kit cache blockhashes?",
        "a": "Blockhash helpers handle lifetime, but caching is up to your transport and code."
      }
    ],
    "links": [
      {
        "h": "/errors/invalid-account-data.html",
        "t": "Invalid account data",
        "d": "The account buffer does not fit the layout being decoded."
      },
      {
        "h": "/qa/crypto-soldev-transaction-too-large-lookup.html",
        "t": "Why is my transaction too large even after adding a lookup table?",
        "d": "A lookup table only compresses account keys that are actually in the table, and only when you compile a version-0 message that references…"
      },
      {
        "h": "/qa/crypto-soldev-account-data-slice-large-account.html",
        "t": "How do I fetch only part of a large Solana account's data?",
        "d": "Pass a dataSlice config with offset and length to getAccountInfo, for example dataSlice: { offset: 0, length: 64 }. The RPC returns just…"
      }
    ]
  },
  {
    "slug": "solana-kit-transaction-message-fee-payer-lifetime",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I set the fee payer and lifetime when building a transaction with @solana/kit?",
    "shortQ": "In @solana/kit a transaction message is created with the fee payer as a TransactionSigner, the latest blockhash as a TransactionLifetime, and the instruction list, using the transaction message builder from @solana/kit. The fee payer must also be included as a signer when the transaction is compiled, and the blockhash lifetime is fetched with getLatestBlockhash.",
    "title": "@solana/kit Transaction Message: Payer and Lifetime | AutoCat",
    "desc": "In @solana/kit a transaction message is created with the fee payer as a TransactionSigner, the latest blockhash as a TransactionLifetime, and the instruction list, using the transaction message…",
    "keywords": "solana kit transaction message fee, solana · solana kit & web3.js, how do i set the fee payer and lifetime when building a transaction with @solana/kit",
    "lede": "Kit is functional: you pipe a message builder with a payer, a blockhash lifetime and instructions, then compile and sign it.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "In @solana/kit a transaction message is created with the fee payer as a TransactionSigner, the latest blockhash as a TransactionLifetime, and the instruction list, using the transaction message builder from @solana/kit."
      },
      {
        "b": "Why it happens.",
        "t": "The fee payer was set as an address instead of a signer and the signer was not applied."
      },
      {
        "b": "What to do.",
        "t": "Use setTransactionMessageFeePayerSigner with a signer object, not a bare address."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Kit is functional: you pipe a message builder with a payer, a blockhash lifetime and instructions, then compile and sign it."
        ],
        "code": {
          "lines": [
            "import { pipe, createTransactionMessage, setTransactionMessageFeePayerSigner,",
            "  setTransactionMessageLifetimeUsingBlockhash, appendTransactionMessageInstructions } from '@solana/kit';",
            "const { value: blockhash } = await rpc.getLatestBlockhash().send();",
            "const msg = pipe(",
            "  createTransactionMessage({ version: 0 }),",
            "  m => setTransactionMessageFeePayerSigner(payerSigner, m),",
            "  m => setTransactionMessageLifetimeUsingBlockhash(blockhash, m),",
            "  m => appendTransactionMessageInstructions(ixs, m)",
            ");"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The fee payer was set as an address instead of a signer and the signer was not applied.",
          "The blockhash value was passed without its lastValidBlockHeight and the lifetime helper failed.",
          "The message version was left legacy while the instructions needed lookup tables."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use setTransactionMessageFeePayerSigner with a signer object, not a bare address.",
          "Pass the whole latest blockhash object so the lifetime includes lastValidBlockHeight.",
          "Create the message with version 0 when using address lookup tables."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set the fee payer and lifetime when building a transaction with @solana/kit?",
        "a": "In @solana/kit a transaction message is created with the fee payer as a TransactionSigner, the latest blockhash as a TransactionLifetime, and the instruction list, using the transaction message builder from @solana/kit. The fee payer must also be included as a signer when the transaction is compiled, and the blockhash lifetime is fetched with getLatestBlockhash."
      },
      {
        "q": "What is a TransactionLifetime?",
        "a": "It is the blockhash plus its last valid block height, or a durable nonce lifetime, that the message is built with."
      },
      {
        "q": "Do I have to sign manually?",
        "a": "Yes, compile the message and sign it with the fee payer signer and any other signers."
      },
      {
        "q": "Can I change the fee payer later?",
        "a": "You can rebuild the message with another payer signer before signing."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-invalid-params-32602.html",
        "t": "JSON-RPC invalid params -32602",
        "d": "A Solana RPC method received the wrong parameter shape."
      },
      {
        "h": "/qa/crypto-soldev-solana-fee-payer-rent-exempt.html",
        "t": "Why must a fresh fee payer hold rent-exempt lamports?",
        "d": "Solana accounts must hold a rent-exempt minimum balance to stay alive, and an account drained to almost zero can be purged at an epoch…"
      },
      {
        "h": "/qa/crypto-soldev-solana-system-program-err-custom.html",
        "t": "What do SystemProgram custom errors 0 to 8 mean?",
        "d": "System Program custom errors map to its SystemError enum: 0 AccountAlreadyInUse, 1 ResultWithNegativeLamports, 2 InvalidProgramId, 3…"
      }
    ]
  },
  {
    "slug": "solana-kit-sign-transaction-signer",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I sign a compiled transaction with a KeyPairSigner in @solana/kit?",
    "shortQ": "In @solana/kit you compile the message into a transaction with compileTransaction and then sign it with signTransaction, passing the signers that include the fee payer and any other required signers. The result is a signed transaction whose message bytes match the signature, and you send the base64 encoding of its bytes with sendTransaction.",
    "title": "@solana/kit Sign Transaction with Signer | AutoCat",
    "desc": "In @solana/kit you compile the message into a transaction with compileTransaction and then sign it with signTransaction, passing the signers that include the fee payer and any other required signers.",
    "keywords": "solana kit sign transaction signer, solana · solana kit & web3.js, how do i sign a compiled transaction with a keypairsigner in @solana/kit",
    "lede": "Kit signs the compiled transaction bytes with the signer objects you pass, instead of mutating a transaction object like v1.",
    "short": [
      {
        "b": "In short.",
        "t": "In @solana/kit you compile the message into a transaction with compileTransaction and then sign it with signTransaction, passing the signers that include the fee payer and any other required signers."
      },
      {
        "b": "Usual trigger.",
        "t": "The fee payer signer was not included in the signer list and the transaction lacked a signature."
      },
      {
        "b": "How to resolve it.",
        "t": "Include the fee payer and every required signer in the signTransaction array."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Kit signs the compiled transaction bytes with the signer objects you pass, instead of mutating a transaction object like v1."
        ],
        "code": {
          "lines": [
            "import { compileTransaction, signTransaction, getBase64EncodedWireTransaction } from '@solana/kit';",
            "const tx = compileTransaction(message);",
            "const signed = await signTransaction([payerSigner], tx);",
            "const wire = getBase64EncodedWireTransaction(signed);",
            "await rpc.sendTransaction(wire).send();"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The fee payer signer was not included in the signer list and the transaction lacked a signature.",
          "The message was signed instead of the compiled transaction and the signature did not verify.",
          "The signed transaction was sent as raw bytes instead of the base64 wire encoding."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Include the fee payer and every required signer in the signTransaction array.",
          "Sign the compiled transaction, not the message alone.",
          "Encode the signed transaction with getBase64EncodedWireTransaction before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I sign a compiled transaction with a KeyPairSigner in @solana/kit?",
        "a": "In @solana/kit you compile the message into a transaction with compileTransaction and then sign it with signTransaction, passing the signers that include the fee payer and any other required signers. The result is a signed transaction whose message bytes match the signature, and you send the base64 encoding of its bytes with sendTransaction."
      },
      {
        "q": "Can one signer sign several transactions?",
        "a": "Yes, a signer object can sign any number of transactions because it only holds the key pair for signing."
      },
      {
        "q": "What is a KeyPairSigner?",
        "a": "It is a TransactionSigner backed by a CryptoKeyPair that holds the secret key for signing."
      },
      {
        "q": "Do I need to add signatures manually?",
        "a": "No, signTransaction collects the signatures from each signer and writes them into the transaction's signature map for you."
      }
    ],
    "links": [
      {
        "h": "/errors/cannot-read-properties-of-undefined.html",
        "t": "Cannot read properties of undefined",
        "d": "Where an undefined result usually comes from in a Solana client."
      },
      {
        "h": "/qa/crypto-soldev-isblockhashvalid-before-send.html",
        "t": "How do I check whether a blockhash is still valid before sending?",
        "d": "Call isBlockhashValid with the blockhash and a commitment, then check the returned boolean. A blockhash in a transaction stays usable for…"
      },
      {
        "h": "/qa/crypto-soldev-solana-transaction-status-poll-pattern.html",
        "t": "What is the correct polling pattern after sendTransaction?",
        "d": "Keep the returned signature, poll getSignatureStatuses every second or so, and inspect value[0]: stay in the loop while it is null, stop as…"
      }
    ]
  },
  {
    "slug": "solana-kit-fixed-size-account-decode",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I decode an account's data in @solana/kit without web3.js structs?",
    "shortQ": "Kit uses codecs from @solana/codecs to define the byte layout of an account, and you combine a fixed-size codec field by field with getStructCodec or getFixedSizeCodec. For an Anchor account you can skip the 8-byte discriminator with a bytes codec, then decode the rest of the fields in Borsh-like order.",
    "title": "Decode Accounts in @solana/kit with Codecs | AutoCat",
    "desc": "Kit uses codecs from @solana/codecs to define the byte layout of an account, and you combine a fixed-size codec field by field with getStructCodec or getFixedSizeCodec.",
    "keywords": "solana kit fixed size account, solana · solana kit & web3.js, how do i decode an account's data in @solana/kit without web3.js structs",
    "lede": "Kit replaces class-based account parsers with composable codecs that know their byte size and can validate the length.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Kit uses codecs from @solana/codecs to define the byte layout of an account, and you combine a fixed-size codec field by field with getStructCodec or getFixedSizeCodec."
      },
      {
        "b": "Common trigger.",
        "t": "The codec did not include the 8-byte discriminator and every field was shifted."
      },
      {
        "b": "What fixes it.",
        "t": "Build the codec field by field in the exact account layout order."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "Kit replaces class-based account parsers with composable codecs that know their byte size and can validate the length."
        ],
        "code": {
          "lines": [
            "import { getStructCodec, getU64Codec, getU16Codec, fixCodecSize, addCodecSizePrefix } from '@solana/codecs';",
            "const poolCodec = getStructCodec([",
            "  ['discriminator', fixCodecSize(getBytesCodec(), 8)],",
            "  ['total', getU64Codec()],",
            "]);",
            "const pool = poolCodec.decode(account.data);"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The codec did not include the 8-byte discriminator and every field was shifted.",
          "A variable-length string or vec field was read without its length prefix codec.",
          "The account data length was not checked before decoding and a short buffer threw."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Build the codec field by field in the exact account layout order.",
          "Include the discriminator bytes and use length-prefixed codecs for strings and vectors.",
          "Compare the account data length with the codec's fixed size before decoding."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I decode an account's data in @solana/kit without web3.js structs?",
        "a": "Kit uses codecs from @solana/codecs to define the byte layout of an account, and you combine a fixed-size codec field by field with getStructCodec or getFixedSizeCodec. For an Anchor account you can skip the 8-byte discriminator with a bytes codec, then decode the rest of the fields in Borsh-like order."
      },
      {
        "q": "What codecs does @solana/codecs provide?",
        "a": "Primitive number codecs, bytes, strings, options, structs and size-prefixed and fixed-size combinators."
      },
      {
        "q": "Does the codec validate the discriminator?",
        "a": "No, it decodes the bytes; compare them to the expected Anchor discriminator yourself."
      },
      {
        "q": "Can I decode Token-2022 accounts?",
        "a": "Yes, you define the codec layout including the base account and any extension fields you need."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-invalid-params-32602.html",
        "t": "JSON-RPC invalid params -32602",
        "d": "A Solana RPC method received the wrong parameter shape."
      },
      {
        "h": "/qa/crypto-soldev-account-data-slice-large-account.html",
        "t": "How do I fetch only part of a large Solana account's data?",
        "d": "Pass a dataSlice config with offset and length to getAccountInfo, for example dataSlice: { offset: 0, length: 64 }. The RPC returns just…"
      },
      {
        "h": "/qa/crypto-soldev-different-commitment-per-method.html",
        "t": "Why do Solana RPC methods accept different commitment levels?",
        "d": "Commitment tells a node which confirmation level to read state at: processed, confirmed or finalized. Each RPC method decides whether that…"
      }
    ]
  },
  {
    "slug": "solana-codama-generated-client",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I generate a typed TypeScript client for my Anchor program with Codama?",
    "shortQ": "Codama is the client generator that replaced the old Kinobi pipeline: it takes an IDL or a program's accounts and generates typed instruction builders, account decoders and queries for @solana/kit. You run the Codama CLI or its API on the IDL, configure the target renderer and output directory, and import the generated functions instead of hand-coding account layouts.",
    "title": "Codama: Typed Clients for Solana Programs | AutoCat",
    "desc": "Codama is the client generator that replaced the old Kinobi pipeline: it takes an IDL or a program's accounts and generates typed instruction builders, account decoders and queries for @solana/kit.",
    "keywords": "solana codama generated client, solana · solana kit & web3.js, how do i generate a typed typescript client for my anchor program with codama",
    "lede": "Codama reads the program's interface description and writes TypeScript clients that match it, including typed accounts and instructions.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Codama is the client generator that replaced the old Kinobi pipeline: it takes an IDL or a program's accounts and generates typed instruction builders, account decoders and queries for @solana/kit."
      },
      {
        "b": "Most common cause.",
        "t": "The IDL version was for Anchor 0.29 and Codama expected a newer IDL shape."
      },
      {
        "b": "The fix.",
        "t": "Use the IDL generated by the current Anchor version for the program."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Codama reads the program's interface description and writes TypeScript clients that match it, including typed accounts and instructions."
        ],
        "code": {
          "lines": [
            "npx codama run --spec ./idl.json --target js --output ./src/generated",
            "// generated: instructions, accounts, errors, queries for @solana/kit",
            "// import { getInitPoolInstruction } from './generated'"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The IDL version was for Anchor 0.29 and Codama expected a newer IDL shape.",
          "The generated client imported @solana/kit but the project still installed web3.js v1 types.",
          "Account names in the IDL were duplicated and the generated types collided."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the IDL generated by the current Anchor version for the program.",
          "Generate for the @solana/kit target and use kit types across the client.",
          "Fix duplicate account names in the program before generation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I generate a typed TypeScript client for my Anchor program with Codama?",
        "a": "Codama is the client generator that replaced the old Kinobi pipeline: it takes an IDL or a program's accounts and generates typed instruction builders, account decoders and queries for @solana/kit. You run the Codama CLI or its API on the IDL, configure the target renderer and output directory, and import the generated functions instead of hand-coding account layouts."
      },
      {
        "q": "Is Codama the same as Kinobi?",
        "a": "Codama is the successor to Kinobi, the Solana client generator, with the same purpose."
      },
      {
        "q": "Does it work with non-Anchor programs?",
        "a": "It works from a program IDL or a Codama spec, so non-Anchor programs can be described too."
      },
      {
        "q": "Can I customize the output?",
        "a": "Yes, Codama has configurable renderers and visitors for the generated code."
      }
    ],
    "links": [
      {
        "h": "/errors/invalid-account-data.html",
        "t": "Invalid account data",
        "d": "The account buffer does not fit the layout being decoded."
      },
      {
        "h": "/qa/crypto-soldev-solana-node-docker-version-sync.html",
        "t": "Which Agave validator version matches the mainnet feature set?",
        "d": "Run the latest Agave release that the cluster recommends, normally the current stable release installed via agave-install or the documented…"
      },
      {
        "h": "/qa/crypto-soldev-metaplex-core-asset-fetch-api.html",
        "t": "How do I fetch a Metaplex Core asset's data with the SDK?",
        "d": "Install the Metaplex Core library and Umi, configure an RPC endpoint and signer, then call fetchAsset(umi, assetAddress) from…"
      }
    ]
  },
  {
    "slug": "solana-kit-compute-budget-instructions",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I add compute budget instructions in @solana/kit?",
    "shortQ": "The compute budget helpers live in @solana-program/compute-budget, which exports instruction builders for setComputeUnitLimit and setComputeUnitPrice as kit instruction objects. You append them to the message before other instructions so the transaction carries the limit and the price per unit.",
    "title": "@solana/kit Compute Budget Instructions | AutoCat",
    "desc": "The compute budget helpers live in @solana-program/compute-budget, which exports instruction builders for setComputeUnitLimit and setComputeUnitPrice as kit instruction objects.",
    "keywords": "solana kit compute budget instructions, solana · solana kit & web3.js, how do i add compute budget instructions in @solana/kit",
    "lede": "In kit each program has its own package with instruction builders that return ready to append instruction objects.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The compute budget helpers live in @solana-program/compute-budget, which exports instruction builders for setComputeUnitLimit and setComputeUnitPrice as kit instruction objects."
      },
      {
        "b": "Why it happens.",
        "t": "The compute budget instructions were appended after the swap and a rule required them first."
      },
      {
        "b": "What to do.",
        "t": "Install @solana-program/compute-budget and import the instruction builders from it."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "In kit each program has its own package with instruction builders that return ready to append instruction objects."
        ],
        "code": {
          "lines": [
            "import { getSetComputeUnitLimitInstruction, getSetComputeUnitPriceInstruction } from '@solana-program/compute-budget';",
            "const ixs = [",
            "  getSetComputeUnitLimitInstruction({ units: 200_000n }),",
            "  getSetComputeUnitPriceInstruction({ microLamports: 50_000n }),",
            "];",
            "// append to the transaction message"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The compute budget instructions were appended after the swap and a rule required them first.",
          "The units were passed as a number instead of a bigint and the type check failed.",
          "A helper package was imported from the wrong scope and the builder was not found."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Install @solana-program/compute-budget and import the instruction builders from it.",
          "Pass units and microLamports as bigint values.",
          "Prepend the compute budget instructions to the message before the program instructions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I add compute budget instructions in @solana/kit?",
        "a": "The compute budget helpers live in @solana-program/compute-budget, which exports instruction builders for setComputeUnitLimit and setComputeUnitPrice as kit instruction objects. You append them to the message before other instructions so the transaction carries the limit and the price per unit."
      },
      {
        "q": "What unit is microLamports?",
        "a": "It is micro-lamports per compute unit, so 1,000,000 is one lamport per CU."
      },
      {
        "q": "Does kit add compute budget automatically?",
        "a": "No, you append the instructions yourself when you need a limit or price."
      },
      {
        "q": "Can I add both limit and price?",
        "a": "Yes, one of each is allowed and both are usually set together."
      }
    ],
    "links": [
      {
        "h": "/errors/cannot-read-properties-of-undefined.html",
        "t": "Cannot read properties of undefined",
        "d": "Where an undefined result usually comes from in a Solana client."
      },
      {
        "h": "/qa/crypto-soldev-solana-batch-parallel-transactions.html",
        "t": "How do I send many Solana transactions in parallel safely?",
        "d": "Transactions that write the same account cannot run in parallel on Solana, and every transaction shares the fee payer as a writable…"
      },
      {
        "h": "/qa/crypto-soldev-solana-system-program-err-custom.html",
        "t": "What do SystemProgram custom errors 0 to 8 mean?",
        "d": "System Program custom errors map to its SystemError enum: 0 AccountAlreadyInUse, 1 ResultWithNegativeLamports, 2 InvalidProgramId, 3…"
      }
    ]
  },
  {
    "slug": "solana-kit-sol-transfer-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I build a SOL transfer instruction with @solana/kit?",
    "shortQ": "The System Program helpers in @solana-program/system export getTransferSolInstruction, which takes the source signer, the destination address and the lamports as a bigint. Append it to a message with a fee payer and blockhash lifetime, sign and send, and the amount must be in lamports like any Solana amount.",
    "title": "@solana/kit SOL Transfer Instruction | AutoCat",
    "desc": "The System Program helpers in @solana-program/system export getTransferSolInstruction, which takes the source signer, the destination address and the lamports as a bigint.",
    "keywords": "solana kit sol transfer instruction, solana · solana kit & web3.js, how do i build a sol transfer instruction with @solana/kit",
    "lede": "Kit instruction builders for System Program take typed signers and bigint lamports and return an instruction object for the message builder.",
    "short": [
      {
        "b": "In short.",
        "t": "The System Program helpers in @solana-program/system export getTransferSolInstruction, which takes the source signer, the destination address and the lamports as a bigint."
      },
      {
        "b": "Usual trigger.",
        "t": "The amount was passed in SOL instead of lamports and the transfer was one billionth of the intended value."
      },
      {
        "b": "How to resolve it.",
        "t": "Pass lamports as bigint and convert from SOL by multiplying by 1_000_000_000n."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "Kit instruction builders for System Program take typed signers and bigint lamports and return an instruction object for the message builder."
        ],
        "code": {
          "lines": [
            "import { getTransferSolInstruction } from '@solana-program/system';",
            "const ix = getTransferSolInstruction({",
            "  source: payer,",
            "  destination: recipient,",
            "  amount: 1_000_000n, // 0.001 SOL",
            "});"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The amount was passed in SOL instead of lamports and the transfer was one billionth of the intended value.",
          "The source was an Address rather than a signer and the instruction cannot sign.",
          "The destination was an invalid address string and the conversion failed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass lamports as bigint and convert from SOL by multiplying by 1_000_000_000n.",
          "Pass the source as a TransactionSigner and the destination as an Address.",
          "Convert and validate the recipient address with the address() helper."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I build a SOL transfer instruction with @solana/kit?",
        "a": "The System Program helpers in @solana-program/system export getTransferSolInstruction, which takes the source signer, the destination address and the lamports as a bigint. Append it to a message with a fee payer and blockhash lifetime, sign and send, and the amount must be in lamports like any Solana amount."
      },
      {
        "q": "Does the instruction create the destination account?",
        "a": "No, the System Program transfer credits lamports to an existing account."
      },
      {
        "q": "Is bigint required for the amount?",
        "a": "Kit uses bigint for lamports amounts to avoid JavaScript number precision limits."
      },
      {
        "q": "Can I send to myself?",
        "a": "Yes, a transfer to your own address is valid but pointless except in tests."
      }
    ],
    "links": [
      {
        "h": "/errors/cannot-read-properties-of-undefined.html",
        "t": "Cannot read properties of undefined",
        "d": "Where an undefined result usually comes from in a Solana client."
      },
      {
        "h": "/qa/crypto-soldev-helius-enhanced-transactions-api.html",
        "t": "How do I get readable Solana transaction history from Helius?",
        "d": "Call the Helius Enhanced Transactions API at /v0/addresses/{address}/transactions with your API key. It returns parsed transactions with a…"
      },
      {
        "h": "/qa/crypto-soldev-access-violation-program-failure.html",
        "t": "What causes 'Program failed to complete: Access violation'?",
        "d": "An access violation means the SBF program touched memory the VM does not allow: an out-of-bounds slice, a misaligned or invalid pointer, an…"
      }
    ]
  },
  {
    "slug": "solana-kit-spl-token-transfer-source-signer",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I send an SPL token with @solana-program/token in kit?",
    "shortQ": "The @solana-program/token package exports instruction builders for SPL Token such as getTransferCheckedInstruction and getCreateAssociatedTokenIdempotentInstruction, which take account addresses and signers as kit types. For Token-2022 use the token-2022 package, or the interface approach, because the program id and some account lists differ.",
    "title": "@solana-program/token: SPL Transfer Helpers | AutoCat",
    "desc": "The @solana-program/token package exports instruction builders for SPL Token such as getTransferCheckedInstruction and getCreateAssociatedTokenIdempotentInstruction, which take account addresses and…",
    "keywords": "solana kit spl token transfer, solana · solana kit & web3.js, how do i send an spl token with @solana-program/token in kit",
    "lede": "Token helpers are separate program packages in kit, and you pick the one that matches the token's owning program.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The @solana-program/token package exports instruction builders for SPL Token such as getTransferCheckedInstruction and getCreateAssociatedTokenIdempotentInstruction, which take account addresses and signers as kit types."
      },
      {
        "b": "Common trigger.",
        "t": "The token was a Token-2022 mint and the classic token package instruction was rejected."
      },
      {
        "b": "What fixes it.",
        "t": "Use @solana-program/token-2022 for Token-2022 mints or an interface helper for either program."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Token helpers are separate program packages in kit, and you pick the one that matches the token's owning program."
        ],
        "code": {
          "lines": [
            "import { getTransferCheckedInstruction, getCreateAssociatedTokenIdempotentInstruction } from '@solana-program/token';",
            "const ixs = [",
            "  getCreateAssociatedTokenIdempotentInstruction({ payer, ata, owner, mint }),",
            "  getTransferCheckedInstruction({ source: fromAta, mint, destination: toAta, authority: owner, amount: 1_000_000n, decimals: 6 }),",
            "];"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token was a Token-2022 mint and the classic token package instruction was rejected.",
          "The decimals passed to TransferChecked did not match the mint and the program returned a mismatch error.",
          "The destination associated token account was not created and the transfer failed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use @solana-program/token-2022 for Token-2022 mints or an interface helper for either program.",
          "Read decimals from the mint account and pass the same value to TransferChecked.",
          "Add an idempotent create instruction for the destination token account before the transfer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I send an SPL token with @solana-program/token in kit?",
        "a": "The @solana-program/token package exports instruction builders for SPL Token such as getTransferCheckedInstruction and getCreateAssociatedTokenIdempotentInstruction, which take account addresses and signers as kit types. For Token-2022 use the token-2022 package, or the interface approach, because the program id and some account lists differ."
      },
      {
        "q": "What is the interface package for both programs?",
        "a": "@solana-program/token-2022 includes helpers that can target either program through the token program account."
      },
      {
        "q": "Can I batch the create and transfer?",
        "a": "Yes, append both instructions to the same message so they execute in order."
      },
      {
        "q": "Do I need the mint account for a simple transfer?",
        "a": "TransferChecked requires it; plain transfer does not check decimals."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/crypto-soldev-solana-system-program-err-custom.html",
        "t": "What do SystemProgram custom errors 0 to 8 mean?",
        "d": "System Program custom errors map to its SystemError enum: 0 AccountAlreadyInUse, 1 ResultWithNegativeLamports, 2 InvalidProgramId, 3…"
      },
      {
        "h": "/qa/crypto-soldev-metaplex-core-asset-fetch-api.html",
        "t": "How do I fetch a Metaplex Core asset's data with the SDK?",
        "d": "Install the Metaplex Core library and Umi, configure an RPC endpoint and signer, then call fetchAsset(umi, assetAddress) from…"
      }
    ]
  },
  {
    "slug": "solana-web3js-confirm-transaction-strategy",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I confirm a transaction with web3.js Connection.confirmTransaction?",
    "shortQ": "In web3.js v1 Connection.confirmTransaction accepts a blockhash plus lastValidBlockHeight strategy, which waits until the signature is confirmed or the block height passes the deadline and returns an error. The older form takes only a signature string and waits with the connection's own timeout, which is less precise and can miss expiry.",
    "title": "web3.js confirmTransaction: Blockhash Strategy | AutoCat",
    "desc": "In web3.js v1 Connection.confirmTransaction accepts a blockhash plus lastValidBlockHeight strategy, which waits until the signature is confirmed or the block height passes the deadline and returns an…",
    "keywords": "solana web3js confirm transaction strategy, solana · solana kit & web3.js, how do i confirm a transaction with web3.js connection.confirmtransaction",
    "lede": "The blockhash strategy ties confirmation to the same blockhash the transaction was built with, so it can detect expiry accurately.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In web3.js v1 Connection.confirmTransaction accepts a blockhash plus lastValidBlockHeight strategy, which waits until the signature is confirmed or the block height passes the deadline and returns an error."
      },
      {
        "b": "Most common cause.",
        "t": "The signature was confirmed without the blockhash strategy and the call waited beyond the transaction's validity."
      },
      {
        "b": "The fix.",
        "t": "Use the blockhash strategy with the same blockhash the transaction was signed with."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The blockhash strategy ties confirmation to the same blockhash the transaction was built with, so it can detect expiry accurately."
        ],
        "code": {
          "lines": [
            "const latest = await connection.getLatestBlockhash();",
            "const sig = await connection.sendRawTransaction(tx.serialize());",
            "const res = await connection.confirmTransaction({ signature: sig, ...latest }, 'confirmed');",
            "if (res.value.err) throw new Error(JSON.stringify(res.value.err));"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The signature was confirmed without the blockhash strategy and the call waited beyond the transaction's validity.",
          "The result's value.err was not checked and a failed transaction was treated as success.",
          "The blockhash was fetched before building the transaction and a different one was used for confirmation."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the blockhash strategy with the same blockhash the transaction was signed with.",
          "Check res.value.err after the confirmation call returns.",
          "Pass confirmed or finalized commitment consistent with your app's needs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I confirm a transaction with web3.js Connection.confirmTransaction?",
        "a": "In web3.js v1 Connection.confirmTransaction accepts a blockhash plus lastValidBlockHeight strategy, which waits until the signature is confirmed or the block height passes the deadline and returns an error. The older form takes only a signature string and waits with the connection's own timeout, which is less precise and can miss expiry."
      },
      {
        "q": "Does confirmTransaction throw if the transaction fails?",
        "a": "It resolves with an error in value.err for a failed transaction, so check that field."
      },
      {
        "q": "What happens at expiry?",
        "a": "The call returns a block height exceeded error when the blockhash's validity ends."
      },
      {
        "q": "Is a websocket used under the hood?",
        "a": "Yes, v1 confirmTransaction subscribes to signature notifications on the connection's websocket."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-invalid-params-32602.html",
        "t": "JSON-RPC invalid params -32602",
        "d": "A Solana RPC method received the wrong parameter shape."
      },
      {
        "h": "/qa/crypto-soldev-metaplex-core-asset-fetch-api.html",
        "t": "How do I fetch a Metaplex Core asset's data with the SDK?",
        "d": "Install the Metaplex Core library and Umi, configure an RPC endpoint and signer, then call fetchAsset(umi, assetAddress) from…"
      },
      {
        "h": "/qa/crypto-soldev-access-violation-program-failure.html",
        "t": "What causes 'Program failed to complete: Access violation'?",
        "d": "An access violation means the SBF program touched memory the VM does not allow: an out-of-bounds slice, a misaligned or invalid pointer, an…"
      }
    ]
  },
  {
    "slug": "solana-web3js-versioned-transaction-sign",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I sign and send a VersionedTransaction in web3.js v1?",
    "shortQ": "A VersionedTransaction wraps a compiled message, including a v0 message with lookup tables, and you call tx.sign([signers]) which fills the signature slots in order, then send the serialized bytes with sendRawTransaction. The signers must include the fee payer and every required signer in the same order as the message's signer list.",
    "title": "web3.js v1: Sign and Send VersionedTransaction | AutoCat",
    "desc": "A VersionedTransaction wraps a compiled message, including a v0 message with lookup tables, and you call tx.sign([signers]) which fills the signature slots in order, then send the serialized bytes…",
    "keywords": "solana web3js versioned transaction sign, solana · solana kit & web3.js, how do i sign and send a versionedtransaction in web3.js v1",
    "lede": "VersionedTransaction carries its own message and signature slots, and the legacy Transaction class cannot serialize a v0 message.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A VersionedTransaction wraps a compiled message, including a v0 message with lookup tables, and you call tx.sign([signers]) which fills the signature slots in order, then send the serialized bytes with sendRawTransaction."
      },
      {
        "b": "Why it happens.",
        "t": "The legacy Transaction class was used to wrap a v0 message and serialization failed."
      },
      {
        "b": "What to do.",
        "t": "Wrap the compiled message in VersionedTransaction before signing."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "VersionedTransaction carries its own message and signature slots, and the legacy Transaction class cannot serialize a v0 message."
        ],
        "code": {
          "lines": [
            "const messageV0 = new TransactionMessage({ payerKey, recentBlockhash, instructions }).compileToV0Message([table]);",
            "const tx = new VersionedTransaction(messageV0);",
            "tx.sign([payer]);",
            "const sig = await connection.sendRawTransaction(tx.serialize());"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The legacy Transaction class was used to wrap a v0 message and serialization failed.",
          "A required signer was missing from the sign array and the transaction had an empty signature slot.",
          "The lookup table was not passed to compileToV0Message so the message was built with static keys only."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wrap the compiled message in VersionedTransaction before signing.",
          "Pass every required signer to tx.sign and confirm the fee payer is among them.",
          "Pass the fetched lookup table accounts to compileToV0Message."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I sign and send a VersionedTransaction in web3.js v1?",
        "a": "A VersionedTransaction wraps a compiled message, including a v0 message with lookup tables, and you call tx.sign([signers]) which fills the signature slots in order, then send the serialized bytes with sendRawTransaction. The signers must include the fee payer and every required signer in the same order as the message's signer list."
      },
      {
        "q": "Can I send a VersionedTransaction to a legacy RPC?",
        "a": "Yes, the RPC accepts the serialized versioned transaction bytes as base64."
      },
      {
        "q": "Does tx.sign mutate the transaction?",
        "a": "Yes, it writes the signatures into the transaction's signature slots."
      },
      {
        "q": "How do I get the signature before sending?",
        "a": "It is the first signature in tx.signatures encoded in base58."
      }
    ],
    "links": [
      {
        "h": "/errors/invalid-account-data.html",
        "t": "Invalid account data",
        "d": "The account buffer does not fit the layout being decoded."
      },
      {
        "h": "/qa/crypto-soldev-gettransactioncount-block-count.html",
        "t": "What does getTransactionCount count on Solana?",
        "d": "getTransactionCount returns the cumulative number of transactions the ledger has processed up to the node's current point. It is a running…"
      },
      {
        "h": "/qa/crypto-soldev-system-close-account-rent.html",
        "t": "How do I close a system account and get its rent back?",
        "d": "The System Program has no close instruction. A system-owned account with zero data holds its lamports, so send the full balance out with…"
      }
    ]
  },
  {
    "slug": "solana-web3js-get-associated-token-address",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I derive an associated token account address in web3.js?",
    "shortQ": "The SPL associated token account helper getAssociatedTokenAddress derives the address from the owner, the mint and the token program id, with allowOwnerOffCurve for owner addresses that are PDAs. If the mint is a Token-2022 mint you must pass TOKEN_2022_PROGRAM_ID so the derivation uses the right program id.",
    "title": "web3.js getAssociatedTokenAddress Derivation | AutoCat",
    "desc": "The SPL associated token account helper getAssociatedTokenAddress derives the address from the owner, the mint and the token program id, with allowOwnerOffCurve for owner addresses that are PDAs.",
    "keywords": "solana web3js get associated token, solana · solana kit & web3.js, how do i derive an associated token account address in web3.js",
    "lede": "The ATA address is a PDA of the associated token program with the owner, token program and mint as seeds.",
    "short": [
      {
        "b": "In short.",
        "t": "The SPL associated token account helper getAssociatedTokenAddress derives the address from the owner, the mint and the token program id, with allowOwnerOffCurve for owner addresses that are PDAs."
      },
      {
        "b": "Usual trigger.",
        "t": "The default token program was used for a Token-2022 mint and the derived address was for the wrong program."
      },
      {
        "b": "How to resolve it.",
        "t": "Pass the mint's token program id explicitly when deriving the account."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The ATA address is a PDA of the associated token program with the owner, token program and mint as seeds."
        ],
        "code": {
          "lines": [
            "import { getAssociatedTokenAddress } from '@solana/spl-token';",
            "const ata = await getAssociatedTokenAddress(mint, owner, true, TOKEN_2022_PROGRAM_ID);",
            "// create: createAssociatedTokenAccountIdempotentInstruction",
            "// allowOwnerOffCurve true only when owner is a PDA"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The default token program was used for a Token-2022 mint and the derived address was for the wrong program.",
          "An off-curve owner PDA was passed without allowOwnerOffCurve and the derivation threw.",
          "The owner was passed as the fee payer rather than the account owner and the address did not match."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass the mint's token program id explicitly when deriving the account.",
          "Set allowOwnerOffCurve true only for PDA owners.",
          "Verify the derived account exists with getAccountInfo before transferring."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I derive an associated token account address in web3.js?",
        "a": "The SPL associated token account helper getAssociatedTokenAddress derives the address from the owner, the mint and the token program id, with allowOwnerOffCurve for owner addresses that are PDAs. If the mint is a Token-2022 mint you must pass TOKEN_2022_PROGRAM_ID so the derivation uses the right program id."
      },
      {
        "q": "Is the ATA the same for a mint on both token programs?",
        "a": "No, the program id is part of the seeds, so the address differs for SPL Token and Token-2022."
      },
      {
        "q": "What does allowOwnerOffCurve do?",
        "a": "It allows deriving an address for an owner that is a PDA rather than a normal wallet key."
      },
      {
        "q": "Can a wallet have more than one ATA for a mint?",
        "a": "Only one canonical ATA exists per owner, mint and program id."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/crypto-soldev-getsignaturestatuses-history-null.html",
        "t": "Why does getSignatureStatuses return null for an old transaction?",
        "d": "By default getSignatureStatuses only searches the node's recent status cache, so a signature older than that window comes back null even…"
      },
      {
        "h": "/qa/crypto-soldev-helius-webhook-setup-auth.html",
        "t": "How do I set up a Helius webhook for incoming transfers?",
        "d": "Create a webhook with the Helius API: POST /v0/webhooks with your API key, the webhookURL, the transactionTypes to send, the…"
      }
    ]
  },
  {
    "slug": "solana-web3js-createwithseed-vs-findprogramaddress",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "What is the difference between PublicKey.createWithSeed and findProgramAddress?",
    "shortQ": "PublicKey.createWithSeed derives an address from a base public key, a seed string and a program id using a hash, without a bump search, and it needs the base key to sign when the account is created. findProgramAddress finds an off-curve address for arbitrary seeds by searching bumps 255 down to 0, and the resulting PDA can be signed only by its program. Use createWithSeed when you need an address derived from an existing signer's key, and findProgramAddress for program-owned accounts.",
    "title": "createWithSeed vs findProgramAddress on Solana | AutoCat",
    "desc": "PublicKey.createWithSeed derives an address from a base public key, a seed string and a program id using a hash, without a bump search, and it needs the base key to sign when the account is created.",
    "keywords": "solana web3js createwithseed vs findprogramaddress, solana · solana kit & web3.js, what is the difference between publickey.createwithseed and findprogramaddress",
    "lede": "createWithSeed ties an address to a base signer and a string, while findProgramAddress returns the canonical off-curve address for arbitrary seeds.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "PublicKey.createWithSeed derives an address from a base public key, a seed string and a program id using a hash, without a bump search, and it needs the base key to sign when the account is created."
      },
      {
        "b": "Common trigger.",
        "t": "createWithSeed was used expecting a program-signed address but the base key still had to sign the creation."
      },
      {
        "b": "What fixes it.",
        "t": "Use createWithSeed when a signer's base key plus a seed should deterministically derive a new account."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "createWithSeed ties an address to a base signer and a string, while findProgramAddress returns the canonical off-curve address for arbitrary seeds."
        ],
        "code": {
          "lines": [
            "PublicKey.createWithSeed({ fromPublicKey, seed: 'vault-1', programId });",
            "// needs fromPublicKey signature to createAccountWithSeed",
            "PublicKey.findProgramAddressSync([Buffer.from('vault'), seedBytes], programId);",
            "// returns [pda, bump], signed by invoke_signed only"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "createWithSeed was used expecting a program-signed address but the base key still had to sign the creation.",
          "findProgramAddress was called without the bump and the address was on curve or mismatched.",
          "A seed longer than the maximum was passed to createWithSeed and the instruction failed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use createWithSeed when a signer's base key plus a seed should deterministically derive a new account.",
          "Use findProgramAddress for accounts owned and signed by the program, and store or derive the canonical bump.",
          "Check seed length limits, such as 32 bytes for createWithSeed, before deriving."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between PublicKey.createWithSeed and findProgramAddress?",
        "a": "PublicKey.createWithSeed derives an address from a base public key, a seed string and a program id using a hash, without a bump search, and it needs the base key to sign when the account is created. findProgramAddress finds an off-curve address for arbitrary seeds by searching bumps 255 down to 0, and the resulting PDA can be signed only by its program. Use createWithSeed when you need an address derived from an existing signer's key, and findProgramAddress for program-owned accounts."
      },
      {
        "q": "Is the createWithSeed address off curve?",
        "a": "Not necessarily; the address is a hash and the base key must sign its creation."
      },
      {
        "q": "Can a createWithSeed address be signed by a program?",
        "a": "No, a createWithSeed account is created with the base signer's authority, not program-signed like a PDA."
      },
      {
        "q": "Does findProgramAddress return the bump?",
        "a": "Yes, findProgramAddress returns both the PDA and the bump byte it used to produce that off-curve address."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/crypto-soldev-solana-fee-too-low-retry-strategy.html",
        "t": "How do I retry a Solana transaction without double-spending?",
        "d": "While the blockhash is still valid, resend the exact same signed transaction bytes: same signature means the cluster deduplicates any copy…"
      },
      {
        "h": "/qa/crypto-soldev-transaction-size-check-1232.html",
        "t": "How do I measure a Solana transaction's serialized size?",
        "d": "Serialize the transaction and check the byte length. A Solana transaction, legacy or versioned, must fit in a 1232-byte packet, which…"
      }
    ]
  },
  {
    "slug": "solana-web3js-keypair-from-secret-key",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I create a web3.js Keypair from a secret key array or a base58 string?",
    "shortQ": "Keypair.fromSecretKey takes a 64-byte Uint8Array, which is the 32-byte seed followed by the 32-byte public key, while a wallet export is usually a JSON array of those 64 numbers or a base58 string of the same bytes. To convert a base58 string, decode it with bs58 first, and a 32-byte seed alone must be expanded through Keypair.fromSeed.",
    "title": "web3.js Keypair from Secret Key or Base58 | AutoCat",
    "desc": "Keypair.fromSecretKey takes a 64-byte Uint8Array, which is the 32-byte seed followed by the 32-byte public key, while a wallet export is usually a JSON array of those 64 numbers or a base58 string of…",
    "keywords": "solana web3js keypair from secret, solana · solana kit & web3.js, how do i create a web3.js keypair from a secret key array or a base58 string",
    "lede": "web3.js expects the full 64-byte secret key in a Uint8Array, so exports from wallets need to be decoded into that shape first.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Keypair.fromSecretKey takes a 64-byte Uint8Array, which is the 32-byte seed followed by the 32-byte public key, while a wallet export is usually a JSON array of those 64 numbers or a base58 string of the same bytes."
      },
      {
        "b": "Most common cause.",
        "t": "A 32-byte seed was passed to fromSecretKey and it threw an invalid secret key length error."
      },
      {
        "b": "The fix.",
        "t": "Parse the JSON array to a Uint8Array and pass all 64 bytes to fromSecretKey."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "web3.js expects the full 64-byte secret key in a Uint8Array, so exports from wallets need to be decoded into that shape first."
        ],
        "code": {
          "lines": [
            "const raw = Uint8Array.from(JSON.parse(fs.readFileSync('id.json', 'utf8')));",
            "const kp = Keypair.fromSecretKey(raw);            // 64 bytes",
            "const kp2 = Keypair.fromSeed(raw.slice(0, 32));   // 32-byte seed",
            "const fromB58 = Keypair.fromSecretKey(bs58.decode(secret));"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A 32-byte seed was passed to fromSecretKey and it threw an invalid secret key length error.",
          "A base58 string was passed directly to fromSecretKey instead of after decoding.",
          "The keypair JSON file was read as a string and not parsed into a byte array."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Parse the JSON array to a Uint8Array and pass all 64 bytes to fromSecretKey.",
          "Use fromSeed for a 32-byte seed or decode a base58 secret key with bs58 first.",
          "Verify the derived public key matches the expected address before signing anything."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create a web3.js Keypair from a secret key array or a base58 string?",
        "a": "Keypair.fromSecretKey takes a 64-byte Uint8Array, which is the 32-byte seed followed by the 32-byte public key, while a wallet export is usually a JSON array of those 64 numbers or a base58 string of the same bytes. To convert a base58 string, decode it with bs58 first, and a 32-byte seed alone must be expanded through Keypair.fromSeed."
      },
      {
        "q": "Why is the secret key 64 bytes?",
        "a": "It stores the 32-byte seed plus the 32-byte public key derived from it."
      },
      {
        "q": "Is a seed phrase the same as a secret key?",
        "a": "No, a mnemonic must be turned into a seed and derived into a keypair; web3.js does not do that directly."
      },
      {
        "q": "Can I log the keypair?",
        "a": "No, never log or print the secret key; keep it in memory and out of logs."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-invalid-params-32602.html",
        "t": "JSON-RPC invalid params -32602",
        "d": "A Solana RPC method received the wrong parameter shape."
      },
      {
        "h": "/qa/crypto-soldev-solana-transaction-decode-call.html",
        "t": "How do I decode a raw Solana transaction from a wallet?",
        "d": "Deserialize the base64 or base58 bytes with Transaction.from for legacy transactions or VersionedTransaction.deserialize for versioned…"
      },
      {
        "h": "/qa/crypto-soldev-gettransactioncount-block-count.html",
        "t": "What does getTransactionCount count on Solana?",
        "d": "getTransactionCount returns the cumulative number of transactions the ledger has processed up to the node's current point. It is a running…"
      }
    ]
  },
  {
    "slug": "solana-web3js-buffer-layout-decode",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I decode an account with BufferLayout in web3.js?",
    "shortQ": "In web3.js v1 BufferLayout from @solana/buffer-layout describes each field as a Struct or primitive layout with a length, and after defining the layout you call layout.decode(account.data) to get a typed object. Exports like u64 return BN objects, so convert them to strings or numbers for display rather than relying on JavaScript number math.",
    "title": "web3.js BufferLayout Account Decode | AutoCat",
    "desc": "In web3.js v1 BufferLayout from @solana/buffer-layout describes each field as a Struct or primitive layout with a length, and after defining the layout you call layout.decode(account.data) to get a…",
    "keywords": "solana web3js buffer layout decode, solana · solana kit & web3.js, how do i decode an account with bufferlayout in web3.js",
    "lede": "BufferLayout maps bytes to named fields, and the decoded integer types follow bn.js conventions for 64-bit values.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "In web3.js v1 BufferLayout from @solana/buffer-layout describes each field as a Struct or primitive layout with a length, and after defining the layout you call layout.decode(account.data) to get a typed object."
      },
      {
        "b": "Why it happens.",
        "t": "The layout omitted a field or had the wrong order and the decoded values were shifted."
      },
      {
        "b": "What to do.",
        "t": "Define fields in the exact order and types the account uses."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "BufferLayout maps bytes to named fields, and the decoded integer types follow bn.js conventions for 64-bit values."
        ],
        "code": {
          "lines": [
            "import { struct, u8, u64 } from '@solana/buffer-layout';",
            "const layout = struct([ u8('version'), u64('amount') ]);",
            "const data = layout.decode(accountInfo.data);",
            "console.log(data.amount.toString());"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The layout omitted a field or had the wrong order and the decoded values were shifted.",
          "A u64 was printed as a JS number and larger values were shown rounded.",
          "The data buffer came from a Token-2022 account with extra bytes and the layout did not match."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Define fields in the exact order and types the account uses.",
          "Convert BN values with toString for display and use BN arithmetic for amounts.",
          "Check the account's data length and owner before applying a layout."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I decode an account with BufferLayout in web3.js?",
        "a": "In web3.js v1 BufferLayout from @solana/buffer-layout describes each field as a Struct or primitive layout with a length, and after defining the layout you call layout.decode(account.data) to get a typed object. Exports like u64 return BN objects, so convert them to strings or numbers for display rather than relying on JavaScript number math."
      },
      {
        "q": "Is BufferLayout deprecated?",
        "a": "It still works in v1 projects; newer code often uses @solana/codecs from kit instead."
      },
      {
        "q": "What does decode return for an address field?",
        "a": "A PublicKey instance when the field is defined with a publicKey layout."
      },
      {
        "q": "Can I decode only part of the data?",
        "a": "Yes, you can define a layout over a slice of the account data at an offset."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/crypto-soldev-program-signatures-getsignatures.html",
        "t": "How do I list recent transactions that touched a program address?",
        "d": "Call getSignaturesForAddress with the program's ID as the address. Any transaction that invoked the program includes its program ID in the…"
      },
      {
        "h": "/qa/crypto-soldev-max-writable-accounts-lock.html",
        "t": "What causes 'Too many account locks' (TooManyAccountLocks) on Solana?",
        "d": "A transaction failed with TooManyAccountLocks because its message references more accounts than the cluster's lock limit. Since the…"
      }
    ]
  },
  {
    "slug": "solana-web3js-onaccountchange-unsubscribe",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I stop an onAccountChange subscription in web3.js?",
    "shortQ": "connection.onAccountChange returns a subscription id number, and you pass that id to connection.removeAccountChangeListener to unsubscribe, or use the returned emitter's removeAllListeners. If you do not unsubscribe, the websocket keeps sending updates and the callback holds references, which leaks memory in long-running apps.",
    "title": "web3.js onAccountChange: Unsubscribe by id | AutoCat",
    "desc": "connection.onAccountChange returns a subscription id number, and you pass that id to connection.removeAccountChangeListener to unsubscribe, or use the returned emitter's removeAllListeners.",
    "keywords": "solana web3js onaccountchange unsubscribe, solana · solana kit & web3.js, how do i stop an onaccountchange subscription in web3.js",
    "lede": "Subscriptions are per connection and per id, so the id returned at subscribe time is what the remove call needs.",
    "short": [
      {
        "b": "In short.",
        "t": "connection.onAccountChange returns a subscription id number, and you pass that id to connection.removeAccountChangeListener to unsubscribe, or use the returned emitter's removeAllListeners."
      },
      {
        "b": "Usual trigger.",
        "t": "The subscription was stored and never removed, so updates kept arriving after the component unmounted."
      },
      {
        "b": "How to resolve it.",
        "t": "Store the subscription id and call removeAccountChangeListener on cleanup."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Subscriptions are per connection and per id, so the id returned at subscribe time is what the remove call needs."
        ],
        "code": {
          "lines": [
            "const subId = connection.onAccountChange(pubkey, (info) => { ... }, 'confirmed');",
            "await connection.removeAccountChangeListener(subId);",
            "// the returned emitter also supports removeAllListeners()"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The subscription was stored and never removed, so updates kept arriving after the component unmounted.",
          "The code passed the public key to the remove call instead of the subscription id.",
          "The connection was recreated and the old subscription id no longer existed on the new one."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Store the subscription id and call removeAccountChangeListener on cleanup.",
          "Use the same connection instance to subscribe and unsubscribe.",
          "Remove subscriptions before closing or replacing the connection."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I stop an onAccountChange subscription in web3.js?",
        "a": "connection.onAccountChange returns a subscription id number, and you pass that id to connection.removeAccountChangeListener to unsubscribe, or use the returned emitter's removeAllListeners. If you do not unsubscribe, the websocket keeps sending updates and the callback holds references, which leaks memory in long-running apps."
      },
      {
        "q": "Are subscriptions tied to the connection?",
        "a": "Yes, a subscription belongs to the websocket connection that created it and is dropped when that connection closes."
      },
      {
        "q": "Can I re-use a subscription id?",
        "a": "No, each subscribe call returns a new subscription id, so store the id from the call you want to remove."
      },
      {
        "q": "What happens to subscriptions when the websocket reconnects?",
        "a": "v1's connection may resubscribe on reconnect; check the subscription's active state."
      }
    ],
    "links": [
      {
        "h": "/errors/invalid-account-data.html",
        "t": "Invalid account data",
        "d": "The account buffer does not fit the layout being decoded."
      },
      {
        "h": "/qa/crypto-soldev-gettransaction-meta-err-failed.html",
        "t": "Where do I see why a landed Solana transaction failed in getTransaction?",
        "d": "A transaction that landed but failed still has a getTransaction result; its meta.err field holds the error object, such as an…"
      },
      {
        "h": "/qa/crypto-soldev-gettransactioncount-block-count.html",
        "t": "What does getTransactionCount count on Solana?",
        "d": "getTransactionCount returns the cumulative number of transactions the ledger has processed up to the node's current point. It is a running…"
      }
    ]
  },
  {
    "slug": "solana-web3js-stale-read-after-confirm",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "Why does a read right after confirmation still show the old state?",
    "shortQ": "After a confirmed transaction, the next getAccountInfo or getBalance call may land on a node that has not applied the block yet or read at processed commitment, so it returns the previous state. Wait for the same commitment level as your read or fetch the account at the slot of the transaction's confirmation, and use confirmed reads consistently.",
    "title": "Stale Read After Confirmed Transaction | AutoCat",
    "desc": "After a confirmed transaction, the next getAccountInfo or getBalance call may land on a node that has not applied the block yet or read at processed commitment, so it returns the previous state.",
    "keywords": "solana web3js stale read after, solana · solana kit & web3.js, why does a read right after confirmation still show the old state",
    "lede": "A confirmed transaction is on a specific bank, while a read can hit any node and any commitment level, so the two can briefly disagree.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "After a confirmed transaction, the next getAccountInfo or getBalance call may land on a node that has not applied the block yet or read at processed commitment, so it returns the previous state."
      },
      {
        "b": "Common trigger.",
        "t": "The read was made at processed commitment while the confirmation was at confirmed."
      },
      {
        "b": "What fixes it.",
        "t": "Use confirmed commitment for both the confirmation and the read."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "A confirmed transaction is on a specific bank, while a read can hit any node and any commitment level, so the two can briefly disagree."
        ],
        "code": {
          "lines": [
            "const tx = await connection.confirmTransaction({ signature, ...latest }, 'confirmed');",
            "// read with the same commitment",
            "const info = await connection.getAccountInfo(pubkey, 'confirmed');",
            "// or read at the tx's slot by comparing context.slot"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The read was made at processed commitment while the confirmation was at confirmed.",
          "The RPC provider load-balanced the read to a node a block behind.",
          "The transaction confirmed but the app read a cached value from before it."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use confirmed commitment for both the confirmation and the read.",
          "Retry the read until the response's context.slot is at or above the transaction slot.",
          "Invalidate any client cache after a confirmed transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a read right after confirmation still show the old state?",
        "a": "After a confirmed transaction, the next getAccountInfo or getBalance call may land on a node that has not applied the block yet or read at processed commitment, so it returns the previous state. Wait for the same commitment level as your read or fetch the account at the slot of the transaction's confirmation, and use confirmed reads consistently."
      },
      {
        "q": "Does finality fix the issue?",
        "a": "Reading at finalized avoids seeing unconfirmed state but is slower and lags by minutes."
      },
      {
        "q": "Is the transaction actually lost?",
        "a": "No, the transaction is confirmed; only the read's view is behind."
      },
      {
        "q": "Why does processed differ from confirmed?",
        "a": "Processed is the latest state before it is voted on, while confirmed has been voted on by validators."
      }
    ],
    "links": [
      {
        "h": "/errors/invalid-account-data.html",
        "t": "Invalid account data",
        "d": "The account buffer does not fit the layout being decoded."
      },
      {
        "h": "/qa/crypto-soldev-jsonparsed-token-2022-fail.html",
        "t": "Why does jsonParsed fail on a Token-2022 account?",
        "d": "jsonParsed output for Token-2022 depends on the RPC node supporting that extension's decoder. Older nodes or providers without Token-2022…"
      },
      {
        "h": "/qa/crypto-soldev-different-commitment-per-method.html",
        "t": "Why do Solana RPC methods accept different commitment levels?",
        "d": "Commitment tells a node which confirmation level to read state at: processed, confirmed or finalized. Each RPC method decides whether that…"
      }
    ]
  },
  {
    "slug": "solana-anchor-ts-program-methods-accounts",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I call an Anchor program from TypeScript with program.methods?",
    "shortQ": "In Anchor's TypeScript client you build a call as program.methods.instructionName(args).accounts({...}).rpc(), where the accounts object keys match the Accounts struct field names. Required accounts that are PDAs can be omitted when the IDL marks them with a seeds constraint, because Anchor derives them for you.",
    "title": "Anchor TS: program.methods Call Pattern | AutoCat",
    "desc": "In Anchor's TypeScript client you build a call as program.methods.instructionName(args).accounts({...}).rpc(), where the accounts object keys match the Accounts struct field names.",
    "keywords": "solana anchor ts program methods, solana · solana kit & web3.js, how do i call an anchor program from typescript with program.methods",
    "lede": "The Anchor client uses the IDL to encode arguments and resolve account addresses, so the field names in the accounts object must match the struct.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Anchor's TypeScript client you build a call as program.methods.instructionName(args).accounts({...}).rpc(), where the accounts object keys match the Accounts struct field names."
      },
      {
        "b": "Most common cause.",
        "t": "The accounts object keys did not match the struct field names and the client showed missing account errors."
      },
      {
        "b": "The fix.",
        "t": "Match the accounts object field names exactly to the on-chain Accounts struct."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The Anchor client uses the IDL to encode arguments and resolve account addresses, so the field names in the accounts object must match the struct."
        ],
        "code": {
          "lines": [
            "await program.methods.updateConfig(new BN(42))",
            "  .accounts({ config: configPda, authority: wallet.publicKey })",
            "  .rpc();",
            "// omit PDA accounts the IDL can derive:",
            "  .accounts({ authority: wallet.publicKey })"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The accounts object keys did not match the struct field names and the client showed missing account errors.",
          "A u64 argument was passed as a number and the Borsh encoder received an invalid value.",
          "The client connection's provider was not set on the Program instance."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Match the accounts object field names exactly to the on-chain Accounts struct.",
          "Pass 64-bit arguments as BN or bigint depending on the client types.",
          "Construct the Program with the AnchorProvider so it has a connection and wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I call an Anchor program from TypeScript with program.methods?",
        "a": "In Anchor's TypeScript client you build a call as program.methods.instructionName(args).accounts({...}).rpc(), where the accounts object keys match the Accounts struct field names. Required accounts that are PDAs can be omitted when the IDL marks them with a seeds constraint, because Anchor derives them for you."
      },
      {
        "q": "How do I get the transaction signature before sending?",
        "a": "Call .transaction() to build the transaction, then send it yourself and read the signature."
      },
      {
        "q": "Can I add remaining accounts?",
        "a": "Yes, use .remainingAccounts([...]) with the account metas the instruction expects."
      },
      {
        "q": "How do I simulate first?",
        "a": "Use .simulate() on the builder, which sends a simulation instead of a transaction."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-invalid-params-32602.html",
        "t": "JSON-RPC invalid params -32602",
        "d": "A Solana RPC method received the wrong parameter shape."
      },
      {
        "h": "/qa/crypto-soldev-web3js-v2-solana-kit-rpc.html",
        "t": "What replaced Connection in @solana/kit (web3.js v2)?",
        "d": "The @solana/kit library (formerly web3.js v2) replaces the Connection class with createSolanaRpc, a function that returns a typed client of…"
      },
      {
        "h": "/qa/crypto-soldev-gettransaction-meta-err-failed.html",
        "t": "Where do I see why a landed Solana transaction failed in getTransaction?",
        "d": "A transaction that landed but failed still has a getTransaction result; its meta.err field holds the error object, such as an…"
      }
    ]
  },
  {
    "slug": "solana-anchor-ts-event-listener",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I listen for Anchor events in TypeScript?",
    "shortQ": "Anchor's TypeScript client exposes program.addEventListener('EventName', callback) which listens on the connection's onLogs subscription and decodes the event from the program data logs. Because events are written to logs through the event CPI, the listener needs the event authority and program id in the instruction, and missed events during disconnects are not replayed by the listener.",
    "title": "Anchor TS: Listen to Program Events | AutoCat",
    "desc": "Anchor's TypeScript client exposes program.addEventListener('EventName', callback) which listens on the connection's onLogs subscription and decodes the event from the program data logs.",
    "keywords": "solana anchor ts event listener, solana · solana kit & web3.js, how do i listen for anchor events in typescript",
    "lede": "The client decodes event data from transaction logs, so the subscription is to logs of the program and the event must have been emitted on chain.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Anchor's TypeScript client exposes program.addEventListener('EventName', callback) which listens on the connection's onLogs subscription and decodes the event from the program data logs."
      },
      {
        "b": "Why it happens.",
        "t": "The event was never emitted because the instruction's event CPI failed with a program id mismatch."
      },
      {
        "b": "What to do.",
        "t": "Emit events from the program with the correct event authority and program id."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The client decodes event data from transaction logs, so the subscription is to logs of the program and the event must have been emitted on chain."
        ],
        "code": {
          "lines": [
            "const listener = program.addEventListener('SwapEvent', (event, slot, sig) => {",
            "  console.log(event.amount.toString(), sig);",
            "});",
            "await program.removeEventListener(listener);",
            "// or: connection.onLogs(programId, ...) + coder.events.decode"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The event was never emitted because the instruction's event CPI failed with a program id mismatch.",
          "The listener was attached to a different program id than the one that emitted the event.",
          "The app assumed the listener would replay events emitted while it was disconnected."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Emit events from the program with the correct event authority and program id.",
          "Attach the listener to the Program instance built with the right program id and provider.",
          "Backfill missed events from transaction history after reconnecting."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I listen for Anchor events in TypeScript?",
        "a": "Anchor's TypeScript client exposes program.addEventListener('EventName', callback) which listens on the connection's onLogs subscription and decodes the event from the program data logs. Because events are written to logs through the event CPI, the listener needs the event authority and program id in the instruction, and missed events during disconnects are not replayed by the listener."
      },
      {
        "q": "Are events delivered reliably?",
        "a": "Logs subscriptions can drop on websocket disconnects, so backfill from history for guarantees."
      },
      {
        "q": "Does the event listener cost RPC calls?",
        "a": "It opens a logs subscription and decodes matching log lines on each notification."
      },
      {
        "q": "Can I decode an event from a past transaction?",
        "a": "Yes, fetch the transaction logs and decode the program data with the event coder."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/crypto-soldev-jsonparsed-token-2022-fail.html",
        "t": "Why does jsonParsed fail on a Token-2022 account?",
        "d": "jsonParsed output for Token-2022 depends on the RPC node supporting that extension's decoder. Older nodes or providers without Token-2022…"
      },
      {
        "h": "/qa/crypto-soldev-solana-transaction-decode-call.html",
        "t": "How do I decode a raw Solana transaction from a wallet?",
        "d": "Deserialize the base64 or base58 bytes with Transaction.from for legacy transactions or VersionedTransaction.deserialize for versioned…"
      }
    ]
  },
  {
    "slug": "solana-anchor-ts-account-does-not-exist",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "Why does program.account.pool.fetch throw AccountDoesNotExist?",
    "shortQ": "program.account.pool.fetch throws when the account address does not exist or its discriminator does not match the Pool type, which usually means the PDA was derived with different seeds, the account was never initialized, or the program id used by the client is different from the deployed one. Use fetchNullable to get null instead of an exception and check the address and discriminator.",
    "title": "Anchor TS fetch: AccountDoesNotExist Fix | AutoCat",
    "desc": "program.account.pool.fetch throws when the account address does not exist or its discriminator does not match the Pool type, which usually means the PDA was derived with different seeds, the account…",
    "keywords": "solana anchor ts account does, solana · solana kit & web3.js, why does program.account.pool.fetch throw accountdoesnotexist",
    "lede": "Anchor's fetch reads the account and checks its 8-byte discriminator against the IDL type before decoding.",
    "short": [
      {
        "b": "In short.",
        "t": "program.account.pool.fetch throws when the account address does not exist or its discriminator does not match the Pool type, which usually means the PDA was derived with different seeds, the account was never initialized, or the program id used by the client is different from the deployed one."
      },
      {
        "b": "Usual trigger.",
        "t": "The PDA was derived with the client's program id, which differed from the deployed program id."
      },
      {
        "b": "How to resolve it.",
        "t": "Use fetchNullable and handle null explicitly."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "Anchor's fetch reads the account and checks its 8-byte discriminator against the IDL type before decoding."
        ],
        "code": {
          "lines": [
            "const pool = await program.account.pool.fetchNullable(pda);",
            "if (!pool) { /* not initialized or wrong address */ }",
            "// verify: program.programId and PDA seeds match the on-chain account"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The PDA was derived with the client's program id, which differed from the deployed program id.",
          "The account exists but holds another account type whose discriminator does not match.",
          "The account was closed after the close constraint ran."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use fetchNullable and handle null explicitly.",
          "Print the derived address, program id and on-chain owner to compare with the expected account.",
          "Check the discriminator in the IDL against the account's first 8 bytes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does program.account.pool.fetch throw AccountDoesNotExist?",
        "a": "program.account.pool.fetch throws when the account address does not exist or its discriminator does not match the Pool type, which usually means the PDA was derived with different seeds, the account was never initialized, or the program id used by the client is different from the deployed one. Use fetchNullable to get null instead of an exception and check the address and discriminator."
      },
      {
        "q": "What is the difference between fetch and fetchNullable?",
        "a": "fetch throws when the account is missing, while fetchNullable returns null."
      },
      {
        "q": "Can the account exist without a discriminator?",
        "a": "Then it was not created by Anchor's init for that type or it is a different account type."
      },
      {
        "q": "Does the error mean the program is wrong?",
        "a": "Often it means the address or program id used by the client is wrong."
      }
    ],
    "links": [
      {
        "h": "/errors/invalid-account-data.html",
        "t": "Invalid account data",
        "d": "The account buffer does not fit the layout being decoded."
      },
      {
        "h": "/qa/crypto-soldev-solana-block-height-expired-retry.html",
        "t": "What should my code do when the block height has expired?",
        "d": "Once the cluster's block height passes the lastValidBlockHeight returned with your blockhash, the transaction can never land. First check…"
      },
      {
        "h": "/qa/crypto-soldev-token-account-owner-token-program.html",
        "t": "Why is a token account's owner the Token Program, not my wallet?",
        "d": "On Solana the owner field of an account names the program allowed to modify its data, not the person who holds the tokens. Every SPL token…"
      }
    ]
  },
  {
    "slug": "solana-anchor-ts-program-id-from-idl",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I read the program id from an Anchor IDL in TypeScript?",
    "shortQ": "Anchor's IDL JSON has an address field that holds the program id, and the Program constructor takes that id separately as a PublicKey. Reading idl.address and passing it to new PublicKey(idl.address) keeps the client tied to the deployed program rather than a hardcoded constant.",
    "title": "Anchor IDL: Program ID Field in TS | AutoCat",
    "desc": "Anchor's IDL JSON has an address field that holds the program id, and the Program constructor takes that id separately as a PublicKey.",
    "keywords": "solana anchor ts program id, solana · solana kit & web3.js, how do i read the program id from an anchor idl in typescript",
    "lede": "The program id lives in the IDL's address field, and the Program instance needs the same id as a PublicKey to call and derive accounts.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Anchor's IDL JSON has an address field that holds the program id, and the Program constructor takes that id separately as a PublicKey."
      },
      {
        "b": "Common trigger.",
        "t": "The old IDL field name in an older Anchor version was different and idl.address was undefined."
      },
      {
        "b": "What fixes it.",
        "t": "Read the address field from the current Anchor IDL and build a PublicKey from it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The program id lives in the IDL's address field, and the Program instance needs the same id as a PublicKey to call and derive accounts."
        ],
        "code": {
          "lines": [
            "import idl from './target/idl/my_program.json';",
            "const programId = new PublicKey(idl.address);",
            "const program = new Program(idl as Idl, programId, provider);"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The old IDL field name in an older Anchor version was different and idl.address was undefined.",
          "The program id was hardcoded and the devnet and mainnet builds used different ids.",
          "The idl JSON imported without the right JSON module setting and the field was not accessible."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the address field from the current Anchor IDL and build a PublicKey from it.",
          "Use the idl account metadata or the program's declare_id! to confirm the id.",
          "Configure your build to import JSON modules or load the IDL file at runtime."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read the program id from an Anchor IDL in TypeScript?",
        "a": "Anchor's IDL JSON has an address field that holds the program id, and the Program constructor takes that id separately as a PublicKey. Reading idl.address and passing it to new PublicKey(idl.address) keeps the client tied to the deployed program rather than a hardcoded constant."
      },
      {
        "q": "Where is the program id in an Anchor 0.30 IDL?",
        "a": "It is in the top-level address field of the IDL as a base58-encoded string."
      },
      {
        "q": "Does the IDL also carry the metadata address?",
        "a": "Yes, the metadata field holds the IDL account address used to fetch the IDL on chain."
      },
      {
        "q": "Can I fetch the IDL from chain?",
        "a": "Yes, Anchor can fetch the IDL account for the program id when it was published."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/crypto-soldev-access-violation-program-failure.html",
        "t": "What causes 'Program failed to complete: Access violation'?",
        "d": "An access violation means the SBF program touched memory the VM does not allow: an out-of-bounds slice, a misaligned or invalid pointer, an…"
      },
      {
        "h": "/qa/crypto-soldev-web3js-v2-solana-kit-rpc.html",
        "t": "What replaced Connection in @solana/kit (web3.js v2)?",
        "d": "The @solana/kit library (formerly web3.js v2) replaces the Connection class with createSolanaRpc, a function that returns a typed client of…"
      }
    ]
  },
  {
    "slug": "solana-umi-metaplex-client",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "What is Umi and when do I need it for Metaplex?",
    "shortQ": "Umi is the Metaplex JavaScript framework that bundles a Solana RPC connection, wallet and a set of plugin interfaces so Metaplex SDK calls share one program context, and Metaplex's current libraries are built on it. If you only transfer or swap tokens you do not need Umi, but creating or updating Metaplex Core assets and metadata uses its SDKs, which are wired through Umi plugins.",
    "title": "Metaplex Umi Client: When You Need It | AutoCat",
    "desc": "Umi is the Metaplex JavaScript framework that bundles a Solana RPC connection, wallet and a set of plugin interfaces so Metaplex SDK calls share one program context, and Metaplex's current libraries…",
    "keywords": "solana umi metaplex client, solana · solana kit & web3.js, what is umi and when do i need it for metaplex",
    "lede": "Umi is the client framework that Metaplex SDKs run on, combining a connection, identity and plugin interfaces in one object.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Umi is the Metaplex JavaScript framework that bundles a Solana RPC connection, wallet and a set of plugin interfaces so Metaplex SDK calls share one program context, and Metaplex's current libraries are built on it."
      },
      {
        "b": "Most common cause.",
        "t": "A Metaplex SDK call was made with a bare Connection instead of a Umi instance and lacked the required context."
      },
      {
        "b": "The fix.",
        "t": "Create a Umi instance from the defaults bundle and set the wallet identity."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Umi is the client framework that Metaplex SDKs run on, combining a connection, identity and plugin interfaces in one object."
        ],
        "code": {
          "lines": [
            "import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';",
            "import { walletAdapterIdentity } from '@metaplex-foundation/umi-signer-wallet-adapters';",
            "const umi = createUmi(rpcUrl).use(walletAdapterIdentity(wallet)).use(mplCore());",
            "await createAsset(umi, { name, uri, ... }).sendAndConfirm(umi);"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A Metaplex SDK call was made with a bare Connection instead of a Umi instance and lacked the required context.",
          "The Umi identity was not set to the wallet, so the transaction had no signer.",
          "The plugin for the Metaplex program was not registered on the Umi instance."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Create a Umi instance from the defaults bundle and set the wallet identity.",
          "Register the Metaplex plugin for the program you call, such as mplCore or mplTokenMetadata.",
          "Use the Metaplex SDK's sendAndConfirm to send and wait for the transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Umi and when do I need it for Metaplex?",
        "a": "Umi is the Metaplex JavaScript framework that bundles a Solana RPC connection, wallet and a set of plugin interfaces so Metaplex SDK calls share one program context, and Metaplex's current libraries are built on it. If you only transfer or swap tokens you do not need Umi, but creating or updating Metaplex Core assets and metadata uses its SDKs, which are wired through Umi plugins."
      },
      {
        "q": "Is Umi a replacement for web3.js?",
        "a": "No, it is a client framework that can use web3.js under the hood; it is required by Metaplex SDKs."
      },
      {
        "q": "Does Umi work with browser wallets?",
        "a": "Yes, the Umi wallet adapter identity plugin connects it to wallet adapter signers."
      },
      {
        "q": "Do I need Umi for Token Metadata updates?",
        "a": "Yes, the current Metaplex Token Metadata and Core SDKs are built on Umi."
      }
    ],
    "links": [
      {
        "h": "/errors/cannot-read-properties-of-undefined.html",
        "t": "Cannot read properties of undefined",
        "d": "Where an undefined result usually comes from in a Solana client."
      },
      {
        "h": "/qa/crypto-soldev-findprogramaddress-canonical-bump.html",
        "t": "Why does findProgramAddress pick a bump your code did not expect?",
        "d": "findProgramAddress starts at bump 255 and counts down until it finds a seed combination whose hash lands off the ed25519 curve. That first…"
      },
      {
        "h": "/qa/crypto-soldev-isblockhashvalid-before-send.html",
        "t": "How do I check whether a blockhash is still valid before sending?",
        "d": "Call isBlockhashValid with the blockhash and a commitment, then check the returned boolean. A blockhash in a transaction stays usable for…"
      }
    ]
  },
  {
    "slug": "solana-wallet-adapter-error-4001-handling",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "How do I handle wallet adapter errors in TypeScript?",
    "shortQ": "Wallet adapter errors arrive as a WalletError with names such as WalletNotConnectedError, WalletSignTransactionError or WalletConnectionError, and the user rejection often carries the underlying code 4001 in the error message. Catch the error around connect, signTransaction and sendTransaction, inspect err.name and the wrapped cause, and show a neutral cancelled message for rejections.",
    "title": "Solana Wallet Adapter Error Handling | AutoCat",
    "desc": "Wallet adapter errors arrive as a WalletError with names such as WalletNotConnectedError, WalletSignTransactionError or WalletConnectionError, and the user rejection often carries the underlying code…",
    "keywords": "solana wallet adapter error 4001, solana · solana kit & web3.js, how do i handle wallet adapter errors in typescript",
    "lede": "The adapter wraps each failure into a named error class, so the name and the underlying cause distinguish a user cancel from a real fault.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Wallet adapter errors arrive as a WalletError with names such as WalletNotConnectedError, WalletSignTransactionError or WalletConnectionError, and the user rejection often carries the underlying code 4001 in the error message."
      },
      {
        "b": "Why it happens.",
        "t": "The rejection was shown as a crash because only the top-level error message was logged."
      },
      {
        "b": "What to do.",
        "t": "Catch errors around every adapter call and branch on err.name and err.cause."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The adapter wraps each failure into a named error class, so the name and the underlying cause distinguish a user cancel from a real fault."
        ],
        "code": {
          "lines": [
            "try { await wallet.signTransaction(tx); }",
            "catch (e) {",
            "  if (e.name === 'WalletSignTransactionError' && /rejected/i.test(String(e.message))) return;",
            "  console.error(e.name, e.cause);",
            "}"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The rejection was shown as a crash because only the top-level error message was logged.",
          "The wallet was not connected when the action ran and the adapter threw WalletNotConnectedError.",
          "An older wallet extension returned a plain Error instead of the adapter's named error class."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Catch errors around every adapter call and branch on err.name and err.cause.",
          "Show cancellation as a normal outcome, not an error banner.",
          "Check the wallet's connected state before enabling actions that need a signature."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I handle wallet adapter errors in TypeScript?",
        "a": "Wallet adapter errors arrive as a WalletError with names such as WalletNotConnectedError, WalletSignTransactionError or WalletConnectionError, and the user rejection often carries the underlying code 4001 in the error message. Catch the error around connect, signTransaction and sendTransaction, inspect err.name and the wrapped cause, and show a neutral cancelled message for rejections."
      },
      {
        "q": "What does WalletSignTransactionError mean?",
        "a": "The adapter could not get the transaction signed, either because the user rejected it or the wallet failed."
      },
      {
        "q": "Is 4001 always a user rejection?",
        "a": "On Phantom and other EIP-1193 style wallets, 4001 means the request was rejected or dismissed."
      },
      {
        "q": "Should I retry after an error?",
        "a": "Only after a real network failure, not after a user rejection."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-invalid-params-32602.html",
        "t": "JSON-RPC invalid params -32602",
        "d": "A Solana RPC method received the wrong parameter shape."
      },
      {
        "h": "/qa/crypto-soldev-solana-fee-payer-rent-exempt.html",
        "t": "Why must a fresh fee payer hold rent-exempt lamports?",
        "d": "Solana accounts must hold a rent-exempt minimum balance to stay alive, and an account drained to almost zero can be purged at an epoch…"
      },
      {
        "h": "/qa/crypto-soldev-solana-system-program-err-custom.html",
        "t": "What do SystemProgram custom errors 0 to 8 mean?",
        "d": "System Program custom errors map to its SystemError enum: 0 AccountAlreadyInUse, 1 ResultWithNegativeLamports, 2 InvalidProgramId, 3…"
      }
    ]
  },
  {
    "slug": "solana-ts-bigint-token-amount-math",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Solana Kit & Web3.js",
    "question": "Why should token amounts use bigint in TypeScript on Solana?",
    "shortQ": "Token balances and lamports can exceed JavaScript's safe integer range of about nine quadrillion, so a u64 amount decoded into a number silently loses precision. Kit uses bigint and Anchor's client uses BN for those fields, so keep amounts as bigint or BN, multiply and divide with integer math, and convert the smallest unit to a UI amount by dividing by ten to the decimals.",
    "title": "Solana TS: Use bigint for Token Amounts | AutoCat",
    "desc": "Token balances and lamports can exceed JavaScript's safe integer range of about nine quadrillion, so a u64 amount decoded into a number silently loses precision.",
    "keywords": "solana ts bigint token amount, solana · solana kit & web3.js, why should token amounts use bigint in typescript on solana",
    "lede": "A u64 has 64 bits while a JS number only holds 53 bits exactly, so any large on-chain amount must be handled with bigint or BN.",
    "short": [
      {
        "b": "In short.",
        "t": "Token balances and lamports can exceed JavaScript's safe integer range of about nine quadrillion, so a u64 amount decoded into a number silently loses precision."
      },
      {
        "b": "Usual trigger.",
        "t": "A large u64 balance was decoded as a JS number and the last digits were rounded."
      },
      {
        "b": "How to resolve it.",
        "t": "Keep amounts in bigint or BN and do integer math with the smallest unit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A u64 has 64 bits while a JS number only holds 53 bits exactly, so any large on-chain amount must be handled with bigint or BN."
        ],
        "code": {
          "lines": [
            "const amount = 1_000_000n;           // 1 token with 6 decimals",
            "const ui = Number(amount) / 10 ** 6;  // display only",
            "const lamports = 1_000_000_000n;      // 1 SOL",
            "// never: amount * 1.1 on a number u64"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A large u64 balance was decoded as a JS number and the last digits were rounded.",
          "A multiplication used floating point and the instruction amount was off by one unit.",
          "A BN value from Anchor was mixed with a bigint and the comparison was always false."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep amounts in bigint or BN and do integer math with the smallest unit.",
          "Convert to a display number only at the end by dividing by 10 to the decimals.",
          "Do not compare BN with bigint or number directly; convert to a common type first."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why should token amounts use bigint in TypeScript on Solana?",
        "a": "Token balances and lamports can exceed JavaScript's safe integer range of about nine quadrillion, so a u64 amount decoded into a number silently loses precision. Kit uses bigint and Anchor's client uses BN for those fields, so keep amounts as bigint or BN, multiply and divide with integer math, and convert the smallest unit to a UI amount by dividing by ten to the decimals."
      },
      {
        "q": "What is the safe integer limit?",
        "a": "JavaScript numbers are exact only up to 2^53 - 1, about nine quadrillion."
      },
      {
        "q": "How do I convert a bigint to a string?",
        "a": "Call toString on the bigint and format the decimals in your display helper."
      },
      {
        "q": "Can decimals be fractional?",
        "a": "No, on-chain amounts are always integers in the smallest unit; decimals rule the display."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/crypto-soldev-getsignaturestatuses-history-null.html",
        "t": "Why does getSignatureStatuses return null for an old transaction?",
        "d": "By default getSignatureStatuses only searches the node's recent status cache, so a signature older than that window comes back null even…"
      },
      {
        "h": "/qa/crypto-soldev-helius-webhook-setup-auth.html",
        "t": "How do I set up a Helius webhook for incoming transfers?",
        "d": "Create a webhook with the Helius API: POST /v0/webhooks with your API key, the webhookURL, the transactionTypes to send, the…"
      }
    ]
  },
  {
    "slug": "solana-stake-staker-withdrawer-authority",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "What are the staker and withdrawer authorities on a Solana stake account?",
    "shortQ": "A stake account has two authorities: the staker, which can delegate, deactivate or split the stake, and the withdrawer, which can withdraw lamports and set the lockup. When they are different keys the staker can manage delegation without being able to take the funds, which is the basis for delegated staking setups.",
    "title": "Stake Account: Staker vs Withdrawer Authority | AutoCat",
    "desc": "A stake account has two authorities: the staker, which can delegate, deactivate or split the stake, and the withdrawer, which can withdraw lamports and set the lockup.",
    "keywords": "solana stake staker withdrawer authority, solana · staking & validators, what are the staker and withdrawer authorities on a solana stake account",
    "lede": "The stake program splits key powers between staker and withdrawer, and the withdrawer is the one who can move the lamports out.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A stake account has two authorities: the staker, which can delegate, deactivate or split the stake, and the withdrawer, which can withdraw lamports and set the lockup."
      },
      {
        "b": "Common trigger.",
        "t": "The owner delegated both roles to the same hot wallet and later wanted separation without a migration."
      },
      {
        "b": "What fixes it.",
        "t": "Set the withdrawer to a cold or multisig key and the staker to a hot key if needed."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The stake program splits key powers between staker and withdrawer, and the withdrawer is the one who can move the lamports out."
        ],
        "code": {
          "lines": [
            "// stake account authority fields",
            "staker       delegate, deactivate, split, set lockup",
            "withdrawer   withdraw, merge, set lockup, close",
            "// set both at initialization or set an authorized staker later"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The owner delegated both roles to the same hot wallet and later wanted separation without a migration.",
          "The withdrawer key was lost and the staked SOL could not be withdrawn.",
          "The staker tried to withdraw and the program rejected the signature."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set the withdrawer to a cold or multisig key and the staker to a hot key if needed.",
          "Confirm both addresses at stake account creation.",
          "To change a withdrawer, use the setAuthority instruction signed by the current withdrawer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the staker and withdrawer authorities on a Solana stake account?",
        "a": "A stake account has two authorities: the staker, which can delegate, deactivate or split the stake, and the withdrawer, which can withdraw lamports and set the lockup. When they are different keys the staker can manage delegation without being able to take the funds, which is the basis for delegated staking setups."
      },
      {
        "q": "Can the staker withdraw?",
        "a": "No, only the withdrawer authority can withdraw lamports from the stake account."
      },
      {
        "q": "Can the withdrawer deactivate?",
        "a": "Yes, the withdrawer can also deactivate the stake as it has all staker powers too."
      },
      {
        "q": "Can both be the same key?",
        "a": "Yes, a single key can hold both roles, which is the default when creating a stake account."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "What hardware does a Solana Agave validator require in 2026?",
        "d": "A Solana validator needs a high-end machine: roughly 12 to 16 modern CPU cores or more, 256 GB or more RAM, a fast 2 TB or larger NVMe SSD…"
      },
      {
        "h": "/qa/crypto-airdrop-hardware-wallet-claim-safety.html",
        "t": "Can I claim an airdrop safely with a hardware wallet?",
        "d": "Yes, and it is the safer way if you verify the claim contract first. A hardware wallet keeps the private key offline and shows the…"
      }
    ]
  },
  {
    "slug": "solana-stake-account-states-initialized-stake",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "What are the states of a Solana stake account?",
    "shortQ": "A stake account moves through four states: uninitialized, initialized, stake and rewards pool, and the state is stored in the account data and tells the stake program which instructions are valid. Initializing sets the authorities and lockup, delegating moves it to the stake state with a voter, and deactivating returns it to initialized once the cooldown finishes.",
    "title": "Solana Stake Account States: Uninitialized to Stake | AutoCat",
    "desc": "A stake account moves through four states: uninitialized, initialized, stake and rewards pool, and the state is stored in the account data and tells the stake program which instructions are valid.",
    "keywords": "solana stake account states initialized, solana · staking & validators, what are the states of a solana stake account",
    "lede": "The stake state byte in the account decides which instructions apply, so operations fail when the account is in the wrong state.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A stake account moves through four states: uninitialized, initialized, stake and rewards pool, and the state is stored in the account data and tells the stake program which instructions are valid."
      },
      {
        "b": "Most common cause.",
        "t": "A delegate instruction was sent to an uninitialized stake account."
      },
      {
        "b": "The fix.",
        "t": "Initialize the stake account with authorities before delegating."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The stake state byte in the account decides which instructions apply, so operations fail when the account is in the wrong state."
        ],
        "code": {
          "lines": [
            "StakeState: Uninitialized | Initialized | Stake | RewardsPool",
            "initialize -> Initialized (authorities, lockup)",
            "delegate  -> Stake (voter, stake, activation)",
            "deactivate -> returns to Initialized after cooldown"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A delegate instruction was sent to an uninitialized stake account.",
          "The account was expected to be inactive while it was still in the Stake state with activating stake.",
          "A withdraw was attempted while the account was in the Stake state with active stake."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Initialize the stake account with authorities before delegating.",
          "Check the stake state in the account data or with getStakeActivation before acting.",
          "Deactivate and wait for the state to return to Initialized before withdrawing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the states of a Solana stake account?",
        "a": "A stake account moves through four states: uninitialized, initialized, stake and rewards pool, and the state is stored in the account data and tells the stake program which instructions are valid. Initializing sets the authorities and lockup, delegating moves it to the stake state with a voter, and deactivating returns it to initialized once the cooldown finishes."
      },
      {
        "q": "Which state allows delegation?",
        "a": "The Initialized state takes a delegate instruction, which moves the account to the Stake state."
      },
      {
        "q": "What is the rewards pool state?",
        "a": "It is a special state used by stake accounts that hold pooled rewards, not a normal delegator account."
      },
      {
        "q": "Does deactivating change the state immediately?",
        "a": "No, the account stays in the Stake state until the deactivation completes at the epoch boundary."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/solana-airdrop-claim-failed.html",
        "t": "Why did my Solana airdrop claim transaction fail?",
        "d": "Most claim failures are eligibility, SOL for rent, an expired blockhash or a fake site"
      },
      {
        "h": "/qa/crypto-staking-validator-rewards-attestation-weights.html",
        "t": "How are Ethereum validator rewards split between attestations, sync committees and blocks?",
        "d": "Ethereum validator rewards are weighted components of a base reward: attestations split into source (14/64), target (26/64) and head…"
      }
    ]
  },
  {
    "slug": "solana-stake-pool-vs-native-stake",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "What is the difference between a stake pool and a native stake account?",
    "shortQ": "A native stake account delegates your own SOL to one validator and pays you rewards in that account, while a stake pool takes deposits from many users, delegates to a set of validators and gives you pool tokens that can be traded or used in DeFi. Pools add liquidity and diversification but bring the pool's smart contract and token price risk.",
    "title": "Solana Stake Pool vs Native Staking | AutoCat",
    "desc": "A native stake account delegates your own SOL to one validator and pays you rewards in that account, while a stake pool takes deposits from many users, delegates to a set of validators and gives you…",
    "keywords": "solana stake pool vs native, solana · staking & validators, what is the difference between a stake pool and a native stake account",
    "lede": "Native staking is a direct delegation to one validator, and a stake pool is a program that manages delegations across validators and issues a liquid token.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A native stake account delegates your own SOL to one validator and pays you rewards in that account, while a stake pool takes deposits from many users, delegates to a set of validators and gives you pool tokens that can be traded or used in DeFi."
      },
      {
        "b": "Why it happens.",
        "t": "The user expected a stake pool token to be redeemable instantly at face value and sold it at a discount in a thin market."
      },
      {
        "b": "What to do.",
        "t": "Use native stake for direct validator control and a stake pool when you need liquidity or diversification."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Native staking is a direct delegation to one validator, and a stake pool is a program that manages delegations across validators and issues a liquid token."
        ],
        "table": {
          "head": [
            "Item",
            "Native stake",
            "Stake pool"
          ],
          "rows": [
            [
              "Custody",
              "Your stake account",
              "Pool program"
            ],
            [
              "Validators",
              "One",
              "A managed set"
            ],
            [
              "Liquidity",
              "None until deactivated",
              "Pool token is transferable"
            ],
            [
              "Risks",
              "Validator downtime",
              "Program, validator set, token price"
            ]
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expected a stake pool token to be redeemable instantly at face value and sold it at a discount in a thin market.",
          "The stake pool's fee and validator set were not checked and the yield was lower than a direct delegation.",
          "A native stake account was chosen for a small balance below the minimum delegation and earned nothing."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use native stake for direct validator control and a stake pool when you need liquidity or diversification.",
          "Read the pool's fee, validator list and withdrawal rules before depositing.",
          "Check the minimum delegation if you choose native staking with a small balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between a stake pool and a native stake account?",
        "a": "A native stake account delegates your own SOL to one validator and pays you rewards in that account, while a stake pool takes deposits from many users, delegates to a set of validators and gives you pool tokens that can be traded or used in DeFi. Pools add liquidity and diversification but bring the pool's smart contract and token price risk."
      },
      {
        "q": "Can a stake pool token be staked again?",
        "a": "Yes, many pool tokens can be used in DeFi, which adds another layer of risk."
      },
      {
        "q": "Is a stake pool audited?",
        "a": "Audits vary by pool, so read the pool's documentation and program info before depositing."
      },
      {
        "q": "Which gives more yield?",
        "a": "The pool's fee and validator performance decide; compare after both fees."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an authority is set to none."
      },
      {
        "h": "/qa/crypto-airdrop-hardware-wallet-claim-safety.html",
        "t": "Can I claim an airdrop safely with a hardware wallet?",
        "d": "Yes, and it is the safer way if you verify the claim contract first. A hardware wallet keeps the private key offline and shows the…"
      },
      {
        "h": "/qa/crypto-staking-aave-safety-module-stkaave.html",
        "t": "What is Aave's Safety Module, and can staked AAVE be slashed?",
        "d": "The Safety Module is Aave's backstop for bad debt: users stake AAVE as stkAAVE or other approved assets and earn rewards, and if the…"
      }
    ]
  },
  {
    "slug": "solana-stake-redelegate-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "How do I redelegate an active stake account to another validator?",
    "shortQ": "To move an active stake to a different validator you send a deactivate followed by a delegate instruction in the same epoch, which Solana treats as a redelegation and keeps the stake's activation. If you only deactivate and wait, the stake cools down and must warm up again on the new validator.",
    "title": "Solana Stake Redelegate Instruction | AutoCat",
    "desc": "To move an active stake to a different validator you send a deactivate followed by a delegate instruction in the same epoch, which Solana treats as a redelegation and keeps the stake's activation.",
    "keywords": "solana stake redelegate instruction, solana · staking & validators, how do i redelegate an active stake account to another validator",
    "lede": "Redelegation is deactivate and delegate for the same stake in the same epoch, so the active stake carries over without cooling down.",
    "short": [
      {
        "b": "In short.",
        "t": "To move an active stake to a different validator you send a deactivate followed by a delegate instruction in the same epoch, which Solana treats as a redelegation and keeps the stake's activation."
      },
      {
        "b": "Usual trigger.",
        "t": "Only the deactivate was sent, so the stake cooled down instead of redelegating."
      },
      {
        "b": "How to resolve it.",
        "t": "Send deactivate and delegate in the same epoch for a true redelegation."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Redelegation is deactivate and delegate for the same stake in the same epoch, so the active stake carries over without cooling down."
        ],
        "code": {
          "lines": [
            "1. StakeProgram.deactivate({ stakePubkey, authorizedPubkey })",
            "2. StakeProgram.delegate({ stakePubkey, authorizedPubkey, votePubkey: newVoter })",
            "// both in the same epoch -> stake stays active on the new validator",
            "// new validator must be active and not delinquent"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only the deactivate was sent, so the stake cooled down instead of redelegating.",
          "The delegate came in a later epoch and the stake was fully inactive.",
          "The new validator had no stake history yet and the delegation failed validation."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send deactivate and delegate in the same epoch for a true redelegation.",
          "Check the target validator is active and not delinquent before switching.",
          "If you already cooled down, wait for activation again on the new validator."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I redelegate an active stake account to another validator?",
        "a": "To move an active stake to a different validator you send a deactivate followed by a delegate instruction in the same epoch, which Solana treats as a redelegation and keeps the stake's activation. If you only deactivate and wait, the stake cools down and must warm up again on the new validator."
      },
      {
        "q": "Does redelegation lose rewards?",
        "a": "The stake stays active and keeps earning, subject to the current epoch's rewards."
      },
      {
        "q": "Can I redelegate a partially activating stake?",
        "a": "Yes, the remaining activation state is carried to the new voter."
      },
      {
        "q": "Is there a limit on how often I can redeem?",
        "a": "There is no protocol limit, but each deactivation and delegation transaction costs a network fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an authority is set to none."
      },
      {
        "h": "/qa/crypto-airdrop-wallet-age-transaction-criteria.html",
        "t": "Does wallet age or transaction count matter for airdrop eligibility?",
        "d": "Only if the project's published criteria say so. Some programs require a wallet to exist before a snapshot date or to have a minimum number…"
      },
      {
        "h": "/qa/crypto-staking-curve-gauge-crv-boost.html",
        "t": "How does Curve gauge voting work, and how does locking CRV boost LP rewards?",
        "d": "Liquidity providers stake their Curve LP tokens in a gauge to earn CRV; the gauge's emission rate is set by gauge weight votes, and users…"
      }
    ]
  },
  {
    "slug": "solana-stake-warmup-cooldown-rate",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "How fast does staked SOL activate and deactivate?",
    "shortQ": "Stake activation and deactivation happen at epoch boundaries and follow a rate limit based on the total stake, so a newly delegated stake often becomes fully active within one or two epochs and deactivation completes by the end of the epoch in which it was requested. The exact ramp is governed by the stake history and the warmup and cooldown rate parameters.",
    "title": "Solana Stake Warmup and Cooldown Rate | AutoCat",
    "desc": "Stake activation and deactivation happen at epoch boundaries and follow a rate limit based on the total stake, so a newly delegated stake often becomes fully active within one or two epochs and…",
    "keywords": "solana stake warmup cooldown rate, solana · staking & validators, how fast does staked sol activate and deactivate",
    "lede": "The stake program moves stake into and out of the active set per epoch at a governed rate rather than all at once.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Stake activation and deactivation happen at epoch boundaries and follow a rate limit based on the total stake, so a newly delegated stake often becomes fully active within one or two epochs and deactivation completes by the end of the epoch in which it was requested."
      },
      {
        "b": "Common trigger.",
        "t": "The user checked rewards in the same epoch and did not see any because the stake was still activating."
      },
      {
        "b": "What fixes it.",
        "t": "Check the stake account's activation state with getStakeActivation."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The stake program moves stake into and out of the active set per epoch at a governed rate rather than all at once."
        ],
        "code": {
          "lines": [
            "// end of epoch processing",
            "activation: stake warmup per stake history entry",
            "deactivation: single epoch for most accounts",
            "epoch ~2 days on mainnet",
            "// getStakeActivation shows state: activating, active, deactivating"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user checked rewards in the same epoch and did not see any because the stake was still activating.",
          "Deactivation was requested just after the epoch boundary and had to wait a full epoch.",
          "A very large delegation activated over more than one epoch due to the rate limit."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the stake account's activation state with getStakeActivation.",
          "Delegate at the start of an epoch to have the best chance of being active within it.",
          "Request deactivation before the epoch boundary for faster withdrawal."
        ]
      }
    ],
    "faq": [
      {
        "q": "How fast does staked SOL activate and deactivate?",
        "a": "Stake activation and deactivation happen at epoch boundaries and follow a rate limit based on the total stake, so a newly delegated stake often becomes fully active within one or two epochs and deactivation completes by the end of the epoch in which it was requested. The exact ramp is governed by the stake history and the warmup and cooldown rate parameters."
      },
      {
        "q": "How long is an epoch?",
        "a": "An epoch on mainnet is about two days long, roughly 432,000 slots."
      },
      {
        "q": "Does a partial activation earn partial rewards?",
        "a": "Yes, only the active portion of the stake earns rewards in that epoch."
      },
      {
        "q": "Can I cancel a deactivation?",
        "a": "Yes, by delegating again to the same validator within the same epoch."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-airdrop-referral-multi-account-farming.html",
        "t": "Is it safe to open multiple accounts to farm a referral airdrop bonus?",
        "d": "No — it usually violates the terms and is one of the easiest patterns to detect. Self-referral loops and clusters of accounts created to…"
      },
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "How does EigenLayer delegation to an operator work, and what can be slashed?",
        "d": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated…"
      }
    ]
  },
  {
    "slug": "solana-stake-minimum-delegation-1-sol",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "What is the minimum amount of SOL that can be delegated?",
    "shortQ": "The cluster's minimum delegation is one SOL for a stake account to activate and earn rewards, and the current value can be read with getStakeMinimumDelegation. A delegation below it stays inactive, and the stake account also needs its rent-exempt reserve on top of the delegated amount.",
    "title": "Solana Minimum Stake Delegation | AutoCat",
    "desc": "The cluster's minimum delegation is one SOL for a stake account to activate and earn rewards, and the current value can be read with getStakeMinimumDelegation.",
    "keywords": "solana stake minimum delegation 1, solana · staking & validators, what is the minimum amount of sol that can be delegated",
    "lede": "The stake program enforces a minimum delegation that the cluster sets, so small balances cannot earn staking rewards directly.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The cluster's minimum delegation is one SOL for a stake account to activate and earn rewards, and the current value can be read with getStakeMinimumDelegation."
      },
      {
        "b": "Most common cause.",
        "t": "The user delegated 0.5 SOL and no rewards ever appeared."
      },
      {
        "b": "The fix.",
        "t": "Query getStakeMinimumDelegation for the current minimum before delegating."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The stake program enforces a minimum delegation that the cluster sets, so small balances cannot earn staking rewards directly."
        ],
        "code": {
          "lines": [
            "getStakeMinimumDelegation() -> { value: 1_000_000_000 }  // lamports = 1 SOL",
            "// delegation below minimum -> inactive",
            "// plus rent reserve ~844,600 lamports on a 200-byte stake account"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user delegated 0.5 SOL and no rewards ever appeared.",
          "The stake plus rent left the wallet without enough for the transaction fee.",
          "The minimum was assumed to be 1 SOL from an old guide while the cluster value can change."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Query getStakeMinimumDelegation for the current minimum before delegating.",
          "Leave enough SOL for the stake account's rent reserve and fees.",
          "For small SOL balances, use pooled liquid staking instead of native stake accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the minimum amount of SOL that can be delegated?",
        "a": "The cluster's minimum delegation is one SOL for a stake account to activate and earn rewards, and the current value can be read with getStakeMinimumDelegation. A delegation below it stays inactive, and the stake account also needs its rent-exempt reserve on top of the delegated amount."
      },
      {
        "q": "Can the minimum change?",
        "a": "Yes, the minimum delegation is a cluster parameter that governance can update over time."
      },
      {
        "q": "Does the rent count toward the minimum?",
        "a": "No, the delegation and the rent reserve are separate lamports."
      },
      {
        "q": "Will a small stake ever activate?",
        "a": "No, a stake below the current minimum delegation stays inactive and earns no rewards."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-staking-slashing-protection-interchange.html",
        "t": "What is validator slashing protection, and why does a backup machine need it?",
        "d": "Slashing protection is a database a validator client keeps to record every block and attestation it has signed, so it refuses to sign a…"
      },
      {
        "h": "/qa/crypto-staking-eth-native-vs-liquid-staking.html",
        "t": "Should I stake ETH natively with 32 ETH or use a liquid staking token?",
        "d": "Native staking needs 32 ETH and a validator you run yourself, earns the full reward minus your own costs and carries slashing and uptime…"
      }
    ]
  },
  {
    "slug": "solana-stake-rewards-not-showing-epoch",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "Why haven't I received staking rewards yet?",
    "shortQ": "Rewards are credited at the end of each epoch only to stake that was active, so a new delegation usually waits until the next epoch boundary and the wallet may show rewards as an increased stake balance rather than a separate payment. A stake delegated to a delinquent validator or below the minimum delegation earns nothing at all.",
    "title": "Solana Staking Rewards: Why Not Showing Yet | AutoCat",
    "desc": "Rewards are credited at the end of each epoch only to stake that was active, so a new delegation usually waits until the next epoch boundary and the wallet may show rewards as an increased stake…",
    "keywords": "solana stake rewards not showing, solana · staking & validators, why haven't i received staking rewards yet",
    "lede": "Staking rewards are calculated per epoch from vote credits and credited to the stake account's lamports at the epoch boundary.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Rewards are credited at the end of each epoch only to stake that was active, so a new delegation usually waits until the next epoch boundary and the wallet may show rewards as an increased stake balance rather than a separate payment."
      },
      {
        "b": "Why it happens.",
        "t": "The stake was still activating during the epoch and only became active at the boundary."
      },
      {
        "b": "What to do.",
        "t": "Check the stake account's balance and activation state after the epoch boundary."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Staking rewards are calculated per epoch from vote credits and credited to the stake account's lamports at the epoch boundary."
        ],
        "code": {
          "lines": [
            "// reward path",
            "1. stake delegated -> activates during epoch",
            "2. active in epoch N -> rewards at epoch N boundary",
            "3. rewards added to stake account lamports",
            "// withdraw rewards by withdrawing lamports"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The stake was still activating during the epoch and only became active at the boundary.",
          "The validator was delinquent and earned few or no vote credits.",
          "The rewards were already in the stake account's lamports but the wallet showed only the staked amount."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the stake account's balance and activation state after the epoch boundary.",
          "Check the validator's delinquency and commission before delegating.",
          "Withdraw the rewards as lamports from the stake account, keeping the reserve."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why haven't I received staking rewards yet?",
        "a": "Rewards are credited at the end of each epoch only to stake that was active, so a new delegation usually waits until the next epoch boundary and the wallet may show rewards as an increased stake balance rather than a separate payment. A stake delegated to a delinquent validator or below the minimum delegation earns nothing at all."
      },
      {
        "q": "Are rewards paid to my wallet?",
        "a": "No, they are added to the stake account's lamports until you withdraw them."
      },
      {
        "q": "How often are rewards paid?",
        "a": "Rewards are credited once per epoch, which is roughly every two days on mainnet."
      },
      {
        "q": "Is the reward rate fixed?",
        "a": "No, it follows the inflation schedule and the validator's vote credits and commission."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-airdrop-restaking-points-on-points-double-count.html",
        "t": "Why do restaking and LP positions earn points on top of points?",
        "d": "Points stack because several programs reward the same capital at different layers: depositing ETH into a liquid restaking token can earn…"
      },
      {
        "h": "/qa/crypto-airdrop-hardware-wallet-claim-safety.html",
        "t": "Can I claim an airdrop safely with a hardware wallet?",
        "d": "Yes, and it is the safer way if you verify the claim contract first. A hardware wallet keeps the private key offline and shows the…"
      }
    ]
  },
  {
    "slug": "solana-stake-vote-commission-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "How do I check a validator's commission before delegating?",
    "shortQ": "A validator's commission is stored in its vote account and can be read with getVoteAccounts, where each entry lists commission and epochVoteAccount. The commission is the percentage of staking rewards the validator keeps before passing the rest to delegators, and a validator can change it up to the vote account's commission rate limits.",
    "title": "Solana Validator Commission: How to Read It | AutoCat",
    "desc": "A validator's commission is stored in its vote account and can be read with getVoteAccounts, where each entry lists commission and epochVoteAccount.",
    "keywords": "solana stake vote commission check, solana · staking & validators, how do i check a validator's commission before delegating",
    "lede": "Commission lives in the vote account, and getVoteAccounts returns it alongside the stake and credit figures for each validator.",
    "short": [
      {
        "b": "In short.",
        "t": "A validator's commission is stored in its vote account and can be read with getVoteAccounts, where each entry lists commission and epochVoteAccount."
      },
      {
        "b": "Usual trigger.",
        "t": "The validator raised its commission after the user delegated and the displayed commission was stale."
      },
      {
        "b": "How to resolve it.",
        "t": "Read commission from getVoteAccounts for the specific vote pubkey before delegating."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "Commission lives in the vote account, and getVoteAccounts returns it alongside the stake and credit figures for each validator."
        ],
        "code": {
          "lines": [
            "getVoteAccounts() -> { current: [ { votePubkey, commission, activatedStake, epochCredits } ], delinquent: [...] }",
            "// commission: percent kept by the validator",
            "// commissionUpdateDelay: slots before a change takes effect"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The validator raised its commission after the user delegated and the displayed commission was stale.",
          "The user delegated to the vote account of a validator that was delinquent.",
          "The commission number was read from the identity account instead of the vote account."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read commission from getVoteAccounts for the specific vote pubkey before delegating.",
          "Check the delinquency list and the epochCredits trend.",
          "Watch for commission change events on validators you delegate to."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check a validator's commission before delegating?",
        "a": "A validator's commission is stored in its vote account and can be read with getVoteAccounts, where each entry lists commission and epochVoteAccount. The commission is the percentage of staking rewards the validator keeps before passing the rest to delegators, and a validator can change it up to the vote account's commission rate limits."
      },
      {
        "q": "Can a validator change commission freely?",
        "a": "It can change up to its commission rate limits and the change takes effect after a delay."
      },
      {
        "q": "What does epochCredits show?",
        "a": "It lists the cumulative vote credits at each epoch so you can see recent performance."
      },
      {
        "q": "Does commission affect rewards?",
        "a": "Yes, the validator keeps the commission percentage and delegators receive the rest."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-airdrop-sybil-appeal-false-positive.html",
        "t": "My wallet was flagged as sybil by mistake — can I appeal?",
        "d": "Sometimes, depending on the project. Some airdrops run an appeal or verification form during a short window where flagged users can present…"
      },
      {
        "h": "/qa/crypto-airdrop-snapshot-block-timing-check.html",
        "t": "At which block is an airdrop snapshot taken, and how do I check if I was included?",
        "d": "A snapshot is taken at a specific block height (or timestamp) published by the project, and eligibility depends on what your wallet held or…"
      }
    ]
  },
  {
    "slug": "solana-stake-withdraw-locked-inactive",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "Why can't I withdraw from my stake account?",
    "shortQ": "A stake account can only be withdrawn after it is fully deactivated, which takes effect at the end of the epoch, or up to the rent-exempt reserve while active. If the account still has an active delegation, the withdraw instruction fails because the stake must be inactive before its lamports can leave.",
    "title": "Solana Stake Withdraw: Inactive and Epoch Rules | AutoCat",
    "desc": "A stake account can only be withdrawn after it is fully deactivated, which takes effect at the end of the epoch, or up to the rent-exempt reserve while active.",
    "keywords": "solana stake withdraw locked inactive, solana · staking & validators, why can't i withdraw from my stake account",
    "lede": "The stake program separates the active stake from the reserve, and only the reserve can be withdrawn while the stake is still active.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A stake account can only be withdrawn after it is fully deactivated, which takes effect at the end of the epoch, or up to the rent-exempt reserve while active."
      },
      {
        "b": "Common trigger.",
        "t": "The withdraw was attempted in the same epoch as the deactivation."
      },
      {
        "b": "What fixes it.",
        "t": "Check the stake's activation state; if active, deactivate and wait for the epoch boundary."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The stake program separates the active stake from the reserve, and only the reserve can be withdrawn while the stake is still active."
        ],
        "code": {
          "lines": [
            "// withdraw allowed amounts",
            "active stake   -> only lamports above the stake, up to rent reserve",
            "inactive stake -> all lamports, account closes",
            "// deactivate first, wait for epoch boundary"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The withdraw was attempted in the same epoch as the deactivation.",
          "A lockup was set on the stake account and its custodian had not signed.",
          "The withdrawer authority was not the key signing the transaction."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the stake's activation state; if active, deactivate and wait for the epoch boundary.",
          "Sign with the withdrawer authority.",
          "If a lockup exists, check its epoch and custodian before withdrawing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I withdraw from my stake account?",
        "a": "A stake account can only be withdrawn after it is fully deactivated, which takes effect at the end of the epoch, or up to the rent-exempt reserve while active. If the account still has an active delegation, the withdraw instruction fails because the stake must be inactive before its lamports can leave."
      },
      {
        "q": "How long after deactivation can I withdraw?",
        "a": "Once the stake is inactive, usually after the epoch boundary following the deactivation."
      },
      {
        "q": "Can I withdraw the reserve while staked?",
        "a": "Only lamports above the active stake and its rent reserve can be withdrawn while active."
      },
      {
        "q": "What happens to the account after a full withdraw?",
        "a": "The stake account is closed and its remaining lamports go to the destination."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-airdrop-referral-multi-account-farming.html",
        "t": "Is it safe to open multiple accounts to farm a referral airdrop bonus?",
        "d": "No — it usually violates the terms and is one of the easiest patterns to detect. Self-referral loops and clusters of accounts created to…"
      },
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "How does EigenLayer delegation to an operator work, and what can be slashed?",
        "d": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated…"
      }
    ]
  },
  {
    "slug": "solana-stake-lockup-custodian",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "What is a lockup on a Solana stake account?",
    "shortQ": "A lockup has an epoch, a unix timestamp and a custodian, and before both times pass the custodian must also sign a withdraw or split that moves the locked stake. It is used for vesting or escrow arrangements where a third party guards the stake from being withdrawn early.",
    "title": "Solana Stake Lockup and Custodian Explained | AutoCat",
    "desc": "A lockup has an epoch, a unix timestamp and a custodian, and before both times pass the custodian must also sign a withdraw or split that moves the locked stake.",
    "keywords": "solana stake lockup custodian, solana · staking & validators, what is a lockup on a solana stake account",
    "lede": "A lockup adds a time gate and a custodian signature requirement to withdrawals without changing who owns the stake.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A lockup has an epoch, a unix timestamp and a custodian, and before both times pass the custodian must also sign a withdraw or split that moves the locked stake."
      },
      {
        "b": "Most common cause.",
        "t": "The custodian key was lost and the stake could not be withdrawn before the lockup expired."
      },
      {
        "b": "The fix.",
        "t": "Read the lockup fields from the stake account before planning a withdrawal."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "A lockup adds a time gate and a custodian signature requirement to withdrawals without changing who owns the stake."
        ],
        "code": {
          "lines": [
            "Lockup { unixTimestamp, epoch, custodian }",
            "// before both times: withdraw needs custodian signature",
            "// after: lockup expired, custodian no longer required",
            "StakeProgram.setLockup({ stakePubkey, authorizedPubkey, lockup })"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The custodian key was lost and the stake could not be withdrawn before the lockup expired.",
          "The lockup epoch was in the past but the timestamp was still in the future, so the lock still applied.",
          "The user tried to withdraw with only the withdrawer signature during the lockup."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the lockup fields from the stake account before planning a withdrawal.",
          "Keep the custodian key available until the lockup expires.",
          "Set a lockup only if a third party actually needs to co-sign early withdrawals."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a lockup on a Solana stake account?",
        "a": "A lockup has an epoch, a unix timestamp and a custodian, and before both times pass the custodian must also sign a withdraw or split that moves the locked stake. It is used for vesting or escrow arrangements where a third party guards the stake from being withdrawn early."
      },
      {
        "q": "Does the lockup prevent staking rewards?",
        "a": "No, a locked stake account still earns rewards as long as it is active."
      },
      {
        "q": "Can the lockup be removed early?",
        "a": "It can only be removed early with both the stake authorities and the custodian signatures."
      },
      {
        "q": "Who can set a lockup?",
        "a": "The stake and withdraw authorities can set or update the lockup."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-staking-liquid-staking-token-depeg.html",
        "t": "Why is stETH or another liquid staking token trading below ETH?",
        "d": "A liquid staking token can trade below ETH when its redemption queue is slow or its liquidity is thin: sellers accept a discount to exit…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "What hardware does a Solana Agave validator require in 2026?",
        "d": "A Solana validator needs a high-end machine: roughly 12 to 16 modern CPU cores or more, 256 GB or more RAM, a fast 2 TB or larger NVMe SSD…"
      }
    ]
  },
  {
    "slug": "solana-stake-rewards-calculation-points",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "How are Solana staking rewards calculated for each epoch?",
    "shortQ": "Rewards for an epoch are distributed from that epoch's inflation, split in proportion to each validator's vote credits and activated stake, so a delegator's reward depends on the validator's credits, its commission and the amount of stake it delegated. The calculation uses the stake history and points derived from vote credits, so a validator with more credits shares a larger part of the inflation.",
    "title": "Solana Staking Rewards: Points and Vote Credits | AutoCat",
    "desc": "Rewards for an epoch are distributed from that epoch's inflation, split in proportion to each validator's vote credits and activated stake, so a delegator's reward depends on the validator's credits,…",
    "keywords": "solana stake rewards calculation points, solana · staking & validators, how are solana staking rewards calculated for each epoch",
    "lede": "The inflation reward pool is divided among validators by performance weighted stake, and delegators get their share after commission.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Rewards for an epoch are distributed from that epoch's inflation, split in proportion to each validator's vote credits and activated stake, so a delegator's reward depends on the validator's credits, its commission and the amount of stake it delegated."
      },
      {
        "b": "Why it happens.",
        "t": "The validator missed votes and earned fewer credits, lowering the reward share for its delegators."
      },
      {
        "b": "What to do.",
        "t": "Compare validators by recent vote credits and skip rate, not only by stake size."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The inflation reward pool is divided among validators by performance weighted stake, and delegators get their share after commission."
        ],
        "code": {
          "lines": [
            "epoch inflation -> reward pool",
            "validator points = vote credits earned in epoch x activated stake",
            "delegator reward = stake share x validator reward x (1 - commission)",
            "// more credits -> larger share of the pool"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The validator missed votes and earned fewer credits, lowering the reward share for its delegators.",
          "The commission reduction happened after the reward epoch was calculated.",
          "The stake was only partially active during the epoch so the reward was proportionally smaller."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare validators by recent vote credits and skip rate, not only by stake size.",
          "Check the commission and its pending changes before delegating.",
          "Track the stake account's lamports across epochs to see the actual rewards."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are Solana staking rewards calculated for each epoch?",
        "a": "Rewards for an epoch are distributed from that epoch's inflation, split in proportion to each validator's vote credits and activated stake, so a delegator's reward depends on the validator's credits, its commission and the amount of stake it delegated. The calculation uses the stake history and points derived from vote credits, so a validator with more credits shares a larger part of the inflation."
      },
      {
        "q": "Do delegators pay the commission?",
        "a": "Yes, the validator keeps its commission percentage of the reward before the rest goes to delegators."
      },
      {
        "q": "Does stake size alone decide rewards?",
        "a": "No, it is weighted by the validator's earned vote credits in that epoch."
      },
      {
        "q": "When do rewards appear?",
        "a": "At the epoch boundary, added as lamports to the stake account."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an authority is set to none."
      },
      {
        "h": "/qa/crypto-airdrop-claim-says-not-eligible-but-listed.html",
        "t": "Why does an airdrop say my wallet is not eligible when my address is on the list?",
        "d": "Being on the published list and passing the claim check are two different things: the front end may be reading a different snapshot or…"
      },
      {
        "h": "/qa/crypto-staking-steth-rebase-vs-wsteth.html",
        "t": "What is the difference between stETH and wstETH, and why does one balance grow?",
        "d": "stETH is a rebasing token: its balance in your wallet increases daily when Lido reports rewards through shares, while wstETH is the…"
      }
    ]
  },
  {
    "slug": "solana-stake-close-after-withdraw",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "How do I close a Solana stake account after withdrawing?",
    "shortQ": "Withdrawing all lamports from an inactive stake account closes it in the same instruction, returning the rent reserve to the destination you name. If only part was withdrawn earlier, withdraw the remaining lamports with the withdrawer signature to close the account and release the last rent lamports.",
    "title": "Closing a Stake Account and Recovering Rent | AutoCat",
    "desc": "Withdrawing all lamports from an inactive stake account closes it in the same instruction, returning the rent reserve to the destination you name.",
    "keywords": "solana stake close after withdraw, solana · staking & validators, how do i close a solana stake account after withdrawing",
    "lede": "A stake account is closed by a full withdrawal once it is inactive; there is no separate close instruction.",
    "short": [
      {
        "b": "In short.",
        "t": "Withdrawing all lamports from an inactive stake account closes it in the same instruction, returning the rent reserve to the destination you name."
      },
      {
        "b": "Usual trigger.",
        "t": "The account was still active and the full withdrawal failed."
      },
      {
        "b": "How to resolve it.",
        "t": "Deactivate, wait for the epoch boundary, then withdraw all lamports to your wallet."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A stake account is closed by a full withdrawal once it is inactive; there is no separate close instruction."
        ],
        "code": {
          "lines": [
            "StakeProgram.withdraw({ stakePubkey, authorizedPubkey: withdrawer, toPubkey: destination, lamports: allLamports })",
            "// requires inactive stake",
            "// account closed, rent returned",
            "// check: solana stakes <vote> or getAccountInfo returns null"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account was still active and the full withdrawal failed.",
          "The withdraw was attempted without the withdrawer signature.",
          "The account was already closed and a second withdrawal was sent to it."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Deactivate, wait for the epoch boundary, then withdraw all lamports to your wallet.",
          "Sign with the withdrawer authority and pass a destination you control.",
          "Confirm the account no longer exists on the explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I close a Solana stake account after withdrawing?",
        "a": "Withdrawing all lamports from an inactive stake account closes it in the same instruction, returning the rent reserve to the destination you name. If only part was withdrawn earlier, withdraw the remaining lamports with the withdrawer signature to close the account and release the last rent lamports."
      },
      {
        "q": "Is the rent returned on close?",
        "a": "Yes, the stake account's rent reserve returns with the final withdrawal."
      },
      {
        "q": "Can I close an active stake account?",
        "a": "No, you must deactivate and wait for it to become inactive first."
      },
      {
        "q": "Does closing cost a fee?",
        "a": "No extra fee beyond the normal network fee, which the withdrawal transaction pays."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/solana-staking-activation-epoch-not-showing.html",
        "t": "Why does my newly staked SOL show as inactive or not earning rewards yet?",
        "d": "A Solana stake delegated during an epoch does not become active until the next epoch boundary (an epoch is about 432,000 slots, roughly two…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "What hardware does a Solana Agave validator require in 2026?",
        "d": "A Solana validator needs a high-end machine: roughly 12 to 16 modern CPU cores or more, 256 GB or more RAM, a fast 2 TB or larger NVMe SSD…"
      }
    ]
  },
  {
    "slug": "solana-validator-identity-vs-vote-account",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "What is the difference between a validator identity and its vote account?",
    "shortQ": "The identity is the validator's signing key pair that appears in the leader schedule and signs blocks, while the vote account is a separate account that records the validator's votes, credits, commission and delegated stake. Delegators choose the vote account address, not the identity, and the validator's identity key stays offline or hot depending on how the node is run.",
    "title": "Validator Identity vs Vote Account on Solana | AutoCat",
    "desc": "The identity is the validator's signing key pair that appears in the leader schedule and signs blocks, while the vote account is a separate account that records the validator's votes, credits,…",
    "keywords": "solana validator identity vs vote, solana · staking & validators, what is the difference between a validator identity and its vote account",
    "lede": "The identity is the node's key for block production, and the vote account is the on-chain record delegators point at.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The identity is the validator's signing key pair that appears in the leader schedule and signs blocks, while the vote account is a separate account that records the validator's votes, credits, commission and delegated stake."
      },
      {
        "b": "Common trigger.",
        "t": "The user delegated to the identity key thinking it was the vote account and the instruction failed."
      },
      {
        "b": "What fixes it.",
        "t": "Delegate to the vote account address from the validator's listing or getVoteAccounts."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The identity is the node's key for block production, and the vote account is the on-chain record delegators point at."
        ],
        "code": {
          "lines": [
            "identity  -> leader schedule key, signs blocks",
            "vote account -> credits, commission, stake, delegator target",
            "// delegate: stake to the vote account pubkey",
            "// validator: --identity-path, --vote-account"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user delegated to the identity key thinking it was the vote account and the instruction failed.",
          "The vote account was authorized to a different withdrawer and the validator could not change settings.",
          "The identity key was hot on the node and a compromise exposed block signing."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Delegate to the vote account address from the validator's listing or getVoteAccounts.",
          "Separate the identity key handling from the vote account authority keys.",
          "Keep the vote account withdraw authority in a secure wallet or multisig."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between a validator identity and its vote account?",
        "a": "The identity is the validator's signing key pair that appears in the leader schedule and signs blocks, while the vote account is a separate account that records the validator's votes, credits, commission and delegated stake. Delegators choose the vote account address, not the identity, and the validator's identity key stays offline or hot depending on how the node is run."
      },
      {
        "q": "Can a validator change its vote account?",
        "a": "It can run a new node with a different identity, but the vote account address stays the same for delegators."
      },
      {
        "q": "Is the vote account used for RPC?",
        "a": "No, RPC is a separate configuration; the vote account is for staking and voting."
      },
      {
        "q": "Which key signs votes?",
        "a": "The validator's vote account authority signs the vote transactions."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an authority is set to none."
      },
      {
        "h": "/qa/solana-stake-account-lockup-custodian-withdraw.html",
        "t": "Why can't I withdraw from a Solana stake account because of a lockup or custodian?",
        "d": "A native Solana stake account can carry a lockup (a unix timestamp and an epoch) plus a custodian key, and while the lockup is active a…"
      },
      {
        "h": "/qa/crypto-airdrop-wallet-age-transaction-criteria.html",
        "t": "Does wallet age or transaction count matter for airdrop eligibility?",
        "d": "Only if the project's published criteria say so. Some programs require a wallet to exist before a snapshot date or to have a minimum number…"
      }
    ]
  },
  {
    "slug": "solana-validator-vote-account-rent",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "How much rent does a Solana vote account need?",
    "shortQ": "A vote account has a fixed data size that includes its commission and credits, so it holds a rent-exempt deposit, and the withdraw authority can withdraw stake rewards while keeping the reserve. If the vote account's lamports fall below the rent-exempt minimum, it can be purged, which would wipe its vote credit history.",
    "title": "Vote Account Rent and Withdrawing Lamports | AutoCat",
    "desc": "A vote account has a fixed data size that includes its commission and credits, so it holds a rent-exempt deposit, and the withdraw authority can withdraw stake rewards while keeping the reserve.",
    "keywords": "solana validator vote account rent, solana · staking & validators, how much rent does a solana vote account need",
    "lede": "The vote account is a rent-exempt account, and its lamports include both the reserve and any withdrawn rewards.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A vote account has a fixed data size that includes its commission and credits, so it holds a rent-exempt deposit, and the withdraw authority can withdraw stake rewards while keeping the reserve."
      },
      {
        "b": "Most common cause.",
        "t": "Rewards were withdrawn down to below the rent minimum and the vote account became rent-paying."
      },
      {
        "b": "The fix.",
        "t": "Keep at least the rent-exempt minimum plus a small buffer in the vote account."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "The vote account is a rent-exempt account, and its lamports include both the reserve and any withdrawn rewards."
        ],
        "code": {
          "lines": [
            "getMinimumBalanceForRentExemption(voteAccountSize)",
            "// withdraw rewards: keep at least the reserve",
            "// safe: leave a small buffer above the minimum",
            "// slashing or purge risk if below minimum"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Rewards were withdrawn down to below the rent minimum and the vote account became rent-paying.",
          "The withdraw authority was not a signer and the reward withdrawal failed.",
          "The vote account was closed and the node lost its credits and had to restart."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep at least the rent-exempt minimum plus a small buffer in the vote account.",
          "Use the vote account withdraw authority to withdraw only excess lamports.",
          "Back up the vote account keypair and authority keys securely."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much rent does a Solana vote account need?",
        "a": "A vote account has a fixed data size that includes its commission and credits, so it holds a rent-exempt deposit, and the withdraw authority can withdraw stake rewards while keeping the reserve. If the vote account's lamports fall below the rent-exempt minimum, it can be purged, which would wipe its vote credit history."
      },
      {
        "q": "Can a vote account be closed?",
        "a": "Yes, an empty vote account can be closed and its lamports returned to the withdraw authority."
      },
      {
        "q": "Does rent affect voting?",
        "a": "No, voting continues normally while the vote account stays above its rent-exempt minimum."
      },
      {
        "q": "Who can withdraw from the vote account?",
        "a": "Only the account's authorized withdrawer can withdraw lamports from it."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an authority is set to none."
      },
      {
        "h": "/qa/crypto-airdrop-quest-platform-galxe-zealy-value.html",
        "t": "Are quest-platform airdrops like Galxe and Zealy worth doing?",
        "d": "Usually they are low-value and heavily filtered: quests reward social tasks and on-chain actions with points or OATs, and projects know…"
      },
      {
        "h": "/qa/crypto-airdrop-tvl-loophole-borrow-deposit-loop.html",
        "t": "Why doesn't looping the same funds across protocols count as real TVL for airdrops?",
        "d": "Depositing collateral, borrowing against it, and redepositing the borrow into the same or another protocol inflates TVL and points on…"
      }
    ]
  },
  {
    "slug": "solana-validator-commission-change-rules",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "How does a validator change its commission, and why is there a delay?",
    "shortQ": "A validator changes its commission with a vote account commission update instruction signed by the commission authority, and the change becomes active after a delay of a few hundred slots so delegators are not surprised. The commission can only move up to the commission rate limits set in the vote account, and its pending value is shown alongside the current one.",
    "title": "Validator Commission Update Delay Explained | AutoCat",
    "desc": "A validator changes its commission with a vote account commission update instruction signed by the commission authority, and the change becomes active after a delay of a few hundred slots so…",
    "keywords": "solana validator commission change rules, solana · staking & validators, how does a validator change its commission, and why is there a delay",
    "lede": "The vote account stores a pending commission and applies it after a fixed delay, which gives delegators a window to react.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A validator changes its commission with a vote account commission update instruction signed by the commission authority, and the change becomes active after a delay of a few hundred slots so delegators are not surprised."
      },
      {
        "b": "Why it happens.",
        "t": "The commission increase was expected to take effect immediately and delegators saw the old value."
      },
      {
        "b": "What to do.",
        "t": "Sign the commission update with the vote account's commission authority."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The vote account stores a pending commission and applies it after a fixed delay, which gives delegators a window to react."
        ],
        "code": {
          "lines": [
            "VoteProgram.updateValidatorCommission({ votePubkey, authorizedPubkey, commission })",
            "// fields: commission (active), commissionUpdateDelay, pendingCommission",
            "// delay ~360 slots on mainnet",
            "// max increase limited by commission rate limits"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The commission increase was expected to take effect immediately and delegators saw the old value.",
          "The update tried to raise commission beyond the configured rate limit and was rejected.",
          "The authority signing was a withdrawer rather than the commission authority."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Sign the commission update with the vote account's commission authority.",
          "Check pendingCommission after the transaction to confirm the scheduled value.",
          "Keep commission changes within the rate limits the vote account was initialized with."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a validator change its commission, and why is there a delay?",
        "a": "A validator changes its commission with a vote account commission update instruction signed by the commission authority, and the change becomes active after a delay of a few hundred slots so delegators are not surprised. The commission can only move up to the commission rate limits set in the vote account, and its pending value is shown alongside the current one."
      },
      {
        "q": "Can the commission update delay be changed?",
        "a": "The delay is set when the commission rate limits are initialized and applies to later changes."
      },
      {
        "q": "Can a validator lower commission immediately?",
        "a": "Low commission usually takes effect for the next reward calculation after the delay."
      },
      {
        "q": "Who can change commission?",
        "a": "Only the vote account's commission authority or the withdraw authority when allowed."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an authority is set to none."
      },
      {
        "h": "/qa/crypto-nodeops-solana-rpc-node-bandwidth.html",
        "t": "How much bandwidth and storage does a Solana RPC node need?",
        "d": "A Solana RPC node needs far more resources than a validator: 256 to 512 GB or more RAM, many CPU cores, fast NVMe storage of 4 TB or more…"
      },
      {
        "h": "/qa/crypto-airdrop-sybil-appeal-false-positive.html",
        "t": "My wallet was flagged as sybil by mistake — can I appeal?",
        "d": "Sometimes, depending on the project. Some airdrops run an appeal or verification form during a short window where flagged users can present…"
      }
    ]
  },
  {
    "slug": "solana-validator-vote-credits-meaning",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "What are vote credits on a Solana vote account?",
    "shortQ": "Vote credits count how many slots a validator correctly voted on in an epoch, stored cumulatively in the vote account's epochCredits list, and they drive the validator's share of staking rewards. A validator that misses slots or votes late earns fewer credits, which lowers delegator rewards and raises its skip rate statistics.",
    "title": "Solana Vote Credits Explained | AutoCat",
    "desc": "Vote credits count how many slots a validator correctly voted on in an epoch, stored cumulatively in the vote account's epochCredits list, and they drive the validator's share of staking rewards.",
    "keywords": "solana validator vote credits meaning, solana · staking & validators, what are vote credits on a solana vote account",
    "lede": "Credits are the performance record of a validator in consensus, and they are proportional to the rewards its delegators receive.",
    "short": [
      {
        "b": "In short.",
        "t": "Vote credits count how many slots a validator correctly voted on in an epoch, stored cumulatively in the vote account's epochCredits list, and they drive the validator's share of staking rewards."
      },
      {
        "b": "Usual trigger.",
        "t": "A validator was offline for part of an epoch and its credits dropped relative to peers."
      },
      {
        "b": "How to resolve it.",
        "t": "Read epochCredits from getVoteAccounts and subtract previousCredits to get the epoch's credits."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Credits are the performance record of a validator in consensus, and they are proportional to the rewards its delegators receive."
        ],
        "code": {
          "lines": [
            "vote account epochCredits: [ (epoch, credits, previousCredits), ... ]",
            "credits gained this epoch = credits - previousCredits",
            "// higher credits -> larger reward share",
            "// missed votes -> fewer credits -> lower rewards"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A validator was offline for part of an epoch and its credits dropped relative to peers.",
          "The client compared raw credits across epochs of different lengths without subtracting previous credits.",
          "The vote account was reset after a close and re-create and the old credits were lost."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read epochCredits from getVoteAccounts and subtract previousCredits to get the epoch's credits.",
          "Pick validators with steady credit growth and low skip rates.",
          "Monitor your validator's credits if you run one, as downtime directly cuts rewards."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are vote credits on a Solana vote account?",
        "a": "Vote credits count how many slots a validator correctly voted on in an epoch, stored cumulatively in the vote account's epochCredits list, and they drive the validator's share of staking rewards. A validator that misses slots or votes late earns fewer credits, which lowers delegator rewards and raises its skip rate statistics."
      },
      {
        "q": "Do credits reset every epoch?",
        "a": "The list appends a tuple per epoch and the previous credits are kept, so you compute the difference."
      },
      {
        "q": "Is a higher commission related to credits?",
        "a": "No, commission is the fee the validator keeps; credits decide how large the reward pool is."
      },
      {
        "q": "Can credits be transferred?",
        "a": "No, they belong to the vote account and are lost if it is closed."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an authority is set to none."
      },
      {
        "h": "/qa/crypto-staking-rocketpool-minipool-8-eth.html",
        "t": "How does a Rocket Pool minipool work with 8 ETH from the node operator?",
        "d": "An 8-ETH bonded minipool pairs 8 ETH of the node operator's own ETH with 24 ETH from the Rocket Pool deposit pool to fund a 32 ETH…"
      },
      {
        "h": "/qa/crypto-airdrop-claim-window-deadline-unclaimed.html",
        "t": "What happens if I miss an airdrop claim deadline?",
        "d": "In most airdrops the claim window is fixed — often 90 to 180 days after launch — and unclaimed tokens after the deadline are returned to…"
      }
    ]
  },
  {
    "slug": "solana-validator-delinquent-stake",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "What does it mean when a Solana validator is delinquent?",
    "shortQ": "A validator is delinquent when it has not voted within the last vote credit window, which means it is offline, misconfigured or missing votes, and its stake stops earning rewards. getVoteAccounts returns delinquent validators in a separate list, and stake delegated to them stays there until the delegator moves it.",
    "title": "Solana Delinquent Validator: What It Means | AutoCat",
    "desc": "A validator is delinquent when it has not voted within the last vote credit window, which means it is offline, misconfigured or missing votes, and its stake stops earning rewards.",
    "keywords": "solana validator delinquent stake, solana · staking & validators, what does it mean when a solana validator is delinquent",
    "lede": "Delinquency is the cluster's signal that a validator is not participating in voting, separate from its on-chain stake size.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A validator is delinquent when it has not voted within the last vote credit window, which means it is offline, misconfigured or missing votes, and its stake stops earning rewards."
      },
      {
        "b": "Common trigger.",
        "t": "The validator's node was down for maintenance and fell behind the vote window."
      },
      {
        "b": "What fixes it.",
        "t": "Check getVoteAccounts and see whether your validator is in the delinquent list."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "Delinquency is the cluster's signal that a validator is not participating in voting, separate from its on-chain stake size."
        ],
        "code": {
          "lines": [
            "getVoteAccounts() -> { current: [...], delinquent: [...] }",
            "// delinquent: no vote credit in the recent window",
            "// delegator: redelegate away, rewards paused",
            "// skip rate: missed leader slots"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The validator's node was down for maintenance and fell behind the vote window.",
          "The buggy node missed votes during an upgrade and was marked delinquent.",
          "The delegator kept delegating to a delinquent validator and earned nothing."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check getVoteAccounts and see whether your validator is in the delinquent list.",
          "If delinquent for long, redelegate the stake to an active validator.",
          "For your own validator, check node health, vote account and network before restarting."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does it mean when a Solana validator is delinquent?",
        "a": "A validator is delinquent when it has not voted within the last vote credit window, which means it is offline, misconfigured or missing votes, and its stake stops earning rewards. getVoteAccounts returns delinquent validators in a separate list, and stake delegated to them stays there until the delegator moves it."
      },
      {
        "q": "Do I lose my stake when a validator is delinquent?",
        "a": "No, the stake stays in your account; you only stop earning rewards while it is delinquent."
      },
      {
        "q": "Does delinquency cause slashing?",
        "a": "Slashing is not enabled on mainnet for downtime, so the loss is the missed rewards and the cooldown to move stake."
      },
      {
        "q": "How long until a validator is delinquent?",
        "a": "After missing votes for a window of roughly a few epochs, it appears in the delinquent list."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-airdrop-claim-window-deadline-unclaimed.html",
        "t": "What happens if I miss an airdrop claim deadline?",
        "d": "In most airdrops the claim window is fixed — often 90 to 180 days after launch — and unclaimed tokens after the deadline are returned to…"
      },
      {
        "h": "/qa/crypto-airdrop-claim-says-not-eligible-but-listed.html",
        "t": "Why does an airdrop say my wallet is not eligible when my address is on the list?",
        "d": "Being on the published list and passing the claim check are two different things: the front end may be reading a different snapshot or…"
      }
    ]
  },
  {
    "slug": "solana-validator-skip-rate",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "What is a Solana validator's skip rate?",
    "shortQ": "Skip rate is the percentage of a validator's assigned leader slots in which it failed to produce a block, and it is calculated from the leader schedule compared with the blocks actually produced in those slots. A high skip rate lowers the validator's rewards and the network's throughput, and it often points to an overloaded node, network issues or a bad clock.",
    "title": "Validator Skip Rate: Missed Leader Slots | AutoCat",
    "desc": "Skip rate is the percentage of a validator's assigned leader slots in which it failed to produce a block, and it is calculated from the leader schedule compared with the blocks actually produced in…",
    "keywords": "solana validator skip rate, solana · staking & validators, what is a solana validator's skip rate",
    "lede": "Every validator is assigned slots in the leader schedule, and a slot where it produces no block counts as a skip.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Skip rate is the percentage of a validator's assigned leader slots in which it failed to produce a block, and it is calculated from the leader schedule compared with the blocks actually produced in those slots."
      },
      {
        "b": "Most common cause.",
        "t": "The node was underprovisioned and could not produce blocks in time."
      },
      {
        "b": "The fix.",
        "t": "Track skip rate from getBlockProduction or an explorer before delegating."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Every validator is assigned slots in the leader schedule, and a slot where it produces no block counts as a skip."
        ],
        "code": {
          "lines": [
            "skip rate = 1 - (blocks produced / leader slots assigned)",
            "// sources: getLeaderSchedule, getBlocks, getBlockProduction",
            "getBlockProduction() -> per validator produced / expected blocks"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The node was underprovisioned and could not produce blocks in time.",
          "The validator's clock was not synchronized and it missed slot timing.",
          "A network partition caused packets to arrive after the slot ended."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Track skip rate from getBlockProduction or an explorer before delegating.",
          "Size the validator hardware for peak leader schedule slots.",
          "Use NTP or the recommended time sync to keep slot timing accurate."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Solana validator's skip rate?",
        "a": "Skip rate is the percentage of a validator's assigned leader slots in which it failed to produce a block, and it is calculated from the leader schedule compared with the blocks actually produced in those slots. A high skip rate lowers the validator's rewards and the network's throughput, and it often points to an overloaded node, network issues or a bad clock."
      },
      {
        "q": "Does skip rate affect delegator rewards?",
        "a": "Yes, a skipped block means fewer vote credits and lower rewards for that validator's stake."
      },
      {
        "q": "Is a 100 percent skip normal for a new validator?",
        "a": "Before it is active in the schedule it has no slots, so its skip rate is undefined until it produces blocks."
      },
      {
        "q": "Where can I see skip rate?",
        "a": "Explorers and getBlockProduction show produced versus expected blocks per validator."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-airdrop-bridge-back-forth-volume-farming.html",
        "t": "Does bridging the same funds back and forth count toward airdrop volume?",
        "d": "It might count toward a naive volume metric, but it is a classic sybil pattern and projects routinely exclude it. LayerZero's 2024 filter…"
      },
      {
        "h": "/qa/crypto-staking-liquid-staking-token-depeg.html",
        "t": "Why is stETH or another liquid staking token trading below ETH?",
        "d": "A liquid staking token can trade below ETH when its redemption queue is slow or its liquidity is thin: sellers accept a discount to exit…"
      }
    ]
  },
  {
    "slug": "solana-validator-slashing-enabled",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "Does Solana slash validators for misbehaving?",
    "shortQ": "Solana's staking program has slashing logic in the protocol, but on mainnet it is not enabled, so downtime does not burn a validator's or delegator's stake; the penalty is missed rewards and being marked delinquent. Slashing is planned and discussed for future activation, so check the current network status rather than assuming it is active or absent forever.",
    "title": "Solana Slashing: Is It Enabled Today? | AutoCat",
    "desc": "Solana's staking program has slashing logic in the protocol, but on mainnet it is not enabled, so downtime does not burn a validator's or delegator's stake; the penalty is missed rewards and being…",
    "keywords": "solana validator slashing enabled, solana · staking & validators, does solana slash validators for misbehaving",
    "lede": "Slashing is a protocol feature that has to be activated; until it is, the economic penalty for bad performance is lost rewards and stake mobility.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Solana's staking program has slashing logic in the protocol, but on mainnet it is not enabled, so downtime does not burn a validator's or delegator's stake; the penalty is missed rewards and being marked delinquent."
      },
      {
        "b": "Why it happens.",
        "t": "A user read a doc about slashing and feared losing stake from a validator outage."
      },
      {
        "b": "What to do.",
        "t": "Check the current network documentation for whether slashing is active."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Slashing is a protocol feature that has to be activated; until it is, the economic penalty for bad performance is lost rewards and stake mobility."
        ],
        "code": {
          "lines": [
            "// stake program has slashing types (e.g. duplicate instance proof)",
            "// mainnet: slashing not yet activated",
            "// consequences today: missed rewards, delinquent status, cooldown to move stake"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A user read a doc about slashing and feared losing stake from a validator outage.",
          "A validator was slashed on a test network and assumed mainnet behaves the same.",
          "A delegator treated slashing risk as the only risk and ignored commission and downtime."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the current network documentation for whether slashing is active.",
          "Treat downtime as a rewards loss and redelegation cooldown, not a stake burn.",
          "Watch for announcements before slashing is enabled on mainnet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Solana slash validators for misbehaving?",
        "a": "Solana's staking program has slashing logic in the protocol, but on mainnet it is not enabled, so downtime does not burn a validator's or delegator's stake; the penalty is missed rewards and being marked delinquent. Slashing is planned and discussed for future activation, so check the current network status rather than assuming it is active or absent forever."
      },
      {
        "q": "What penalty applies to a down validator today?",
        "a": "Missed rewards and delinquent status; the stake itself is not burned while slashing is inactive."
      },
      {
        "q": "Does slashing apply to delegators?",
        "a": "When slashing is active it can apply to delegated stake as well as the validator's own stake."
      },
      {
        "q": "Can a validator be penalized for double signing?",
        "a": "The protocol has slashing types for it, but the feature is not active on mainnet yet."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-airdrop-tax-how-taxed.html",
        "t": "How are crypto airdrops taxed?",
        "d": "It depends on your country, but the common pattern is two steps: the airdrop tokens are treated as ordinary income at their fair market…"
      },
      {
        "h": "/qa/crypto-airdrop-official-contract-check-fake-site.html",
        "t": "How do I verify that an airdrop claim site is the official one?",
        "d": "Reach the claim page only from the project's official documentation or verified social account, then verify the contract address and chain…"
      }
    ]
  },
  {
    "slug": "solana-validator-quic-transport",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "What is QUIC in Solana validator networking?",
    "shortQ": "Solana uses QUIC as the transport for client transactions to the leader's TPU and for some validator-to-validator traffic, which gives each client a flow-controlled stream instead of shared UDP that can be flooded. That is why validators expose a TPU QUIC port in addition to legacy UDP and why clients and the Jito and RPC providers care about QUIC endpoints.",
    "title": "Solana QUIC: Transaction Transport for Validators | AutoCat",
    "desc": "Solana uses QUIC as the transport for client transactions to the leader's TPU and for some validator-to-validator traffic, which gives each client a flow-controlled stream instead of shared UDP that…",
    "keywords": "solana validator quic transport, solana · staking & validators, what is quic in solana validator networking",
    "lede": "QUIC replaces shared UDP for transaction ingress so one sender cannot monopolize the leader's packet budget.",
    "short": [
      {
        "b": "In short.",
        "t": "Solana uses QUIC as the transport for client transactions to the leader's TPU and for some validator-to-validator traffic, which gives each client a flow-controlled stream instead of shared UDP that can be flooded."
      },
      {
        "b": "Usual trigger.",
        "t": "A bot sent transactions over UDP and they were dropped by the leader's QUIC limits."
      },
      {
        "b": "How to resolve it.",
        "t": "Send transactions through an RPC or endpoint that supports the leader's QUIC TPU."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "QUIC replaces shared UDP for transaction ingress so one sender cannot monopolize the leader's packet budget."
        ],
        "code": {
          "lines": [
            "validator ports: tpu (QUIC), tpu-udp (legacy), rpc, gossip",
            "getClusterNodes -> tpuQuic field per node",
            "// clients send transactions over QUIC to the leader TPU"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A bot sent transactions over UDP and they were dropped by the leader's QUIC limits.",
          "The firewall allowed UDP 8003 but not the QUIC port and the node saw no transactions.",
          "A client library did not support QUIC and fell back to a stale UDP send path."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send transactions through an RPC or endpoint that supports the leader's QUIC TPU.",
          "Open the validator's QUIC port in the firewall when running a node.",
          "Read tpuQuic from getClusterNodes when targeting a specific leader."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is QUIC in Solana validator networking?",
        "a": "Solana uses QUIC as the transport for client transactions to the leader's TPU and for some validator-to-validator traffic, which gives each client a flow-controlled stream instead of shared UDP that can be flooded. That is why validators expose a TPU QUIC port in addition to legacy UDP and why clients and the Jito and RPC providers care about QUIC endpoints."
      },
      {
        "q": "Does QUIC replace UDP completely?",
        "a": "Legacy UDP endpoints still exist for compatibility but QUIC is the main transaction ingress."
      },
      {
        "q": "Is QUIC reliable?",
        "a": "QUIC has its own reliability and congestion control per stream, unlike plain UDP."
      },
      {
        "q": "Does it affect transaction fees?",
        "a": "No, QUIC affects transaction transport and landing, not the fee schedule."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-airdrop-points-program-how-works.html",
        "t": "How do crypto points programs work before a token launch?",
        "d": "A points program is an off-chain ledger that rewards wallet activity — trading volume, deposits, lending, referrals, quests — with points…"
      },
      {
        "h": "/qa/crypto-airdrop-sybil-cluster-same-funding-source.html",
        "t": "Does funding many wallets from the same source flag them as sybil?",
        "d": "Yes. A shared funding source is the strongest clustering signal: if one address sends gas or tokens to dozens of wallets, or many wallets…"
      }
    ]
  },
  {
    "slug": "solana-stake-rewards-compound-manual",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "Do staking rewards compound automatically in a native Solana stake account?",
    "shortQ": "Rewards in a native stake account are added to the account's lamports and become part of the delegated stake at the next reward calculation only if they are staked as active stake, so they effectively earn on the balance without a separate step. There is no automatic withdrawal to your wallet; rewards stay in the stake account until you deactivate and withdraw or split and delegate the extra lamports.",
    "title": "Solana Staking Rewards: Compounding and Withdrawal | AutoCat",
    "desc": "Rewards in a native stake account are added to the account's lamports and become part of the delegated stake at the next reward calculation only if they are staked as active stake, so they…",
    "keywords": "solana stake rewards compound manual, solana · staking & validators, do staking rewards compound automatically in a native solana stake account",
    "lede": "The reward increases the stake account's balance, and stake delegation is by account balance, so rewards stay in the stake and keep earning until withdrawn.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Rewards in a native stake account are added to the account's lamports and become part of the delegated stake at the next reward calculation only if they are staked as active stake, so they effectively earn on the balance without a separate step."
      },
      {
        "b": "Common trigger.",
        "t": "The user expected rewards to arrive in the wallet and did not see a separate payment."
      },
      {
        "b": "What fixes it.",
        "t": "Read the stake account's lamport balance rather than the staked amount to see rewards."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The reward increases the stake account's balance, and stake delegation is by account balance, so rewards stay in the stake and keep earning until withdrawn."
        ],
        "code": {
          "lines": [
            "stake account lamports = delegated stake + rent reserve + rewards",
            "rewards stay in account -> delegated with the rest",
            "// withdraw: deactivate, then withdraw excess lamports",
            "// to compound a partial reward: split and delegate the extra"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expected rewards to arrive in the wallet and did not see a separate payment.",
          "Rewards were withdrawn and the stake was left active with the same balance, so the extra stopped earning.",
          "The wallet displayed only the initially staked amount and hid the growing balance."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the stake account's lamport balance rather than the staked amount to see rewards.",
          "Keep the rewards delegated to let them compound.",
          "If you withdraw rewards, leave the stake balance intact or redeposit into the stake account."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do staking rewards compound automatically in a native Solana stake account?",
        "a": "Rewards in a native stake account are added to the account's lamports and become part of the delegated stake at the next reward calculation only if they are staked as active stake, so they effectively earn on the balance without a separate step. There is no automatic withdrawal to your wallet; rewards stay in the stake account until you deactivate and withdraw or split and delegate the extra lamports."
      },
      {
        "q": "Are rewards paid to a separate address?",
        "a": "No, staking rewards are credited to the stake account itself as additional lamports."
      },
      {
        "q": "Do rewards count toward the minimum delegation?",
        "a": "Yes, the total balance including rewards is the delegated stake."
      },
      {
        "q": "Can I stake just the rewards?",
        "a": "You can split the excess lamports into a new stake account and delegate them."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-staking-pool-vs-solo-validator.html",
        "t": "What is the difference between a staking pool and running a solo Ethereum validator?",
        "d": "A solo validator deposits 32 ETH, runs its own validator software and keeps all rewards but carries uptime, slashing and key-management…"
      },
      {
        "h": "/qa/crypto-staking-eth-native-vs-liquid-staking.html",
        "t": "Should I stake ETH natively with 32 ETH or use a liquid staking token?",
        "d": "Native staking needs 32 ETH and a validator you run yourself, earns the full reward minus your own costs and carries slashing and uptime…"
      }
    ]
  },
  {
    "slug": "solana-validator-testnet-staking-setup",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "How do I run a staking validator on testnet safely?",
    "shortQ": "A testnet validator needs the same core setup as mainnet: a vote account, an identity key, stake delegated to the vote account, and the validator process pointing at the testnet entrypoints. Testnet stake comes from the faucet or a stake pool; test it on testnet first so mismatched keys, firewall ports or version issues do not cost real SOL on mainnet.",
    "title": "Run a Solana Testnet Validator Safely | AutoCat",
    "desc": "A testnet validator needs the same core setup as mainnet: a vote account, an identity key, stake delegated to the vote account, and the validator process pointing at the testnet entrypoints.",
    "keywords": "solana validator testnet staking setup, solana · staking & validators, how do i run a staking validator on testnet safely",
    "lede": "Testnet runs the same validator software against test stake, so it is the place to rehearse key management, firewall and upgrade procedures.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A testnet validator needs the same core setup as mainnet: a vote account, an identity key, stake delegated to the vote account, and the validator process pointing at the testnet entrypoints."
      },
      {
        "b": "Most common cause.",
        "t": "The validator was started on mainnet with testnet keys by accident."
      },
      {
        "b": "The fix.",
        "t": "Create identity and vote account keys for testnet and keep them separate from mainnet keys."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "Testnet runs the same validator software against test stake, so it is the place to rehearse key management, firewall and upgrade procedures."
        ],
        "code": {
          "lines": [
            "solana-keygen new -o identity.json",
            "solana-keygen new -o vote-account.json",
            "solana create-vote-account vote-account.json identity.json <withdrawer>",
            "solana validators --url testnet",
            "// stake: solana stake-account / delegate with testnet SOL"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The validator was started on mainnet with testnet keys by accident.",
          "The vote account was created with the wrong withdrawer key and later couldn't be changed easily.",
          "Firewall ports for gossip and TPU were closed and the node never joined the cluster."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Create identity and vote account keys for testnet and keep them separate from mainnet keys.",
          "Open the required gossip, TPU and RPC ports on the firewall.",
          "Run the validator with --url testnet and confirm it appears in the validator list."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I run a staking validator on testnet safely?",
        "a": "A testnet validator needs the same core setup as mainnet: a vote account, an identity key, stake delegated to the vote account, and the validator process pointing at the testnet entrypoints. Testnet stake comes from the faucet or a stake pool; test it on testnet first so mismatched keys, firewall ports or version issues do not cost real SOL on mainnet."
      },
      {
        "q": "Does testnet stake earn real rewards?",
        "a": "No, testnet tokens have no value; it is a rehearsal for real mainnet operations."
      },
      {
        "q": "Can I reuse my mainnet identity on testnet?",
        "a": "You should not; use separate keys so a testnet mistake cannot affect mainnet."
      },
      {
        "q": "How do I get testnet stake?",
        "a": "Use the testnet faucet for SOL and delegate it to your vote account."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-staking-lido-oracle-quorum-reporting.html",
        "t": "How does Lido's oracle quorum report validator balances to the stETH contract?",
        "d": "Lido uses a committee of nine independent oracles that each report the consensus-layer balances of Lido's validators, execution-layer…"
      },
      {
        "h": "/qa/crypto-staking-liquid-staking-token-depeg.html",
        "t": "Why is stETH or another liquid staking token trading below ETH?",
        "d": "A liquid staking token can trade below ETH when its redemption queue is slow or its liquidity is thin: sellers accept a discount to exit…"
      }
    ]
  },
  {
    "slug": "solana-validator-gossip-port-firewall",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "Which ports does a Solana validator need open?",
    "shortQ": "A Solana validator uses gossip on UDP and TCP 8001, TPU QUIC and legacy UDP, RPC on 8899 and websocket on 8900 if exposed, and the vote and turbine traffic on their own ports. Gossip must be reachable from the internet for the node to join the cluster, and RPC ports should stay private or behind a firewall because they can be abused.",
    "title": "Solana Validator Ports and Firewall Rules | AutoCat",
    "desc": "A Solana validator uses gossip on UDP and TCP 8001, TPU QUIC and legacy UDP, RPC on 8899 and websocket on 8900 if exposed, and the vote and turbine traffic on their own ports.",
    "keywords": "solana validator gossip port firewall, solana · staking & validators, which ports does a solana validator need open",
    "lede": "Gossip and TPU ports are the validator's cluster-facing entry points, while RPC and websocket are for clients and should be restricted.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A Solana validator uses gossip on UDP and TCP 8001, TPU QUIC and legacy UDP, RPC on 8899 and websocket on 8900 if exposed, and the vote and turbine traffic on their own ports."
      },
      {
        "b": "Why it happens.",
        "t": "Gossip was blocked by the cloud firewall and the validator never appeared in the cluster."
      },
      {
        "b": "What to do.",
        "t": "Open gossip and TPU and turbine ports for the cluster; restrict RPC to trusted IPs."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction carries",
        "p": [
          "Gossip and TPU ports are the validator's cluster-facing entry points, while RPC and websocket are for clients and should be restricted."
        ],
        "table": {
          "head": [
            "Port",
            "Protocol",
            "Use"
          ],
          "rows": [
            [
              "8001",
              "UDP/TCP",
              "Gossip cluster discovery"
            ],
            [
              "8003",
              "UDP",
              "Legacy TPU"
            ],
            [
              "8009 / 8010",
              "UDP",
              "Turbine, repair"
            ],
            [
              "8899 / 8900",
              "TCP",
              "RPC and websocket (keep private)"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Gossip was blocked by the cloud firewall and the validator never appeared in the cluster.",
          "RPC was left open to the internet and abused for a spam relay.",
          "The QUIC TPU port was not opened and transactions sent to the leader were dropped."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open gossip and TPU and turbine ports for the cluster; restrict RPC to trusted IPs.",
          "Check the validator logs for gossip connectivity after startup.",
          "Review the official validator docs for the current port list before opening a firewall."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which ports does a Solana validator need open?",
        "a": "A Solana validator uses gossip on UDP and TCP 8001, TPU QUIC and legacy UDP, RPC on 8899 and websocket on 8900 if exposed, and the vote and turbine traffic on their own ports. Gossip must be reachable from the internet for the node to join the cluster, and RPC ports should stay private or behind a firewall because they can be abused."
      },
      {
        "q": "Does the validator need a public IP?",
        "a": "Yes, gossip must be reachable so peers can connect to the node."
      },
      {
        "q": "Should RPC be public?",
        "a": "No, an open RPC is a common abuse vector; use a firewall or a separate RPC node."
      },
      {
        "q": "Which ports change with upgrades?",
        "a": "Port numbers can be added or renamed, so check the release notes for each upgrade."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an authority is set to none."
      },
      {
        "h": "/qa/crypto-airdrop-wash-trading-volume-detection.html",
        "t": "How do projects spot wash trading in airdrop volume?",
        "d": "Wash trading is trading with yourself or a colluding cluster to inflate volume. Projects and analytics firms detect it by finding trades…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-startup-snapshot.html",
        "t": "Why does a Solana validator start from a snapshot, and how do I pick one?",
        "d": "A Solana validator cannot replay the whole chain history from genesis, so it bootstraps from a recent full snapshot plus incremental…"
      }
    ]
  },
  {
    "slug": "solana-vote-account-withdraw-authority-set",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "How do I change the withdraw authority on a Solana vote account?",
    "shortQ": "The vote account withdraw authority can be changed with the vote program's authorize instruction for the Withdrawer role, signed by the current withdrawer and naming the new authority. Moving it to a multisig or offline wallet right after creating the vote account is the standard practice to protect the account's lamports and rewards.",
    "title": "Change Vote Account Withdraw Authority | AutoCat",
    "desc": "The vote account withdraw authority can be changed with the vote program's authorize instruction for the Withdrawer role, signed by the current withdrawer and naming the new authority.",
    "keywords": "solana vote account withdraw authority, solana · staking & validators, how do i change the withdraw authority on a solana vote account",
    "lede": "Vote account authorities are separate roles in the vote program, and each role can be reassigned by its current authority.",
    "short": [
      {
        "b": "In short.",
        "t": "The vote account withdraw authority can be changed with the vote program's authorize instruction for the Withdrawer role, signed by the current withdrawer and naming the new authority."
      },
      {
        "b": "Usual trigger.",
        "t": "The withdraw authority was left on the node's hot identity key."
      },
      {
        "b": "How to resolve it.",
        "t": "Use the Authorize instruction with the Withdrawer authorization type and the current withdrawer signature."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Vote account authorities are separate roles in the vote program, and each role can be reassigned by its current authority."
        ],
        "code": {
          "lines": [
            "VoteProgram.authorize({ votePubkey, authorizedPubkey: currentWithdrawer,",
            "  newAuthorizedPubkey: newWithdrawer, voteAuthorizationType: 'Withdrawer' })",
            "// roles: Voter, Withdrawer",
            "// update: sign with the current authority for that role"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The withdraw authority was left on the node's hot identity key.",
          "The authorize instruction used the wrong vote authorization type and did not change the withdrawer.",
          "The current withdrawer key was lost and the authority could not be changed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the Authorize instruction with the Withdrawer authorization type and the current withdrawer signature.",
          "Store the vote account withdraw authority in a cold or multisig wallet.",
          "Run vote-account authority changes before delegating large stake."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I change the withdraw authority on a Solana vote account?",
        "a": "The vote account withdraw authority can be changed with the vote program's authorize instruction for the Withdrawer role, signed by the current withdrawer and naming the new authority. Moving it to a multisig or offline wallet right after creating the vote account is the standard practice to protect the account's lamports and rewards."
      },
      {
        "q": "Can the voter authority be changed separately?",
        "a": "Yes, the vote program has separate Voter and Withdrawer roles."
      },
      {
        "q": "Does the node need the withdraw authority to vote?",
        "a": "No, voting uses the voter authority; the withdrawer is for funds."
      },
      {
        "q": "What happens if the withdrawer key is lost?",
        "a": "Rewards can no longer be withdrawn or authorities changed, so back it up properly."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-staking-curve-gauge-crv-boost.html",
        "t": "How does Curve gauge voting work, and how does locking CRV boost LP rewards?",
        "d": "Liquidity providers stake their Curve LP tokens in a gauge to earn CRV; the gauge's emission rate is set by gauge weight votes, and users…"
      },
      {
        "h": "/qa/crypto-staking-eth-native-vs-liquid-staking.html",
        "t": "Should I stake ETH natively with 32 ETH or use a liquid staking token?",
        "d": "Native staking needs 32 ETH and a validator you run yourself, earns the full reward minus your own costs and carries slashing and uptime…"
      }
    ]
  },
  {
    "slug": "solana-getstakeaccounts-by-voter",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Staking & Validators",
    "question": "How do I list every stake account delegated to a validator?",
    "shortQ": "Stake accounts store the vote account they are delegated to, so you can list them with getProgramAccounts on the stake program filtered by a memcmp on the delegation voter offset, or use getStakeAccountsByValidator style helpers. The accounts are small and the filter narrows the scan, which makes it practical for a single validator.",
    "title": "List Stake Accounts by Vote Account | AutoCat",
    "desc": "Stake accounts store the vote account they are delegated to, so you can list them with getProgramAccounts on the stake program filtered by a memcmp on the delegation voter offset, or use…",
    "keywords": "solana getstakeaccounts by voter, solana · staking & validators, how do i list every stake account delegated to a validator",
    "lede": "The stake program's account layout puts the voter address at a fixed offset, so an RPC memcmp filter returns just that validator's delegators.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Stake accounts store the vote account they are delegated to, so you can list them with getProgramAccounts on the stake program filtered by a memcmp on the delegation voter offset, or use getStakeAccountsByValidator style helpers."
      },
      {
        "b": "Common trigger.",
        "t": "The memcmp offset was wrong for the stake state version and the filter matched nothing."
      },
      {
        "b": "What fixes it.",
        "t": "Confirm the voter field offset from the stake program's account layout for the state version."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime or program checks",
        "p": [
          "The stake program's account layout puts the voter address at a fixed offset, so an RPC memcmp filter returns just that validator's delegators."
        ],
        "code": {
          "lines": [
            "getProgramAccounts(StakeProgram.programId, {",
            "  filters: [{ memcmp: { offset: <voterOffset>, bytes: votePubkey } }],",
            "  encoding: 'jsonAccountType' // or base64 with your decoder",
            "})",
            "// decode delegation.stake and activation state per account"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The memcmp offset was wrong for the stake state version and the filter matched nothing.",
          "The query omitted a data slice and the response was very large.",
          "The RPC rate limited the scan and the call needed paging or an indexer."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm the voter field offset from the stake program's account layout for the state version.",
          "Add a dataSlice or decode only the fields you need to keep the response small.",
          "For analytics across all validators use an indexer rather than scanning getProgramAccounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I list every stake account delegated to a validator?",
        "a": "Stake accounts store the vote account they are delegated to, so you can list them with getProgramAccounts on the stake program filtered by a memcmp on the delegation voter offset, or use getStakeAccountsByValidator style helpers. The accounts are small and the filter narrows the scan, which makes it practical for a single validator."
      },
      {
        "q": "Is getStakeAccountsByValidator an RPC method?",
        "a": "It is a helper in some SDKs built on getProgramAccounts with a memcmp filter, not a core RPC method."
      },
      {
        "q": "Does the filter need the stake state?",
        "a": "Only the voter offset, which is the same field position across stake state versions that have a delegation."
      },
      {
        "q": "Can I get the total stake for a validator more simply?",
        "a": "Yes, getVoteAccounts returns activatedStake for each vote account directly."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-airdrop-official-contract-check-fake-site.html",
        "t": "How do I verify that an airdrop claim site is the official one?",
        "d": "Reach the claim page only from the project's official documentation or verified social account, then verify the contract address and chain…"
      },
      {
        "h": "/qa/crypto-airdrop-restaking-points-on-points-double-count.html",
        "t": "Why do restaking and LP positions earn points on top of points?",
        "d": "Points stack because several programs reward the same capital at different layers: depositing ETH into a liquid restaking token can earn…"
      }
    ]
  }
];
