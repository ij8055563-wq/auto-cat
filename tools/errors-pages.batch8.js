/* =====================================================================
   Batch 8 of the /errors/ cluster: ten browser and developer messages,
   the ones the /dev/ tools on this site already answer. They are not
   Solana runtime errors, and they do not pretend to be: each page says
   which layer it comes from and what that layer can and cannot tell you.

     Browser encoding:  btoa-latin1-invalidcharactererror,
                        base58-non-base58-character
     Browser data:      json-unexpected-token-lt,
                        jwt-malformed-invalid-signature,
                        pdf-header-not-found
     Browser network:   failed-to-fetch
     Build and runtime: module-not-found-cant-resolve,
                        hydration-failed-text-content,
                        eaddrinuse-address-already-in-use
     Scheduler:         cron-invalid-field

   Every message, limit and code path on these pages was read on
   12 December 2026 from a primary source rather than remembered:

     btoa            HTML Standard, "base64 utility methods" in the
                     window interface: an InvalidCharacterError DOMException
                     is thrown when the input contains a character whose
                     code point is greater than U+00FF. MDN's
                     Window.btoa page states the same Latin1 limit and
                     recommends the UA-specific workaround.
     Base58          the Bitcoin alphabet, "123456789ABCDEFGHJKLMNPQRSTUVWXYZ
                     abcdefghijkmnopqrstuvwxyz" — 58 characters with 0,
                     O, I and l left out — as implemented by base-x
                     (cryptocoinjs/base-x, lib/base-x.js: "Non-base58
                     character") and used by bs58, which Solana's web3.js
                     and CLI use for every address and secret key.
     -32603 style    JSON, JavaScript and HTTP messages are quoted from the
                     engines that print them: V8's "Unexpected token '<',
                     \"<!DOCTYPE\"... is not valid JSON" (Chrome 114+),
                     Node's SyntaxError text, jsonwebtoken's
                     JsonWebTokenError strings, pdf.js InvalidPDFException,
                     pdf-lib "No PDF header found", webpack's
                     "Module not found: Error: Can't resolve", React's
                     hydration warnings (18 and 19 wording), and Node's
                     EADDRINUSE line from lib/net.js.
     cron            crontab(5): minute 0-59, hour 0-23, day of month 1-31,
                     month 1-12, day of week 0-7 with 0 and 7 both Sunday,
                     and the "bad minute" refusal from Vixie cron's
                     entry parser.

   Same shape as the first seventy (see tools/errors-pages.data.js for
   the field list) and the same rules: free public data only, no wallet,
   no promise of profit, no holder count, and every page says what its
   explanation cannot prove.
   ===================================================================== */
"use strict";

const ERRORS8 = [
  /* ======================= 71 · btoa ======================= */
  {
    slug: "btoa-latin1-invalidcharactererror",
    code: "btoa",
    short: "btoa: characters outside Latin1",
    eyebrow: "Error 71 · Browser encoding",
    title: "btoa InvalidCharacterError: Characters Outside of Latin1",
    desc: "Failed to execute btoa on Window means a character above U+00FF reached the encoder: why base64 wants UTF-8 bytes first, and the three-line fix.",
    keywords: "failed to execute btoa on window, invalidcharactererror btoa, string contains an invalid character, btoa latin1, btoa unicode, btoa emoji error, base64 encode unicode javascript",
    h1: "Failed to execute btoa — the string is not Latin1",
    lede: "The full line is Uncaught DOMException: Failed to execute 'btoa' on 'Window': The string to be encoded contains characters outside of the Latin1 range, and it is not a browser bug. btoa is a byte encoder wearing a text encoder's name: it reads one character per byte and refuses anything above U+00FF. An accented letter inside Latin1 passes, so the code works in testing; a Korean name, a euro sign or an emoji throws, usually the first time a real user types one. This page shows which characters pass, why base64 needs bytes rather than characters, and the four lines that make the conversion correct for any UTF-8 text.",
    definition: "btoa encodes a binary string, in which every character must have a code point of 255 or less, into base64. A character above that range makes it throw an InvalidCharacterError, because one JavaScript character is no longer one byte.",
    quick: {
      head: "btoa takes bytes written as characters — convert to UTF-8 bytes before you call it",
      lines: [
        "<b>What you see:</b> <code>Uncaught DOMException: Failed to execute 'btoa' on 'Window': The string to be encoded contains characters outside of the Latin1 range.</code> Firefox says <code>InvalidCharacterError: String contains an invalid character</code> for the same input.",
        "<b>What it means:</b> btoa maps each character's code point to one byte; everything above U+00FF has no byte to map to, so it stops at the first one it meets.",
        "<b>The fix:</b> <code>new TextEncoder().encode(text)</code> gives the UTF-8 bytes, a chunked <code>String.fromCharCode</code> turns them into a binary string, and btoa encodes that. Decoding back needs <code>TextDecoder</code>, not <code>atob</code> alone.",
        "<b>What is not the fix:</b> retrying, catching the error and sending the raw text. A base64 string that decodes to something else is worse than one that fails, because nothing downstream can tell."
      ]
    },
    sections: [
      {
        h2: "What btoa actually accepts",
        blocks: [
          { p: "The HTML Standard defines btoa as base64 encoding of a binary string. The conversion step is exact: it walks the string, takes each character's code point, and throws an InvalidCharacterError DOMException as soon as one is greater than 255. It does not know about UTF-8, it does not look at the page's charset, and it does not try to help. One character is one byte, or the call fails." },
          { table: {
            head: ["Input", "Code point", "btoa"],
            rows: [
              ["A, 7, $", "U+0041, U+0037, U+0024", "Encodes — ASCII fits in a byte."],
              ["é", "U+00E9", "Encodes — 233 is the last useful Latin1 value."],
              ["€", "U+20AC", "Throws — 8,364 has no byte."],
              ["한", "U+D55C", "Throws — Hangul is three bytes in UTF-8 and one code point here."],
              ["😀", "U+1F600", "Throws — four UTF-8 bytes, one character above the range."]
            ]
          } },
          { p: "That table explains the shape of the bug reports. Code written and tested with English passes. Code that meets a single non-Latin1 character — a user's name, a currency symbol in a price, an emoji in a message — fails at exactly that character, and the error text names no index, so the console line does not say which one." },
          { note: "Latin1 here means the code point range, not the ISO-8859-1 charset. A string is not tagged with an encoding in JavaScript; btoa reads UTF-16 code units and refuses anything above 0xFF, whatever the page header says." }
        ]
      },
      {
        h2: "Why base64 is bytes all the way down",
        blocks: [
          { p: "Base64 is a way of writing arbitrary bytes using 64 printable characters. Every three bytes become four characters; padding fills the last group. There is no step in that definition that involves text, so anything that turns text into base64 has to decide how the text becomes bytes first — and UTF-8 is that decision on the web." },
          { p: "btoa skips the decision by assuming the caller already made it. Its input is a binary string: a JavaScript string used as a byte array, where <code>charCodeAt(i)</code> is the byte at position i. If the caller passes ordinary text, the assumption only holds for ASCII and Latin1." },
          { ul: [
            "<b>Text to bytes</b> — <code>TextEncoder</code> produces UTF-8, which is what any server, JSON body or header expects.",
            "<b>Bytes to base64</b> — btoa, or <code>Buffer.from(bytes).toString('base64')</code> in Node.",
            "<b>Base64 to bytes</b> — atob, which returns the same kind of binary string.",
            "<b>Bytes to text</b> — <code>TextDecoder</code>, with the encoding named when it is not UTF-8."
          ] },
          { p: "Once the four steps are separate, the error has nowhere to come from: btoa only ever sees values below 256, because TextEncoder cannot produce anything else." }
        ]
      },
      {
        h2: "The fix, including the part people miss",
        blocks: [
          { p: "The well-known one-liner is <code>btoa(String.fromCharCode(...new TextEncoder().encode(text)))</code>. It is correct for short strings and it breaks on long ones: spreading a byte array into a function call passes every byte as an argument, and engines cap the argument count, so a few hundred kilobytes of text ends in a RangeError about the call stack rather than a base64 string." },
          { ol: [
            "Encode the text once: <code>const bytes = new TextEncoder().encode(text)</code>.",
            "Build the binary string in chunks of about 32,000 bytes, appending <code>String.fromCharCode.apply(null, bytes.subarray(i, i + 32768))</code>.",
            "Call <code>btoa(binary)</code> on the assembled string.",
            "Decode in the other direction with <code>new TextDecoder().decode(Uint8Array.from(atob(b64), c =&gt; c.charCodeAt(0)))</code>."
          ] },
          { p: "The chunked version is longer by six lines and handles every input the browser accepts: 4 MB of text, an emoji at position zero, a string of mixed scripts. A helper function in one module, used everywhere, is the whole repair." },
          { warn: "If a library on the page already does this — a base64 encoder, a JWT signer, a crypto helper — use it rather than adding a second implementation. The bug class here is not the encoding, it is a second copy of it drifting from the first." }
        ]
      },
      {
        h2: "Decoding: atob returns bytes, not text",
        blocks: [
          { p: "The mirror error is easy to create after fixing this one. atob decodes base64 into a binary string, and printing that string shows mojibake for anything that was UTF-8: each byte above 127 becomes its own Latin1 character. The text was decoded correctly and then displayed as the wrong encoding." },
          { p: "The reverse of the fix above is the answer: atob, then a Uint8Array of the code units, then TextDecoder with UTF-8. Only if the source bytes really were Latin1 should the decoder be told ISO-8859-1, and that decision belongs to the format being read, not to the browser's default." },
          { table: {
            head: ["Value", "Looks like", "Actually is"],
            rows: [
              ["<code>7JWE</code>", "Four base64 characters", "Three bytes, an incomplete UTF-8 sequence for a Hangul syllable."],
              ["<code>7ZWc</code>", "Four base64 characters", "The three UTF-8 bytes of 한 — decode them as text and it prints."],
              ["<code>aMOp</code>", "Four base64 characters", "c3 a9: the two UTF-8 bytes of é, not one Latin1 byte."]
            ]
          } },
          { fine: "A useful test pair: encode 한 with the chunked helper, decode it with TextDecoder, and compare with the original string. If the round trip is not identical, one of the two halves is still assuming Latin1." }
        ]
      },
      {
        h2: "Node, Deno, workers and older browsers",
        blocks: [
          { p: "btoa exists as a global in Node from version 16 onward, so the same bug appears in server code that was copied from the browser. Node's own answer is <code>Buffer.from(text, 'utf8').toString('base64')</code>, which takes the text and the encoding in one call and cannot make the Latin1 mistake. Deno, Bun and Cloudflare Workers all ship TextEncoder and atob, so the chunked helper travels." },
          { ul: [
            "<b>In a Worker</b> — btoa is available and has the same limit; TextEncoder is too.",
            "<b>In jsdom tests</b> — btoa is implemented with the same range check, so a test with Korean input reproduces the failure rather than hiding it.",
            "<b>In old browsers</b> — TextEncoder is missing in Internet Explorer; a polyfill or <code>unescape(encodeURIComponent(text))</code> is the fallback, and that pair is deprecated for the reason this page is about: it relies on two global functions with encoding side effects.",
            "<b>In React Native</b> — global btoa comes from a polyfill that is also Latin1-only; the bytes-first helper is the portable form."
          ] },
          { p: "The older trick <code>btoa(unescape(encodeURIComponent(text)))</code> still appears in answers and still works in browsers that keep both functions. It is worth recognising rather than copying: it converts to UTF-8 bytes through a deprecated percent-encoding path, and its inverse needs <code>decodeURIComponent(escape(atob(b64)))</code>, which is the same trick standing on its head." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which character failed, how far into the string it was, or which field the string came from. The DOMException has a name and a message and nothing else — no index, no offending value, no stack into the caller's data. Finding the character is a separate job: loop over the string and log the first index whose <code>codePointAt</code> is above 255." },
          { p: "It also cannot tell you whether base64 was the right encoding for the job. A payload that needs to survive a URL should be base64url, without the plus, slash and padding characters; a payload stored in a database may belong as bytes rather than as text. The error only says the input did not fit the function." },
          { fine: "If the string comes from a form, an API or a filename, log its length and its first offending code point before changing the encoder. A character that arrived corrupted is a different bug wearing this error's clothes." }
        ]
      }
    ],
    fix: {
      name: "Encode text to UTF-8 bytes before btoa",
      intro: "Four steps that hold for every input: find the character, encode the text, build the binary string in chunks, encode that.",
      steps: [
        ["Find the character above U+00FF", "Loop the string, read codePointAt on each index, and log the first index whose value is greater than 255; the error itself names no position, so this is the only way to see the input that broke it."],
        ["Encode the text with TextEncoder", "One call gives a Uint8Array of UTF-8 bytes; from here on every value is a byte and btoa has nothing to refuse."],
        ["Build the binary string in chunks", "Append String.fromCharCode over slices of about 32,000 bytes so a large payload cannot overflow the argument limit that a spread would hit."],
        ["Call btoa on the binary string", "The result is standard base64; switch to base64url by replacing plus and slash and trimming padding only when the target format asks for it."],
        ["Decode with TextDecoder, not atob alone", "atob returns bytes as characters; wrap them in a Uint8Array and decode UTF-8 so the round trip prints the text that went in."]
      ]
    },
    tools: [
      ["Base64 / Base64URL encoder", "Paste text and read its UTF-8 bytes as base64 and base64url, in the tab, with the padding rule named.", "/dev/base64-url.html"],
      ["JWT decoder", "A token is base64url all the way down; read its header and payload without sending it anywhere.", "/dev/jwt-decoder.html"],
      ["Base58 encoder", "The other alphabet: 58 characters, no 0, O, I or l — and the same length-versus-bytes question.", "/dev/base58.html"],
      ["JSON formatter", "When the base64 string is a field inside a request body, read the body as a tree before the encoder sees it.", "/dev/json-formatter.html"]
    ],
    faq: [
      ["Why does btoa throw for Korean text but not for English?", "Because btoa accepts one character per byte and refuses any character above U+00FF. English letters and digits are inside that range, so they pass; Hangul syllables are U+AC00 and above, so the first one throws an InvalidCharacterError. The encoder is not locale-aware: it fails on the code point, not on the language."],
      ["What is the shortest correct fix for btoa with Unicode?", "Encode the text to UTF-8 bytes and build a binary string from them before calling btoa — TextEncoder, a chunked String.fromCharCode, then btoa. The one-line spread version works for short strings and fails on large ones, because spreading a big byte array into a function call exceeds the engine's argument limit."],
      ["Does atob have the same problem in reverse?", "Yes, in a quieter way. atob returns a binary string where each character is one byte, so printing it shows mojibake for UTF-8 text instead of an error. Convert the result to a Uint8Array and decode it with TextDecoder to get the original text back."],
      ["Is Node's Buffer a better answer on the server?", "For Node, yes: Buffer.from(text, 'utf8').toString('base64') takes the text and its encoding in one call, and Buffer.from(b64, 'base64').toString('utf8') reverses it. In browsers and workers the TextEncoder path is the portable one, and it is the same four steps wherever it runs."]
    ],
    related: ["base58-non-base58-character", "jwt-malformed-invalid-signature", "json-unexpected-token-lt"]
  },

  /* ======================= 72 · Unexpected token < ======================= */
  {
    slug: "json-unexpected-token-lt",
    code: "JSON",
    short: "Unexpected token '<' in JSON",
    eyebrow: "Error 72 · Browser data",
    title: "Unexpected Token '<' in JSON: You Parsed an HTML Page",
    desc: "SyntaxError: Unexpected token '<', \"<!DOCTYPE\" is not valid JSON means the response was HTML, not JSON — the 404, the SPA fallback, the proxy login, and the fix.",
    keywords: "unexpected token < in json, is not valid json, unexpected token < in json at position 0, json parse html response, response.json syntax error, docepe unexpected token",
    h1: "Unexpected token '<' — the response was a web page",
    lede: "The full message in current Chrome reads SyntaxError: Unexpected token '<', \"<!DOCTYPE \"... is not valid JSON, and in older engines it read Unexpected token &lt; in JSON at position 0. Both say the same thing: JSON.parse was handed the first bytes of an HTML document. Nothing is wrong with the parser. Something in front of it returned a page — a 404 page, a single-page app's index.html, a sign-in redirect, a firewall challenge — and the code believed the content type instead of checking it. This page shows the four places that page comes from, how to read the whole message for the clue it now carries, and the fix for each.",
    definition: "Unexpected token '<' is a JSON.parse syntax error raised when the first non-whitespace character of the input is a less-than sign, which is how every HTML document begins, so the body that arrived was a web page rather than JSON.",
    quick: {
      head: "The parser met an HTML document — find out which response body it actually read",
      lines: [
        "<b>What you see:</b> <code>SyntaxError: Unexpected token '<', \"&lt;!DOCTYPE \"... is not valid JSON</code>, or the older <code>Unexpected token &lt; in JSON at position 0</code>.",
        "<b>What it means:</b> the request succeeded at the network level and the body was HTML — an error page, a login page or a single-page app's shell.",
        "<b>The four usual sources:</b> a 404 that renders HTML, a dev server that serves index.html for unknown paths, an auth proxy redirecting to a sign-in page, and a CDN or WAF challenge.",
        "<b>The fix:</b> check <code>response.ok</code> and the content type before parsing, log the URL and status, and correct the path, method or proxy rule that produced the page."
      ]
    },
    sections: [
      {
        h2: "The message carries the first bytes now",
        blocks: [
          { p: "V8 changed this message in 2023. Older builds said Unexpected token &lt; in JSON at position 0, which named the character but not the content. Current builds quote the start of the input, so the console shows the doctype or the opening tag and you can tell a 404 page from a sign-in form without opening the Network tab." },
          { table: {
            head: ["Quoted start", "What arrived", "Where to look"],
            rows: [
              ["&lt;!DOCTYPE html&gt;", "A full HTML document", "The route 404'd or a proxy answered for it."],
              ["&lt;html&gt;", "An HTML document without a doctype", "Often an old server error page."],
              ["&lt;!doctype html&gt;&lt;html lang=\"en\"&gt;...&lt;div id=\"root\"&gt;", "A single-page app shell", "The dev server's history fallback, or the wrong base path."],
              ["&lt;!--", "An HTML comment", "A truncated or hand-edited file."]
            ]
          } },
          { p: "If the console only shows Unexpected token &lt; in JSON at position 0, the first character is the whole diagnosis: a JSON body cannot start with a less-than sign except as a string value, and a body that does is HTML in every case worth checking." }
        ]
      },
      {
        h2: "Four places an HTML page arrives where JSON was expected",
        blocks: [
          { p: "The failure is always at the boundary between the client and something that speaks HTML by default. These are the four boundaries that produce it in practice, in the order they are usually found." },
          { ol: [
            "<b>The route does not exist.</b> A call to <code>/api/orders</code> reaches a server that has no such route and answers 404 with its default error page. <code>fetch</code> resolves, <code>res.json()</code> throws.",
            "<b>The dev server serves the app for every path.</b> Vite, webpack-dev-server and Next's dev server fall back to index.html so client-side routes work; a typo in an API path therefore returns the app shell with status 200.",
            "<b>An auth layer redirects.</b> A proxy in front of the API sends an unauthenticated request to a sign-in page. fetch follows the redirect, and the final body is HTML with status 200.",
            "<b>A CDN or firewall challenges the request.</b> A bot check or rate limit returns an interstitial page, sometimes with 200 and sometimes with 403. The body is HTML and the status may look fine."
          ] },
          { note: "In every one of the four the network request succeeded. That is why the console shows a parse error instead of a network error, and why the first useful question is not \"why did the request fail\" but \"what did the request actually return\"." }
        ]
      },
      {
        h2: "Read status and content type before parsing",
        blocks: [
          { p: "The one-line habit that turns this class of bug into a clear message is to stop calling <code>res.json()</code> on a response nobody checked. A response object carries everything needed to explain itself: the URL after redirects, the status, the content type and the body." },
          { ul: [
            "<b><code>res.ok</code></b> is false for 4xx and 5xx; a 404 that renders HTML is caught here before the parser sees it.",
            "<b><code>res.status</code></b> distinguishes 401 (sign in) from 404 (wrong path) from 500 (server error) — three different fixes behind one console line.",
            "<b><code>res.headers.get('content-type')</code></b> says whether the body claims to be JSON; <code>application/json</code> with an HTML body is a misconfigured server worth reporting.",
            "<b><code>res.url</code></b> shows where a redirect landed; a URL that ends in <code>/login</code> or <code>/index.html</code> explains the body on its own."
          ] },
          { p: "A small wrapper that reads the body as text, tries JSON.parse, and throws an error containing the URL, the status and the first 200 characters makes every later occurrence self-explanatory. It costs one function and saves the next debugging session." }
        ]
      },
      {
        h2: "The fix for each source",
        blocks: [
          { table: {
            head: ["Source", "Check", "Fix"],
            rows: [
              ["Missing route", "Network tab: 404 with HTML", "Correct the path or method; the server needs the route, not the client a retry."],
              ["SPA fallback", "200 with index.html on an /api path", "Exclude /api from the history fallback, or point the client at the right origin."],
              ["Auth redirect", "res.url ends at /login", "Send credentials, refresh the session, or have the API answer 401 JSON instead of redirecting."],
              ["WAF challenge", "403 or 200 with an interstitial", "Allow the client's user agent or token, or call the API from the server side."]
            ]
          } },
          { p: "Two of the four are client fixes and two are server fixes, which is why changing the parser never helps. The client can only choose to fail with a better message; the body being HTML is decided before it arrives." },
          { warn: "A base URL with a missing path segment is the most common single cause: <code>https://api.example.com/orders</code> against a server mounted at <code>/v1</code> reaches the site root and gets its home page. Print the resolved URL in the error message and the mistake is visible in one line." }
        ]
      },
      {
        h2: "Debugging it in one pass",
        blocks: [
          { p: "The fastest route is the Network tab, not the code. Filter to Fetch/XHR, reproduce the call, and click the failing row. The status, the response headers and the first line of the response body answer the question before any reading of the client." },
          { ol: [
            "Reproduce the call and open the row whose status or type is unexpected.",
            "Read the first line of the response body; a doctype or an opening tag confirms HTML.",
            "Compare the request URL with the URL the server expects, including the path prefix and the query string.",
            "Repeat the same request with <code>curl -i</code> from a terminal to see whether the page comes from the server, a proxy or the CDN.",
            "Only then change the client, and change it to check status and content type so the next failure is readable."
          ] },
          { fine: "If the response is a sign-in page and the API is on another origin, the fix is almost always credentials or CORS configuration, not the JSON parser." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you the status code, because the parser never saw the response. It cannot tell you whether the endpoint exists, whether the request was authorised, or whether a redirect happened — all three are true of the same message. It cannot tell you whether the server sent broken JSON or HTML, since only the body reaches the parser." },
          { p: "It also cannot tell you whether the body was empty. An empty body raises a different message, <code>Unexpected end of JSON input</code>, which points at truncation or a 204 response rather than at a page." },
          { fine: "Both messages mean the same thing at a higher level: the client and the server disagreed about what the response would be. The status line holds the answer, and the parser is the last place to look." }
        ]
      }
    ],
    fix: {
      name: "Check the response before parsing it",
      intro: "Five steps that turn an opaque parse error into the status, the URL and the body that caused it.",
      steps: [
        ["Log the status, URL and content type", "Print res.status, res.url and res.headers.get('content-type') before calling json(); the three together name the source of the HTML in one line."],
        ["Print the first characters of the body", "Read the body with res.text(), log its first 200 characters, then JSON.parse the same string; the doctype or tag identifies the page."],
        ["Correct the path or the prefix", "Compare the request URL with the route the server serves, including any version prefix, trailing slash and query the endpoint requires."],
        ["Exclude API paths from the SPA fallback", "In the dev server or reverse proxy, send unknown /api paths to the API with a JSON 404 instead of the app's index.html."],
        ["Make the client fail loudly next time", "Wrap fetch in a helper that throws an error with status, URL and the body excerpt when the content type is not JSON, and use it everywhere."]
      ]
    },
    tools: [
      ["JSON formatter", "Paste the body and read it as a tree — the quickest way to see that it is HTML and not a JSON object.", "/dev/json-formatter.html"],
      ["Failed to fetch", "When the request never got a response at all, this is the page for that message instead.", "/errors/failed-to-fetch.html"],
      ["JWT malformed", "The other side of a bad API call: the response parsed and the token inside it did not.", "/errors/jwt-malformed-invalid-signature.html"],
      ["CSV to JSON converter", "Turn a spreadsheet or CSV response into JSON in the tab, and see what a real JSON body looks like.", "/dev/csv-json-converter.html"]
    ],
    faq: [
      ["What does Unexpected token '<' in JSON mean?", "It means JSON.parse received a string whose first non-space character is a less-than sign, which is the first character of every HTML document. The request reached a server and got a page back — usually a 404 page, a sign-in page or a single-page app's shell — and the client tried to parse that page as JSON."],
      ["Why does the request look successful in the Network tab?", "Because it was successful at the HTTP level. A dev server that serves index.html for unknown paths returns 200; an auth proxy that redirects to a sign-in page returns 200 after the redirect; a firewall challenge can return 200 with an interstitial. fetch resolves on all of them, and only the body reveals the problem."],
      ["How do I see the response body that caused it?", "In the Network tab, open the failing request and read the Response panel, or change the client to call res.text() and log the first 200 characters. Current Chrome also quotes the first bytes in the error message itself, so the console often shows the doctype directly."],
      ["Is this ever a server bug?", "Yes, in two ways: a server that claims application/json and sends an HTML error page, and an API that redirects unauthenticated calls to a login page instead of answering 401 with JSON. Both are worth fixing on the server, and both leave the client needing the status check anyway."]
    ],
    related: ["failed-to-fetch", "jwt-malformed-invalid-signature", "hydration-failed-text-content"]
  },

  /* ======================= 73 · JWT malformed / invalid signature ======================= */
  {
    slug: "jwt-malformed-invalid-signature",
    code: "JWT",
    short: "jwt malformed / invalid signature",
    eyebrow: "Error 73 · Browser data",
    title: "jwt malformed or invalid signature: Which Part Is Wrong",
    desc: "JsonWebTokenError: jwt malformed means the string is not three base64url parts; invalid signature means the key or algorithm is wrong. How to tell them apart.",
    keywords: "jwt malformed, invalid signature jwt, jsonwebtoken error, jwt signature verification failed, secret or public key must be provided, jwt invalid token, bearer token verify",
    h1: "jwt malformed vs invalid signature — structure or crypto",
    lede: "jsonwebtoken throws two errors that look alike and share nothing. jwt malformed comes from the string itself: three parts separated by dots, each base64url, or the check never reaches a key. invalid signature comes later, after the structure parsed, when the signature bytes do not verify against the key and algorithm the verifier chose. One is a formatting bug in the caller, the other is a key or algorithm mismatch between two systems. This page separates the two, shows the exact three-part shape a token must have, and gives the fix for each error.",
    definition: "jwt malformed is raised before any cryptography when the token is not three dot-separated base64url segments; invalid signature is raised after parsing when the signature does not verify with the supplied key and algorithm.",
    quick: {
      head: "Malformed is the string, invalid signature is the key — fix them in that order",
      lines: [
        "<b>What you see:</b> <code>JsonWebTokenError: jwt malformed</code> or <code>JsonWebTokenError: invalid signature</code>, often under <code>JsonWebTokenError: invalid token</code> in an Express error handler.",
        "<b>Malformed:</b> the value has no three parts — a missing or duplicated <code>Bearer </code> prefix, a truncated copy, a token from a different header, or a string that was never a JWT.",
        "<b>Invalid signature:</b> the parts parsed and the signature did not verify — wrong secret, a rotated secret, an RS256 token verified with an HS256 secret, or a key from the wrong environment.",
        "<b>The order:</b> split on dots and count the parts first; only when that is three does the key and the algorithm matter."
      ]
    },
    sections: [
      {
        h2: "Two errors from two different functions",
        blocks: [
          { p: "In jsonwebtoken, verify() first decodes the token and only then checks the signature. The decode step requires three segments; anything else raises jwt malformed and returns before a key is read. The signature step runs after the header and payload parsed, and raises invalid signature when the HMAC or RSA check fails." },
          { table: {
            head: ["Message", "Raised at", "What it proves"],
            rows: [
              ["jwt malformed", "Token decode, before crypto", "The string is not three base64url parts."],
              ["jwt signature is required", "Decode, with algorithms that need a signature", "The header says alg none or the signature segment is empty."],
              ["invalid signature", "Verification, after decode", "The bytes did not verify with this key and algorithm."],
              ["secret or public key must be provided", "Configuration, before decode", "verify() was called without a key at all."],
              ["jwt expired", "Claims check, after verification", "The token verified and its exp is in the past."]
            ]
          } },
          { p: "The order matters for debugging: a token with a wrong secret and a missing third segment reports malformed, not invalid signature, because the decoder never gets far enough to compare anything. Reading the message tells you which half to inspect." }
        ]
      },
      {
        h2: "What a well-formed token looks like",
        blocks: [
          { p: "A JWT is three base64url segments joined by two dots: header, payload, signature. Base64url uses the URL-safe alphabet and may drop padding, so a token contains letters, digits, hyphen and underscore, and no plus, slash or equals sign in the normal case." },
          { ul: [
            "<b>Header</b> — JSON such as <code>{&quot;alg&quot;:&quot;HS256&quot;,&quot;typ&quot;:&quot;JWT&quot;}</code>, encoded.",
            "<b>Payload</b> — JSON claims: iss, sub, aud, exp, iat, plus whatever the issuer adds.",
            "<b>Signature</b> — bytes computed over the first two segments, encoded; empty only for alg none."
          ] },
          { p: "Two segments is not a JWT, four is not a JWT, and a value with a space in it is not a JWT unless the space is inside a segment — which base64url never produces. The prefix is the most common cause: a header value of Bearer eyJ... passed whole to verify() has a space and a word in front, and the split produces a first segment that is not base64url." }
        ]
      },
      {
        h2: "Malformed: the six inputs that produce it",
        blocks: [
          { p: "Almost every malformed token is a string handling mistake in the caller. These six cover the reports: the first two are frequent, the rest are worth recognising." },
          { ol: [
            "The Authorization header was passed whole, with <code>Bearer </code> still attached.",
            "The token was copied from a log, a URL or a chat and lost its last characters or gained a newline.",
            "Two tokens were concatenated — a refresh token appended to an access token, or a header value duplicated by a proxy.",
            "The value is a session id, an opaque API key or a base64 blob that was never a JWT.",
            "The token was JSON.stringify'd, so it arrives wrapped in quotes with escaped dots.",
            "The token was URL-decoded or base64-decoded once too often, leaving bytes that are no longer text."
          ] },
          { note: "A one-line guard belongs in the caller: strip a leading Bearer with a case-insensitive regular expression, trim whitespace, reject anything whose split('.').length is not 3, and log the length of the value. That is the whole of the malformed class." }
        ]
      },
      {
        h2: "Invalid signature: the key and the algorithm",
        blocks: [
          { p: "Once the structure is right, verification compares the signature against a key. Four things make that comparison fail when both systems believe they are configured correctly." },
          { table: {
            head: ["Cause", "What happened", "How to confirm"],
            rows: [
              ["Different secrets", "The issuer signs with one secret and the verifier holds another — a staging value in production, or a new secret that only one side reloaded.", "Sign a token with the issuer's exact secret and verify it with the verifier's; identical inputs must pass."],
              ["Rotated key", "The secret changed and old tokens are still in circulation.", "Read iat on a failing token and compare it with the rotation time."],
              ["Algorithm family mismatch", "An RS256 token passed to verify() as HS256, or the reverse; the key is right for the other algorithm.", "Decode the header and compare alg with the key type the verifier uses."],
              ["Modified payload", "A proxy or test edited a claim after signing.", "The signature covers the exact first two segments; any edit invalidates it."]
            ]
          } },
          { p: "The header is the part to read first when the key is believed correct. <code>alg</code> names the algorithm, and a verifier configured for one family will not verify the other. jsonwebtoken accepts an <code>algorithms</code> option precisely so the verifier can pin the family rather than trust the header." },
          { warn: "Never let the token choose the algorithm. Passing the header's alg back into verify(), or accepting alg none, is the classic JWT vulnerability: the attacker picks the weakest check. Pin the algorithms the issuer uses, and reject everything else before verification." }
        ]
      },
      {
        h2: "Reading a token without trusting it",
        blocks: [
          { p: "decode() parses without verifying, which is useful for reading the header, the issuer and the expiry of a token that fails. It is not authentication: anyone can craft a token that decodes to anything. Use it to answer questions like which environment issued this token and when it expires, never to decide whether to let a request through." },
          { ul: [
            "<b>iss and aud</b> — an otherwise valid signature from the wrong issuer or audience is a token for a different system.",
            "<b>exp and nbf</b> — seconds since the epoch, not milliseconds; a token that looks expired may have been read in the wrong unit.",
            "<b>kid</b> — names the key that signed it; a verifier that ignores kid will fail on rotation and report invalid signature.",
            "<b>alg</b> — the family the verifier should pin, and the first field to compare when a key is believed correct."
          ] },
          { p: "Clock skew is the last trap: a verifier a minute behind the issuer rejects a token whose nbf is slightly in the future, and jsonwebtoken reports it as not active rather than invalid signature. When the message is signature-specific, skew is not the cause — but it is the next thing to check once the signature passes." }
        ]
      },
      {
        h2: "What these errors cannot tell you",
        blocks: [
          { p: "Neither message says which secret, which environment or which key was used, and neither says whether the token was ever valid. invalid signature is compatible with a correct token and a wrong key, and with a wrong token and a correct key; only the two sides' configuration tells them apart." },
          { p: "They also cannot tell you whether the request should have been authorised. A token can verify and still be for another user, another audience or a role without the permission; those are claims checks that run after the signature and have their own messages." },
          { fine: "When two systems disagree and both logs look right, compare a token end to end: sign one with the issuer's key, verify it with the verifier's key in the same environment, and print the header of a failing token. One of those three steps will disagree with its documentation." }
        ]
      }
    ],
    fix: {
      name: "Fix structure first, then the key",
      intro: "The error names which half failed; work that half before touching the other, and pin the algorithm while you are in the verifier.",
      steps: [
        ["Split the token and count the parts", "split('.') must give exactly three non-empty segments; strip a leading Bearer with a case-insensitive regular expression and trim whitespace before that, and log the length of the value."],
        ["Decode the header and payload", "Read alg, typ, kid, iss and exp without verifying, so the environment and algorithm the token claims are visible before any key is compared."],
        ["Compare the algorithm with the key", "An HS256 token needs a shared secret; an RS256 token needs the issuer's public key. A key of the other kind fails verification no matter how correct it is."],
        ["Pin the accepted algorithms", "Pass the list the issuer uses to verify(), and reject alg none and any algorithm outside the list instead of trusting the token's header."],
        ["Reproduce with one token end to end", "Sign a token with the issuer's key and verify it with the verifier's key in the same environment; if that passes, the failing token's iat is the thing to look at next."]
      ]
    },
    tools: [
      ["JWT decoder", "Read a token's header and payload in the tab without sending it anywhere, and see each segment's bytes.", "/dev/jwt-decoder.html"],
      ["Base64URL encoder", "The alphabet a JWT uses: URL-safe, padding optional — and where a plus or slash breaks a segment.", "/dev/base64-url.html"],
      ["Signature verification failed", "The on-chain relative of this message: a signature that did not match the key that was expected.", "/errors/signature-verification-failed.html"],
      ["JSON formatter", "Read a decoded payload as a tree, including the numeric claims that decide expiry.", "/dev/json-formatter.html"]
    ],
    faq: [
      ["What is the difference between jwt malformed and invalid signature?", "jwt malformed is raised while the string is being decoded: it is not three dot-separated base64url segments. invalid signature is raised after the decoding succeeded, when the signature does not verify with the key and algorithm the verifier used. One is a formatting problem in the caller, the other a key or algorithm mismatch between the issuer and the verifier."],
      ["Why does a token from Postman fail in my app with jwt malformed?", "Postman sends the header value as typed. If it was copied with the word Bearer in front, verify() receives a string whose first segment is Bearer eyJ..., which is not base64url, and the split no longer describes three segments. Strip the prefix with a case-insensitive regular expression and trim whitespace before verifying."],
      ["I changed the secret and now every token is invalid signature — why?", "Tokens signed with the old secret cannot verify against the new one, and that is exactly what the error says. Either keep the old secret for verification until the tokens expire, or have clients refresh. Reading iat on a failing token shows whether it was issued before the rotation."],
      ["Can I just decode the token and trust the claims?", "No. decode() parses base64url and returns whatever is inside; anyone can craft a token that decodes to any payload. Use it to inspect the header, issuer and expiry of a token that fails, and always verify with a pinned algorithm before treating any claim as true."]
    ],
    related: ["btoa-latin1-invalidcharactererror", "json-unexpected-token-lt", "signature-verification-failed"]
  },

  /* ======================= 74 · Non-base58 character ======================= */
  {
    slug: "base58-non-base58-character",
    code: "base58",
    short: "Non-base58 character",
    eyebrow: "Error 74 · Browser encoding",
    title: "Non-base58 Character: 0, O, I and l Are Not in Base58",
    desc: "Non-base58 character means the string holds a glyph the alphabet excludes — 0, O, I, l, a space or a quote — or it was hex, base64 or a byte array all along.",
    keywords: "non-base58 character, bs58 error, base58 decode error, solana private key non-base58, phantom private key import error, base58 alphabet 0 O I l, base58 invalid character",
    h1: "Non-base58 character — the string is not in the alphabet",
    lede: "The message is one line, Non-base58 character, and it comes from a decoder that has just met a character it cannot map. Base58 has fifty-eight characters and leaves out four glyphs on purpose: zero, capital O, capital I and lowercase l, because they are the ones people confuse when reading an address aloud or copying it by hand. A string that contains any of them is not base58, whatever it was meant to be. This page shows the alphabet, the four inputs that are usually mistaken for base58, the lengths a Solana address and secret key actually have, and how to find the character that stopped the decoder.",
    definition: "Non-base58 character is the error a base58 decoder raises when its input contains a character outside the fifty-eight-character alphabet, which excludes the digits 0 and the letters O, I and l along with every space and punctuation mark.",
    quick: {
      head: "One character in the string is outside the 58 — find it before converting anything",
      lines: [
        "<b>What you see:</b> <code>Error: Non-base58 character</code> from bs58 or base-x, or a wallet's import screen saying the private key is not valid base58.",
        "<b>The alphabet:</b> <code>123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz</code> — no 0, no O, no I, no l, and no whitespace or quotes.",
        "<b>The usual inputs:</b> a hex string, a base64 string, a JSON byte array like <code>[12,34,...]</code>, or a real base58 value with a newline or a quote copied along with it.",
        "<b>The check:</b> strip whitespace, scan for the four excluded glyphs, then decode and compare the byte length — 32 for an address, 64 for a Solana keypair."
      ]
    },
    sections: [
      {
        h2: "The alphabet and why four letters are missing",
        blocks: [
          { p: "Base58 is base62 with four characters removed. The digits and both letter cases give sixty-two symbols; zero, capital O, capital I and lowercase l are dropped because they are ambiguous in print and in handwriting. Bitcoin introduced the alphabet and Solana uses it for every address and secret key, so the same exclusion applies to a wallet address, a mint, a transaction signature and a keypair string." },
          { table: {
            head: ["In base58", "Not in base58", "Why"],
            rows: [
              ["1 through 9", "0", "Zero and capital O read the same."],
              ["A through H, J through N, P through Z", "I, O", "Capital I and lowercase l, capital O and zero."],
              ["a through k, m through z", "l", "Lowercase l against the digit one and capital I."],
              ["Nothing else", "space, newline, quote, comma, bracket", "Base58 is an alphabet, not a text format: no separators exist."]
            ]
          } },
          { p: "That is why an address never starts with the characters people expect from a random string. A value containing 0 or O is not a corrupted base58 address; it is a different encoding, and the decoder is right to refuse it." }
        ]
      },
      {
        h2: "Where the error is raised",
        blocks: [
          { p: "The two implementations behind almost every report are base-x and its bs58 wrapper, which Solana's JavaScript libraries use. Both walk the input character by character and throw at the first one not found in the alphabet. The thrown message is the same string in both: Non-base58 character. The stack trace names the decode call, not the code that produced the string, which is why the first useful step is to print the value." },
          { ul: [
            "<b>Wallet import</b> — Phantom and Backpack ask for a private key and decode it with bs58; a paste with a stray character fails before any key is derived.",
            "<b>CLI</b> — <code>solana-keygen</code> writes a JSON byte array rather than a base58 string, so the two formats get confused in both directions.",
            "<b>Scripts</b> — <code>new PublicKey(value)</code> decodes base58 first; the constructor raises this error before it can say the address is the wrong length.",
            "<b>Server code</b> — an environment variable holding a key with a trailing newline from a file or a secret manager."
          ] },
          { note: "The error is not specific to Solana. Any library using the Bitcoin alphabet — IPFS, Ripple, Stellar — raises the same text, and the alphabet is the same one, so the diagnosis travels." }
        ]
      },
      {
        h2: "The four strings that are not base58",
        blocks: [
          { p: "A value that fails this check is usually a valid encoding of something else. These four cover the reports, and each has its own correct decoder." },
          { table: {
            head: ["Looks like", "Actually is", "How to tell"],
            rows: [
              ["<code>0x7c9e... </code> or 64 hex characters", "Hex", "Only 0-9 and a-f, even length; base58 would allow g-z."],
              ["<code>SGVsbG8=</code>, <code>aGVsbG8</code>", "Base64 or base64url", "Ends with = or uses +/-; base58 never does."],
              ["<code>[12,34,56,...]</code>", "A JSON byte array", "Brackets and commas; the CLI keypair file format."],
              ["Twelve lowercase words", "A seed phrase", "Spaces between words; derive keys with a BIP39 library, not a decoder."]
            ]
          } },
          { p: "The JSON byte array is the one that trips up people moving between the CLI and a script. <code>solana-keygen new</code> writes a file containing 64 numbers, and <code>solana-keygen grind</code> prints base58 — both are keypairs, and each needs its own reader." }
        ]
      },
      {
        h2: "Lengths that separate an address from a keypair",
        blocks: [
          { p: "Base58 has no fixed width, so the length is the next check after the alphabet. A Solana public key is 32 bytes, which is 32 to 44 base58 characters; a Solana keypair is 64 bytes, which is 87 to 88 characters. A 44-character value that decodes to 33 bytes is not an address, and a 64-character base58 string cannot be a keypair." },
          { table: {
            head: ["Value", "Bytes after decode", "Base58 length"],
            rows: [
              ["Solana address / public key", "32", "32–44 characters"],
              ["Solana keypair (secret key)", "64", "87–88 characters"],
              ["Transaction signature", "64", "87–88 characters"],
              ["Bitcoin address (P2PKH)", "25 with checksum", "26–35 characters"]
            ]
          } },
          { p: "A decoder that succeeds proves only that the characters were in the alphabet. It says nothing about the length, the checksum or whether the bytes describe a key at all. That is why the length comparison belongs in the same function as the decode: base58 is the transport, not the validation." }
        ]
      },
      {
        h2: "Finding the character that stopped it",
        blocks: [
          { p: "The error has no position, so the search is manual but short. Check the ends first: a newline from a file read, a quote from a JSON export, or a space from a line copied out of a chat are the most common offenders, and all of them sit at an edge." },
          { ol: [
            "Print the string with its length and its character codes around any suspicious position.",
            "Scan for 0, O, I and l — the four characters base58 never contains — and for whitespace, quotes, commas and brackets.",
            "Confirm the encoding from its shape: hex is even-length and 0-9a-f, base64 ends with = or uses +/-.",
            "Decode with the matching decoder and compare the byte length with what the consumer expects.",
            "Only then hand the value to a wallet or a program, with the decode done once and the bytes reused."
          ] },
          { fine: "A value that passes this check and still fails in a wallet is a different problem: the alphabet was right and the key was for another network, another derivation path or another account." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which character failed or where it was. It cannot tell you whether the string would be valid in another encoding, and it cannot tell you whether a decoded key belongs to the wallet you think it does. Those are all facts about the source of the value, not about the decoder." },
          { p: "It also cannot tell you that a base58 string is safe to use. An attacker's address is valid base58; a keypair for an empty account is valid base58; a signature of the wrong transaction is valid base58. The decoder only answers whether the alphabet fits." },
          { fine: "If the value came from a person rather than a file, ask for it again as a QR code or a file. That is the same reason the alphabet excludes four glyphs: transcription is where base58 strings get damaged." }
        ]
      }
    ],
    fix: {
      name: "Identify the encoding, then decode once",
      intro: "Five steps from the error to a byte array whose length the consumer can check.",
      steps: [
        ["Print the value, its length and its edges", "Log the string with JSON.stringify so a trailing newline or a quote becomes visible, and note the length before any trimming."],
        ["Strip whitespace and quotes deliberately", "Trim the ends, remove a surrounding quote pair, and reject a value that still contains an internal space or a comma; those are separators base58 does not have."],
        ["Scan for the four excluded characters", "If the string contains 0, O, I or l, it is not base58 — decide from its shape whether it is hex, base64, a byte array or a seed phrase, and use that decoder."],
        ["Decode and check the byte length", "32 bytes for a public key, 64 for a keypair or a signature; a length mismatch means the right alphabet and the wrong kind of value."],
        ["Keep the bytes, not the string", "Decode once at the boundary and pass the byte array inward, so no later step re-decodes a string that has already been normalised."]
      ]
    },
    tools: [
      ["Base58 encoder", "Encode and decode base58 in the tab, and watch the byte length that separates an address from a keypair.", "/dev/base58.html"],
      ["Base64 / Base64URL encoder", "When the string ends with = or uses plus and slash, it is base64 rather than base58; convert it here.", "/dev/base64-url.html"],
      ["Token account not found", "The address decoded and the account it named does not exist yet — the next check after a clean decode.", "/errors/token-account-not-found.html"],
      ["Invalid account data", "The on-chain neighbour: the bytes decoded and the account layout did not match.", "/errors/invalid-account-data.html"]
    ],
    faq: [
      ["Why does my Solana address contain a character the decoder rejects?", "It cannot: a real Solana address is base58 by definition and never contains 0, O, I or l. If the decoder rejects a character, the value came from somewhere else — a hex or base64 encoding, a JSON byte array, or a copy that picked up a quote or a newline. Print the value with quotes around it to see the extra character."],
      ["What characters are not allowed in base58?", "Zero, capital O, capital I and lowercase l are excluded, along with every space, newline, quote, comma and bracket. The alphabet is 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz, and any character outside it raises Non-base58 character at the decoder."],
      ["Is a 64-character base58 string a private key?", "No. A Solana keypair is 64 bytes, which encodes to 87 or 88 base58 characters; 64 characters of base58 decode to about 47 bytes. A 64-character value is usually hex, which needs a hex decoder, or the beginning of a longer string that was truncated."],
      ["How do I convert a base58 private key to the JSON file the CLI expects?", "Decode the base58 string to a 64-byte array and write it as a JSON array of numbers; that is the format solana-keygen reads. The reverse — reading a CLI keypair file — means parsing the array and encoding those bytes to base58, not passing the JSON text to a base58 decoder."]
    ],
    related: ["btoa-latin1-invalidcharactererror", "invalid-account-data", "jwt-malformed-invalid-signature"]
  },

  /* ======================= 75 · PDF header not found ======================= */
  {
    slug: "pdf-header-not-found",
    code: "%PDF",
    short: "PDF header not found",
    eyebrow: "Error 75 · Browser data",
    title: "PDF Header Not Found: The Bytes Do Not Start With %PDF",
    desc: "InvalidPDFException or No PDF header found means the file does not begin with %PDF-: an HTML error page saved as .pdf, a truncated download, or junk before the header.",
    keywords: "invalid pdf structure, no pdf header found, pdf starts with not pdf, invalidpdfexception, pdf.js invalid pdf, pypdf pdfreaderror, pdf corrupted header",
    h1: "PDF header not found — the file is not a PDF yet",
    lede: "Every PDF starts with five bytes that spell %PDF- and ends with an end-of-file marker. A reader that says Invalid PDF structure, No PDF header found or PDF starts with something else has looked at the first bytes and found neither. The extension is not evidence: a browser error page saved as report.pdf, a download that stopped at 3 KB, an encrypted file and a base64 blob all arrive named .pdf and none of them is one. This page shows what the header and the trailer must be, how the four common broken files differ, and which repair actually works on each.",
    definition: "PDF header not found is the opening check of every PDF parser: the first bytes of the file must be %PDF- followed by a version, and a file that does not carry that signature cannot be parsed however it was named.",
    quick: {
      head: "Read the first five bytes — a PDF says %PDF- before anything else",
      lines: [
        "<b>What you see:</b> <code>InvalidPDFException: Invalid PDF structure.</code> from pdf.js, <code>No PDF header found</code> from pdf-lib, <code>PdfReadError: PDF starts with ... not %PDF</code> from PyPDF2.",
        "<b>What it means:</b> the bytes are not a PDF — most often an HTML page or a JSON error saved under a .pdf name, an empty file, or a download that stopped early.",
        "<b>The four files:</b> an HTML error page, a zero-byte or truncated download, a base64-encoded PDF, and a real PDF whose header sits after junk or whose trailer is missing.",
        "<b>The check:</b> read the first five bytes and look for <code>%PDF-</code>; then look for <code>%%EOF</code> at the end and compare the size with the advertised content length."
      ]
    },
    sections: [
      {
        h2: "What a PDF looks like at both ends",
        blocks: [
          { p: "A PDF file is a small header, a body of objects, a cross-reference table and a trailer. The header is the string %PDF- followed by a version such as 1.7; the trailer ends with %%EOF. Parsers check the header before anything else because the rest of the file is only meaningful once the format is known." },
          { table: {
            head: ["Offset", "Bytes", "Meaning"],
            rows: [
              ["0", "%PDF-1.7", "Header and version. The only check that happens first."],
              ["…", "obj / endobj", "Objects: pages, fonts, images, metadata."],
              ["…", "xref", "Cross-reference table pointing at each object."],
              ["…", "trailer / startxref", "Where the table is; the parser follows it to load the file."],
              ["end", "%%EOF", "End of file marker; a file without it is usually truncated."]
            ]
          } },
          { p: "The specification tolerates a header that is not at byte zero: some generators write a few bytes of junk first, and readers are told to look within the first 1,024 bytes. That tolerance is why a PDF with a byte-order mark or a stray newline can still open in one reader and fail in another, and why a parser that requires offset zero reports a file as broken when a different parser accepts it." }
        ]
      },
      {
        h2: "How each library words the same failure",
        blocks: [
          { p: "The message differs by library, and the difference is worth knowing when searching for the error. All of them are the same check with different wording." },
          { table: {
            head: ["Library", "Message", "Check"],
            rows: [
              ["pdf.js", "InvalidPDFException: Invalid PDF structure.", "Header and first object parse."],
              ["pdf-lib", "Failed to parse PDF document ... No PDF header found", "The five header bytes."],
              ["PyPDF2 / pypdf", "PdfReadError: PDF starts with '...' not '%PDF'", "The header string, quoting what it found."],
              ["qpdf", "not a PDF file: can't find PDF header", "Header within the first 1,024 bytes."],
              ["Poppler / pdftotext", "May not be a PDF file (continuing anyway)", "A warning, then an attempt."]
            ]
          } },
          { p: "The libraries that quote what they found are the useful ones: PyPDF2 prints the first bytes in the message, so a doctype in the error text is the whole diagnosis. pdf.js says only Invalid PDF structure, which is why the first byte check belongs in the calling code." }
        ]
      },
      {
        h2: "The four files that arrive named .pdf",
        blocks: [
          { p: "None of these is a corrupt PDF. Each is a valid file of another kind that was saved, streamed or downloaded under the wrong name, and each has a different fix." },
          { ol: [
            "<b>An HTML page.</b> A 404, a sign-in redirect or a CDN challenge saved as report.pdf. The first bytes are <!DOCTYPE or <html>, and the file is small.",
            "<b>A truncated or empty download.</b> The connection closed early, or a stream was read once and abandoned; the file may start with %PDF- and still be unparseable because the trailer is missing.",
            "<b>A base64 blob.</b> An API returned the bytes as text, and the text was written to a file. It starts with JVBERi0, which is base64 of %PDF-.",
            "<b>A real PDF with junk in front.</b> Some tools write a byte-order mark or an HTTP header before the header; readers that look within 1,024 bytes cope, strict ones do not."
          ] },
          { note: "A file whose first characters are JVBERi0 is the easiest to recognise and the easiest to fix: base64-decode it and the header appears. That string is %PDF- encoded in base64, which is why it shows up in support threads about APIs that return files as JSON." }
        ]
      },
      {
        h2: "Truncation and encryption",
        blocks: [
          { p: "A file can carry a correct header and still fail, and the messages then mention the trailer or the cross-reference table rather than the header. Truncation is the common one: a download stopped at a buffer boundary, or a proxy cut the response, and the last objects never arrived." },
          { ul: [
            "<b>No %%EOF</b> — the file was cut; re-download rather than repair, unless the content is unavailable.",
            "<b>startxref points past the end</b> — the trailer arrived and the table did not, the classic partial download.",
            "<b>Encrypted with an owner password</b> — the structure is valid and the parser stops at decryption; the message names encryption, not the header.",
            "<b>Linearized file with a stale hint table</b> — rare, and usually opens in one reader while another rebuilds the table."
          ] },
          { p: "A repaired file is a rewritten file: qpdf and mutool rebuild the cross-reference table and can drop a broken object, and Ghostscript re-renders the pages into a new document. None of them recovers bytes that were never downloaded, which is why the first question is whether the size matches what the server said it would send." }
        ]
      },
      {
        h2: "Checking and repairing in order",
        blocks: [
          { p: "The whole diagnosis is a few byte reads. Doing them in order separates \"wrong file\" from \"broken file\" before any tool is opened." },
          { ol: [
            "Read the first five bytes; %PDF- means the file is a PDF and the problem is later in the file.",
            "Read the last 1,024 bytes and look for %%EOF; its absence means truncation.",
            "Compare the file size with the Content-Length of the response that produced it.",
            "If the first bytes are a doctype or JSON, fetch the URL again and check the status and content type.",
            "If the first bytes are JVBERi0, base64-decode the file and check the header again.",
            "If the structure is damaged, rebuild it with qpdf or mutool before reaching for a re-render."
          ] },
          { fine: "A file that opens in one reader and not another is usually a header that is not at offset zero or a broken cross-reference table; both are structural, and both are the file's problem rather than the reader's." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the original document existed, whether the server intended to send it, or which of the four wrong files arrived — only that the bytes are not a PDF. It cannot tell you whether the file is recoverable, because that depends on how much of it arrived." },
          { p: "It also cannot tell you the file is safe when the header is present. A PDF with a valid header can still be damaged, malicious or password-protected; the header check is a format check, not a trust check." },
          { fine: "When the file came from an API, log the content type and the first bytes at the moment of the download. An application that stores whatever bytes arrived under a .pdf name is the actual bug in most of these reports." }
        ]
      }
    ],
    fix: {
      name: "Check the bytes, then fetch or repair",
      intro: "Five steps that separate a wrong file from a damaged one before any PDF tool is opened.",
      steps: [
        ["Read the first five bytes", "A hex viewer or a two-line script is enough; %PDF- means the file is a PDF, and anything else names the format that actually arrived."],
        ["Check the end and the size", "Look for %%EOF in the last 1,024 bytes and compare the size with the response's Content-Length; a missing marker and a short file mean truncation."],
        ["Re-fetch with status and content type logged", "Request the URL again, print the status, the content type and the first bytes of the body, and save the body only when the type is application/pdf."],
        ["Decode base64 when that is what arrived", "A file starting with JVBERi0 is base64 text; decode it once and the header appears, which is the fix rather than a repair."],
        ["Rebuild only a real PDF", "For a damaged structure use qpdf to rewrite the cross-reference table or mutool clean to rebuild it, and keep the original file untouched beside the repaired copy."]
      ]
    },
    tools: [
      ["PDF merge and split", "Merge, extract or split pages in the tab — and see the page count a readable file actually has.", "/dev/pdf-merge.html"],
      ["Base64 encoder", "Decode a JVBERi0 blob back to bytes, or read what a PDF's first bytes look like as base64.", "/dev/base64-url.html"],
      ["Failed to fetch", "When the download never completed, this is the page for the network side of the same report.", "/errors/failed-to-fetch.html"],
      ["Unexpected token '<' in JSON", "The same wrong-body problem in JSON: an HTML page where data was expected.", "/errors/json-unexpected-token-lt.html"]
    ],
    faq: [
      ["What does No PDF header found mean?", "It means the first bytes of the file are not %PDF-, so the parser cannot read it as a PDF at all. The usual causes are an HTML page or a JSON error saved with a .pdf extension, an empty file, and a base64-encoded PDF written as text. None of those is a damaged PDF; each is a different file."],
      ["Is a PDF with a header always valid?", "No. The header proves the format, not the integrity: a file can start with %PDF- and still be truncated before its trailer, missing objects its cross-reference table points at, or encrypted. The next checks are %%EOF at the end, the file size against the advertised length, and whether the trailer's startxref lands inside the file."],
      ["Can I repair a PDF that will not open?", "Sometimes. qpdf can rewrite a broken cross-reference table and mutool clean can rebuild the structure; Ghostscript can re-render the pages into a new file. None of them recovers bytes that never arrived, so if the file is short and %%EOF is missing, a fresh download is the only real fix."],
      ["Why does the file start with JVBERi0?", "Because the bytes were base64-encoded and the text was saved instead of the decoded bytes. JVBERi0 is %PDF- in base64; decode the whole file once and the PDF header appears at the start. APIs that return files inside JSON produce exactly this."]
    ],
    related: ["json-unexpected-token-lt", "failed-to-fetch", "btoa-latin1-invalidcharactererror"]
  },

  /* ======================= 76 · cron invalid field ======================= */
  {
    slug: "cron-invalid-field",
    code: "cron",
    short: "Invalid cron field / bad minute",
    eyebrow: "Error 76 · Scheduler",
    title: "crontab: bad minute and Invalid Cron Expression Fixes",
    desc: "bad minute, Invalid cron expression and errors in crontab file all mean one field is out of range, has the wrong count or uses syntax the parser rejects.",
    keywords: "crontab bad minute, invalid cron expression, errors in crontab file can't install, cron syntax error, cron expression invalid, cron 6 fields, github actions invalid cron",
    h1: "crontab: bad minute — one field is out of range",
    lede: "A cron line is five fields, and every scheduler that reads one checks the fields in order and stops at the first it cannot read. bad minute is the oldest wording: Vixie cron names the field it was reading when the line failed, so the message points at the minute field even when the mistake is a stray character at the end. Modern libraries say Invalid cron expression and quote nothing. Between those two, the actual fault is almost always one of four things: the wrong number of fields, a value outside its range, a step or range written the wrong way round, or a syntax borrowed from a different cron dialect. This page lists the ranges, the shapes, and the checks that find the field in one pass.",
    definition: "An invalid cron field is a field the parser cannot read: one whose value falls outside its range, whose range or step is written in an impossible order, or whose syntax belongs to another cron dialect.",
    quick: {
      head: "Five fields, fixed ranges, and the first unreadable one is the one named",
      lines: [
        "<b>What you see:</b> <code>crontab: bad minute</code>, <code>errors in crontab file, can't install</code>, <code>Invalid cron expression</code> from node-cron, or a workflow that refuses <code>*/5 * * * *</code>.",
        "<b>The five fields:</b> minute 0–59, hour 0–23, day of month 1–31, month 1–12, day of week 0–7 — with 0 and 7 both Sunday.",
        "<b>The four faults:</b> a field count that is not five, a value outside its range, a range or step written backwards, or syntax from a different dialect.",
        "<b>The test:</b> split the line on whitespace and count; then read each field's numbers against its range before looking at anything else."
      ]
    },
    sections: [
      {
        h2: "The five fields and their ranges",
        blocks: [
          { p: "A standard crontab line has five time fields followed by the command. The ranges are fixed by crontab(5) and every POSIX cron inherits them, which makes a range table the fastest check there is." },
          { table: {
            head: ["Field", "Range", "Accepts"],
            rows: [
              ["Minute", "0–59", "Number, list, range, step, *"],
              ["Hour", "0–23", "Number, list, range, step, *"],
              ["Day of month", "1–31", "Number, list, range, step, *, L in some dialects"],
              ["Month", "1–12", "Number, list, range, step, *, names JAN–DEC"],
              ["Day of week", "0–7", "0–7 with 0 and 7 Sunday, * , names SUN–SAT"],
              ["Command", "—", "Everything after the fifth field, run by the shell."]
            ]
          } },
          { p: "Two details account for a large share of the errors. Day of week allows 7 as well as 0 for Sunday, so a 7 is valid there and a 7 in the day-of-month field means the seventh day, not a weekday. And the day-of-month and day-of-week fields are ORed when both are restricted, which changes schedules in ways the line does not show — a different problem from a syntax error, and the reason a valid line can still run on the wrong day." }
        ]
      },
      {
        h2: "The four syntax shapes",
        blocks: [
          { p: "Inside a field, four shapes are legal. Every one of them has a way of being written wrong that the parser rejects at that field." },
          { table: {
            head: ["Shape", "Example", "Breaks when"],
            rows: [
              ["Number", "5", "Outside the range: 60 minutes, 24 hours, 32 days, 13 months."],
              ["Range", "9-17", "Backwards (17-9), or with a non-numeric end, or spanning past the field's top."],
              ["Step", "*/15 or 0-30/10", "A zero step (*/0), a missing base (*/), or a step larger than the range."],
              ["List", "1,15,30", "A trailing comma, an empty element, or a mix with a space after the comma."]
            ]
          } },
          { p: "The zero step is the one that gets past a quick look: <code>*/0</code> reads as \"every zero minutes\", which the parser cannot turn into a schedule, so it refuses the line. The reverse — a step larger than the field, such as <code>*/90</code> in the minute field — is accepted by some parsers and silently becomes the first minute each hour, which is worse than an error because it runs." }
        ]
      },
      {
        h2: "Why it says bad minute",
        blocks: [
          { p: "Vixie cron reads the fields left to right and names the one it was on when it gave up. A line with a problem at the end of the hour field can therefore still report bad minute if the shift or spacing made the minute field unreadable first; the message names the field, not necessarily the mistake." },
          { ul: [
            "<b>A leading space</b> shifts nothing — cron splits on whitespace — but a tab or a non-breaking space from a copied line does.",
            "<b>An environment line above the schedule</b> that is missing its equals sign is read as a schedule and fails at the first field.",
            "<b>A comment marker after the line</b> is part of the command, not a comment; cron only treats a line starting with # as a comment.",
            "<b>CRLF line endings</b> leave a carriage return at the end of the command and, in some parsers, inside the last field."
          ] },
          { note: "When the message names a field that looks correct, check the line boundaries: the character before the first field and the line ending after the command are read by the same parser and are not shown in the error." }
        ]
      },
      {
        h2: "Seconds, six fields and the dialects",
        blocks: [
          { p: "Not every scheduler is Vixie cron, and the most confusing errors come from a line written for one dialect and installed in another. The field count is the tell: five fields is POSIX cron, six usually means seconds first, and seven is Quartz with a year at the end." },
          { table: {
            head: ["Scheduler", "Fields", "Notes"],
            rows: [
              ["POSIX crontab", "5", "Minute first; no seconds; runs in the daemon's timezone."],
              ["Quartz (Java)", "6 or 7", "Seconds first, optional year; day-of-week 1–7 with 1 Sunday; L, W, #."],
              ["node-cron", "5 or 6", "Seconds are optional and come first when present; throws Invalid cron expression."],
              ["GitHub Actions", "5", "POSIX fields, always UTC; the shortest interval is five minutes."],
              ["Kubernetes CronJob", "5", "Standard fields, UTC unless the controller's timezone says otherwise."]
            ]
          } },
          { p: "A GitHub Actions workflow that says Invalid cron expression usually contains a seconds field, which POSIX cron does not have, or a step below five minutes, which the platform does not run. Neither is a mistake in the syntax of the field itself, and both are reported with the same sentence." }
        ]
      },
      {
        h2: "Names, modifiers and the OR rule",
        blocks: [
          { p: "Names are the dialect trap inside a single field. Vixie cron accepts three-letter month and day names, Quartz accepts names and modifiers such as L for last and # for the nth weekday, and Quartz numbers the days of the week from 1 rather than 0. A line using SUN where 0 was expected, or 1 meaning Sunday in one dialect and Monday in another, is syntactically valid and schedules the wrong day." },
          { ul: [
            "<b>@daily, @hourly</b> — Vixie cron shortcuts, one per line; the rest of the line is the command.",
            "<b>L and W</b> — last day of the month and nearest weekday, Quartz and some implementations only; Vixie cron rejects them.",
            "<b>#</b> — the nth weekday of the month in Quartz; a hash in a Vixie field is a syntax error.",
            "<b>CRON_TZ</b> — a timezone line Vixie cron reads before a schedule; a value the daemon does not know is a broken schedule, not a bad field."
          ] },
          { p: "The day-of-month and day-of-week fields have their own rule, older than any of these dialects: when both are restricted — neither is <code>*</code> — cron runs the job when either matches, not when both do. A line that asks for the first of the month and a Monday fires on every Monday and on the first as well, which reads as a scheduling bug rather than a syntax one." },
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you why a valid job did not run. A line that installs cleanly can still run in another timezone, with a PATH that lacks the binary, with a working directory the command did not expect, or never at all because the daemon is not running. Those failures have no message at install time." },
          { p: "It also cannot tell you that the schedule means what you think. The OR between day-of-month and day-of-week, the difference between */5 in the minute field and five past every hour, and the way a daylight-saving change moves a 02:30 job are all silent. crontab(5) documents the daylight-saving behaviour most systems follow: a job in the skipped hour is not run that day, and one in the repeated hour is not run twice." },
          { fine: "Install the line, then read the next run times the parser computes rather than the line itself. If the times are wrong while the install succeeded, the fields are valid and the schedule is not what you meant." }
        ]
      }
    ],
    fix: {
      name: "Read the fields against their ranges",
      intro: "Five checks in the order a parser makes them, so the failing field is found before the schedule is trusted.",
      steps: [
        ["Count the fields", "Split the schedule on whitespace; five is POSIX cron, six usually means seconds first, and any other count is the error before a value is read."],
        ["Range-check each field", "Compare every number with its range — 0–59, 0–23, 1–31, 1–12, 0–7 — and treat a 60 or a 24 as the fault even when it looks like a plausible step."],
        ["Check steps and ranges for order", "A step of zero, a range written high-to-low and an empty element in a list are all rejected; rewrite them as a range with a step or as a list."],
        ["Name the dialect and its timezone", "Decide whether the target is Vixie cron, Quartz, node-cron or a platform scheduler, then check the field count, the day numbering and the timezone that scheduler uses."],
        ["Test the line before installing it", "Paste it into a parser that shows the next run times; a schedule that parses and fires at the wrong hour is a dialect or timezone problem, not a syntax one."]
      ]
    },
    tools: [
      ["Cron parser", "Paste a line and read the next run times it actually produces, field by field, in the tab.", "/dev/cron-parser.html"],
      ["Timezone converter", "See what 02:30 in the daemon's timezone is in yours, and where a daylight-saving change moves it.", "/dev/timezone-converter.html"],
      ["Unix timestamp converter", "The other way cron times get misread: seconds against milliseconds in the logs.", "/dev/timestamp-converter.html"],
      ["EADDRINUSE", "When the scheduled job starts a server and the next run collides with it on the same port.", "/errors/eaddrinuse-address-already-in-use.html"]
    ],
    faq: [
      ["What does crontab: bad minute mean?", "It is Vixie cron's message for a line it could not read, named after the field it was reading when it failed — the minute field. The actual fault may be a value outside a field's range, a step of zero, a wrong field count or a stray character in the line, so the check starts with the field count and the ranges rather than with the minute value alone."],
      ["Why is */0 rejected when */5 works?", "Because a step divides the range into groups of that size, and a step of zero cannot produce a next minute. Some parsers reject it outright; the ones that accept it tend to do something surprising. Write the field you mean as a list or as a range with a step, and confirm the next run times before installing."],
      ["Does cron support seconds?", "POSIX cron does not: the smallest field is the minute. Quartz uses six or seven fields with seconds first, and node-cron accepts an optional seconds field in the same position, which is why a six-field line works in one scheduler and is rejected in another. GitHub Actions uses five fields and will not run a schedule more often than every five minutes."],
      ["Why does a valid schedule run on the wrong day?", "Two reasons. When both day-of-month and day-of-week are restricted, cron runs the job when either matches, not when both do; and day-of-week numbering differs by dialect — 0 and 7 are Sunday in Vixie cron, while Quartz numbers Sunday as 1. Reading the next run times the parser computes is the quickest way to see which rule bit."]
    ],
    related: ["eaddrinuse-address-already-in-use", "module-not-found-cant-resolve", "failed-to-fetch"]
  },

  /* ======================= 77 · Failed to fetch ======================= */
  {
    slug: "failed-to-fetch",
    code: "fetch",
    short: "TypeError: Failed to fetch",
    eyebrow: "Error 77 · Browser network",
    title: "TypeError: Failed to fetch: What fetch Will Not Tell You",
    desc: "Failed to fetch is a rejection with no status, no body and no CORS detail: the seven causes behind it and how to tell them apart in the Network tab in one pass.",
    keywords: "typeerror failed to fetch, fetch failed to fetch, networkerror when attempting to find resource, cors failed to fetch, fetch api error handling, failed to fetch meaning",
    h1: "TypeError: Failed to fetch — the browser is not saying why",
    lede: "The message is deliberately empty. fetch resolves for every HTTP status, including 404 and 500; it rejects with a TypeError only when the request never became a usable response, and the browser withholds the detail for security reasons. That is why Failed to fetch can mean the server is down, the CORS headers are missing, the page is https and the API is http, an extension blocked the call, or the user navigated away mid-request. The Network tab names which one; the message never will. This page lists the seven causes, the exact error text the browser shows for each, and the fix that applies.",
    definition: "TypeError: Failed to fetch is the rejection fetch produces when a request fails below the HTTP layer — no response was received that the browser would hand to the page, whether because of the network, CORS, mixed content, TLS, an extension or a cancelled request.",
    quick: {
      head: "It is not an HTTP error — open the Network tab and read the failed row",
      lines: [
        "<b>What you see:</b> <code>TypeError: Failed to fetch</code> in Chrome and Edge, <code>TypeError: NetworkError when attempting to fetch resource.</code> in Firefox, <code>TypeError: Load failed</code> in Safari.",
        "<b>What it means:</b> the request never produced a response the page is allowed to read — the server was unreachable, the CORS check failed, the scheme was blocked, TLS failed, or the request was cancelled.",
        "<b>What it is not:</b> a 404 or a 500. Those resolve with <code>res.ok</code> false, and the body is readable; a bad status never throws this error.",
        "<b>Where the answer is:</b> the Network tab's Status column shows <code>(failed)</code> or a CORS line, and the Console prints the specific <code>net::ERR_...</code> or CORS reason beside the rejection."
      ]
    },
    sections: [
      {
        h2: "Why fetch rejects without a reason",
        blocks: [
          { p: "The Fetch standard separates a network error from an HTTP error. A response with status 500 is a response: fetch resolves with it, and the caller decides what a 500 means. A failure to obtain any response at all is a network error, and the promise rejects with a TypeError." },
          { table: {
            head: ["Situation", "fetch does", "What the page can read"],
            rows: [
              ["200 with JSON", "Resolves", "Status, headers, body."],
              ["404 or 500 with HTML", "Resolves", "Status, headers, body — res.ok is false."],
              ["Server refuses the connection", "Rejects", "Nothing; TypeError."],
              ["CORS preflight or response fails", "Rejects", "Nothing; a CORS message in the console."],
              ["https page calls http API", "Rejects", "Nothing; a mixed-content message in the console."],
              ["Request aborted by navigation", "Rejects", "Nothing; the AbortError case is separate when a signal is used."]
            ]
          } },
          { p: "The withholding is intentional. If a page could read the reason for a cross-origin failure, it could probe an internal network by timing and error text. The browser shows the reason to the developer in the console and hides it from the script, which is why the fix starts in DevTools rather than in a try/catch." }
        ]
      },
      {
        h2: "The seven causes and their console text",
        blocks: [
          { p: "Each cause leaves a different line in the console next to the rejection. Reading that line is the whole diagnosis; guessing at the message is not." },
          { table: {
            head: ["Cause", "Console text", "Fix"],
            rows: [
              ["Offline or DNS failure", "net::ERR_INTERNET_DISCONNECTED, net::ERR_NAME_NOT_RESOLVED", "Check the host and the connection; the request never left."],
              ["Server down or port closed", "net::ERR_CONNECTION_REFUSED", "Start the service or correct the port; curl the same URL."],
              ["CORS header missing", "blocked by CORS policy: No 'Access-Control-Allow-Origin' header", "Return the header on the server for the page's origin; handle the preflight."],
              ["Mixed content", "Mixed Content: The page at https://... requested an insecure resource", "Serve the API over https or proxy it through the page's origin."],
              ["TLS failure", "net::ERR_CERT_AUTHORITY_INVALID, net::ERR_SSL_PROTOCOL_ERROR", "Fix the certificate or the protocol version; do not click through in production."],
              ["Blocked by an extension or filter", "net::ERR_BLOCKED_BY_CLIENT", "Disable the blocker, or rename the endpoint if it looks like an ad host."],
              ["Request cancelled", "net::ERR_ABORTED", "Do not treat a navigation or a replaced request as a failure."]
            ]
          } },
          { p: "The CORS line is the one people miss because it appears in the console twice: once as the fetch rejection and once as a message that names the header. A server that answers the request but omits Access-Control-Allow-Origin produces exactly this error even though its logs show a 200." }
        ]
      },
      {
        h2: "CORS is not a server error",
        blocks: [
          { p: "A cross-origin request is checked by the browser, not by the server. The server may have received the request, processed it and answered 200; the browser then refuses to hand the response to the page because the response did not say the page's origin is allowed. The server's logs show a successful request and the page shows Failed to fetch, which is the contradiction that sends people looking in the wrong place." },
          { ul: [
            "<b>Simple requests</b> need Access-Control-Allow-Origin on the response, matching the page's origin or *.",
            "<b>Requests with a JSON content type or a custom header</b> trigger a preflight OPTIONS, which needs Allow-Methods and Allow-Headers as well.",
            "<b>Credentialed requests</b> cannot use *, and need Allow-Credentials true with the exact origin.",
            "<b>A 4xx on the preflight</b> surfaces as a CORS error, not as the 4xx, because the real response was never sent."
          ] },
          { note: "The same-origin proxy is the fix that always works: serve the API under the page's own origin through a rewrite, and the browser has no cross-origin check to make. It costs a server rule and removes a class of failures." }
        ]
      },
      {
        h2: "Mixed content and TLS",
        blocks: [
          { p: "An https page may not call an http endpoint. The browser blocks the request before it is sent and reports mixed content, and fetch sees a TypeError like every other blocked request. The fix is on the URL, not in the headers: use https, or proxy through the page's own origin." },
          { p: "TLS failures look the same from the script and different in the console: an expired certificate, a hostname mismatch, a self-signed certificate in development, or a protocol the client will not negotiate. In development a certificate can be trusted locally; in production the certificate is the thing to fix, and a page that catches this error and retries will keep failing." },
          { warn: "A privacy-focused browser or an extension can block a request that looks like a tracker, and the page has no way to tell that from the server being down. If one browser fails and another succeeds with the same code, the block is the first hypothesis." }
        ]
      },
      {
        h2: "Reading the failure in one pass",
        blocks: [
          { p: "The Network tab answers the question before any code is read. Filter to Fetch/XHR, reproduce the action, and look at the row: its status, its timing and its console message name the cause. Only when the row is missing entirely is the request never sent, which points at the page's own code." },
          { ol: [
            "Open DevTools, Network, and keep the panel open across a reload.",
            "Reproduce the call and find its row; a status of (failed) means the browser refused or could not complete it.",
            "Read the Console line beside it for net::ERR_ or the CORS message.",
            "For a cross-origin call, check the Response Headers of the preflight and the main request for the Allow-Origin and Allow-Credentials pair.",
            "Repeat the request with curl from a terminal: if curl succeeds and the browser does not, the difference is browser policy, not the server."
          ] },
          { fine: "A timeout you set with AbortController raises a DOMException named AbortError rather than a TypeError; if the message says Failed to fetch, the abort signal is not the cause." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the request reached the server. It cannot tell you the status, because no status was readable; it cannot tell you whether the endpoint exists, whether credentials were accepted, or whether a proxy answered. Every one of those requires the Network tab or the server's logs." },
          { p: "It also cannot tell you that retrying is safe. A request that failed after the server processed it — a POST whose response was lost — may have changed state; the error says nothing about how far the request got." },
          { fine: "When the same call fails only in one environment, compare the page's origin, the API's origin and the proxy rules between them. Failed to fetch is usually a difference in those three, not in the code that calls fetch." }
        ]
      }
    ],
    fix: {
      name: "Read the Network row, then fix the layer it names",
      intro: "Five steps that identify which of the seven causes is behind the rejection before any code changes.",
      steps: [
        ["Open the Network tab and reproduce the call", "Find the request row and read its status; (failed) means it never became a usable response, which is the definition of this error."],
        ["Read the console line beside it", "net::ERR_NAME_NOT_RESOLVED, ERR_CONNECTION_REFUSED, ERR_CERT_AUTHORITY_INVALID, ERR_BLOCKED_BY_CLIENT, ERR_ABORTED and the CORS message each name a different cause and a different fix."],
        ["Check scheme and origin", "An https page calling an http URL is blocked as mixed content regardless of headers; make the URL https or serve the API under the page's own origin."],
        ["Fix the CORS response on the server", "Return Access-Control-Allow-Origin for the page's origin, answer the OPTIONS preflight with Allow-Methods and Allow-Headers, and use an exact origin with Allow-Credentials when cookies are sent."],
        ["Handle the rejection without hiding it", "Catch the TypeError, attach the URL and a timestamp, and show a retry affordance; log the browser's console line so the next report carries the cause rather than the symptom."]
      ]
    },
    tools: [
      ["JSON formatter", "Once the call succeeds, read the body as a tree instead of guessing at its shape.", "/dev/json-formatter.html"],
      ["Unexpected token '<' in JSON", "The next error in line when a request reaches an HTML page — the caller's half of the same boundary.", "/errors/json-unexpected-token-lt.html"],
      ["RPC 429 rate limit", "When the endpoint is reachable and refuses on volume, the message changes from a fetch rejection to a status.", "/errors/rpc-429-rate-limit.html"],
      ["JWT malformed", "A 401 behind a CORS failure is easy to miss; this page covers the token side of an authorised call.", "/errors/jwt-malformed-invalid-signature.html"]
    ],
    faq: [
      ["What does TypeError: Failed to fetch actually mean?", "It means fetch could not produce a response the page is allowed to read. That covers a server that refused the connection, a DNS failure, a CORS check that failed, a mixed-content block, a TLS error, an extension block and a cancelled request. An HTTP error such as 404 or 500 is not this: those responses resolve, with res.ok set to false."],
      ["Why does the server log show a 200 when the browser says Failed to fetch?", "Because the request succeeded and the browser refused the response. A cross-origin response without Access-Control-Allow-Origin for the page's origin is received by the browser and then withheld from the page, so the server logs 200 and the script sees a TypeError. The console carries the CORS message that names the missing header."],
      ["How do I find out which cause it is?", "Open the Network tab, reproduce the call, and read the console line next to the failed request. Chrome prints a net::ERR_ code for transport failures and a \"blocked by CORS policy\" message for header failures; those two families cover almost every case, and they have different fixes."],
      ["Should I retry a Failed to fetch automatically?", "Only when the request is idempotent and the cause is transient — a dropped connection or a server restart. A retry cannot fix a CORS header, a mixed-content block or a bad certificate, and retrying a POST whose response was lost can repeat a state change. Retry with backoff for reads, and surface the error for writes."]
    ],
    related: ["json-unexpected-token-lt", "jwt-malformed-invalid-signature", "hydration-failed-text-content"]
  },

  /* ======================= 78 · Module not found ======================= */
  {
    slug: "module-not-found-cant-resolve",
    code: "module",
    short: "Module not found: Can't resolve",
    eyebrow: "Error 78 · Build and runtime",
    title: "Module Not Found: Can't Resolve — Path, Case or Install",
    desc: "Webpack's Module not found and Node's Cannot find module come from three things: the package is not installed, the path case is wrong, or the resolver never heard of the alias.",
    keywords: "module not found can't resolve, cannot find module, webpack module not found, next.js module not found, err_module_not_found, tsconfig paths not working, cannot find module node",
    h1: "Module not found — installed, spelled, or aliased",
    lede: "The message exists in two dialects and one meaning. Webpack says Module not found: Error: Can't resolve './utils' in '/app/src'; Node says Error: Cannot find module './utils'. Both name a specifier and a directory, and both mean the resolver looked in the places it knows and found nothing there. Three things cause almost every case: the package is not installed where the build can see it, the path's letter case does not match the file on a case-sensitive filesystem, or the alias the code uses exists in the editor's configuration and not in the bundler's. This page separates the three, shows how to read the directory the message prints, and gives the fix for each.",
    definition: "Module not found is the resolver's failure to map a specifier to a file: the package is absent from node_modules, the relative path does not exist under that exact spelling, or a configured alias was never passed to the tool doing the resolving.",
    quick: {
      head: "Read the 'in /path' part — it names the file whose import failed",
      lines: [
        "<b>What you see:</b> <code>Module not found: Error: Can't resolve './utils' in '/app/src'</code> from webpack or Next.js, or <code>Error: Cannot find module 'express'</code> from Node.",
        "<b>Three causes:</b> the package is not installed (or is a devDependency missing in production), the path's case differs from the file's, or an alias is configured in tsconfig but not in the bundler.",
        "<b>The clue in the message:</b> the directory after \"in\" is the importing file's folder, so the specifier is resolved relative to that folder, not to the project root.",
        "<b>The check:</b> <code>require.resolve</code> or <code>node -e \"import('x')\"</code> from the same directory, then <code>ls</code> the exact path with its case."
      ]
    },
    sections: [
      {
        h2: "One failure, several resolvers",
        blocks: [
          { p: "Every JavaScript toolchain contains a resolver, and they agree on the common cases and differ at the edges. Node resolves relative paths, then node_modules upward, then package exports. Webpack adds aliases, extensions and a module directory list. Vite adds its own plugin resolution, and TypeScript adds paths that only its type checker reads." },
          { table: {
            head: ["Tool", "Message", "Resolves"],
            rows: [
              ["Node (CJS)", "Error: Cannot find module 'x'", "Relative paths, then node_modules, then exports."],
              ["Node (ESM)", "ERR_MODULE_NOT_FOUND", "The same, with mandatory file extensions."],
              ["webpack", "Module not found: Error: Can't resolve 'x' in '/dir'", "Aliases, extensions, module directories."],
              ["Next.js", "Module not found: Can't resolve 'x'", "Webpack underneath, plus its own aliases."],
              ["Vite", "Failed to resolve import \"x\" from \"file\"", "Its plugin pipeline, then the package exports."],
              ["TypeScript", "Cannot find module 'x' or its type declarations", "paths and baseUrl, for types only."]
            ]
          } },
          { p: "The TypeScript row is the one that misleads: an editor that resolves an import through tsconfig paths shows no error, while the bundler that never received those paths fails at build time. The code is correct in the editor and unresolvable in the build, and the message belongs to the bundler." }
        ]
      },
      {
        h2: "Installed is not the same as declared",
        blocks: [
          { p: "The package can be present in your node_modules and absent where the build runs. A devDependency used by application code disappears under npm ci --omit=dev or NODE_ENV=production, and a monorepo can hoist a package to a root node_modules that one workspace's build does not search." },
          { ul: [
            "<b>Never installed</b> — the import was added and npm install was not run in that directory.",
            "<b>devDependency in production</b> — the build image installs production dependencies only; a library needed at runtime must be a dependency.",
            "<b>Lockfile drift</b> — package.json lists it, the lockfile does not, and npm ci installs exactly the lockfile.",
            "<b>Workspace hoisting</b> — the package sits at the root, and the tool that resolves from a subdirectory does not walk up far enough."
          ] },
          { p: "The check is one command in the failing directory: <code>node -e \"console.log(require.resolve('x'))\"</code> for CommonJS, or <code>node --input-type=module -e \"import('x')\"</code> for ESM. If that fails, no bundler above it will succeed, and the fix is installation rather than configuration." }
        ]
      },
      {
        h2: "Case, extension and index",
        blocks: [
          { p: "A path that works on a developer's Mac can fail in CI on Linux, because macOS's default filesystem is case-insensitive and Linux's is not. The import says ./Components/Button and the file is ./components/button.tsx; the editor finds it and the build server does not." },
          { table: {
            head: ["Mismatch", "Fails when", "Fix"],
            rows: [
              ["Letter case", "The filesystem is case-sensitive (Linux, CI)", "Rename the import or the file to one spelling."],
              ["Missing extension", "ESM resolution requires it; CJS and bundlers often do not", "Add .js or .mjs in ESM, or configure the bundler's extensions."],
              ["Directory import", "There is no index file at that path", "Import the file, or add the index the resolver expects."],
              ["Outside the root", "The file sits above the project or the workspace root", "Move it inside, or add the directory to the resolver's roots."]
            ]
          } },
          { note: "Git's core.ignorecase can keep a case-only rename from being committed: the file changes name locally and the repository keeps the old spelling, so the build fails on CI while the developer's checkout looks right. A git mv through a temporary name commits the change." }
        ]
      },
      {
        h2: "Aliases exist twice",
        blocks: [
          { p: "Path aliases are the most common cause in projects that use TypeScript. tsconfig's paths and baseUrl teach the type checker and the editor how to resolve @/components; they do not teach webpack, Vite or Node anything. The import is valid to TypeScript and unknown to the build." },
          { ul: [
            "<b>TypeScript</b> — paths and baseUrl in tsconfig.json, read by tsc and the editor.",
            "<b>Webpack</b> — resolve.alias in the config, or the Next.js jsconfig/tsconfig bridge that reads the same paths.",
            "<b>Vite</b> — resolve.alias, or a plugin that reads tsconfig paths.",
            "<b>Node</b> — the imports field in package.json, or a loader; Node ignores tsconfig entirely."
          ] },
          { p: "The fix is to declare the alias where the failing tool reads it, and to keep the two declarations in one place where possible. A test that imports through the alias catches the drift before the build does." }
        ]
      },
      {
        h2: "Package exports and deep imports",
        blocks: [
          { p: "A package can be installed, resolved at its root and still refuse the path inside it. Modern packages declare an exports map that names which subpaths are public; a deep import such as pkg/dist/internal.js works in an older version and throws ERR_PACKAGE_PATH_NOT_EXPORTED in a newer one. Webpack's message for the same mistake is a plain Can't resolve." },
          { p: "The fix is to import through the public entry point the package documents, or to use the subpath the exports map actually names. Pinning the version is the other option, and it defers the same change to the next upgrade." },
          { warn: "A dependency that lists a peer dependency but does not install it produces a module-not-found in the consumer's build. The message names the peer, not the package that needs it, so read the package that failed to import rather than the one missing." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the file exists somewhere else, under another spelling or another extension. It reports the paths it tried only in some tools — webpack lists them when the message is expanded — and it never lists the places it did not try." },
          { p: "It also cannot tell you that the resolved module is the right one. A duplicate package at a different version resolves successfully and gives a different instance at runtime, which shows up as a state or type mismatch rather than a missing module." },
          { fine: "When the same import works in one workspace and not another, compare the resolved path with require.resolve in both. The difference names the fix faster than reading either config." }
        ]
      }
    ],
    fix: {
      name: "Resolve the specifier from the importing file",
      intro: "Five checks in the order the resolver makes them, using the directory the message prints.",
      steps: [
        ["Read the importing file from the message", "The text after \"in\" is the folder whose relative paths apply; run the next checks from that folder rather than from the project root."],
        ["Resolve it with Node directly", "require.resolve for CommonJS or a dynamic import for ESM in that directory: if Node cannot find it, the bundler cannot either, and installation is the fix."],
        ["List the path with its exact case", "ls the directory and compare every character of the file name with the import; on Linux the case must match exactly, and git may still hold the old spelling."],
        ["Declare the alias where the failing tool reads it", "Add the same paths to the bundler's alias configuration as tsconfig's paths, or use the bridge the framework provides, and add the extensions the resolver expects."],
        ["Clear the cache and rebuild", "Remove the bundler's cache directory and the lockfile-installed node_modules when the fix seems not to apply, so the resolver rebuilds its module map from the current files."]
      ]
    },
    tools: [
      ["EADDRINUSE", "The other start-up failure: the code resolved and the process could not take its port.", "/errors/eaddrinuse-address-already-in-use.html"],
      ["Hydration failed", "The error that follows a successful build when the browser and the server render different trees.", "/errors/hydration-failed-text-content.html"],
      ["JSON formatter", "Read package.json and a lockfile entry as a tree when the dependency graph is what disagrees.", "/dev/json-formatter.html"],
      ["Failed to fetch", "When the module resolves and its first call fails on the network instead.", "/errors/failed-to-fetch.html"]
    ],
    faq: [
      ["What is the difference between Module not found and Cannot find module?", "The wording belongs to the tool. webpack and Next.js say Module not found: Error: Can't resolve and print the importing directory; Node says Cannot find module or ERR_MODULE_NOT_FOUND and prints the specifier. The meaning is the same: the resolver could not map the specifier to a file, and the fix is installation, spelling or alias configuration."],
      ["Why does the import work in my editor but fail in the build?", "Because the editor and the build use different resolvers. TypeScript's paths and baseUrl teach the type checker where @/components is; webpack, Vite and Node do not read tsconfig. The build fails until the same alias is declared in the bundler's own configuration."],
      ["Why does it fail only on CI?", "The usual cause is letter case: macOS's default filesystem is case-insensitive, so ./Components/Button resolves where the file is components/button, and Linux is case-sensitive. A case-only rename that git's core.ignorecase did not commit produces the same symptom. The other cause is a devDependency that the production install omit."],
      ["How do I see the paths the resolver tried?", "Webpack prints them when the error is expanded in the terminal, and running the same import with node -e in the importing directory gives a Node error with its own list. For a precise answer, call require.resolve from that directory and print the result: it either names the file or names the package it could not find."]
    ],
    related: ["eaddrinuse-address-already-in-use", "hydration-failed-text-content", "failed-to-fetch"]
  },

  /* ======================= 79 · Hydration failed ======================= */
  {
    slug: "hydration-failed-text-content",
    code: "hydrate",
    short: "Hydration failed: UI does not match",
    eyebrow: "Error 79 · Build and runtime",
    title: "Hydration Failed: Server HTML Did Not Match the Client",
    desc: "Hydration failed because the initial UI does not match means the server and the browser rendered different HTML: the six causes, from Date.now to invalid nesting.",
    keywords: "hydration failed, text content does not match server-rendered html, react hydration error, next.js hydration failed, hydration mismatch, suppresshydrationwarning, react 18 hydration",
    h1: "Hydration failed — two renders of the same component disagreed",
    lede: "The message reads Hydration failed because the initial UI does not match what was rendered on the server, and it is a precise complaint. The server rendered a component to HTML, the browser received that HTML, and then React rendered the same component again to attach behaviour; the second render produced different markup, so React discarded the server's work and re-rendered the tree. The cause is always the same kind of thing: something in the component read a value that differs between the two moments or the two environments. This page lists the six values that differ most often, shows how to find the node that disagreed, and gives the fix that keeps the first paint server-rendered.",
    definition: "A hydration failure is React's detection that the markup it produced in the browser did not match the server-rendered HTML for the same component, which forces the client to discard that HTML and render again.",
    quick: {
      head: "Find the value that differs between the server render and the browser render",
      lines: [
        "<b>What you see:</b> React 18: <code>Hydration failed because the initial UI does not match what was rendered on the server.</code> React 19: <code>Hydration failed because the server rendered HTML didn't match the client.</code> Also <code>Text content does not match server-rendered HTML.</code>",
        "<b>What it means:</b> the component ran twice — once on the server, once in the browser — and the two outputs differed, so React threw the server HTML away and re-rendered.",
        "<b>The six causes:</b> time or randomness, browser-only APIs, locale and timezone formatting, invalid HTML nesting, other scripts mutating the DOM, and layout-dependent branches.",
        "<b>The fix pattern:</b> move the differing value into an effect or state, format dates with an explicit locale and time zone, fix the nesting, and suppress the warning only where a mismatch is intended."
      ]
    },
    sections: [
      {
        h2: "What hydration is, and what fails",
        blocks: [
          { p: "Server rendering produces HTML that the browser can paint before any JavaScript runs. Hydration is the step where React takes that existing HTML, walks it, and attaches event handlers and state without rebuilding the nodes. It relies on the browser's tree and React's expected tree being identical, down to text and attributes." },
          { p: "When they differ, React cannot safely attach to a tree it did not produce. In React 18 and later it discards the server HTML for the affected root — or the nearest Suspense boundary — and renders again on the client. The page still works; the first paint and the server's work are wasted, and the warning is React telling you which component disagreed." },
          { note: "React 17 and earlier warned and patched the mismatched text in place. React 18 changed the recovery to a client re-render, which is why an error that used to be cosmetic now shows up as a layout flash or a lost input value." }
        ]
      },
      {
        h2: "Six values that differ between server and browser",
        blocks: [
          { p: "The component ran in two environments. Anything that reads the environment directly can produce two answers, and the code looks innocent in both." },
          { table: {
            head: ["Source", "Server render", "Browser render"],
            rows: [
              ["<code>Date.now()</code>, <code>new Date()</code>", "The server's clock at request time", "The browser's clock a moment later"],
              ["<code>Math.random()</code>, generated ids", "One value per request", "A different value per client"],
              ["<code>window</code>, <code>localStorage</code>, <code>navigator</code>", "Undefined or a guard", "The real value"],
              ["<code>toLocaleString()</code> without arguments", "The server's locale and time zone", "The user's"],
              ["Invalid nesting: div in p, a in a, table rows without tbody", "The browser repairs the server's HTML", "React expects its own tree"],
              ["A width or theme branch", "No viewport or no stored choice", "The user's viewport and choice"]
            ]
          } },
          { p: "The first two are the classic clock and random cases; the third is the reason <code>typeof window !== 'undefined'</code> branches render different trees. The fourth produces a mismatch only for users whose locale or time zone differs from the server's, which is why it passes in testing and appears in production." }
        ]
      },
      {
        h2: "The nesting cases React cannot fix",
        blocks: [
          { p: "Some mismatches are not React's fault at all. HTML has a content model, and the browser rewrites markup that breaks it before React ever sees the tree: a div inside a p closes the paragraph, a nested a is split, a table row outside a tbody is wrapped. The server sends one string and the browser holds a different tree." },
          { ul: [
            "<b>Block inside p</b> — a div, a section or a table inside a paragraph; the browser closes the p first.",
            "<b>Nested anchor</b> — an a inside an a, often from a link wrapping a card that already contains a link.",
            "<b>Table structure</b> — a tr or td directly inside table without thead or tbody, which the parser inserts.",
            "<b>Form inside form</b> — the parser drops the inner element, and React's tree keeps it."
          ] },
          { p: "These are worth fixing rather than suppressing: the markup is invalid, the browser has already decided what it means, and the same structure breaks screen readers and copy-paste. The fix is the element that the content model allows." }
        ]
      },
      {
        h2: "Finding the node that disagreed",
        blocks: [
          { p: "React names the component and, in development, the text or attribute that differed. The error links to a diff in some versions, and the browser's Elements panel highlights the replaced subtree while the page's source shows what the server sent." },
          { ol: [
            "Read the component name in the warning and the text it quotes; the first mismatch is usually the only real one.",
            "Compare View Source, which is the server's HTML, with the Elements panel, which is the DOM after hydration.",
            "Search the component for the value quoted in the message: a date, a number, an id or a class name.",
            "Bisect by rendering the component with that value fixed; if the warning disappears, the source is confirmed.",
            "Test with browser extensions disabled and with an empty localStorage, because both change the second render."
          ] },
          { fine: "A mismatch that appears only for some users is almost always locale, time zone or a stored preference. Render the page with a different time zone in the browser's device settings to reproduce it." }
        ]
      },
      {
        h2: "The fixes, in order of preference",
        blocks: [
          { p: "The goal is not to silence the warning; it is to make the first render identical on both sides. These five changes cover the causes above, from the cleanest to the narrowest." },
          { ol: [
            "Compute time and random values in an effect, and render a stable placeholder until the effect runs — the server and the first client render agree.",
            "Format dates and numbers with an explicit locale and timeZone, or format them on the client only, so the server's settings cannot leak into the markup.",
            "Replace window and storage reads with state initialised after mount; keep the server render free of environment reads.",
            "Fix invalid nesting so the browser's parse and React's tree are the same tree.",
            "Use suppressHydrationWarning only on the single element whose text is meant to differ — a timestamp in a footer — and never on a container."
          ] },
          { warn: "Suppressing the warning on a container hides real mismatches under it. React documents the prop for the one case where the difference is expected, and a page that uses it broadly has stopped checking the thing the warning exists for." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which of the two renders is correct, or whether the difference matters to the reader. A clock that ticks one second apart is harmless; a user's saved theme rendering after the first paint is a visible flash. Both produce the same message." },
          { p: "It also cannot tell you whether the page works. React recovers by re-rendering, so the final DOM is usually right and the failure is in the first paint, the server's work and any input the user touched before hydration finished." },
          { fine: "If the warning appears only in production, check for a script that runs before hydration — an analytics tag, a translation widget or an extension — because a third party that edits the DOM produces a mismatch React cannot prevent." }
        ]
      }
    ],
    fix: {
      name: "Make the first render identical on both sides",
      intro: "Five steps from the named component to a server render that survives hydration.",
      steps: [
        ["Read the component and the quoted value", "The warning names both; the quoted text or attribute is the value that differed and the fastest search term in the component."],
        ["Compare View Source with the Elements panel", "The source is the server's HTML and the panel is the DOM after hydration; the first place they diverge is the node to fix."],
        ["Move environment reads into an effect", "Render a stable placeholder on the server, then set time, random values, storage and viewport data in useEffect or useState so the first client render matches."],
        ["Pin locale and time zone in formatting", "Pass explicit locale and timeZone options to Intl and toLocaleString, or format on the client only, so the server's settings never reach the markup."],
        ["Fix the markup, then suppress only what must differ", "Correct invalid nesting such as a div inside a p or an anchor inside an anchor, and use suppressHydrationWarning on a single element whose text is meant to differ."]
      ]
    },
    tools: [
      ["Diff checker", "Paste the server's HTML and the hydrated DOM and read the first differing line instead of scanning both by eye.", "/dev/diff-checker.html"],
      ["Module not found", "When the build never got as far as hydration, the earlier error is this one.", "/errors/module-not-found-cant-resolve.html"],
      ["Unexpected token '<' in JSON", "The data-driven cousin: the client parsed a page where it expected JSON, so the component rendered from the wrong input.", "/errors/json-unexpected-token-lt.html"],
      ["Timestamp converter", "When the mismatch is a date, read what the server's value is in the user's time zone.", "/dev/timestamp-converter.html"]
    ],
    faq: [
      ["What does Hydration failed because the initial UI does not match mean?", "It means React rendered a component on the server, sent the HTML, and then rendered the same component in the browser and got different markup. React cannot attach to a tree that differs from the one it expects, so it discards the server HTML and renders again on the client. The cause is always a value or structure that differs between the two renders."],
      ["Why does it only happen for some users?", "Because the differing value depends on the user's environment. A date formatted without an explicit locale or time zone renders in the server's settings and the user's, which agree only for users near the server. The same is true for a stored theme, a viewport branch and a browser extension that edits the page."],
      ["Is suppressHydrationWarning a fix?", "It is a narrow tool for a mismatch that is intended, such as a relative timestamp that must reflect the reader's clock. On a container it hides every mismatch beneath it, including the ones that indicate a real bug. Fix the source of the difference first, and suppress only the single element that must differ."],
      ["Does the page still work after the error?", "Usually yes, because React recovers by re-rendering the affected tree on the client. What is lost is the server-rendered first paint, the work the server did, and any user input made before hydration completed. In React 18 and later the recovery is a client render of the root or the nearest Suspense boundary, which can be visible as a flash."]
    ],
    related: ["module-not-found-cant-resolve", "json-unexpected-token-lt", "failed-to-fetch"]
  },

  /* ======================= 80 · EADDRINUSE ======================= */
  {
    slug: "eaddrinuse-address-already-in-use",
    code: "EADDRINUSE",
    short: "EADDRINUSE: address already in use",
    eyebrow: "Error 80 · Build and runtime",
    title: "EADDRINUSE: Address Already in Use on Port 3000",
    desc: "listen EADDRINUSE means another process holds the port: how to find it with lsof, ss or netstat, free it or move to another PORT, and why two dev servers start.",
    keywords: "eaddrinuse address already in use, port 3000 already in use, node eaddrinuse, listen eaddrinuse, port already in use fix, kill process on port, address already in use node",
    h1: "EADDRINUSE — something else already holds that port",
    lede: "The full Node line is Error: listen EADDRINUSE: address already in use :::3000, and every part of it is useful. EADDRINUSE is the operating system's answer to bind(): the address is taken. The :::3000 says which address and port were requested, and the three colons distinguish the IPv6 wildcard from the IPv4 form 0.0.0.0:3000 — a distinction that explains a surprising number of these errors, because a process bound to one family does not always block the other. This page shows how to find the process that holds the port on macOS, Linux and Windows, how to free it or move to another one, and why a dev server restarts into its own old socket.",
    definition: "EADDRINUSE is the operating system error returned when a process asks to bind a network address and port that another socket already holds, which Node reports as listen EADDRINUSE: address already in use.",
    quick: {
      head: "One port, one listener — find the process, then kill it or move",
      lines: [
        "<b>What you see:</b> <code>Error: listen EADDRINUSE: address already in use :::3000</code> in Node, <code>Port 3000 is already in use</code> from CRA or Next, <code>bind() to 0.0.0.0:80 failed (98: Address already in use)</code> from nginx.",
        "<b>What it means:</b> bind() failed because another socket holds that address and port; nothing about your code is wrong yet.",
        "<b>Find it:</b> <code>lsof -i :3000</code> on macOS and Linux, <code>ss -ltnp</code> on Linux, <code>netstat -ano | findstr :3000</code> on Windows, then kill the PID.",
        "<b>Or move:</b> <code>PORT=3001 npm start</code>, or <code>next dev -p 3001</code>; a dev server that dies on this error at restart is usually still holding its own previous socket."
      ]
    },
    sections: [
      {
        h2: "Reading the address in the message",
        blocks: [
          { p: "The text after the colon is the address the process tried to bind. It tells you both which family and which interface, and both matter when the error seems impossible." },
          { table: {
            head: ["In the message", "Means", "Note"],
            rows: [
              [":::3000", "IPv6 wildcard, all interfaces", "Node's default for a hostless listen; on Linux it usually covers IPv4 too."],
              ["0.0.0.0:3000", "IPv4 wildcard", "Bind to all IPv4 interfaces."],
              ["127.0.0.1:3000", "IPv4 loopback only", "A process on the wildcard can block it; a process on another interface may not."],
              ["[::1]:3000", "IPv6 loopback", "Distinct from 127.0.0.1 on some systems."],
              ["unix:/tmp/app.sock", "A Unix socket path", "The file exists and another process holds it."]
            ]
          } },
          { p: "The dual-stack detail explains a class of confusing reports: a server bound to 127.0.0.1:3000 and another bound to [::1]:3000 can coexist, while a wildcard bind fails because it covers both. When one tool starts and another does not, compare the exact address each prints, not just the port." }
        ]
      },
      {
        h2: "Who is holding the port",
        blocks: [
          { p: "The holder is almost always a process the developer started. These five account for nearly every case, and the first two are the ones that surprise people because the terminal looks idle." },
          { ol: [
            "<b>A previous run that did not exit.</b> The terminal was closed, the process kept running, and the port is still held — common with <code>&</code>, nohup and detached shells.",
            "<b>Two starts from one command.</b> nodemon plus a node script that also spawns it, or a package script that runs the server twice, produces two binds in the same second.",
            "<b>A container publishing the port.</b> docker run -p 3000:3000 holds the host port even after the app inside has stopped.",
            "<b>A process manager.</b> pm2 keeps an old instance alive while a new one starts; <code>pm2 list</code> shows both.",
            "<b>Another application.</b> A database, a metrics agent or another project's dev server that defaults to the same port."
          ] },
          { note: "A dev server that restarts on every file save can hit this without any second process: the old listener is not closed before the new process binds. The fix is in the shutdown path, not in the port." }
        ]
      },
      {
        h2: "Find the process and free the port",
        blocks: [
          { p: "The command differs by platform, and each returns a PID that you can inspect before killing. Looking at the process name first avoids killing something you need." },
          { table: {
            head: ["Platform", "Command", "What to look for"],
            rows: [
              ["macOS, Linux", "<code>lsof -nP -iTCP:3000 -sTCP:LISTEN</code>", "The PID and the command name in the last columns."],
              ["Linux", "<code>ss -ltnp 'sport = :3000'</code>", "The pid= field and the process name."],
              ["Windows", "<code>netstat -ano | findstr :3000</code>", "The PID in the last column."],
              ["Windows", "<code>tasklist /FI \"PID eq 1234\"</code>", "The image name for that PID."],
              ["Any", "<code>kill -TERM &lt;pid&gt;</code>, <code>taskkill /PID 1234 /F</code>", "Terminate, then re-check the port."]
            ]
          } },
          { p: "A listener in TIME_WAIT is different: the connection is closed and the socket is waiting out the protocol's timeout. Node sets SO_REUSEADDR by default, so a restart normally rebinds; a bind that fails during TIME_WAIT usually means the old process is still alive rather than the socket lingering." }
        ]
      },
      {
        h2: "Move to another port instead",
        blocks: [
          { p: "Freeing the port is not always the right answer, especially when the holder is a service you need. Moving the new process is a one-line change and the better habit in a project where several things run at once." },
          { ul: [
            "<b>Node</b> — read <code>process.env.PORT</code> and pass it to listen, with a default; do not hard-code the number in two files.",
            "<b>Next.js</b> — <code>next dev -p 3001</code> or the PORT environment variable.",
            "<b>Create React App</b> — it offers another port; answer yes, or set PORT before starting.",
            "<b>Docker</b> — change the host side of the mapping, <code>-p 3001:3000</code>, and leave the container's port alone.",
            "<b>nginx</b> — the address in the error is a listen directive; find the other server block holding it."
          ] },
          { warn: "Moving the port fixes the start and can hide the cause. If the holder is your own old process, it is still running, still serving the old build, and the browser may be talking to it on the original port." }
        ]
      },
      {
        h2: "Why restarts collide, and the shutdown fix",
        blocks: [
          { p: "A watcher kills the child and starts a new one; if the child does not close its server before exiting, the port stays bound for as long as the process lives. The same happens when an error handler catches an exception and keeps the process alive with the listener still open." },
          { ol: [
            "Handle SIGINT and SIGTERM and call <code>server.close()</code> before <code>process.exit()</code>.",
            "Keep a reference to the server object the listen call returned; a server you cannot close is a port you cannot release.",
            "In watch mode, make the restart wait for the close callback rather than a fixed timeout.",
            "On an uncaught exception, close the server and exit — a process that recovers from a fatal error without restarting is a common holder."
          ] },
          { fine: "The check after a fix: stop the server, run lsof on the port, and confirm nothing is listening before starting it again. A port that frees immediately is a shutdown path that works." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which process holds the port, whether that process is healthy, or whether it is yours. It also cannot tell you whether the holder is serving the same application: an old build on port 3000 looks identical from the browser and is a different program." },
          { p: "It cannot tell you that the port is the problem. The same message appears when the address is a Unix socket path that already exists as a file, when a container publishes a port the host already uses, and when a privileged port is attempted without permission — that last one is EACCES rather than EADDRINUSE, and worth telling apart." },
          { fine: "When the port is free according to lsof and the bind still fails, check the interface: another process may hold the other address family on the same port, which the wildcard bind cannot share." }
        ]
      }
    ],
    fix: {
      name: "Find the listener, then decide who moves",
      intro: "Five steps from the port in the message to a process you either killed or moved away from.",
      steps: [
        ["Copy the exact address from the message", ":::3000, 0.0.0.0:3000 and 127.0.0.1:3000 are three different binds; note the port and the family before searching."],
        ["List the listener on that port", "lsof -nP -iTCP:3000 -sTCP:LISTEN on macOS and Linux, ss -ltnp on Linux, netstat -ano | findstr :3000 on Windows; each gives a PID and a command name."],
        ["Inspect the PID before killing it", "Read the command name: a node process is yours, a database or a system service is not, and the difference decides whether to kill or to move."],
        ["Kill the holder or move the new process", "Send SIGTERM first and check the port again; if the holder must stay, start the new process on another port through PORT or the framework's own flag."],
        ["Fix the shutdown path so it stops recurring", "Keep the server reference, close it on SIGINT and SIGTERM, and wait for the close callback before exiting so a restart cannot collide with its own old socket."]
      ]
    },
    tools: [
      ["Module not found", "The other start-up failure in the same terminal: the port was free and the import did not resolve.", "/errors/module-not-found-cant-resolve.html"],
      ["Hydration failed", "Once the server starts, the next class of error is the first render disagreeing with the browser.", "/errors/hydration-failed-text-content.html"],
      ["Cron invalid field", "When the process is started by a scheduler, the schedule that fired it has its own syntax to check.", "/errors/cron-invalid-field.html"],
      ["Failed to fetch", "The client-side view of a server that is not listening: the page's request has nowhere to go.", "/errors/failed-to-fetch.html"]
    ],
    faq: [
      ["What does listen EADDRINUSE mean in Node?", "It means the call to bind the address and port failed because another socket already holds them. Node reports it as Error: listen EADDRINUSE: address already in use followed by the address it tried. The fix is to find the process holding the port — lsof, ss or netstat — and either stop it or start this process on another port."],
      ["How do I kill the process on port 3000?", "Find its PID with lsof -nP -iTCP:3000 -sTCP:LISTEN on macOS or Linux, or netstat -ano | findstr :3000 on Windows. Read the command name to confirm it is the process you mean, then send SIGTERM with kill or taskkill /PID n /F on Windows, and check the port again before starting your server."],
      ["Why does the error appear only when I restart the dev server?", "Because the old process has not closed its listener. A watcher that kills the child and starts a new one immediately can bind before the previous socket is released, especially if the child does not close the server on SIGINT. Keep the server object, call close on the signal, and wait for the callback before exiting."],
      ["Can two programs use the same port?", "Not on the same address and protocol at the same time. They can bind different interfaces, such as one on 127.0.0.1 and another on a specific external address, and IPv4 and IPv6 can sometimes coexist — which is why :::3000 and 0.0.0.0:3000 behave differently. A wildcard bind covers every interface, so it conflicts with both."]
    ],
    related: ["module-not-found-cant-resolve", "failed-to-fetch", "cron-invalid-field"]
  }
];

module.exports = { ERRORS8 };
