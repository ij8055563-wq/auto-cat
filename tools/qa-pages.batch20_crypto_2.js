#!/usr/bin/env node
/* =====================================================================
   Batch 20d (2026-12-20): fifteen more crypto answers — Bybit price
   limits, OKX margin modes, Upbit order minimums, Coinbase ACH
   reversals, Trezor Bridge, Crypto.com address whitelist, recovery
   scams, fake Ledger Live, fake wallet APKs, the Ledger PIN wipe,
   ENS reverse records, MEV sandwiches, zkSync fee estimation, VPN
   region blocks and a forgotten keystore password.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 36 */
  {
    slug: "crypto-bybit-order-price-limit-exceeded",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bybit · Order limits",
    question: "Why does Bybit say 'Order price is not within the price limit' or reject my limit order?",
    shortQ: "Bybit rejects a limit price that sits too far from the mark price, has the wrong tick size or breaks the instrument's quantity step, and market orders hit a separate maximum quantity; the allowed range and precision come from the instrument's own settings",
    title: "Bybit Order Price Is Not Within the Price Limit: Fix | AutoCat",
    desc: "Bybit rejects a limit price too far from the mark or off the tick size, and a market order over the max quantity. Read the instrument's price and quantity filters before sending the order.",
    keywords: "bybit order price is not within the price limit, bybit price limit exceeded, bybit tick size error, bybit max market order qty, bybit limit order rejected, bybit instrument info filters, bybit v5 order error",
    lede: "Bybit's matching engine protects the book with a price band around the mark price: an order priced far outside that band is refused rather than executed at an absurd level. On top of the band, each instrument has a tick size for price, a quantity step and a maximum market order size. The rejection message names the limit that was hit, and all of the numbers are available from the instrument's public info.",
    short: [
      { b: "The price limit is a band around mark.", t: "A limit order must sit within the allowed percentage of the instrument's mark price; a typo or a stale price outside the band is rejected." },
      { b: "Tick size and quantity step apply.", t: "The price must be a multiple of tickSize and the quantity a multiple of qtyStep, or the order fails validation before matching." },
      { b: "Market orders have their own cap.", t: "A market order is limited by the instrument's maximum market order quantity, which is usually lower than the limit-order maximum." }
    ],
    blocks: [
      {
        h: "Where the numbers come from",
        p: [
          "Bybit's public market endpoint returns the instruments for a category such as spot or linear. Each instrument carries its tick size, quantity step, minimum and maximum quantities, and the price-band settings. Use that response rather than remembering the values from another symbol."
        ],
        code: {
          lines: [
            "// public instruments info (no API key needed)",
            "const r = await fetch(",
            "  'https://api.bybit.com/v5/market/instruments-info?category=linear&symbol=BTCUSDT'",
            ").then(x => x.json());",
            "const s = r.result.list[0];",
            "console.log('tickSize ', s.priceFilter.tickSize);",
            "console.log('qtyStep  ', s.lotSizeFilter.qtyStep);",
            "console.log('minQty   ', s.lotSizeFilter.minOrderQty);",
            "console.log('maxMktQty', s.lotSizeFilter.maxMktOrderQty);",
            "console.log('priceLimit', s.priceLimit);  // if present in the response"
          ]
        }
      },
      {
        h: "Common rejection reasons",
        table: {
          head: ["Message", "Cause", "Fix"],
          rows: [
            ["Order price is not within the price limit", "Limit price outside the band around mark price", "Bring the price within the band, or use a market order for immediate execution"],
            ["Price precision is invalid", "Price is not a multiple of tickSize", "Round the price to the instrument's tick size"],
            ["Qty precision is invalid", "Quantity is not a multiple of qtyStep", "Round the quantity to qtyStep"],
            ["Order quantity exceeds max", "Quantity above the instrument's max for this order type", "Split the order or use a lower quantity"],
            ["Insufficient margin / balance", "The order plus fees exceeds available margin or balance", "Reduce the size, transfer margin or switch account mode"]
          ]
        }
      },
      {
        h: "Rounding without floating-point mistakes",
        p: [
          "Prices and quantities sent from a script are strings; a value like <code>0.30000000000000004</code> fails a step check even though it looks close. Convert to an integer multiple of the tick or step, then format with the instrument's precision, or use a decimal library.",
          "If a price you copied from the interface is being rejected, the interface may have rounded it to a tick for a different order type or category. Fetch the instrument info for the exact category (spot, linear, inverse) and symbol you are trading."
        ],
        ul: [
          "<b>Fetch the instrument each time.</b> Tick sizes and bands change with the market.",
          "<b>Use the right category.</b> Spot, linear and inverse symbols have separate settings.",
          "<b>Send decimal strings.</b> Build prices and quantities as strings rounded to the instrument's precision."
        ],
        note: "The price limit protects both sides of the book. It is not a bug when a far-away limit order is refused; the band moves with the mark price."
      }
    ],
    faq: [
      { q: "What does 'order price is not within the price limit' mean on Bybit?", a: "The limit price is outside the allowed range around the instrument's mark price. Move the price closer to the market, or use a market order if you want an immediate fill at the current price." },
      { q: "Why is my Bybit order rejected for price precision?", a: "The price is not a multiple of the instrument's tick size. Fetch the instruments-info endpoint for the symbol and category and round the price to its tickSize." },
      { q: "What is the maximum market order quantity on Bybit?", a: "It comes from the lotSizeFilter's maxMktOrderQty for that instrument. Market orders have a lower cap than limit orders, so a large order has to be split or placed as a limit order." },
      { q: "Do Bybit spot and futures use the same order rules?", a: "No. Each category has its own instrument settings. Check the instruments-info response for the category you are trading: spot, linear or inverse." }
    ],
    links: [
      { h: "/qa/crypto-bybit-unified-trading-margin-liq.html", t: "Bybit unified trading margin", d: "How a unified trading account calculates margin and when it liquidates." },
      { h: "/qa/crypto-bybit-copy-trading-slippage.html", t: "Bybit copy trading slippage", d: "Why a copied trade can fill at a worse price than the master's." },
      { h: "/qa/crypto-binance-futures-adl-auto-deleveraging.html", t: "Binance futures ADL", d: "The other exchange risk control that closes a position after liquidation." }
    ]
  },

  /* ------------------------------------------------------------------ 37 */
  {
    slug: "crypto-okx-insufficient-margin-mode",
    group: "crypto",
    date: "2026-12-20",
    tag: "OKX · Account modes",
    question: "Why does OKX say 'Insufficient margin' when I have a balance in another account mode?",
    shortQ: "OKX separates cash trading, single-currency margin, multi-currency margin and portfolio margin, and funds in one mode, or in the funding account, cannot back an order in another; an order that needs cross margin fails if the USDT sits in cash or in Funding until it is transferred and the account mode is switched",
    title: "OKX Insufficient Margin Despite Balance: Account Mode | AutoCat",
    desc: "OKX has four account modes plus a separate funding account, and margin only comes from the mode you are trading in. Transfer the funds and switch to the matching mode before placing the order.",
    keywords: "okx insufficient margin despite balance, okx account mode switch, okx funding account transfer trading, okx multi-currency margin mode, okx single currency margin insufficient, okx portfolio margin mode, okx cross margin insufficient",
    lede: "OKX's trading account can be configured in several modes, and the margin rules are different in each. In cash mode you can only buy with the asset you hold; in single-currency margin a position is backed by one margin currency; in multi-currency margin and portfolio margin, assets across currencies can back each other with haircuts. On top of that, the Funding account is a separate place where deposits and withdrawals land, and it cannot be used as margin until it is transferred.",
    short: [
      { b: "Funding and Trading are separate accounts.", t: "A deposit or a received coin lands in Funding; an order draws from Trading, so the balance has to be transferred first." },
      { b: "The account mode decides what backs the order.", t: "Cash mode has no borrowing, single-currency margin uses one currency, multi-currency and portfolio margin use several with haircuts." },
      { b: "Switching mode needs the right positions.", t: "OKX only lets you change mode when no open positions or orders conflict with the new rules; a stranded position keeps the account in its current mode." }
    ],
    blocks: [
      {
        h: "The OKX account modes",
        table: {
          head: ["Mode", "What backs an order", "Borrowing", "Typical use"],
          rows: [
            ["Cash", "The asset you hold", "No", "Spot trading with own funds"],
            ["Single-currency margin", "One margin currency for all positions", "Yes, in that currency", "Futures or margin in one currency"],
            ["Multi-currency margin", "Several currencies with risk weights", "Yes", "Cross-asset margin"],
            ["Portfolio margin", "Net risk of the whole portfolio", "Yes", "Derivatives and hedged positions"],
            ["Funding account", "Cannot back any order", "No", "Deposits, withdrawals and Earn"]
          ]
        }
      },
      {
        h: "Moving funds and changing mode through the API",
        p: [
          "The account configuration endpoint reports the current mode, and the transfer endpoint moves assets between Funding and Trading. Check the configuration before building an order so the error is handled before it is sent."
        ],
        code: {
          lines: [
            "// read the account mode (private endpoint, signed request)",
            "// GET /api/v5/account/config",
            "// response: { acctLv: '1', ... }",
            "//   1 = cash, 2 = single-currency margin,",
            "//   3 = multi-currency margin, 4 = portfolio margin",
            "",
            "// transfer USDT from Funding to Trading before the order",
            "// POST /api/v5/asset/transfer",
            "//   { ccy: 'USDT', amt: '100', from: '6', to: '18' }",
            "//   6 = Funding, 18 = Trading",
            "",
            "// set the account level if positions allow",
            "// POST /api/v5/account/set-account-level  { acctLv: '3' }",
            "",
            "// check the order's margin requirement against the available",
            "// GET /api/v5/account/balance"
          ]
        }
      },
      {
        h: "Why switching mode fails",
        p: [
          "OKX refuses a mode change while open positions, open orders or unsettled trades would be invalid under the new rules. Close the positions or wait for the orders to settle, then change the mode and place the order.",
          "In multi-currency margin, the collateral value of each asset is discounted by a haircut and some assets are not accepted as collateral at all. A large USDT balance can still leave the available margin small if the coin you want to use is not in the list or is heavily discounted."
        ],
        ul: [
          "<b>Transfer from Funding first.</b> A deposit into OKX lands in Funding, not in the trading account.",
          "<b>Match the mode to the order.</b> Futures in cash mode are rejected as insufficient margin.",
          "<b>Check the available margin, not the total equity.</b> The trade panel shows both, and only the available number matters."
        ],
        note: "The mode names and account level numbers are OKX's own; the exact values are in the account config response, which is the safest place to read them from."
      }
    ],
    faq: [
      { q: "Why does OKX say insufficient margin when I have USDT?", a: "The USDT is probably in the Funding account rather than the Trading account, or the account is in cash mode where it cannot back a futures or margin order. Transfer the funds and check the account mode." },
      { q: "How do I switch account modes on OKX?", a: "In the account settings or through the account-level endpoint, provided no open positions or orders conflict with the new mode. Close or settle conflicting positions first, then switch." },
      { q: "What is the difference between single-currency and multi-currency margin on OKX?", a: "Single-currency margin uses one margin currency for all positions. Multi-currency margin lets several currencies back positions with risk weights and haircuts, so more of your balance counts." },
      { q: "Why is my available margin lower than my balance in multi-currency mode?", a: "Multi-currency margin applies a haircut to each asset and may not accept some assets as collateral. The available margin is the discounted collateral value minus what open positions already use." }
    ],
    links: [
      { h: "/qa/crypto-okx-unified-account-margin-ratio.html", t: "OKX margin ratio", d: "How OKX reports the margin ratio and what a ratio near 100 percent means." },
      { h: "/qa/crypto-okx-withdrawal-suspended-maintenance.html", t: "OKX withdrawal suspended", d: "Why a withdrawal can be paused for maintenance and how to check the status." },
      { h: "/qa/crypto-mexc-assessment-zone-delist.html", t: "MEXC assessment zone", d: "Another exchange status that limits what you can do with a listed token." }
    ]
  },

  /* ------------------------------------------------------------------ 38 */
  {
    slug: "crypto-upbit-market-order-amount-limit",
    group: "crypto",
    date: "2026-12-20",
    tag: "Upbit · Order minimums",
    question: "Why does Upbit reject an order for being below the minimum amount or off the tick size?",
    shortQ: "Upbit sets a minimum order value for each market, a tick size that changes with the price band, and limits on the amount allowed per order; an order below the minimum, priced off the tick or above the cap is refused before it reaches the book",
    title: "Upbit Order Minimum, Tick Size and Market Order Limits | AutoCat",
    desc: "Upbit rejects an order below the market's minimum value (KRW 5,000 on KRW markets), off the tick size for its price band, or above the market-order limit. Check all three before ordering.",
    keywords: "upbit minimum order amount, upbit order below minimum 5000, upbit tick size price band, upbit market order limit, upbit order rejected, upbit 최소 주문금액, upbit price precision error",
    lede: "Upbit applies a few simple rules to every order, and each one rejects an order outright rather than rounding it. There is a minimum order value per market, a tick size that depends on the price band the coin is trading in, and a cap on the value of a single market order. The rules differ by market — KRW, BTC, USDT — so a number that works for one pair can fail for another.",
    short: [
      { b: "There is a minimum order value.", t: "On KRW markets the minimum order is KRW 5,000 (the amount shown in the order window); an order worth less is rejected as below the minimum." },
      { b: "Tick size depends on the price band.", t: "Upbit changes the allowed price step by price level — a coin under 10 KRW trades in 0.01 steps while a coin over 1,000,000 KRW trades in 500-won steps — so a price copied at one level can be invalid at another." },
      { b: "Market orders have a value cap.", t: "A single market order is limited to an amount set by Upbit; a larger market buy or sell has to be split or placed as a limit order." }
    ],
    blocks: [
      {
        h: "The order rules to check",
        table: {
          head: ["Rule", "What it restricts", "Where to see it"],
          rows: [
            ["Minimum order value", "Order total below the market minimum", "Order window hint and Upbit's market notices"],
            ["Tick size", "Price not a multiple of the step for its price band", "The tick table in Upbit's help centre; the order form rounds the price"],
            ["Market order value cap", "One market order worth more than the cap", "The maximum shown in the order form for market orders"],
            ["Price limit / fluctuation", "Order too far from the current price", "Upbit's order limit notice for the market"]
          ]
        }
      },
      {
        h: "What a rejected order looks like",
        p: [
          "The Upbit app and API return an error code with a short message. The common ones are the minimum order amount, the price precision, and the maximum order amount. The message names the rule; the correction is to change the amount or round the price."
        ],
        code: {
          lines: [
            "// Upbit API order request (public docs, private endpoint)",
            "// POST https://api.upbit.com/v1/orders",
            "//   market:  'KRW-BTC'",
            "//   side:    'bid'",
            "//   ord_type:'limit'",
            "//   price:   '135000000'      // must match the tick size for that band",
            "//   volume:  '0.0005'         // price * volume must exceed KRW 5,000",
            "",
            "// common error responses:",
            "//   'under the minimum order amount'  -> raise the order value",
            "//   'invalid price' / precision error -> round to the band's tick size",
            "//   'exceeds the maximum order amount' -> split the order",
            "",
            "// check the market's current price band before choosing a tick:",
            "// GET https://api.upbit.com/v1/ticker?markets=KRW-BTC"
          ]
        }
      },
      {
        h: "Tick sizes by price band",
        p: [
          "Upbit's tick table is tiered: the lower the price of a coin, the finer the allowed step. A price of 4,999 KRW is valid in a 1-won step while 5,000 KRW falls into the next band with a 5-won step, so an order at 5,001 KRW is invalid. Scripts that compute a price from a moving market price have to look up the band again each time.",
          "For a market order, the order window shows the maximum amount for one order. If the KRW balance exceeds that, Upbit does not split it for you; you place several orders or use a limit order at the best price."
        ],
        ul: [
          "<b>Check the minimum value, not just the quantity.</b> A small quantity of an expensive coin can pass; a large quantity of a cheap coin can fail.",
          "<b>Look up the current band.</b> Tick size changes as the price moves between levels.",
          "<b>Split a large market order.</b> Each market order must be within the per-order cap."
        ],
        note: "Upbit's exact minimums and caps are set by its own notices and can change. The order window and the API error message are the current source of truth for a given market."
      }
    ],
    faq: [
      { q: "What is Upbit's minimum order amount?", a: "On KRW markets the minimum is KRW 5,000 per order, as shown in the order window. Other markets have their own minimums, and an order whose total value is below the minimum is rejected." },
      { q: "Why does Upbit reject my price as invalid?", a: "The price does not match the tick size for its price band. Upbit uses finer steps at lower prices and larger steps at higher prices, so a price valid at one level can be invalid at another." },
      { q: "Is there a limit on Upbit market orders?", a: "Yes, a single market order is capped at an amount Upbit sets for the market. A larger market buy or sell has to be split into several orders or placed as a limit order." },
      { q: "Why is my Upbit order for a small coin rejected?", a: "Check the order value against the minimum (KRW 5,000 on KRW markets) and the price against the band's tick size. A small quantity of a cheap coin often falls under the minimum value." }
    ],
    links: [
      { h: "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html", t: "Upbit 24-hour withdrawal limit", d: "Why a first-time deposit limits how much can be withdrawn for a day." },
      { h: "/qa/crypto-upbit-travel-rule-deposit-blocked.html", t: "Upbit Travel Rule deposit blocked", d: "Why a deposit from another exchange can be blocked for missing Travel Rule data." },
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "KRW exchange memo missing", d: "The memo or tag problem when moving coins into a Korean exchange." }
    ]
  },

  /* ------------------------------------------------------------------ 39 */
  {
    slug: "crypto-coinbase-ach-insufficient-funds-reversal",
    group: "crypto",
    date: "2026-12-20",
    tag: "Coinbase · ACH",
    question: "Why did Coinbase reverse my buy or say 'Insufficient funds' during an ACH purchase?",
    shortQ: "A Coinbase ACH buy is credited before the bank debit clears; if the linked bank returns the debit for insufficient funds, a closed account or a stop payment, Coinbase reverses the trade and may sell the crypto back, and the account is restricted until the balance is made whole",
    title: "Coinbase ACH Reversal and Insufficient Funds: Why | AutoCat",
    desc: "Coinbase credits an ACH buy before the bank debit clears. If the bank returns the debit, the purchase is reversed, the crypto is sold back, and the account is limited until the shortfall is repaid.",
    keywords: "coinbase ach reversal insufficient funds, coinbase ach buy reversed, coinbase bank return, coinbase insufficient funds ach, coinbase account restricted ach, ach return code r01, coinbase reversed purchase",
    lede: "When you buy on Coinbase with an ACH bank transfer, Coinbase does not wait for the bank to settle before giving you the crypto. It treats the request as a promise from your bank and credits the purchase immediately. Days later the bank either pays or returns the debit. A return — because the account did not have the money, was closed, or the payment was stopped — triggers a reversal.",
    short: [
      { b: "ACH settles after the credit.", t: "Coinbase credits the buy first and presents the debit to your bank afterwards; a return can arrive several days later." },
      { b: "A returned debit reverses the trade.", t: "Coinbase cancels the purchase and sells the crypto back to cover it, charging the amount to your account." },
      { b: "The account is limited until repaid.", t: "A negative balance or a reversal restricts buying and withdrawing until the shortfall is paid by bank transfer or from the Coinbase balance." }
    ],
    blocks: [
      {
        h: "How an ACH return happens",
        table: {
          head: ["Return code", "Meaning", "What triggered it"],
          rows: [
            ["R01", "Insufficient funds", "The bank account did not have enough money when the debit arrived"],
            ["R02", "Account closed", "The bank account was closed before the debit cleared"],
            ["R03", "No account", "The account number was not found at the bank"],
            ["R07", "Authorization revoked", "The user stopped the payment with the bank"],
            ["R09", "Uncollected funds", "The funds were not yet available"],
            ["R29", "Corporate payment not authorised", "A business account blocked the debit"]
          ]
        }
      },
      {
        h: "What Coinbase does after a return",
        p: [
          "When the bank returns the debit, Coinbase's ACH purchase is unwound. The crypto that was credited is sold at the market price to cover the returned amount, and any difference — if the price fell or fees were charged — becomes a negative balance on the account. Coinbase notifies you by email and the account may be restricted from new purchases or withdrawals.",
          "If the account was already funded or the crypto was moved off Coinbase before the return, Coinbase cannot sell it back and the balance stays negative until it is repaid. Repeated returns can lead to the account being closed and the linked bank being blocked."
        ],
        code: {
          lines: [
            "# an ACH return appears on the bank statement days after the buy:",
            "#   COINBASE  ACH DEBIT  RETURNED  R01 INSUFFICIENT FUNDS",
            "",
            "# the Coinbase side shows:",
            "#   a reversed purchase in the transaction history",
            "#   a sale of the crypto to cover the return",
            "#   possibly a negative USD balance",
            "",
            "# to resolve it:",
            "# 1. add funds to Coinbase (bank transfer, not another ACH buy)",
            "# 2. pay the negative balance from the Coinbase balance or by wire",
            "# 3. contact Coinbase support if the restriction remains after payment"
          ]
        }
      },
      {
        h: "Avoiding a return in the first place",
        p: [
          "Make sure the bank account has the money at the time Coinbase presents the debit, which can be several days after the purchase. ACH is not instantaneous on the banking side even when Coinbase shows the crypto right away.",
          "A debit card purchase or a bank wire settles differently. A card purchase is authorised at the time of the buy, while a wire must be sent from the bank. If you are moving a large amount, a wire avoids the delayed debit problem entirely."
        ],
        ul: [
          "<b>Keep the balance in the bank until the debit clears.</b> The ACH debit can arrive days later.",
          "<b>Do not move the crypto before the bank debit clears.</b> Coinbase may not be able to reverse the buy if the funds are gone.",
          "<b>Watch for return emails.</b> Coinbase emails when a bank transfer is returned and the account is restricted."
        ],
        warn: "A returned ACH debit does not cancel the purchase for free. Coinbase sells the crypto back at the market price and may charge fees, and the account stays restricted until the negative balance is repaid."
      }
    ],
    faq: [
      { q: "Why did Coinbase reverse my ACH purchase?", a: "The bank returned the debit — usually for insufficient funds, a closed account or a stop payment. Coinbase then unwinds the purchase, sells the crypto back to cover it, and restricts the account until any negative balance is paid." },
      { q: "What is ACH return code R01?", a: "R01 means insufficient funds: the bank account did not have enough money when the debit was presented. Coinbase treats it as a failed payment and reverses the purchase on its side." },
      { q: "How do I fix a Coinbase account restricted after an ACH reversal?", a: "Repay the negative balance by bank transfer or from your Coinbase balance, then contact Coinbase support. The restriction usually lifts once the account is made whole." },
      { q: "Can I prevent an ACH reversal by using a debit card?", a: "A debit card purchase is authorised at the time of the buy rather than days later, so it does not carry the same delayed-debit risk. A bank wire also avoids the delayed ACH debit." }
    ],
    links: [
      { h: "/qa/crypto-coinbase-account-under-review-hold.html", t: "Coinbase account under review", d: "Why a Coinbase account goes under review and what it blocks while it lasts." },
      { h: "/qa/crypto-coinbase-withdrawal-pending.html", t: "Coinbase withdrawal pending", d: "Why a crypto withdrawal can stay pending and when it completes." },
      { h: "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html", t: "Kraken ACH withdrawal hold", d: "How another exchange holds funds deposited by ACH for a period." }
    ]
  },

  /* ------------------------------------------------------------------ 40 */
  {
    slug: "crypto-trezor-bridge-device-not-recognized",
    group: "crypto",
    date: "2026-12-20",
    tag: "Trezor · Connection",
    question: "Why does Trezor Suite say 'Device not recognized' or fail to connect on Windows or Linux?",
    shortQ: "Trezor Suite reaches the device through Trezor Bridge or WebUSB; a missing Bridge service, udev rules that deny USB access on Linux, a charging-only cable or an outdated firmware makes the device invisible, and the fix starts with the connection rather than the wallet",
    title: "Trezor Suite Device Not Recognized: Bridge, USB and udev | AutoCat",
    desc: "Trezor Suite reaches the device over Trezor Bridge or WebUSB. A missing Bridge service, Linux udev rules, a bad cable or bootloader mode keeps it from appearing, even when it works elsewhere.",
    keywords: "trezor device not recognized, trezor bridge not running, trezor suite cannot connect, trezor udev rules linux, trezor usb not detected windows, trezor webusb, trezor firmware update connection",
    lede: "A Trezor is a USB device, and the desktop app cannot sign anything until it can see it. Trezor Suite connects in one of two ways: through a small background service called Trezor Bridge, or directly through the browser's WebUSB. On Windows and Linux the operating system also has to allow the app to open the USB device, and on a desktop that permission is often the missing piece.",
    short: [
      { b: "Bridge or WebUSB must be working.", t: "Trezor Suite uses Trezor Bridge as a local service or WebUSB in a supported browser; if the service is not running and the browser does not expose WebUSB, the device is never seen." },
      { b: "Linux needs udev rules.", t: "Without the Trezor udev rules, a non-root user cannot open the USB device; installing the rules and replugging fixes the permission denial." },
      { b: "Cables and firmware matter too.", t: "A charge-only cable carries no data, and a device in bootloader mode or an old firmware can show up differently or not at all." }
    ],
    blocks: [
      {
        h: "Connection checks in order",
        table: {
          head: ["Check", "What to look for", "Fix"],
          rows: [
            ["Cable and port", "Trezor shows the connect screen but the computer does not list it", "Use the original cable, a direct USB port, and avoid hubs"],
            ["Trezor Bridge", "Bridge service not running or not installed", "Install Trezor Bridge and restart Suite"],
            ["WebUSB", "Browser does not offer WebUSB (Firefox, Safari)", "Use Chrome or Edge, or install Bridge"],
            ["Linux udev", "Permission denied on /dev/hidraw or /dev/bus/usb", "Install Trezor udev rules and replug"],
            ["Firmware / bootloader", "Device stuck on bootloader or asks for an update", "Complete the firmware update in Suite"],
            ["Another app", "Another wallet or a browser tab holds the device", "Close other apps using the Trezor, then reconnect"]
          ]
        }
      },
      {
        h: "Testing the connection from the command line",
        p: [
          "The Trezor command-line tool lists whether the operating system can see a device, which separates a cable or permission problem from a Suite problem."
        ],
        code: {
          lines: [
            "# is the device visible to the OS?",
            "trezorctl list",
            "",
            "# on Linux, install the official udev rules and reload",
            "sudo cp udev/20-hw1.rules /etc/udev/rules.d/",
            "sudo udevadm control --reload-rules",
            "sudo udevadm trigger",
            "",
            "# then unplug and replug the device, and check again",
            "trezorctl list",
            "",
            "# Bridge status on Windows/macOS:",
            "#   Trezor Bridge runs as a local service; restart it or reinstall from trezor.io"
          ]
        }
      },
      {
        h: "Why a device that worked yesterday is not seen today",
        p: [
          "A Windows update can reset the USB driver or a security setting; a Linux desktop session can change groups or remove the udev rules on an upgrade. A browser update can disable WebUSB for the page. And a Trezor can enter bootloader mode after an interrupted firmware update, which Suite shows as a different device state.",
          "If Suite asks for a firmware update while showing 'device not recognized', the connection is the problem first: finish the cable and Bridge checks, then update. Do not interrupt a firmware update in progress, because that is what leaves the device in bootloader mode."
        ],
        ul: [
          "<b>Use the original cable.</b> Charge-only cables are the most common physical cause.",
          "<b>Install the udev rules on Linux.</b> A permission error is not a broken device.",
          "<b>Close other wallets.</b> Only one application can claim a Trezor at a time."
        ],
        warn: "A website or an email that offers a 'Trezor fix' or asks for your recovery phrase is a scam. Firmware and Suite come only from trezor.io, and the recovery phrase is never typed into a computer."
      }
    ],
    faq: [
      { q: "Why is my Trezor not recognized by Trezor Suite?", a: "Most often the USB connection: a charge-only cable, a hub or a port the OS does not enumerate. On Linux, missing udev rules deny permission. Check the cable, install official Trezor Bridge or use a WebUSB browser, and confirm with trezorctl list." },
      { q: "What is Trezor Bridge and do I need it?", a: "Trezor Bridge is a local background service that lets Trezor Suite and supported browsers talk to the USB device. Trezor Suite can also use WebUSB in Chrome or Edge; Bridge is needed when WebUSB is not available." },
      { q: "How do I fix Trezor USB permissions on Linux?", a: "Install the official Trezor udev rules into /etc/udev/rules.d/, reload udev, and replug the device. Then trezorctl list should show the Trezor for a normal user." },
      { q: "Can I use my Trezor in bootloader mode?", a: "Bootloader mode is for firmware recovery. If Suite shows the device there after an interrupted update, reconnect it and complete the firmware update from trezor.io's Suite without unplugging it mid-update." }
    ],
    links: [
      { h: "/qa/crypto-trezor-passphrase-hidden-wallet.html", t: "Trezor passphrase hidden wallet", d: "Why a passphrase opens a different wallet and how to find it again." },
      { h: "/qa/solana-ledger-transport-error-device-not-found.html", t: "Ledger TransportError", d: "The equivalent connection failure on a Ledger device." },
      { h: "/qa/crypto-hardware-wallet-contract-data-disabled.html", t: "Hardware wallet contract data", d: "The next step after the device connects: why some signing settings are disabled." }
    ]
  },

  /* ------------------------------------------------------------------ 41 */
  {
    slug: "crypto-crypto-com-withdrawal-whitelist-24h",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto.com · Withdrawals",
    question: "Why can't I withdraw from Crypto.com to a new address for 24 hours?",
    shortQ: "Crypto.com puts a newly registered withdrawal address on a 24-hour hold before it can be used, and every withdrawal also needs email and 2FA confirmation; the hold is per address and starts when the address is approved, not when the withdrawal is requested",
    title: "Crypto.com Withdrawal Address 24-Hour Hold: Why | AutoCat",
    desc: "Crypto.com holds a new or edited withdrawal address for 24 hours as a security measure. Each withdrawal also requires email and 2FA confirmation; the hold starts when the address is added.",
    keywords: "crypto.com 24 hour withdrawal hold, crypto.com new address whitelist, crypto.com withdrawal address not allowed, crypto.com withdraw email confirmation, crypto.com 2fa withdrawal, crypto.com app address hold 24h",
    lede: "Crypto.com treats a new withdrawal address as a risk: if an attacker gets into an account, the first thing they would do is add their own address and drain it. To slow that down, a new or edited address cannot be used for 24 hours after it is registered. The hold is tied to the address and its approval time, not to your account as a whole.",
    short: [
      { b: "New addresses have a 24-hour hold.", t: "After you add or edit a withdrawal address, Crypto.com waits 24 hours before allowing a withdrawal to it; the address is listed but not yet usable." },
      { b: "The hold starts when the address is approved.", t: "Adding the address and confirming it by email or 2FA starts the clock; requesting the withdrawal inside the window is rejected." },
      { b: "Each withdrawal needs confirmation.", t: "Even after the hold, Crypto.com asks for email verification and 2FA on each withdrawal, so a compromised password alone cannot move funds." }
    ],
    blocks: [
      {
        h: "What the 24-hour hold applies to",
        table: {
          head: ["Action", "Hold", "Notes"],
          rows: [
            ["First withdrawal to a new address", "24 hours after the address is added", "The address stays listed but withdrawals are blocked until the hold ends"],
            ["Editing an existing address", "24-hour hold restarts", "A changed memo or network counts as a new address"],
            ["Withdrawal to an already trusted address", "None from the whitelist", "Email and 2FA confirmation still required"],
            ["Fiat withdrawal to a new bank account", "Separate hold", "Bank account changes have their own review period"],
            ["Withdrawal request itself", "Email + 2FA confirmation", "Each request needs both before it is processed"]
          ]
        }
      },
      {
        h: "Why a withdrawal fails inside the hold",
        p: [
          "The address appears in the withdrawal screen, which is why the failure looks confusing. Selecting it inside the 24 hours returns an error or the button stays disabled. The fix is to wait until the hold expires; support cannot shorten it for a new address, because the hold is the security control.",
          "If you have a withdrawal address that has been used before and still fails, check that the memo or tag field matches what the receiving service expects. A memo mismatch does not break the hold, but it can cause the receiving exchange not to credit the deposit."
        ],
        code: {
          lines: [
            "# timeline for a new address in the Crypto.com App",
            "#  day 0, 10:00  add address + confirm by email/2FA   -> hold starts",
            "#  day 0, 10:30  try to withdraw                      -> blocked",
            "#  day 1, 10:00  hold expires                         -> withdraw allowed",
            "",
            "# the withdrawal itself:",
            "#   enter amount and address",
            "#   confirm by email link",
            "#   confirm by 2FA / passcode",
            "#   status: Pending -> Processing -> Completed"
          ]
        }
      },
      {
        h: "Making the next withdrawal smooth",
        p: [
          "Add and confirm the address you plan to use well before you need it, so the hold expires while you are not in a hurry. Double-check the network and the memo before confirming; an edit restarts the 24-hour clock.",
          "For large amounts, send a small test withdrawal first after the hold ends. A test confirms that the address and memo are correct before the full amount is sent."
        ],
        ul: [
          "<b>Add addresses early.</b> The 24-hour hold runs from approval, not from the withdrawal attempt.",
          "<b>Check the memo and network.</b> An edit to either restarts the hold and a wrong memo can lose a deposit.",
          "<b>Keep email and 2FA secure.</b> Every withdrawal asks for both; a SIM swap or an email compromise is the threat the hold is designed for."
        ],
        warn: "Never share the email confirmation link or the 2FA code with anyone. Crypto.com staff will not ask for them, and a request for them is a phishing attempt."
      }
    ],
    faq: [
      { q: "Why can't I withdraw to my new Crypto.com address?", a: "Crypto.com holds a newly added or edited withdrawal address for 24 hours after it is approved. The address is visible in the list, but a withdrawal is blocked until the hold expires." },
      { q: "Does editing a Crypto.com address restart the 24-hour hold?", a: "Yes. Changing the address, its memo or its network makes it a new address for security purposes, and the 24-hour hold starts again from the new approval." },
      { q: "Why does Crypto.com ask for email and 2FA on every withdrawal?", a: "Each withdrawal requires email verification and a 2FA code or passcode so that a stolen password alone cannot move funds. Both are needed even for a trusted address." },
      { q: "Can Crypto.com support remove the 24-hour hold?", a: "No. The hold is a security control for new addresses and is not shortened on request. Plan ahead and add the address a day before you need to withdraw." }
    ],
    links: [
      { h: "/qa/crypto-crypto-com-app-cronos-chain-memo.html", t: "Crypto.com Cronos memo", d: "Why a deposit on the Cronos chain needs a memo and what happens if it is missing." },
      { h: "/qa/crypto-coinbase-withdrawal-pending.html", t: "Coinbase withdrawal pending", d: "The equivalent pending-withdrawal state on Coinbase." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Exchange deposit not credited", d: "What to check when a deposit does not show up after a withdrawal completes." }
    ]
  },

  /* ------------------------------------------------------------------ 42 */
  {
    slug: "crypto-fixer-recovery-agent-scam",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · Recovery scams",
    question: "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
    shortQ: "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed blockchain transaction is final, and the only legitimate routes are a police report, a freeze request to an exchange or Tether, and a lawyer or analytics firm working on contingency",
    title: "Crypto Recovery Agent Scam: Promises to Return Stolen USDT | AutoCat",
    desc: "A 'recovery agent' asking for an upfront fee, your seed phrase or remote access is running a scam. Blockchain transfers are final; use a police report, exchange freeze request or lawyer instead.",
    keywords: "crypto recovery scam, usdt recovery agent, stolen crypto recovery, can stolen crypto be recovered, blockchain recovery service scam, fake hacker recovery, crypto chargeback scam, recover usdt scam",
    lede: "The first scam takes the crypto; the second takes the fee. Anyone who has just lost funds to a drainer, a phishing site or a fake investment platform gets contacted by 'recovery agents', 'blockchain hackers' and people posing as lawyers or police who say they can get it back. The methods they describe do not exist, and the things they ask for — an upfront fee, your seed phrase, remote access to your computer — are exactly what lets them take the rest.",
    short: [
      { b: "Blockchain transfers are final.", t: "A confirmed transfer cannot be reversed by a hacker, a software tool or a bank-style chargeback; only the receiving exchange or issuer can freeze funds it holds." },
      { b: "Upfront fees are the tell.", t: "A legitimate law firm or analytics company may take a percentage of what is recovered, but a demand for a fee before any work, or for payment in crypto, is the scam." },
      { b: "Never give the seed or remote access.", t: "A seed phrase or a remote-desktop session gives the 'recovery agent' your whole wallet, not just the lost funds." }
    ],
    blocks: [
      {
        h: "Red flags in a recovery offer",
        table: {
          head: ["What they say or ask", "Why it is a red flag"],
          rows: [
            ["'We can reverse a blockchain transaction'", "No one can; a confirmed transaction is immutable"],
            ["'Pay a recovery fee / gas / tax up front'", "A second payment with nothing in return"],
            ["'Enter your seed phrase so we can sync your wallet'", "That hands over every asset in the wallet"],
            ["'Install AnyDesk / TeamViewer so we can help'", "Remote access can drain wallets and steal passwords"],
            ["'We work with the FBI / Interpol / Tether'", "Real agencies do not contact you through Telegram DMs"],
            ["'Act now or the funds will be lost'", "Pressure to stop you from checking the claim"]
          ]
        }
      },
      {
        h: "What actually can be done after a theft",
        p: [
          "If the funds went to a centralised exchange deposit address, the exchange's compliance team can freeze the account on a valid police report or court order. Most exchanges have a law-enforcement portal for this, and the report needs the addresses, transaction hashes and the timeline.",
          "For USDT and USDC, the issuer keeps a blacklist and can freeze tokens held at a blacklisted address when an authority or a legitimate investigation supports it. That requires a report; it is not a service a private 'recovery agent' can buy.",
          "On-chain analytics firms and some law firms do trace stolen funds and present evidence to law enforcement or exchanges. A legitimate arrangement is typically a retainer or a contingency percentage of what is actually recovered — never a large upfront payment in crypto."
        ],
        code: {
          lines: [
            "# what to save immediately after a theft",
            "# 1. the attacker address(es) and the transaction hash(es)",
            "# 2. the approval or signature that let the attacker drain (if a drainer)",
            "# 3. the website, message or app that led to the theft",
            "# 4. screenshots of every conversation and wallet prompt",
            "",
            "# then:",
            "# - revoke remaining approvals from a clean wallet or Revoke.cash",
            "# - move any remaining funds to a fresh wallet created offline",
            "# - file a police report with the evidence above",
            "# - contact the receiving exchange's compliance / law enforcement portal",
            "# - report the scam address to the token issuer and chain explorer"
          ]
        }
      },
      {
        h: "If you have already paid a recovery scammer",
        p: [
          "Stop sending money immediately and save every message, wallet address and transaction hash. Report the new address to the exchange or wallet provider you used and to the police, attaching it to the original theft report. If you gave remote access, disconnect the computer from the network, move funds from a clean device, and change passwords from that clean device.",
          "Do not agree to a 'final release fee' or 'refund of the recovery fee' offer that follows. Those are the same scammer asking for a second payment."
        ],
        ul: [
          "<b>Trace is not recovery.</b> A real analytics firm shows where the funds went; it cannot pull them back on its own.",
          "<b>Freeze requests need a report.</b> The exchange or issuer acts on a formal request, not on a private promise.",
          "<b>Use a fresh wallet.</b> Any wallet whose seed was shared or exposed is no longer yours."
        ],
        warn: "Never type your seed phrase or private key anywhere to 'verify ownership' for a recovery. Any legitimate process works from public addresses and transaction hashes, never from your secret."
      }
    ],
    faq: [
      { q: "Can stolen crypto be recovered by a hacking service?", a: "No. A confirmed blockchain transaction cannot be reversed. What can help is a police report and a freeze request to the exchange or token issuer that holds the funds, supported by on-chain tracing." },
      { q: "Is a crypto recovery agent always a scam?", a: "Any service that promises to reverse a transaction, asks for an upfront crypto fee, or asks for your seed phrase or remote access is a scam. Tracing through an analytics firm or a law firm on a contingency basis is different and does not need your secret." },
      { q: "What can Tether or an exchange actually freeze?", a: "An exchange can freeze funds held in its own accounts on a valid legal request. A stablecoin issuer can blacklist and freeze tokens at an address it controls when a legitimate investigation supports it. Neither acts on a private promise." },
      { q: "What should I do first after my wallet is drained?", a: "Revoke any remaining approvals from a clean wallet, move remaining funds to a fresh wallet, and save every transaction hash, address and message as evidence. Then file a police report and contact the receiving exchange or issuer." }
    ],
    links: [
      { h: "/glossary/fake-airdrop.html", t: "Fake airdrop, defined", d: "How a fake airdrop or verification request leads to a wallet drain." },
      { h: "/qa/crypto-seed-phrase-phishing-typed-on-site.html", t: "Seed-phrase phishing", d: "What happens when a recovery phrase is typed into a phishing site." },
      { h: "/qa/crypto-sent-wrong-address-recovery.html", t: "Crypto sent to the wrong address", d: "What is realistically recoverable when funds go to the wrong address or chain." }
    ]
  },

  /* ------------------------------------------------------------------ 43 */
  {
    slug: "crypto-fake-ledger-live-popup-seed",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ledger · Phishing",
    question: "Is a popup or email asking me to 'verify Ledger Live' or enter my recovery phrase a scam?",
    shortQ: "Ledger never asks for your 24-word recovery phrase and Ledger Live never shows a browser popup asking to verify your wallet; a fake Ledger Live download, a phishing email or a drainer site asking for the phrase takes everything at once, so install only from ledger.com and type the phrase only into the device",
    title: "Fake Ledger Live Popup or Email Asking for Seed: Scam | AutoCat",
    desc: "A popup or email asking you to verify Ledger Live or enter your recovery phrase is a phishing scam. Ledger never asks for the 24 words, and the only safe install is from ledger.com.",
    keywords: "fake ledger live popup, ledger live phishing email, ledger recovery phrase scam, verify ledger live message, ledger wallet drainer popup, ledger connect kit attack, fake ledger live app",
    lede: "Ledger is a hardware wallet: the seed phrase stays on the device and signs transactions there. That makes it a target for phishing, because a site that gets the phrase does not need the device at all. The common attacks are a fake Ledger Live download, an email that says the wallet needs verification, and a browser popup on a legitimate-looking site that asks for the recovery phrase.",
    short: [
      { b: "Ledger never asks for the phrase.", t: "No support agent, app, website or email from Ledger will ask for the 24 words; the phrase is only entered on the device during setup or recovery." },
      { b: "There is no browser wallet popup.", t: "Ledger Live is a desktop and mobile app, not a browser extension; a window that pops up over a webpage and asks to connect or verify the wallet is a drainer." },
      { b: "Install from ledger.com only.", t: "A Ledger Live download from an ad, a search result or an emailed link can be a trojanised build that shows the seed to an attacker." }
    ],
    blocks: [
      {
        h: "How the fake Ledger scams work",
        table: {
          head: ["Attack", "What it looks like", "What it takes"],
          rows: [
            ["Fake Ledger Live app", "A download link in an ad or email, or a clone website", "Installs malware that replaces the receiving address or shows the seed"],
            ["Phishing email", "'Your Ledger is out of date / your wallet needs verification'", "Sends you to a site that asks for the 24 words"],
            ["Fake browser popup", "A 'Connect Ledger' window on a dApp page", "Asks you to enter the seed or sign a malicious transaction"],
            ["Supply-chain attack", "A legitimate dApp serves a malicious wallet-connect library", "Prompts a transaction that drains the connected wallet"],
            ["'Ledger Recover' impersonation", "Someone claims to help you recover with your ID or phrase", "Takes the seed or a payment"]
          ]
        }
      },
      {
        h: "The safe way to connect and approve",
        p: [
          "Open Ledger Live that you installed from ledger.com and updated in the app. When a dApp asks to connect, it opens through Ledger Live or the browser extension's standard flow, and the details of the transaction are shown on the Ledger device itself. Read the device screen: the address, the amount and the program are what you are approving.",
          "If a site asks you to 'enable smart contracts', 'verify your wallet' or 'unstake' by signing a typed message, check what the message is. A signature can be a permission to move your funds, and a blind signature is worse."
        ],
        code: {
          lines: [
            "# the real source of every Ledger app and firmware update:",
            "#   https://www.ledger.com/ledger-live",
            "#   Check the URL in the address bar, not the one in an email.",
            "",
            "# Ledger Live's own updates are delivered inside the app.",
            "# A web page is never a Ledger Live update.",
            "",
            "# if a site shows a 'connect wallet' popup that asks for:",
            "#   - your 24-word recovery phrase        -> close it, scam",
            "#   - a signature you cannot read         -> decline",
            "#   - a 'fix' or 'verify' transaction     -> check the destination first",
            "",
            "# after a suspected exposure:",
            "#   move funds from the Ledger to a new seed created offline",
            "#   never reuse the old phrase"
          ]
        }
      },
      {
        h: "Recovering after a fake popup",
        p: [
          "If you typed the seed phrase into a site, treat the wallet as compromised immediately. The attacker can move the funds without touching the Ledger, so unplugging or resetting the device does not help. Create a brand-new wallet with a new seed phrase on the Ledger (choose a new seed, not restore), send the assets to the new addresses, and never use the old seed again.",
          "If you only approved a transaction or signature you did not understand, revoke the approvals or move the asset the transaction granted access to before the attacker acts. Look at the transaction on the explorer to see exactly what was approved."
        ],
        ul: [
          "<b>Bookmark ledger.com.</b> Download links from ads and search results are how fake apps spread.",
          "<b>Read the device screen.</b> The Ledger shows the real destination address; compare it with the site.",
          "<b>A signature is a signing request, not a login.</b> Decline anything you cannot read."
        ],
        warn: "There is no scenario in which Ledger support, a popup, an email or a Telegram message needs your 24-word recovery phrase. Anyone asking for it is stealing your wallet."
      }
    ],
    faq: [
      { q: "Does Ledger ever ask for my 24-word recovery phrase?", a: "No. Ledger support, Ledger Live and any legitimate Ledger process never ask for the recovery phrase. The phrase is only entered on the device itself during setup or restore." },
      { q: "Is a popup asking me to verify my Ledger wallet real?", a: "No. Ledger Live is not a browser extension and does not appear as a page popup. A window over a dApp asking to verify or connect the wallet is a phishing or drainer attempt." },
      { q: "Where do I download Ledger Live safely?", a: "Only from ledger.com. A download from an ad, a search result or an emailed link can be a modified app that steals the seed or replaces addresses. Updates are delivered inside the app." },
      { q: "What should I do if I already entered my recovery phrase on a site?", a: "Treat the wallet as compromised: the attacker does not need the device. Create a new seed on the Ledger, move the remaining funds to the new addresses, and never use the old phrase again." }
    ],
    links: [
      { h: "/qa/crypto-seed-phrase-phishing-typed-on-site.html", t: "Seed-phrase phishing", d: "What a seed-phrase phishing site asks for and what happens after the phrase is entered." },
      { h: "/qa/crypto-hardware-wallet-fake-tampered-seed.html", t: "Tampered hardware-wallet seed", d: "How a pre-loaded or tampered seed phrase is used in a supply-chain scam." },
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What it means when a hardware wallet signs data it cannot show you." }
    ]
  },

  /* ------------------------------------------------------------------ 44 */
  {
    slug: "crypto-android-apk-fake-wallet-clone",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · Fake wallet apps",
    question: "Is an APK download or side-loaded wallet app safe, and how do I spot a fake wallet clone?",
    shortQ: "A wallet installed from a link, a chat or an APK file bypasses the app store's identity checks and can be a cloned build that shows your seed phrase to an attacker; install only from the official store listing linked from the vendor's own website, and verify the package name, developer and permission list",
    title: "Fake Wallet APK: How to Spot a Cloned Trust Wallet or Phantom | AutoCat",
    desc: "A side-loaded APK or download link can be a cloned wallet that steals your seed phrase. Install only from the official store listing linked from the wallet vendor's own site and verify the developer.",
    keywords: "fake trust wallet apk, fake phantom wallet apk, sideload wallet app scam, cloned wallet app android, fake crypto wallet play store, apk download wallet scam, trust wallet clone",
    lede: "Bank-grade cryptography does not help if the app itself is fake. A cloned wallet looks like the real one, asks for your recovery phrase during setup and sends it to an attacker. The clone often lives outside the official app store in an APK file, a Telegram link or a website designed to look like the vendor's.",
    short: [
      { b: "APK links bypass store checks.", t: "An APK file installed from a browser or chat skips Google Play's signing and identity checks, so a cloned build can be installed over or beside the real app." },
      { b: "Check the developer and package.", t: "On Google Play, open the app's details and confirm the developer name and the package name match the official listing linked from the vendor's own website." },
      { b: "A fake app steals the seed during setup.", t: "The clone asks you to import or create a wallet and sends the phrase to a server; the real wallet never sends the phrase anywhere." }
    ],
    blocks: [
      {
        h: "How to verify a wallet app before installing",
        table: {
          head: ["Check", "Real app", "Fake clone"],
          rows: [
            ["Source", "Link from the wallet vendor's official website to Google Play or the App Store", "APK file, Telegram link, ad, or a lookalike website"],
            ["Developer", "The vendor's verified developer account on the store", "Unknown developer or a name with an extra word"],
            ["Package name", "Exact vendor package, shown in the store listing", "Similar but different, for example with an extra hyphen or letter"],
            ["Reviews and count", "Long history and a large number of reviews", "New listing, few reviews, suspiciously high ratings"],
            ["Permissions", "Minimal; no SMS or accessibility access needed", "Requests accessibility, contacts or SMS permissions"],
            ["Seed handling", "Never asks for the phrase to log in or verify", "Asks for the phrase in a pop-up, chat or form"]
          ]
        }
      },
      {
        h: "Checking an installed app on Android",
        p: [
          "Android shows the package name and the installing source in the app details. If the source is not Google Play or the package name differs from the official one, uninstall the app and do not open it again on a wallet that holds funds."
        ],
        code: {
          lines: [
            "# list installed packages and their installer on Android (adb)",
            "adb shell pm list packages | grep -i -E 'phantom|trust|solflare|backpack|metamask|exodus'",
            "",
            "# the installer package for each app",
            "adb shell pm list packages -i | grep -i <package.name>",
            "# installer should be com.android.vending  (Google Play)",
            "",
            "# a package like com.phantom.app is the real Solana Phantom;",
            "# a lookalike such as com.phantom.wallet.app is not."
          ]
        }
      },
      {
        h: "If you already installed or used a fake wallet",
        p: [
          "Assume the seed phrase is known to the attacker. Do not try to move the funds using the same app. On a clean device, install the real wallet from the official store, create a new wallet with a new seed phrase, and send the funds from the compromised wallet to the new one only if the attacker has not already moved them. A transaction sent from the compromised app can be redirected to the attacker's address.",
          "If the attacker already moved the funds, save the transaction hashes and the app details and file a report with the police and with the wallet vendor, who can warn other users and take down the clone listing."
        ],
        ul: [
          "<b>Never install a wallet from a chat link.</b> Even a friend's message can be a compromised account.",
          "<b>Read the package name.</b> The store listing's package is the identity that cannot be faked on Google Play.",
          "<b>Use a fresh seed after any exposure.</b> A wallet whose seed was entered into a fake app is gone."
        ],
        warn: "An APK downloaded from a website is not safer because it is 'the latest version'. The real wallet's updates come through the store listing or the vendor's signed release; an unsigned APK is a red flag."
      }
    ],
    faq: [
      { q: "Are APK downloads for crypto wallets safe?", a: "No. An APK from a link or file share skips the app store's identity checks and can be a clone that steals your seed phrase. Install wallets only from the official Google Play or App Store listing linked from the vendor's own site." },
      { q: "How do I tell a fake Trust Wallet or Phantom app?", a: "Check the developer and the package name against the vendor's official site. A fake usually has an unknown developer, a similar but different package name, few reviews, or asks for your recovery phrase during setup." },
      { q: "What should I do if I entered my seed in a fake wallet app?", a: "Treat the seed as compromised. On a clean device install the real wallet, create a new seed, and move any remaining funds to the new wallet. If the funds were already moved, save the transaction hashes and report it." },
      { q: "Do legitimate mobile wallets ask for SMS permissions?", a: "A hardware or software wallet has no reason to read your SMS or use accessibility services. Those permissions on a wallet app are a red flag for a clone or spyware." }
    ],
    links: [
      { h: "/glossary/fresh-wallet.html", t: "Fresh wallet, defined", d: "Why a newly created wallet is the safe place to move funds after an exposure." },
      { h: "/qa/crypto-seed-phrase-phishing-typed-on-site.html", t: "Seed-phrase phishing", d: "The web version of the same attack and what happens after the phrase is typed." },
      { h: "/qa/crypto-hardware-wallet-fake-tampered-seed.html", t: "Tampered hardware-wallet seed", d: "How a pre-loaded recovery phrase is used to take a victim's deposits." }
    ]
  },

  /* ------------------------------------------------------------------ 45 */
  {
    slug: "crypto-ledger-forgot-pin-three-attempts",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ledger · PIN",
    question: "What happens if I forget my Ledger PIN or enter it wrong three times?",
    shortQ: "After three wrong PIN entries a Ledger wipes itself, but the wipe only erases the encrypted keys on the device — the crypto is still recoverable with the written recovery phrase, so restore with the same phrase rather than setting up a new wallet",
    title: "Forgot Ledger PIN: Three Wrong Attempts Wipe and Restore | AutoCat",
    desc: "Three wrong Ledger PIN entries reset the device. The funds are not lost if you have the recovery phrase: restore the same phrase on the device to get the same accounts back.",
    keywords: "ledger forgot pin, ledger wrong pin three times, ledger reset pin wipe, ledger restore from recovery phrase, ledger pin attempts left, ledger wiped device, ledger recover after reset",
    lede: "A Ledger PIN protects the device, not the funds. The keys are stored on the device encrypted by the PIN; entering it wrong three times clears that encrypted store, which is a factory reset. The blockchain assets themselves are not deleted by the reset — they are recorded on chain — and the written recovery phrase is what brings them back.",
    short: [
      { b: "Three wrong PINs reset the device.", t: "Each wrong attempt reduces the counter shown on the screen; after three the device wipes its encrypted seed and returns to the setup screen." },
      { b: "The reset does not lose the crypto.", t: "A reset only removes the keys from the device; the funds remain on the blockchain and are recovered by restoring the same recovery phrase." },
      { b: "Restore the same phrase, do not set up as new.", t: "After a wipe, choose 'Restore from recovery phrase' and enter the same words; setting up a new wallet would create a new empty wallet." }
    ],
    blocks: [
      {
        h: "What the three attempts do",
        table: {
          head: ["Wrong PIN entries", "Device state", "What to do"],
          rows: [
            ["1", "Attempts left: 2", "Find the written PIN; do not guess again"],
            ["2", "Attempts left: 1", "One guess left before a reset"],
            ["3", "Wiped: encrypted seed erased", "Restore the same recovery phrase"],
            ["Forgotten PIN with phrase in hand", "Reset intentionally, then restore", "The phrase restores the same accounts"]
          ]
        }
      },
      {
        h: "Restoring after a wipe",
        p: [
          "Connect the reset Ledger to Ledger Live, choose 'Restore from recovery phrase' and enter the words in order. The wallet re-derives the same addresses; you may need to add accounts again in Ledger Live, but the balances are there. If you had a passphrase attached to the wallet, enter it as well to see that hidden wallet.",
          "Never enter the recovery phrase into a website, a chat or a computer's keyboard unless it is part of the device's own restore flow. The only legitimate place to type it is on the Ledger device itself."
        ],
        code: {
          lines: [
            "# on the device after a reset:",
            "#   1. choose 'Restore from recovery phrase' (not 'Set up as new')",
            "#   2. enter the 24 words in the exact order",
            "#   3. if a passphrase was used, type it when prompted",
            "#   4. open Ledger Live, add the accounts, and check the addresses",
            "",
            "# expected result: the same addresses as before the reset",
            "# if the addresses differ: check word order, the passphrase, and the",
            "# derivation path (Ledger Live legacy vs native SegWit for Bitcoin)."
          ]
        }
      },
      {
        h: "If the recovery phrase is also lost",
        p: [
          "Without both the PIN and the written recovery phrase the funds cannot be recovered by anyone, including Ledger. The device can be wiped and reused, but the old wallet is gone. This is why the recovery phrase should be written on paper or metal and kept offline, separate from the device.",
          "Ledger offers an optional paid service called Ledger Recover that stores an encrypted shard of the seed with third parties, split and recoverable with identity verification. It has to be enabled in advance; it cannot help a wallet that never subscribed."
        ],
        ul: [
          "<b>Do not guess a forgotten PIN.</b> Three wrong tries wipe the device; restore from the phrase instead.",
          "<b>Restore the same phrase.</b> Choose restore, not setup, and check the first receiving address matches before depositing.",
          "<b>Keep the phrase offline.</b> A photo or a password manager is not a secure backup for a seed phrase."
        ],
        warn: "A wipe is not theft: only someone with the PIN and the device, or the recovery phrase, can move funds. Keep the phrase offline and never share it to 'recover' your PIN."
      }
    ],
    faq: [
      { q: "How many wrong PIN attempts before a Ledger resets?", a: "Three. The screen shows the attempts left after each failure; on the third wrong entry the device wipes its encrypted keys and returns to the setup screen." },
      { q: "Will I lose my crypto if my Ledger resets after a wrong PIN?", a: "No, if you have the recovery phrase. The reset only erases the keys stored on the device. Restoring the same recovery phrase gives back the same addresses and balances." },
      { q: "I forgot my Ledger PIN. What should I do?", a: "Do not guess further. Reset the device and restore it with your written recovery phrase using the Restore option. If you also lost the phrase, the funds cannot be recovered by anyone." },
      { q: "Does Ledger Recover help if I forgot the PIN?", a: "Only if you subscribed to Ledger Recover in advance and the recovery shards were stored. It cannot recover a wallet that was never enrolled; the recovery phrase is the primary backup." }
    ],
    links: [
      { h: "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", t: "BIP-39 checksum invalid word", d: "Why a restored phrase can be rejected for a typo or a wrong word." },
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "Why the same phrase can show a different account in another wallet." },
      { h: "/qa/solana-ledger-blind-signing-required.html", t: "Ledger blind signing", d: "The signing setting a restored Ledger may ask for on Solana transactions." }
    ]
  },

  /* ------------------------------------------------------------------ 46 */
  {
    slug: "crypto-ethereum-ens-reverse-record-missing",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · ENS",
    question: "Why does my ENS name not display for my address even though forward resolution works?",
    shortQ: "The name a wallet shows beside an address comes from a reverse record that the address sets in ENS, not from the name's own address record; a name with its forward record set but no verified primary name shows the raw address until the reverse record is set and matches",
    title: "ENS Name Not Showing for My Address: Reverse Record | AutoCat",
    desc: "Wallets display ENS names from reverse records, not forward resolution. Set the address's primary name in ENS and confirm the reverse record matches the name's address record.",
    keywords: "ens reverse record, ens primary name not showing, ens name not displaying address, set primary name ens, addr.reverse ens, ens forward vs reverse resolution, ens primary name verify",
    lede: "ENS resolution runs in two directions. Forward resolution asks 'what address does this name point to?' and is what you set when you register a name. Reverse resolution asks 'what name does this address claim?' and is what wallets and explorers read to label an address. Many people set only the forward record, so the name works when typed into a wallet but the wallet still shows the raw address for themselves and everyone else.",
    short: [
      { b: "Wallets read reverse records.", t: "A wallet looks up your address under addr.reverse and shows the name it finds there, not the name whose forward record points to you." },
      { b: "The reverse record must match the forward record.", t: "ENS verifies that the reverse name's forward resolution returns the same address; a mismatch or a missing forward record makes the primary name not display." },
      { b: "Set the primary name once.", t: "In the ENS app, open your name and press 'Set as primary name' to write the reverse record and verify the match." }
    ],
    blocks: [
      {
        h: "Forward against reverse resolution",
        table: {
          head: ["Lookup", "Question", "Record", "Used by"],
          rows: [
            ["Forward", "What address is example.eth?", "The name's address record (ETH address)", "Sending funds, typing a name in a wallet"],
            ["Reverse", "What name does 0xabc... claim?", "The address's primary name under addr.reverse", "Wallets and explorers displaying a name beside the address"],
            ["Verified primary name", "Does the reverse name resolve back to this address?", "Forward record of the claimed name matches", "ENS app, wallets that verify"]
          ]
        }
      },
      {
        h: "Setting the primary name",
        p: [
          "The ENS app makes this one action: open the name, look for 'Primary name' or 'Set as primary name' under the records, and confirm the transaction. It writes the reverse record and checks that the name's forward address record points back to the same address.",
          "If you set it from a script, the reverse registrar is the contract for addr.reverse and the transaction needs to be sent from the address that is being named."
        ],
        code: {
          lines: [
            "// setting a primary name with the ENS SDK (outline)",
            "// 1. the name's forward record must already point to the address",
            "// 2. call setName on the reverse registrar from that address",
            "",
            "// ethers + @ensdomains/ensjs:",
            "await ens.setName('myname.eth');",
            "",
            "// check both directions:",
            "const addr = await provider.resolveName('myname.eth');",
            "const name = await provider.lookupAddress('0xYourAddress');",
            "console.log(addr, name);",
            "",
            "// if lookupAddress returns null but resolveName returns your address,",
            "// the reverse record is missing."
          ]
        }
      },
      {
        h: "Why it still does not display after setting it",
        p: [
          "A wallet caches ENS lookups and may take a few blocks to show the new primary name. A reverse record pointing to a name whose forward record was later changed to another address will stop displaying, because ENS treats the primary name as verified only while the two match.",
          "Subdomains need their own primary name. Setting a parent domain as primary names the parent's address, not every subdomain. A wallet also has to support ENS on the chain you are using; on an L2 the name may not resolve unless that chain's ENS integration is configured."
        ],
        ul: [
          "<b>Set the primary name in the ENS app.</b> It writes the reverse record and verifies the match in one transaction.",
          "<b>Do not change the forward record away from the address.</b> The displayed name disappears when the forward and reverse records disagree.",
          "<b>Check with lookupAddress.</b> If it returns null, the reverse record is missing even if resolveName works."
        ],
        note: "A displayed ENS name is a claim by the address, verified against the name's forward record. It is not proof of identity; anyone can register a name that looks similar."
      }
    ],
    faq: [
      { q: "Why does my ENS name not show in MetaMask or an explorer?", a: "Those apps display names from reverse records (primary names), not from the name's forward address record. Set the name as your primary name in the ENS app so the reverse record is written." },
      { q: "What is the difference between a forward and a reverse ENS record?", a: "Forward resolution maps a name to an address. Reverse resolution maps an address to the name it claims. Wallets read the reverse record to label an address." },
      { q: "What is a verified primary name in ENS?", a: "A primary name counts as verified when the reverse record points to a name whose forward address record points back to the same address. Both directions must agree." },
      { q: "Does setting a primary name cost gas?", a: "Yes, it is an on-chain transaction that writes the reverse record. The cost is the network fee at the time you set it, and it has to be sent from the address being named." }
    ],
    links: [
      { h: "/qa/crypto-ens-domain-resolver-not-set.html", t: "ENS resolver not set", d: "The forward-resolution failure when a name has no resolver or address record." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "How a lookalike address or a fake name in transaction history tricks a sender." },
      { h: "/qa/crypto-metamask-token-not-showing-import.html", t: "MetaMask token not showing", d: "Another display issue where the chain state is right but the wallet does not show it." }
    ]
  },

  /* ------------------------------------------------------------------ 47 */
  {
    slug: "crypto-ethereum-mev-sandwich-slippage",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · MEV",
    question: "Why did my swap get sandwiched, and how do I stop it?",
    shortQ: "A sandwich bot sees your pending swap in the public mempool, buys ahead of you to push the price up, lets your swap execute at the worse price and sells after; a tight slippage tolerance, a private transaction route or an MEV-protected aggregator makes the sandwich unprofitable or invisible to the bot",
    title: "MEV Sandwich Attack: Why Your Swap Got Sandwiched | AutoCat",
    desc: "A sandwich bot front-runs your swap, lets it execute at a worse price, then sells behind you. Tight slippage, private RPC submission or an MEV-protected route prevents it.",
    keywords: "mev sandwich attack, why did my swap get sandwiched, uniswap sandwich frontrun, flashbots protect rpc, mev protected swap, high slippage sandwich, private transaction ethereum",
    lede: "A swap sitting in the public mempool is visible to everyone before it is mined, including bots that look for a profitable pattern. A sandwich bot sees your buy, sends its own buy just before yours with a higher gas tip, lets your swap push the price up, and immediately sells at the higher price. The profit comes from your slippage tolerance: the more you allow, the more room the bot has to move the price and still have your transaction succeed.",
    short: [
      { b: "The public mempool is visible.", t: "A pending swap is readable by bots before a validator includes it, and a bot can place a transaction ahead of it by paying a higher priority fee." },
      { b: "Your slippage tolerance is the profit.", t: "The bot only profits when it can move the price within the maximum slippage you set; a tight tolerance leaves it no room to both profit and let your swap succeed." },
      { b: "Private routes hide the swap.", t: "Sending the transaction through a private mempool such as Flashbots Protect, or using an MEV-protected aggregator, keeps it out of the public view until it is in a block." }
    ],
    blocks: [
      {
        h: "How a sandwich is built",
        table: {
          head: ["Step", "Who", "Transaction", "Effect"],
          rows: [
            ["1. Front-run", "Bot", "Buys the token before your swap", "Raises the price"],
            ["2. Victim", "You", "Your swap executes at the worse price", "You receive less than quoted"],
            ["3. Back-run", "Bot", "Sells the token right after yours", "Bot takes the price difference as profit"],
            ["4. Protection", "You", "Tight slippage or private submission", "Bot cannot profit or cannot see the swap"]
          ]
        }
      },
      {
        h: "Protecting a swap from a sandwich",
        p: [
          "The simplest protection is a tight slippage tolerance. Uniswap's interface often suggests a small tolerance for stable pairs and a larger one for volatile tokens; setting it too high is what makes a sandwich worth doing. A tolerance of 0.1 to 0.5 percent on a liquid pair makes the bot's profit smaller than the gas it must pay.",
          "For tokens that are volatile or thin, a tight tolerance can make your swap fail often. In that case send the transaction privately. Flashbots Protect is an RPC endpoint that keeps the transaction out of the public mempool and submits it as a bundle directly to block builders; if it would be sandwiched or fails, it is simply not included."
        ],
        code: {
          lines: [
            "// Flashbots Protect RPC: add to the wallet as a custom RPC",
            "//   network: Ethereum Mainnet",
            "//   RPC URL: https://rpc.flashbots.net",
            "//   chain ID: 1",
            "",
            "// the wallet then sends the swap via the private endpoint;",
            "// the transaction is not visible in the public mempool.",
            "",
            "// in ethers, one option is a custom JsonRpcProvider:",
            "const provider = new ethers.JsonRpcProvider('https://rpc.flashbots.net');",
            "// sign and send the transaction through this provider",
            "",
            "// on-chain, keep slippage low:",
            "//   amountOutMinimum = quote * (1 - 0.001)   // 0.1% tolerance"
          ]
        }
      },
      {
        h: "What a sandwich does not look like",
        p: [
          "A swap that filled at a slightly worse price than the quote is not necessarily a sandwich. Between the quote and the block, other trades can move the pool. A sandwich specifically has a buy immediately before your swap and a sell immediately after, usually from a contract the bot controls.",
          "A sandwich reverts your transaction only if the price moves beyond your slippage limit, in which case you pay gas but keep your tokens. If the price falls within the limit, the swap executes and you receive less. Setting the minimum output is the only on-chain guarantee."
        ],
        ul: [
          "<b>Set a tight slippage tolerance.</b> It is the number that decides how much a bot can take.",
          "<b>Use a private RPC for large or thin-token trades.</b> Flashbots Protect or an MEV-protected aggregator keeps the order out of the public mempool.",
          "<b>Check the minimum received.</b> The wallet shows the minimum output before you sign; it is the protection that binds."
        ],
        warn: "A raised slippage tolerance is not a fix for a thin pool. A large tolerance on an illiquid token invites a sandwich or simply fills at a much worse price."
      }
    ],
    faq: [
      { q: "What is a MEV sandwich attack?", a: "A bot places a buy before your pending swap, lets your swap execute at the higher price, then sells after. The profit is the price difference, paid out of the slippage tolerance you set." },
      { q: "How do I stop my swap from being sandwiched?", a: "Lower your slippage tolerance so the bot has no room to profit, and use a private transaction route such as Flashbots Protect or an MEV-protected aggregator so your swap is not visible in the public mempool." },
      { q: "Does a sandwich always make my transaction fail?", a: "No. If the price moves within your slippage tolerance the swap executes at a worse price and the bot profits. It reverts only when the price moves past your minimum output, leaving you with gas spent and tokens kept." },
      { q: "Is the public mempool the only place a sandwich happens?", a: "It is the main one, because pending transactions are visible there. Private submission and some order-flow auctions keep the transaction out of the public view so a bot cannot front-run it." }
    ],
    links: [
      { h: "/qa/crypto-cowswap-mev-protection-pending.html", t: "CoW Swap MEV protection pending", d: "How an intent-based swap settles and why a pending order can take a while." },
      { h: "/glossary/mev-sandwich.html", t: "MEV sandwich, defined", d: "The front-run and back-run pattern and who takes the profit." },
      { h: "/qa/crypto-uniswap-insufficient-liquidity-route.html", t: "Uniswap insufficient liquidity", d: "Why a thin pool gives a bad price even without a bot in the middle." }
    ]
  },

  /* ------------------------------------------------------------------ 48 */
  {
    slug: "crypto-zksync-fee-estimation-failed",
    group: "crypto",
    date: "2026-12-20",
    tag: "zkSync · Gas",
    question: "Why does zkSync Era say 'Fee estimation failed' or reject a transaction for low gas?",
    shortQ: "zkSync Era charges two fee components, an L2 execution fee and an L1 security fee for publishing calldata to Ethereum, so the wallet must estimate both; a dApp that sets a legacy gas price or a gas limit from Ethereum mainnet often produces too low a fee and the transaction is rejected before it is sent",
    title: "zkSync Era Fee Estimation Failed or Gas Too Low | AutoCat",
    desc: "zkSync Era fees include L2 execution plus an L1 security fee for calldata. A legacy gas price or a mainnet-sized gas limit undercharges the fee, and the transaction fails fee estimation.",
    keywords: "zksync fee estimation failed, zksync era gas too low, zksync l1 gas fee, zksync transaction gas limit, zksync eip-712 fee, zksync era insufficient fee, zksync gas estimation error",
    lede: "zkSync Era is an L2 that posts its blocks to Ethereum as calldata. Every transaction on Era therefore pays two fees: a small L2 execution fee paid in ETH for the computation, and an L1 security fee that covers the cost of posting the transaction's calldata to Ethereum. The total, and the gas limit that must cover both, is what the zkSync fee estimation returns. A wallet that treats Era like a plain EVM chain can get it wrong.",
    short: [
      { b: "There are two fee parts.", t: "L2 execution gas plus an L1 security fee for calldata; the total is paid in ETH, and the L1 portion depends on the size of the transaction data." },
      { b: "The gas limit must cover both.", t: "zkSync's fee estimate returns a gasLimit that includes the L1 part; a limit taken from Ethereum mainnet or from a generic eth_estimateGas call is often too low." },
      { b: "Legacy gasPrice is not enough.", t: "zkSync Era uses an EIP-712 transaction type with maxFeePerGas and gasPerPubdata; a raw legacy transaction may be rejected or priced incorrectly." }
    ],
    blocks: [
      {
        h: "What a zkSync fee estimate contains",
        table: {
          head: ["Field", "Meaning", "Mistake that causes failure"],
          rows: [
            ["gasLimit", "Total gas limit covering L2 execution and the L1 fee", "Using a mainnet estimate or a fixed 21000"],
            ["maxFeePerGas", "Most you will pay per unit of gas", "Setting a legacy gasPrice instead"],
            ["gasPerPubdata", "How much the L1 calldata part costs", "A value too low for the transaction's data"],
            ["L1 security fee", "Cost of publishing the calldata to Ethereum", "Ignoring it when computing a total fee"],
            ["EIP-712 type 113", "zkSync transaction envelope with the extra fields", "Sending a standard type-2 transaction with missing fields"]
          ]
        }
      },
      {
        h: "Estimating and sending through the zkSync SDK",
        p: [
          "The zkSync ethers SDK wraps the estimation so the returned gasLimit already includes the L1 security fee. If you estimate with a generic provider instead, the number can be several times too low and the node rejects the transaction with 'Fee estimation failed' or 'Gas limit is too low'.",
          "A call that reverts during estimation (for example a token transfer to a contract that rejects it) also produces 'Fee estimation failed'. In that case the revert reason is the real problem, not the gas."
        ],
        code: {
          lines: [
            "// zksync-ethers v6 / ethers v6 (outline)",
            "import { Provider, Wallet } from 'zksync-ethers';",
            "const provider = Provider.getDefaultProvider('mainnet');",
            "const wallet = new Wallet(privateKey, provider);",
            "",
            "// estimate the fee first: includes the L2 and L1 components",
            "const fee = await provider.estimateFee({ to, data, from: wallet.address });",
            "console.log(fee.gasLimit.toString(), fee.maxFeePerGas.toString());",
            "",
            "// send through the SDK so the EIP-712 transaction fields are filled:",
            "const tx = await wallet.sendTransaction({ to, data, gasLimit: fee.gasLimit });",
            "await tx.wait();"
          ]
        }
      },
      {
        h: "Why it fails only sometimes",
        p: [
          "The L1 security fee depends on Ethereum gas prices and on the size of the transaction's calldata. When Ethereum gets more expensive, the Era fee rises too, and a transaction built with a stale estimate can underpay. Re-estimate right before sending rather than caching the number.",
          "A token with a large transfer hook or a contract call with a lot of data has a larger calldata share and a higher L1 fee. A fixed gas limit that works for a simple ETH transfer fails for a token swap on the same chain."
        ],
        ul: [
          "<b>Use the zkSync provider.</b> Its estimate includes the L1 security fee; a generic eth_estimateGas does not.",
          "<b>Re-estimate before sending.</b> The L1 part moves with Ethereum gas prices.",
          "<b>Check the revert reason.</b> Fee estimation can fail because the transaction itself reverts, not only because of gas."
        ],
        note: "The network may require a minimum gasPerPubdata for some transactions; the SDK sets it for you from the node's current value."
      }
    ],
    faq: [
      { q: "Why does zkSync Era say fee estimation failed?", a: "Either the estimate was built without the L1 security fee, so the gas limit is too low, or the transaction itself reverts when simulated. Use the zkSync provider's estimate and read the revert reason if one is returned." },
      { q: "Why is gas on zkSync Era higher than a simple transfer estimate?", a: "zkSync pays an L1 security fee to publish the transaction's calldata to Ethereum, on top of L2 execution. The gas limit from the zkSync fee estimate includes both." },
      { q: "Can I use a normal Ethereum transaction on zkSync Era?", a: "zkSync Era uses its own EIP-712 transaction envelope with fields for maxFeePerGas and gasPerPubdata. The zkSync SDK builds it for you; a raw legacy transaction can be rejected or priced incorrectly." },
      { q: "Why did my zkSync transaction work earlier and fail now?", a: "The L1 security fee changes with Ethereum gas prices and the size of your calldata. A fee estimated when Ethereum was cheap can be too low later; estimate again right before sending." }
    ],
    links: [
      { h: "/qa/crypto-zksync-era-withdrawal-delay.html", t: "zkSync Era withdrawal delay", d: "Why a withdrawal from zkSync to Ethereum takes hours to days to finalize." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How an L2 rollup posts state to Ethereum and what that costs." },
      { h: "/qa/crypto-linea-bridge-manual-claim.html", t: "Linea bridge manual claim", d: "The claim step on another zk rollup with a similar L1 fee model." }
    ]
  },

  /* ------------------------------------------------------------------ 49 */
  {
    slug: "crypto-vpn-region-restricted-exchange",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto · Exchanges",
    question: "Why does an exchange say 'Service unavailable in your region' when I use a VPN?",
    shortQ: "Exchanges screen by IP address, residency and KYC details, and many block known VPN, proxy and datacenter IPs; a VPN can move you from one blocked list to another and may trigger an anti-fraud review, so the region message is not fixed by switching servers and using a VPN to bypass a restriction can get the account closed",
    title: "Exchange Says Service Unavailable in Your Region With VPN | AutoCat",
    desc: "Exchanges check IP, KYC residency and known VPN ranges. Switching VPN servers rarely clears a region block and can trigger an account review; using a VPN to bypass restrictions risks closure.",
    keywords: "exchange service unavailable in your region, binance vpn region blocked, bybit vpn restricted, crypto exchange vpn detected, okx service not available region, exchange kyc country mismatch, crypto exchange account closed vpn",
    lede: "A crypto exchange has to know which country's rules apply to each customer, so it checks where you are. It reads the IP address of every connection, the country of the identity document you verified with, and often the phone number and bank details. A VPN changes only the first of those, and exchanges know that: VPN, proxy and datacenter IP ranges are listed and blocked, which is why switching servers can turn one region error into another.",
    short: [
      { b: "The screen is not only the IP.", t: "An exchange compares IP location with the country on your KYC document and your account history; a VPN that moves the IP but not the KYC record makes the mismatch more visible." },
      { b: "VPN ranges are known.", t: "Commercial VPN and datacenter IP ranges are published and blocked; a server that is not blocked today may be listed tomorrow." },
      { b: "Bypassing a restriction risks the account.", t: "Using a VPN to access a service your country or account is restricted from is a terms-of-service violation; exchanges can freeze the account and hold withdrawals for review." }
    ],
    blocks: [
      {
        h: "What an exchange checks",
        table: {
          head: ["Signal", "What it shows", "VPN effect"],
          rows: [
            ["IP address", "Where the connection comes from", "Changed by the VPN, but VPN ranges are flagged"],
            ["KYC document", "Claimed country of residence", "Not changed; mismatch with IP triggers review"],
            ["Phone number", "Country code of the verified number", "Not changed"],
            ["Bank or card", "Country of the funding method", "Not changed"],
            ["Device and behaviour", "Login patterns, travel times", "A sudden country change looks like account takeover"]
          ]
        }
      },
      {
        h: "What the error message usually means",
        p: [
          "Each exchange phrases its block differently. Binance says the service is not available in your region and asks you to check the restricted country list; Bybit and OKX show a region unavailable page; a bank card issued in one country can also be declined on a derivative product restricted in that country.",
          "The restricted list depends on the exchange's licences. Some services are available in a country while derivatives are not; the page you are trying to open (spot, futures, earn, P2P) may be the part that is blocked rather than the whole account."
        ],
        code: {
          lines: [
            "# what to check before contacting support:",
            "# 1. turn the VPN off and reload the exchange page",
            "# 2. check the exchange's official restricted-country list",
            "# 3. check whether only one product is blocked (e.g. futures) or the whole account",
            "# 4. compare the country on your KYC with the country of your bank card",
            "",
            "# if the account is under review because of a VPN:",
            "#   do not open more VPN sessions; contact support from the usual network",
            "#   and explain the travel or connection if there was one, honestly."
          ]
        }
      },
      {
        h: "What a VPN does not do",
        p: [
          "A VPN is not a new identity. If the KYC document says one country and the IP says another, the exchange sees a user pretending to be somewhere else. Many accounts get restricted after a login from a flagged VPN address, and withdrawing the funds then requires a full review.",
          "Some countries restrict crypto services entirely and require exchanges to block them. Using a VPN to reach a blocked service from such a country puts the account at risk and may put the user on the wrong side of local rules. The safe path is to use a service that is licensed in your country, or to move to a place where the service is allowed and verify the account there."
        ],
        ul: [
          "<b>Turn the VPN off to test.</b> If the page loads without it, the VPN IP was the block.",
          "<b>Check the restricted list.</b> The exchange publishes which countries and which products are restricted.",
          "<b>Do not lie in review.</b> Support can see the login history; an honest explanation of travel or a corporate VPN is better than a second story."
        ],
        warn: "Opening an account under a false country or using a VPN to bypass a regional restriction violates exchange terms and can lead to the account being closed with funds frozen during review."
      }
    ],
    faq: [
      { q: "Why does a crypto exchange block my VPN?", a: "Exchanges compare the IP location with the country on your KYC and block known VPN, proxy and datacenter IP ranges. A VPN changes the IP but not the KYC record, so the mismatch is visible." },
      { q: "Can I fix a region error by changing VPN servers?", a: "Rarely. VPN ranges are published and blocked in bulk, and switching servers looks like suspicious travel to anti-fraud systems. Check whether the restriction is on your country or on the product you are opening." },
      { q: "Is it against the rules to use a VPN with a crypto exchange?", a: "Using a VPN to access a service or product your country is restricted from is a violation of most exchange terms. It can lead to an account review, a freeze, or account closure." },
      { q: "What should I do if my account is under review after using a VPN?", a: "Stop opening VPN sessions, access the exchange from your usual network, and contact support honestly. Explain any travel or corporate network use and provide the documents they ask for." }
    ],
    links: [
      { h: "/qa/crypto-gateio-startup-kyc-restricted.html", t: "Gate.io startup KYC restricted", d: "How a KYC level limits access to certain products on an exchange." },
      { h: "/qa/crypto-mexc-assessment-zone-delist.html", t: "MEXC assessment zone", d: "Another exchange status that restricts trading or withdrawals for a token." },
      { h: "/qa/crypto-htx-kyc-level-withdraw-limit.html", t: "HTX KYC withdrawal limit", d: "How identity verification level sets withdrawal limits and features." }
    ]
  },

  /* ------------------------------------------------------------------ 50 */
  {
    slug: "crypto-keystore-json-password-forgotten",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Keystore",
    question: "How do I recover a geth keystore JSON wallet if I forgot the password?",
    shortQ: "A keystore JSON is encrypted with the password you chose using AES-128-CTR and a scrypt or PBKDF2 key, so there is no reset and no back door; a weak password can be tested offline with tools like ethkey or hashcat, and without the password the only recovery is a seed phrase or private key written elsewhere",
    title: "Forgot Geth Keystore JSON Password: Can It Be Recovered? | AutoCat",
    desc: "A geth keystore JSON is encrypted with the password by AES and scrypt or PBKDF2. There is no reset. A weak password can be cracked offline; otherwise only a saved seed phrase or private key helps.",
    keywords: "geth keystore forgot password, recover keystore json password, ethereum keystore decrypt, ethkey keystore, hashcat ethereum wallet 15600, web3 secret storage v3, keystore json crypto kdf scrypt, ethereum wallet password lost",
    lede: "A geth keystore file is a standard encrypted wallet: the private key is encrypted with a key derived from your password, and the file records which key-derivation function and cipher were used. There is no server to reset it and no recovery phrase hidden inside it. If you do not remember the password, the only way in is to guess it, fast, offline — which works only if the password was short or predictable.",
    short: [
      { b: "The password is the only key.", t: "The keystore stores the private key encrypted by a key derived from your password with scrypt or PBKDF2; nothing in the file can decrypt it without that password." },
      { b: "No reset exists.", t: "There is no account, no email and no support line for a keystore file; the file is self-contained and offline, which is what makes it secure." },
      { b: "Weak passwords can be tested offline.", t: "Tools like ethkey and hashcat try candidate passwords against the file locally; scrypt makes each guess slow, so long random passwords are effectively unrecoverable." }
    ],
    blocks: [
      {
        h: "Inside a keystore file",
        table: {
          head: ["Field", "What it means", "Why it matters for recovery"],
          rows: [
            ["crypto.kdf", "scrypt or pbkdf2", "scrypt is much slower to test; PBKDF2 is faster to attack"],
            ["crypto.cipher", "aes-128-ctr", "The private key is encrypted with the derived key"],
            ["crypto.cipherparams.iv", "Initialisation vector", "Part of the file, not secret"],
            ["crypto.mac", "Hash that verifies the password", "A correct password decrypts to a key and matches the MAC"],
            ["address", "The wallet address", "Lets you check which address the file belongs to"]
          ]
        }
      },
      {
        h: "Testing a password yourself",
        p: [
          "Geth's <code>ethkey</code> tool can, given the keystore file and a password, print the private key or the address. Running it against candidate passwords in a loop is the honest way to test a memory. A wrong password fails the MAC check immediately.",
          "For a larger list of candidates, hashcat has a dedicated Ethereum wallet mode that reads the keystore JSON and tries the wordlist or mask offline. The speed depends entirely on the file's KDF: a PBKDF2 keystore allows many more guesses per second than a scrypt keystore."
        ],
        code: {
          lines: [
            "# geth's ethkey: test one password and print the address",
            "ethkey inspect --private <keystore.json>",
            "ethkey inspect --private --passwordfile <file.txt> <keystore.json>",
            "",
            "# hashcat modes for ethereum keystore files:",
            "#   15600  Ethereum wallet, PBKDF2-HMAC-SHA256 + AES-128-CTR",
            "#   15700  Ethereum wallet, scrypt + AES-128-CTR",
            "hashcat -m 15700 -a 0 keystore.json words.txt",
            "",
            "# a scrypt keystore is far slower per guess than a PBKDF2 one;",
            "# the hashcat status line shows the speed in hashes per second"
          ]
        }
      },
      {
        h: "What to do if the password cannot be recovered",
        p: [
          "If the wallet was created from a hardware wallet or a seed phrase, the same accounts can be restored from that phrase in any wallet that supports the derivation path — the keystore is then only one copy of the key. If the address was created as a standalone geth account with no seed phrase saved, the keystore and its password are the only copy of the key, and losing both loses that address's funds permanently.",
          "For future accounts, write the seed phrase or private key down on paper and store it offline, separate from the password. A password manager can hold the keystore password but is not a backup for the key itself."
        ],
        ul: [
          "<b>Check whether a seed phrase exists.</b> A key imported from a hardware wallet or another wallet can be restored without the keystore password.",
          "<b>Do not send the keystore to an online service.</b> A 'keystore decrypt' website can keep the file and any password you try.",
          "<b>Expect scrypt to be slow.</b> That is the design; a long random password will not fall to guessing."
        ],
        warn: "No legitimate service can reset a keystore password. Anyone promising to decrypt a keystore for a fee needs the file and the password, and could take the funds once the password is entered."
      }
    ],
    faq: [
      { q: "Can I reset my geth keystore password?", a: "No. The keystore is encrypted with the password and has no recovery mechanism. Without the password, the only route is guessing it offline with a tool like ethkey or hashcat, which succeeds only for weak passwords." },
      { q: "What is the difference between hashcat modes 15600 and 15700?", a: "15600 is an Ethereum keystore that derives its key with PBKDF2-HMAC-SHA256, which is faster to test. 15700 is one that uses scrypt, which is much slower per guess and harder to crack." },
      { q: "How can I recover the wallet if I lost the keystore password?", a: "If the key came from a seed phrase or hardware wallet, restore that phrase in a wallet and the accounts return. If the geth account was created on its own with no seed stored elsewhere, the keystore password is the only way in." },
      { q: "Is it safe to use an online keystore decryption service?", a: "No. Uploading the keystore file and trying passwords on someone else's server exposes both to that service. Run ethkey or hashcat on your own computer with the network off." }
    ],
    links: [
      { h: "/glossary/fresh-wallet.html", t: "Fresh wallet, defined", d: "Why a new wallet and a saved phrase are the safe choice after any key exposure." },
      { h: "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", t: "BIP-39 checksum invalid word", d: "Why a recovery phrase can be rejected for one wrong word before it restores anything." },
      { h: "/qa/crypto-hardware-wallet-fake-tampered-seed.html", t: "Tampered hardware-wallet seed", d: "How a pre-generated seed phrase is used to take deposits in a supply-chain scam." }
    ]
  }
];
