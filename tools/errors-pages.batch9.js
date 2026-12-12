/* =====================================================================
   Batch 9 of the /errors/ cluster: five JavaScript and browser messages
   from the data and network layers, errors 81-85. They are not Solana
   runtime errors: each page names the layer it comes from and what that
   layer can and cannot tell you.

     Browser data:    json-unexpected-end-of-input,
                      cannot-read-properties-of-undefined,
                      rangeerror-invalid-time-value
     Browser network: err-connection-refused,
                      cors-missing-allow-origin

   What was read for these pages on 12 December 2026, rather than
   remembered:

     JSON.parse      the empty-string and truncated-input messages were run
                     on Node 22.14.0 (V8) and written down exactly; the
                     rule that a JSON text must contain a value is
                     RFC 8259, section 2.
     TypeError       the four shapes (undefined property, computed key,
                   calling, reading length) were each thrown on the same
                   engine, and the message of each is quoted.
     Date            ECMA-262, Date.prototype.toISOString: a RangeError when
                     [[DateValue]] is NaN; the date-only and date-time parse
                     results were run on Node 22.14.0 in Asia/Seoul.
     net errors      Chromium's net/base/net_error_list.h: CONNECTION_REFUSED
                     is -102, "A connection attempt was refused", beside
                     CONNECTION_CLOSED -100, CONNECTION_RESET -101,
                     NAME_NOT_RESOLVED -105 and CONNECTION_TIMED_OUT -118.
     CORS            the Fetch Standard: the CORS check ("If origin is null,
                     then return failure"), the CORS-safelisted methods
                     GET, HEAD, POST, the three safelisted Content-Type
                     values, the 5-second default max-age, and the rule
                     that a wildcard is not allowed with credentials.

   Same shape as the first eighty (see tools/errors-pages.data.js for the
   field list) and the same rules: free public data only, no wallet, no
   promise of profit, no holder count, and every page says what its
   explanation cannot prove.
   ===================================================================== */
"use strict";

const ERRORS9 = [
  /* ======================= 81 · Unexpected end of JSON input ======================= */
  {
    slug: "json-unexpected-end-of-input",
    code: "JSON.parse",
    short: "Unexpected end of JSON input",
    eyebrow: "Error 81 · Browser data",
    title: "Unexpected End of JSON Input: The Body Was Empty or Cut",
    desc: "SyntaxError: Unexpected end of JSON input means the parser reached the end before a value was complete: the empty body, the 204, the truncated file, and the fix.",
    keywords: "unexpected end of json input, syntaxerror unexpected end of json input, json parse empty string, response.json unexpected end of json input, 204 no content json parse, json parse empty body fix",
    h1: "Unexpected end of JSON input — the string stopped early",
    lede: "The line in Chrome and Node reads SyntaxError: Unexpected end of JSON input, and it is one of the shortest useful messages in JavaScript: the parser walked the input and the input ended before a value was finished. What makes it worth a page is how often the input held nothing at all. A 204 reply, a HEAD request, an empty file, an aborted read and a stream chunk that ended between two records all arrive at JSON.parse as an empty or half-length string, and every one of them produces this same line. This page shows what current V8 prints for each kind of truncation, the four places an empty body comes from, and the guard that replaces the error with a sentence.",
    definition: "Unexpected end of JSON input is the SyntaxError JSON.parse throws when the input runs out before it forms a complete JSON value, and in current V8 it is most often thrown for an empty or whitespace-only string.",
    quick: {
      head: "The parser found no complete value — check the length of the string before you parse it",
      lines: [
        "<b>What you see:</b> <code>SyntaxError: Unexpected end of JSON input</code> from <code>JSON.parse</code>, from <code>response.json()</code>, or from a framework that parsed a body for you.",
        "<b>What it means:</b> the string ended inside a value or before one — an empty body, a whitespace-only body, or a literal cut in half such as <code>tru</code>.",
        "<b>Where an empty body comes from:</b> a 204 No Content, a 200 with no payload, a file of 0 bytes, a stream chunk that ended between two records, or a body read a second time.",
        "<b>The fix:</b> read the body as text, check the status and the length, treat 204 as \"nothing to parse\", and parse only a string that has something in it.",
      ],
    },
    sections: [
      {
        h2: "What the current engine prints for each kind of truncation",
        blocks: [
          { p: "V8 changed this message in 2023. Before that, almost every truncated input ended with Unexpected end of JSON input; now the parser reports the position and what it expected, and the old message is left for the cases where the input simply stops. The table below is what Node 22.14.0 printed for each string, one run per row, and Chrome ships the same parser." },
          {
            table: {
              head: ["Input", "Message"],
              rows: [
                ["<code>\"\"</code>", "<code>Unexpected end of JSON input</code>"],
                ["<code>\"   \"</code> (spaces only)", "<code>Unexpected end of JSON input</code>"],
                ["<code>tru</code>", "<code>Unexpected end of JSON input</code>"],
                ["<code>{\"a\":</code>", "<code>Unexpected end of JSON input</code>"],
                ["<code>{\"a\":1</code>", "<code>Expected ',' or '}' after property value in JSON at position 6</code>"],
                ["<code>[1,2</code>", "<code>Expected ',' or ']' after array element in JSON at position 4</code>"],
                ["<code>\"abc</code>", "<code>Unterminated string in JSON at position 4</code>"],
                ["<code>{</code>", "<code>Expected property name or '}' in JSON at position 1</code>"],
              ],
            },
          },
          { p: "The practical consequence is that this message now means \"there was nothing to parse\" far more often than \"the JSON was cut off\". A body that arrives empty, a file that is 0 bytes and a variable that was never assigned all land here; a response cut off in the middle of an object usually lands on one of the position messages instead, which name the byte where the parser gave up." },
          { note: "Old reports and old answers still describe the pre-2023 behaviour, where any truncation produced this line. If a stack trace from an older browser or a log from 2022 says Unexpected end of JSON input, the cause may be a cut body rather than an empty one; the position messages are what to expect from a current engine." },
        ],
      },
      {
        h2: "The empty body: five ways a response arrives with nothing in it",
        blocks: [
          { p: "A response can be successful at the network level and still carry no bytes. The five cases below account for most of the reports, and all of them pass a check on the status that looks correct." },
          {
            ol: [
              "<b>204 No Content.</b> The request worked and the server has nothing to say — a DELETE, a PUT that returns no representation, an endpoint that answers 204 by design. <code>response.ok</code> is true, <code>response.status</code> is 204, and <code>response.json()</code> throws this error.",
              "<b>A 200 with an empty payload.</b> Normally a bug: a handler that wrote no body, a proxy that stripped it, a server that answered before its data layer returned. The status says success and the length is zero.",
              "<b>A HEAD request.</b> HEAD asks for the headers only, so the body is empty by definition; parsing it as JSON asks the parser to read a body the protocol did not send.",
              "<b>A read that never completed.</b> The connection closed after the headers and before the body, or a stream was cancelled. What arrived is a prefix, and the parser sees the end of the string.",
              "<b>A body read twice.</b> A response body can be consumed once; a second <code>json()</code> or <code>text()</code> call has nothing left to read, so it fails rather than returning the same value again.",
            ],
          },
          { p: "None of the five raises a network error, which is why the console shows a parse failure and the Network tab shows a request that looks fine. The status line and the length are the two places that distinguish them." },
        ],
      },
      {
        h2: "Why an empty string is not valid JSON",
        blocks: [
          { p: "RFC 8259 defines a JSON text as a serialized value, and a value is an object, an array, a number, a string, <code>true</code>, <code>false</code> or <code>null</code>. There is no production for \"nothing\", so the empty string is not a JSON document and no compliant parser accepts it. A parser that returned <code>undefined</code> for an empty body would hide the very case the caller needs to see." },
          { p: "That rule explains why the guard belongs on the caller's side. The parser is right to refuse; the question is whether the caller wanted a value at all. An endpoint that may legitimately have nothing to return should say so in the status — 204 — and the client should check for that status before it decides to parse." },
          { table: {
            head: ["Body", "Valid JSON?", "Sensible client behaviour"],
            rows: [
              ["<code>{\"ok\":true}</code>", "Yes", "Parse it."],
              ["<code>null</code>", "Yes — a JSON value", "Parse it; <code>null</code> is a value, not an absence."],
              ["<code>\"\"</code> (two quote characters)", "Yes — the empty string", "Parse it; it is the empty string, not an empty body."],
              ["<code></code> (no bytes)", "No", "Treat as no content; do not call the parser."],
              ["Four spaces", "No", "Trim, then treat as no content."],
            ],
          } },
          { fine: "The distinction in the third row is the one people miss when they add a guard: <code>if (!text) return null</code> also swallows the string <code>\"\"</code>, which is a legal JSON value. Compare against the trimmed length rather than truthiness when the empty string is a possible answer." },
        ],
      },
      {
        h2: "Files, stdin and streams",
        blocks: [
          { p: "The same message arrives from outside the browser. Reading a 0-byte file, reading a file that a previous step was supposed to write, or reading standard input when nothing was piped all produce the empty string; parsing it throws the same line, and the stack trace points at the read rather than at the data." },
          { p: "Streams produce a second shape: a chunk boundary. Newline-delimited JSON, server-sent events and any socket that carries several documents in one connection give the parser fragments, and a fragment that ends between two records is not JSON. The fix is a buffer that only parses complete records — split on the delimiter, keep the last partial line, and parse each complete line on its own." },
          { ul: [
            "<b>File:</b> read it, log <code>Buffer.byteLength</code>, and check for 0 before parsing. A 0-byte file is a different bug from a malformed one.",
            "<b>Stdin:</b> collect the chunks, and if the total is 0 say so instead of parsing. A missing pipe is silent otherwise.",
            "<b>NDJSON:</b> split on <code>\\n</code>, drop an empty trailing element, and keep the last element for the next chunk.",
            "<b>Server-sent events:</b> the format has its own framing — a blank line ends an event — and one <code>data:</code> line is not a document.",
          ] },
          { warn: "Do not \"fix\" this by wrapping the parse in a try/catch that returns an empty object. An empty object is a valid answer to a caller, so the bug moves downstream and shows up later as missing fields rather than as a failed read." },
        ],
      },
      {
        h2: "The guard that names the cause",
        blocks: [
          { p: "One helper, used everywhere a body is parsed, turns the error into something that explains itself: read the body as text, report the status, the URL and the length when the string is empty, and only then call <code>JSON.parse</code> on a string that has content." },
          { p: "The helper costs a dozen lines and removes a whole class of console messages. It also fixes the second half of the problem: the message a caller sees when the server misbehaves should name the endpoint and the status, not the parser's position." },
          { note: "In TypeScript the same helper lets the return type be honest — <code>Promise&lt;T | null&gt;</code> for a 204, <code>Promise&lt;T&gt;</code> for a parsed body — so the caller is forced to decide what \"no content\" means for its own logic." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you why the string was empty or short. The parser receives a string, not a response: the status, the headers, the redirect chain and the URL are all outside its view, and every one of them is a candidate cause. It cannot tell you whether the server meant to send nothing or failed to send something." },
          { p: "It cannot tell you whether the input was cut off or never written beyond that point, either — both are just an end of string. And it cannot tell you which field of a larger object was missing, because in this case there was no object to have fields." },
          { fine: "The status and the length answer most of these questions in one look. Log them before the parse, and this page becomes unnecessary for your own code." },
        ],
      },
    ],
    fix: {
      name: "Read the body as text before you parse it",
      intro: "Five steps that separate \"no content\" from \"broken content\" and name both in the error you throw.",
      steps: [
        ["Read the body once as text", "Call res.text() instead of res.json(), keep the string, and parse that string with JSON.parse — a second read of the same body has nothing left in it."],
        ["Print the status, the URL and the length", "Log res.status, res.url and body.length before the parse; a 204 and a 200 with length 0 are different bugs and this is the line that tells them apart."],
        ["Treat 204 and 205 as no content", "Return null for a 204 or 205 without calling the parser, and let the caller decide what an absent body means for it."],
        ["Guard the empty and whitespace-only string", "Test body.trim().length === 0 and throw an error that names the endpoint rather than letting the parser throw one that names nothing."],
        ["Buffer streams until a record is complete", "For NDJSON or event streams, split on the delimiter and keep the trailing partial element for the next chunk so a boundary never reaches the parser."],
      ],
    },
    tools: [
      ["JSON formatter", "Paste the body and see the exact character where a document stops; an empty box and a truncated object look different in the tree.", "/dev/json-formatter.html"],
      ["CSV to JSON converter", "When the source is a spreadsheet export, convert it in the tab and compare the shape with what the API claims to send.", "/dev/csv-json-converter.html"],
      ["Diff checker", "Compare an empty response with a working one, or a truncated payload with the full one, line by line.", "/dev/diff-checker.html"],
      ["Base64 encoder", "Bodies that travel encoded arrive as text that is not JSON until it is decoded; decode first, then parse.", "/dev/base64-url.html"],
    ],
    faq: [
      ["Why does JSON.parse('') throw Unexpected end of JSON input?", "Because the empty string is not a JSON text. RFC 8259 defines a JSON text as a serialized value, and there is no value in zero characters, so the parser reaches the end of its input without having built one. The same applies to a string of spaces: whitespace may surround a value, but it cannot replace one."],
      ["Why does a 204 response produce this error?", "A 204 No Content has a valid status and no body. response.ok is true, so code that checks only for success calls response.json(), and the parser receives the empty string. The call itself was correct; the client asked a parser to read a document the server did not send. Check status 204 before parsing."],
      ["Why does the message not say which character was wrong?", "Because nothing was wrong at a character — the input simply ended. There is no offending byte to report, which is why old and new engines both use a message about the end of input for this case, while a wrong character in the middle of a document gets a message with a position."],
      ["Is an empty array or empty object the right fallback?", "Only if the caller genuinely treats \"no data\" as \"an empty collection\". Returning {} from a catch block hides a transport bug inside a value that looks valid, and the missing fields surface much later. Prefer null and make the caller handle it, or throw an error that names the endpoint and the status."],
    ],
    related: ["json-unexpected-token-lt", "failed-to-fetch", "err-connection-refused"],
  },

  /* ======================= 82 · ERR_CONNECTION_REFUSED ======================= */
  {
    slug: "err-connection-refused",
    code: "Conn refused",
    short: "net::ERR_CONNECTION_REFUSED",
    eyebrow: "Error 82 · Browser network",
    title: "net::ERR_CONNECTION_REFUSED: Nothing Accepted the Connection",
    desc: "ERR_CONNECTION_REFUSED means the handshake met a reset instead of silence: nothing listening on the port, a server bound to localhost, or a firewall answering for it.",
    keywords: "err_connection_refused, net::err_connection_refused, this site can't be reached connection refused, connection refused localhost 3000, docker connection refused port, connection refused vs timeout",
    h1: "ERR_CONNECTION_REFUSED — the port answered with a reset",
    lede: "Chrome shows net::ERR_CONNECTION_REFUSED on a page and \"This site can't be reached\" under it; curl says Failed to connect to host port 3000 after 0 ms: Couldn't connect to server and exits with code 7. All three describe one event at the TCP layer: the client sent a connection request and the other side answered with a reset, which is the network's way of saying that nothing is listening on that address and port. It is the most specific of the network errors and the easiest to fix, because a reset is an answer — something on the far side chose to refuse, and the address, the port and the binding are all checkable in a minute. This page separates it from the timeouts and resets it is confused with, and walks through the five places a refusal comes from.",
    definition: "ERR_CONNECTION_REFUSED is Chromium's name for a TCP connection answered with a reset (error -102), which means the host is reachable but no process is accepting connections on that port.",
    quick: {
      head: "The host answered and refused — check the port, the bind address, and what the server is listening on",
      lines: [
        "<b>What you see:</b> <code>net::ERR_CONNECTION_REFUSED</code> in Chrome, <code>NS_ERROR_CONNECTION_REFUSED</code> in Firefox, or <code>curl: (7) Failed to connect ... Couldn't connect to server</code>.",
        "<b>What it means:</b> the packet reached the machine and the machine replied with a reset — the port is closed, or a firewall is rejecting rather than dropping.",
        "<b>What it is not:</b> a timeout (<code>ERR_CONNECTION_TIMED_OUT</code>, -118) means no reply at all, and a DNS failure (<code>ERR_NAME_NOT_RESOLVED</code>, -105) means the name never became an address.",
        "<b>The fix:</b> print what the server is bound to, try the port from the same machine, and check the published port in containers and the host in the client config.",
      ],
    },
    sections: [
      {
        h2: "A refusal is an answer, not a silence",
        blocks: [
          { p: "The TCP handshake has three steps: the client sends SYN, the server answers SYN-ACK, the client answers ACK. A refusal is the server's kernel answering the first step with a reset, and it happens for exactly one reason at that layer: no socket is listening on the requested address and port, so the kernel has nothing to hand the connection to and rejects it." },
          { p: "That is why the error is quick. A connection that is dropped by a firewall and never answered takes seconds and ends as a timeout; a refused connection returns in milliseconds because a packet came back. Chromium assigns each outcome its own negative number, and the numbers are the cleanest way to tell them apart." },
          { table: {
            head: ["Chromium error", "Code", "What happened"],
            rows: [
              ["<code>ERR_CONNECTION_REFUSED</code>", "-102", "A connection attempt was refused: a reset came back."],
              ["<code>ERR_CONNECTION_TIMED_OUT</code>", "-118", "No acknowledgement arrived for the data sent."],
              ["<code>ERR_CONNECTION_RESET</code>", "-101", "An established connection was reset (TCP RST)."],
              ["<code>ERR_CONNECTION_CLOSED</code>", "-100", "The peer closed an established connection (TCP FIN)."],
              ["<code>ERR_NAME_NOT_RESOLVED</code>", "-105", "The host name did not resolve to an address."],
            ],
          } },
          { fine: "The codes are from Chromium's own error list, net/base/net_error_list.h, where CONNECTION_REFUSED is declared as -102 with the comment \"A connection attempt was refused.\" Other browsers word the same four situations differently and number them in their own ranges." },
        ],
      },
      {
        h2: "The five places it comes from",
        blocks: [
          {
            ol: [
              "<b>Nothing is running.</b> The server was never started, it crashed, or it exited after a hot reload. The port is closed because no process holds it.",
              "<b>The port is wrong.</b> The app listens on 3000 and the client asks for 3001, or the dev server moved to another port after the last one was busy and the browser kept the old tab's URL.",
              "<b>The server is bound to the wrong address.</b> A process bound to 127.0.0.1 accepts connections only from that machine; a request from a phone on the same network, or from another container, is refused. Binding to 0.0.0.0 is what makes it reachable from outside.",
              "<b>A container's port is not published.</b> A service inside Docker listens on 3000 and the host has no mapping, so the host's port is closed even though the process is running.",
              "<b>A firewall or load balancer refuses rather than drops.</b> A rule that answers with a reset produces this error; a rule that silently drops produces a timeout instead, which is why the same misconfiguration can show up as either.",
            ],
          },
          { p: "The order matters: the first three are the client's own machine, the fourth is a container boundary, and the fifth is somewhere in the middle. Each has a different command that settles it, and the next section is those commands." },
          { note: "A refusal from a host you do not own is normal. Port scanning produces it for every closed port, and a server that is up but has no service on port 443 will refuse 443 while answering 22. The error says what the port did, not what the machine is." },
        ],
      },
      {
        h2: "Settle it in four commands",
        blocks: [
          { p: "Each of these answers one question, and after the four there is nothing left to guess. They work the same on macOS and Linux; on Windows the equivalents are Get-NetTCPConnection and Test-NetConnection." },
          { ul: [
            "<b>What is listening?</b> <code>lsof -nP -iTCP -sTCP:LISTEN</code> or <code>ss -ltnp</code> lists the addresses and ports a process holds, with the address column showing whether it is 127.0.0.1 or 0.0.0.0.",
            "<b>Does the port answer from this machine?</b> <code>curl -v http://127.0.0.1:3000/</code> — a refusal here is local; a success means the problem is the path from somewhere else.",
            "<b>Does it answer from outside?</b> Run the same curl from the other machine or container. A local success and a remote refusal is the bind-address case.",
            "<b>Is a container in the way?</b> <code>docker port &lt;container&gt;</code> shows the published mapping, and a missing line is the answer.",
          ] },
          { p: "In a browser the same four checks apply but the evidence is in the Network tab and chrome://net-export. The browser's error page names the port it tried; comparing that port with what is listening is usually the whole investigation." },
        ],
      },
      {
        h2: "Why localhost is the usual suspect",
        blocks: [
          { p: "Binding to 127.0.0.1 is the default for many development servers, and it means \"this machine only\". A request from the same machine succeeds, a request from a phone, a second laptop, a virtual machine or a container is refused — and because the developer's own browser works, the refusal looks like a bug in the other device." },
          { p: "The same distinction appears inside containers. A service that binds to 127.0.0.1 inside its own network namespace is reachable by nothing outside that namespace, even with a published port, because the mapping forwards to the container's interface, not to its loopback." },
          { table: {
            head: ["Bind address", "Reachable from the same machine", "Reachable from another machine or container"],
            rows: [
              ["<code>127.0.0.1</code>", "Yes", "No — refused"],
              ["<code>0.0.0.0</code>", "Yes", "Yes, if a firewall allows it"],
              ["<code>::</code>", "Yes", "Yes on IPv6, and on IPv4 too where the socket is dual-stack"],
              ["A single LAN address", "Yes, on that address", "Yes, on that address only"],
            ],
          } },
          { warn: "Changing a bind address changes who can reach the service. On a laptop behind a home router the exposure is small; on a server with a public address it is the difference between a private dev server and one the internet can call. Bind to the interface you need, not to everything, and use the firewall for the rest." },
        ],
      },
      {
        h2: "In code: what the error does and does not give you",
        blocks: [
          { p: "In Node, a refused connection surfaces as an error event on the socket with <code>code: 'ECONNREFUSED'</code>, and a <code>fetch</code> call rejects with a TypeError whose cause carries that code. In Python it is <code>ConnectionRefusedError</code> with errno 111 on Linux; in Go, a dial error whose text contains \"connect: connection refused\"." },
          { ul: [
            "<b>Retry is reasonable here</b> — a server that is starting up refuses for a second or two, and a short backoff rides that out.",
            "<b>Retry forever is not</b> — a wrong port refuses just as fast on the hundredth attempt, so cap the attempts and surface the error.",
            "<b>Log the address and port</b> — the exception usually carries the host and port, and that pair is the first thing anyone needs.",
            "<b>Do not fall back silently</b> — a client that quietly switches to another endpoint when the first refuses hides a deployment problem that will return.",
          ] },
          { p: "The distinction worth keeping in code is refused versus timed out: a refusal usually means a configuration error, and a timeout usually means a network path or a firewall. They call for different messages, and treating both as \"connection failed\" loses the one piece of information the network gave you." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether a service exists on that machine on another port, whether the process is running but bound elsewhere, or whether the refusal came from the host itself or from a firewall in front of it. A reset carries no explanation, and all three look identical from the client." },
          { p: "It cannot tell you the server's health, its logs or its configuration. And it cannot tell you whether the address you meant is the address you typed — a refusal is often the first sign of a typo in a hostname that resolves, or of a port that changed when a previous instance was still holding it." },
          { fine: "What it does tell you is unusually precise: the packet arrived somewhere and was refused. Start from the port and work outward, and do not spend time on DNS or certificates, which produce different errors." },
        ],
      },
    ],
    fix: {
      name: "Find out what is listening, and where",
      intro: "Five steps from the error page to the process that should have answered, in the order that eliminates the most first.",
      steps: [
        ["Read the port from the error", "The browser page and the curl line both name the port that was refused; write it down before changing anything, because a dev server that moved ports is a common cause."],
        ["List the listeners", "Run lsof -nP -iTCP -sTCP:LISTEN or ss -ltnp and check whether any process holds that port, and on which address it is bound."],
        ["Test from the same machine", "curl -v the loopback address and port; a success here and a refusal from elsewhere is a bind-address or firewall question, not a dead server."],
        ["Check the container mapping", "If the service runs in Docker or another container, confirm the port is published and that the process binds 0.0.0.0 inside it rather than its own loopback."],
        ["Fix the binding or the client, then retest", "Bind the interface the client needs and update the client's host and port to match; re-run the same curl from the place that failed."],
      ],
    },
    tools: [
      ["Timestamp converter", "Logs and error reports carry timestamps; line up a refusal with the deploy or restart that caused it.", "/dev/timestamp-converter.html"],
      ["Priority fee calculator", "When the refused endpoint is an RPC, the fee your transaction will pay is a separate number worth knowing before you retry.", "/dev/priority-fee.html"],
      ["Glossary", "The network and runtime terms these messages use, defined once and linked from every page.", "/glossary/"],
      ["Live token scans", "Static pages that read free public data once per view — the shape that does not need a socket to stay open.", "/scan/"],
    ],
    faq: [
      ["What is the difference between connection refused and connection timed out?", "A refusal is a reset that comes back in milliseconds, which means the host is reachable and nothing is listening on that port. A timeout means no answer arrived at all, which points at a firewall that drops packets, a wrong address, or a network path that is down. Chromium numbers them -102 and -118, and the two have different fixes."],
      ["Why does localhost work in my browser but not from my phone?", "Because the server is bound to 127.0.0.1, which accepts connections only from the same machine. A phone on the same network connects to the machine's LAN address, and nothing is listening on that interface. Bind the server to 0.0.0.0 or to the LAN address to make it reachable from other devices."],
      ["Can a firewall cause ERR_CONNECTION_REFUSED?", "Yes, if it is configured to reject rather than drop. A reject rule answers with a reset, which the browser reports as a refusal; a drop rule produces a timeout instead. The same policy can therefore show up as either error depending on how the rule is written, which is why the two are checked together."],
      ["Is it safe to retry after a connection refusal?", "For a service that is starting up, yes: a short backoff of a few hundred milliseconds handles the window before it listens. For a wrong port or a missing publish, every retry fails identically, so cap the attempts and report the address, the port and the error code rather than looping."],
    ],
    related: ["eaddrinuse-address-already-in-use", "network-request-failed", "failed-to-fetch"],
  },

  /* ======================= 83 · CORS ======================= */
  {
    slug: "cors-missing-allow-origin",
    code: "CORS",
    short: "No Access-Control-Allow-Origin",
    eyebrow: "Error 83 · Browser network",
    title: "CORS Policy: No 'Access-Control-Allow-Origin' Header",
    desc: "The browser blocked a cross-origin response because the CORS check failed: a missing Access-Control-Allow-Origin, a preflight never answered, or credentials with a wildcard.",
    keywords: "cors error, no access-control-allow-origin header, blocked by cors policy, access to fetch has been blocked by cors policy, preflight request failed, cors allow origin credentials wildcard",
    h1: "Blocked by CORS policy — the response arrived and was withheld",
    lede: "The console line is long and most of it is the request: Access to fetch at 'https://api.example.com/orders' from origin 'https://app.example.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource. The part that matters is that the request succeeded at the network level. The server answered, the body arrived, and the browser refused to hand it to the page because the response did not carry the header that says this origin may read it. CORS is not a server-side block and not a bug in fetch; it is a rule the browser enforces on the page's behalf, and the fix is almost always in the response headers or in the request that triggered a preflight.",
    definition: "CORS is the browser rule that a cross-origin response is readable only when the response names the page's origin in Access-Control-Allow-Origin, so a missing or mismatched header makes the browser withhold a body it already received.",
    quick: {
      head: "The server answered; the browser withheld it — fix the response headers or the preflight",
      lines: [
        "<b>What you see:</b> <code>has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource</code>, and the Network tab shows a status that may be 200.",
        "<b>What it means:</b> the response arrived and the browser applied the CORS check to it; the header was missing, held another origin, or was <code>*</code> when credentials were sent.",
        "<b>The other shape:</b> a preflight <code>OPTIONS</code> request that the server answered without <code>Access-Control-Allow-Methods</code> or <code>Access-Control-Allow-Headers</code>, so the real request was never sent.",
        "<b>The fix:</b> answer the preflight, echo the exact origin, add <code>Vary: Origin</code>, and do not use <code>*</code> together with credentials.",
      ],
    },
    sections: [
      {
        h2: "The check the browser runs",
        blocks: [
          { p: "The Fetch Standard defines a CORS check that runs on the response before its body is exposed to a page from another origin. It is short, and every CORS failure is one of its branches." },
          { ol: [
            "Take <code>Access-Control-Allow-Origin</code> from the response. If it is absent, the check fails — this is the message on this page.",
            "If the request's credentials mode is not <code>include</code> and the header is <code>*</code>, the check succeeds.",
            "Otherwise the header must byte-match the page's origin exactly, including scheme and port. If it does not, the check fails.",
            "If credentials were included, the response must also carry <code>Access-Control-Allow-Credentials: true</code>; otherwise it is withheld.",
          ] },
          { p: "Note what is not in that list: there is no server-side permission, no allowlist in the browser, and no way for the page to opt out. The check is on the response, and the response is the only place the fix can live." },
          { note: "The check is not about the request being sent. The request is sent, and for a simple request it is processed by the server — a CORS failure can hide a state change the server already committed. That is why the preflight exists for anything that is not a simple request." },
        ],
      },
      {
        h2: "Simple or preflighted: two very different failures",
        blocks: [
          { p: "A request is simple when its method is one of GET, HEAD or POST and its headers are CORS-safelisted. A simple request is sent immediately and the check happens on the way back. Anything else triggers a preflight: the browser sends an OPTIONS request first, and only a successful answer leads to the real request." },
          { ul: [
            "<b>Methods:</b> the safelisted set is GET, HEAD and POST. PUT, PATCH, DELETE and any custom method are not in it.",
            "<b>Content-Type:</b> only <code>application/x-www-form-urlencoded</code>, <code>multipart/form-data</code> and <code>text/plain</code> are safelisted, so <code>Content-Type: application/json</code> is what turns most API calls into preflighted ones.",
            "<b>Header values:</b> a safelisted header value longer than 128 bytes stops being safelisted, and so does a set of safelisted headers whose values add up to more than 1,024 bytes.",
            "<b>Authorization:</b> a non-wildcard header name. <code>Access-Control-Allow-Headers: *</code> does not cover it; it has to be named.",
          ] },
          { table: {
            head: ["Failure", "Where it appears", "What is missing"],
            rows: [
              ["No ACAO on a simple request", "Console: blocked by CORS policy", "The response header itself"],
              ["Preflight answered 404 or 405", "Network: OPTIONS red, no POST", "A handler for OPTIONS in the server or proxy"],
              ["Preflight without Allow-Headers", "Console: header field x-api-key is not allowed", "That header named in Access-Control-Allow-Headers"],
              ["ACAO is * with credentials", "Console: cannot use wildcard with credentials", "An exact origin plus Allow-Credentials: true"],
            ],
          } },
        ],
      },
      {
        h2: "Why a working curl is not proof",
        blocks: [
          { p: "CORS is enforced by browsers, not by servers. The same request that fails in the page succeeds in curl, in Postman and in a server-side call, because none of those enforce the rule. That is not a workaround for the browser case and it is not evidence that the server is correct — it is evidence that the request and the route work." },
          { p: "The headless checks people run on the server side have the same property: a Node fetch of the endpoint succeeds while the browser still refuses the response, because Node does not apply the CORS check. A CORS bug is only reproducible where a browser applies the policy." },
          { warn: "Proxying the call through your own server does remove CORS from the browser's path, but it moves the request to a server that can reach the API with your credentials. That is a design decision about trust and secrets, not a header fix; make it deliberately." },
        ],
      },
      {
        h2: "The server-side fix, header by header",
        blocks: [
          { p: "A correct answer has four parts: the origin, the credentials flag when needed, the methods and headers the API actually accepts, and a cache instruction for the preflight. Missing any one of them produces a different failure in the console." },
          { ol: [
            "<b><code>Access-Control-Allow-Origin</code></b> — the exact origin of the page, echoed from the request's Origin header against an allowlist. <code>*</code> works only while credentials are not included.",
            "<b><code>Access-Control-Allow-Credentials: true</code></b> — required when the request sends cookies or an Authorization header with credentials mode include, and incompatible with a wildcard origin.",
            "<b><code>Access-Control-Allow-Methods</code> and <code>Access-Control-Allow-Headers</code></b> — the preflight answer, naming the methods and the custom headers the API accepts. Echoing the request's values against an allowlist keeps it narrow.",
            "<b><code>Vary: Origin</code></b> — so a shared cache does not serve one origin's response to another. Without it, an allowlist looks like it works and then fails intermittently.",
          ] },
          { p: "The preflight answer may also carry <code>Access-Control-Max-Age</code>. Without it, the standard's default is 5 seconds, which means the OPTIONS request repeats constantly; a larger value cuts that traffic, and each browser imposes its own ceiling." },
          { fine: "A preflight never includes credentials, so the OPTIONS handler must answer without a session — which is why a framework that requires authentication on every route fails the preflight while the authenticated request itself would have been fine." },
        ],
      },
      {
        h2: "Debugging it in the Network tab",
        blocks: [
          { p: "The console line is a summary; the Network tab has the actual exchange. Filter to Fetch/XHR, reproduce the call, and read the OPTIONS row before the POST row." },
          { ol: [
            "If there is an OPTIONS row with a 4xx, the preflight was not answered and the real request was never sent.",
            "Open the OPTIONS row and read its response headers for the three Allow headers.",
            "If there is no OPTIONS row and the request failed, the response lacked an Allow-Origin for that origin.",
            "Compare the Origin header in the request with the ACAO value in the response character by character — scheme, host and port.",
            "For a credentialed request, confirm Allow-Credentials: true and that the origin is not a wildcard.",
          ] },
          { note: "A redirect makes this harder: a cross-origin redirect is itself subject to CORS, and some redirects strip the headers a preflight needed. If the request row shows a 301 or 302, follow it in the response's Location header before reading the final response's headers." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you the response status, because the browser withholds the body and, in many cases, the status as well — a CORS failure looks the same for 200, 401 and 500. It cannot tell you whether the request was processed and the state changed, which for a non-GET call is the question that matters first." },
          { p: "It cannot tell you which server answered. A proxy, a CDN or a gateway may add or drop headers, so the origin's application code can be correct while the header never arrives. And it cannot tell you whether the origin is allowed by policy — that decision lives in the server's configuration, not in the message." },
          { fine: "What it does tell you is that the request reached something and a readable response did not come back. The Network tab holds the rest, and the preflight row is where most of these cases are decided." },
        ],
      },
    ],
    fix: {
      name: "Answer the preflight and name the origin",
      intro: "Five steps that cover the simple request and the preflighted one, in the order the browser sees them.",
      steps: [
        ["Read whether an OPTIONS request was sent", "In the Network tab, look for an OPTIONS row before the failing call; its absence means the failure is the response header, and its presence means the preflight was refused."],
        ["Handle OPTIONS without authentication", "Add a route or middleware that answers OPTIONS with 204 and the Allow headers, before any session check runs, so the preflight is not answered with a 401."],
        ["Echo the exact origin against an allowlist", "Read the request's Origin, compare it with a configured list, and return that value in Access-Control-Allow-Origin; send Vary: Origin so caches key on it."],
        ["Add credentials support deliberately", "If the call sends cookies, return Access-Control-Allow-Credentials: true and never a wildcard origin; if it does not, leave credentials off."],
        ["Name the methods and headers you accept", "List the real methods in Access-Control-Allow-Methods and every custom header, including Authorization, in Access-Control-Allow-Headers, and give the preflight a sensible Max-Age."],
      ],
    },
    tools: [
      ["JWT decoder", "When the failing call carries a token in an Authorization header, read the token's claims locally before blaming the header exchange.", "/dev/jwt-decoder.html"],
      ["Base64 encoder", "Bodies that are encoded in a query parameter look like a CORS problem when they are really a missing decode step.", "/dev/base64-url.html"],
      ["JSON formatter", "Read the body the endpoint does return, from curl, and compare its shape with what the page expects.", "/dev/json-formatter.html"],
      ["Diff checker", "Compare a response with and without the headers, or two environments where one works and the other does not.", "/dev/diff-checker.html"],
    ],
    faq: [
      ["Why does the request work in curl but fail in the browser?", "Because CORS is enforced by the browser and not by the server. curl sends the request, receives the response and prints it without applying the policy, so a missing Access-Control-Allow-Origin changes nothing for it. The browser applies the CORS check to the response and withholds the body, which is why the same endpoint can be usable from a server and unreadable from a page."],
      ["Why do I get a preflight OPTIONS request I never wrote?", "Because the request is not a simple one: it uses PUT, PATCH or DELETE, sends Content-Type: application/json, or carries a custom header such as Authorization. For those the browser sends OPTIONS first to ask whether the real request is allowed, and only a successful answer leads to the real call. A handler for OPTIONS is part of the API's surface."],
      ["Can I just set Access-Control-Allow-Origin: *?", "Only for responses that are not read with credentials. With credentials mode include, a wildcard is rejected and the response still fails; the header has to name the exact origin and be paired with Access-Control-Allow-Credentials: true. A wildcard also makes the response readable by any site, which is fine for public data and wrong for anything scoped to a user."],
      ["Does a CORS error mean the server did nothing?", "No. For a simple request the request is sent and processed before the response is checked, so a POST that appears to fail by CORS may already have changed state on the server. For a preflighted request the real call was never sent, so nothing happened. The OPTIONS row in the Network tab is how you tell which case you are in."],
    ],
    related: ["network-request-failed", "failed-to-fetch", "err-connection-refused"],
  },

  /* ======================= 84 · Maximum call stack ======================= */
  {
    slug: "maximum-call-stack-size-exceeded",
    code: "RangeError",
    short: "Maximum call stack size exceeded",
    eyebrow: "Error 84 · JavaScript runtime",
    title: "Maximum Call Stack Size Exceeded: The Recursion That Never Ends",
    desc: "RangeError: Maximum call stack size exceeded is unbounded recursion meeting a fixed stack: how V8's 984 kB stack fills, the three shapes that fill it, and the fix for each.",
    keywords: "maximum call stack size exceeded, rangeerror maximum call stack size exceeded, stack overflow javascript, infinite recursion fix, vue router navigation guard recursion, maximum call stack exceeded json stringify",
    h1: "Maximum call stack size exceeded — the recursion never reached its base",
    lede: "RangeError: Maximum call stack size exceeded is the JavaScript engine refusing to push one more frame. Each call takes a slice of a fixed stack, the stack is a set number of kilobytes, and a function that calls itself without a condition that stops it will always end here — not slowly, not with a wrong answer, but with this exception after a few thousand frames. What makes it worth a page is that the message points at the engine while the cause is almost always in the shape of the data: a tree with a cycle, a getter that sets the property it reads, a router guard that redirects to itself. This page shows what the limit actually is, the three shapes that reach it, and how to tell a runaway loop from a deep-but-legitimate structure.",
    definition: "Maximum call stack size exceeded is a RangeError raised when the call stack, which holds one frame per active function call, has no room for another frame, so the engine stops instead of growing the stack.",
    quick: {
      head: "A call chain reached the engine's stack limit — find the call that never stops",
      lines: [
        "<b>What you see:</b> <code>RangeError: Maximum call stack size exceeded</code>, usually with a stack trace that repeats the same few function names hundreds of times.",
        "<b>What it means:</b> the engine has a fixed stack — 984 kB by default in V8 — and the chain of active calls filled it.",
        "<b>The three shapes:</b> recursion with no base case, data with a cycle walked as a tree, and a getter or setter that triggers itself through the property it touches.",
        "<b>The fix:</b> bound the recursion, detect the cycle, or break the self-reference — not a bigger <code>--stack-size</code>, which only moves the failure.",
      ],
    },
    sections: [
      {
        h2: "What the limit is, and why it is small",
        blocks: [
          { p: "V8 allocates a fixed region for the stack. In Node 22.14.0 the flag that sets it reports a default of 984 kB, and the browser builds use a similar figure. Every active call owns a frame on that stack: arguments, locals and a return address. A function with many locals fills more per call, so the number of frames a program can have active at once depends on the functions, not only on the engine." },
          { p: "A measured example: a one-line function that calls itself and increments a counter threw the RangeError after 12,531 frames on this machine. A function with several local variables would stop sooner; a function that only forwards its arguments could go further. The order of magnitude — thousands, not millions — is what matters when deciding whether a structure is too deep." },
          { table: {
            head: ["Setting", "Value here", "Effect"],
            rows: [
              ["V8 default stack", "984 kB", "The limit a plain <code>node</code> run has."],
              ["Frames before the error", "About 12,500", "One small recursive function, measured."],
              ["Browser main thread", "Comparable, not identical", "The same error, a different exact number."],
              ["<code>--stack-size=N</code>", "Not a fix", "Raises the ceiling; a cycle still fills it."],
            ],
          } },
          { fine: "The number of frames is not a property of the language. ECMAScript does not require a particular depth, so the same program can fail at a different frame count in another engine or on another platform, and a program that relies on a specific depth is relying on an implementation detail." },
        ],
      },
      {
        h2: "Shape one: recursion with no base case",
        blocks: [
          { p: "The classic. A function calls itself with a value that does not move towards the condition that would stop it, or the condition is written so that it can never be true. It looks correct because the first few frames do useful work." },
          { ul: [
            "<b>Missing base case:</b> <code>function countdown(n) { console.log(n); return countdown(n - 1); }</code> has no stop, so it counts into negative numbers until the stack ends.",
            "<b>Wrong direction:</b> a base case of <code>n === 0</code> with a step of <code>n + 1</code> never arrives.",
            "<b>Floating point drift:</b> a base case of <code>n === 0</code> with a step of <code>n - 0.1</code> passes zero without landing on it.",
            "<b>Mutual recursion:</b> A calls B and B calls A, with the base case in neither, which produces a trace alternating between two names.",
          ] },
          { p: "The trace is the tell. A runaway recursion prints the same function name again and again, often with a \"... 9 more frames\" fold in the middle. That repetition, not the RangeError itself, is what identifies this shape." },
        ],
      },
      {
        h2: "Shape two: a structure with a cycle",
        blocks: [
          { p: "The recursion is correct and the data is not a tree. A parent object that points at its children and a child that points back at its parent is a cycle, and a walk that assumes a tree will follow it forever. The same error arrives from code that looks entirely reasonable, because at each step it is doing exactly what it was written to do." },
          { ul: [
            "<b>JSON.stringify</b> throws <code>TypeError: Converting circular structure to JSON</code> for this case, not a RangeError — a useful distinction when the two are confused.",
            "<b>A deep clone</b> written by hand recurses into the cycle and overflows the stack instead.",
            "<b>React state</b> that holds its own parent, or a Vue reactive object that references itself, overflows in a watcher rather than in the render.",
            "<b>A tree builder</b> fed a flat list that contains a parent id loop creates the cycle first and overflows later.",
          ] },
          { note: "A cycle in a graph that is walked with a depth limit produces a wrong answer instead of an exception, which is worse. The cycle check is what makes the walk correct, not only safe." },
        ],
      },
      {
        h2: "Shape three: a getter or setter that triggers itself",
        blocks: [
          { p: "A property defined with a getter that reads the same property calls itself on the first access, with no visible recursion in the source. The same happens for a setter that assigns to the name it defines, and for a framework's computed value that depends on itself." },
          { p: "The tell is that the stack trace is short and the repetition is inside one function, often a property accessor in a compiled framework file. In a class, naming the backing field differently is the whole fix: store in <code>this._value</code> and read it from the getter, rather than reading <code>this.value</code>." },
          { warn: "A proxy that forwards every get to the target and logs through the same proxy recurses too, and so does a model object that serialises itself in its own toJSON by calling JSON.stringify(this). Both look like framework bugs and are local to the code that built the trap." },
        ],
      },
      {
        h2: "The fix for each shape, and the one that is not a fix",
        blocks: [
          { p: "Raising <code>--stack-size</code> is the change that feels like a fix and is not. It moves the ceiling, so a program that overflows at 12,000 frames now overflows at 40,000 — later, with a bigger memory footprint, and on whichever input is one level deeper. It is defensible only for a structure with a known, bounded depth that is genuinely deep." },
          { ol: [
            "<b>Bound the recursion:</b> pass a depth argument and throw a named error at a limit, so the failure is a value the caller can handle rather than an engine exception.",
            "<b>Detect the cycle:</b> keep a Set or WeakSet of visited nodes and skip one already seen; this is the only fix that makes a cyclic graph walk correct.",
            "<b>Break the self-reference:</b> rename the backing field, or remove the parent pointer before serialising.",
            "<b>Convert to iteration:</b> an explicit stack in an array has no frame limit, and for parsing or walking a large tree it is the shape that survives any depth.",
          ] },
          { p: "The conversion to iteration is mechanical: keep an array of nodes to visit, pop one per loop, push its children, and carry the state that used to live in the recursive call's arguments. It is more code and it has no depth limit, which is why parsers and serialisers are written that way." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which call repeated. The stack trace is truncated — engines keep the top frames and the bottom, and a message in the middle — so the repeated name is visible but the input that started it usually is not. It cannot tell you whether the recursion was infinite or merely deep: both fill the stack, and only the data decides which happened." },
          { p: "It cannot tell you whether the program had a bug in its logic. A recursion that would terminate at frame 20,000 on a correct input is not wrong; it is too deep for the engine, and the fix is a different algorithm rather than a corrected condition." },
          { fine: "Log the depth and the current value at the point of the call, not at the point of the error. By the time the RangeError is thrown, the frame that knows the input is 12,000 frames below the surface." },
        ],
      },
    ],
    fix: {
      name: "Bound the depth before the engine does",
      intro: "Five steps that turn an engine exception into a named failure or remove the recursion entirely.",
      steps: [
        ["Read the repeating frames", "Open the stack trace and look for the function names that repeat; one name means direct recursion, two alternating names mean mutual recursion, one frame means an accessor."],
        ["Find the input that made it repeat", "Log the argument and the depth at the recursive call, and stop logging after a few dozen lines, so the input that never converges is visible."],
        ["Check the data for a cycle", "If the input is a graph, add a visited Set and skip nodes already walked; a parent pointer back to a child is the usual cycle."],
        ["Bound the recursion and throw a named error", "Pass a depth counter and throw an error with the input in its message at a limit you chose, so a caller can handle it and the failure names itself."],
        ["Convert deep walks to an explicit stack", "For a depth that is legitimate but large, replace recursion with an array of pending nodes, which has no frame limit."],
      ],
    },
    tools: [
      ["JSON formatter", "A deeply nested document that parses fine in a tree view is often the input that overflowed a recursive formatter.", "/dev/json-formatter.html"],
      ["Regex tester", "A catastrophic backtracking pattern is a different problem with a similar symptom: test the pattern against the real string.", "/dev/regex-tester.html"],
      ["Diff checker", "Compare the input that overflowed with one that did not, and the extra level is usually visible as one repeated indent.", "/dev/diff-checker.html"],
      ["Word counter", "When the recursion is in a text or markdown pipeline, check the input's size and structure before assuming a code bug.", "/dev/word-counter.html"],
    ],
    faq: [
      ["What actually is the maximum call stack size?", "It is the size of the region the engine reserves for active calls, not a count of functions. V8's default is 984 kB, which held about 12,500 frames of a small recursive function on Node 22.14.0. A function with more locals fills each frame faster, so the frame count is a property of the code, not of JavaScript."],
      ["Does increasing the stack size fix the error?", "It postpones it. The flag raises the ceiling, so a function that overflowed at 12,000 frames may reach 40,000, but a recursion without a base case or a data structure with a cycle will fill any ceiling. It is reasonable only when the depth is genuinely bounded and known to be deep."],
      ["Why does JSON.stringify not give this error for a circular object?", "Because JSON.stringify detects the cycle and throws a TypeError saying the structure is circular, rather than recursing into it. A hand-written deep clone or a recursive walk has no such check, so it overflows the stack instead. If you see the TypeError, the data has a cycle; if you see the RangeError, the code does."],
      ["How do I find the input that caused it in production?", "Log the depth and the current value at the recursive call with a cap, or attach a counter to the context object the recursion passes down. The RangeError's own stack is truncated and repeats, so the frame with the original input is usually gone by the time it is printed."],
    ],
    related: ["call-depth-exceeded", "cannot-read-properties-of-undefined", "json-unexpected-end-of-input"],
  },

  /* ======================= 85 · Cannot read properties ======================= */
  {
    slug: "cannot-read-properties-of-undefined",
    code: "TypeError",
    short: "Cannot read properties of undefined",
    eyebrow: "Error 85 · JavaScript runtime",
    title: "Cannot Read Properties of Undefined: Which Value Was Missing",
    desc: "TypeError: Cannot read properties of undefined (reading 'x') names the property but not the variable: how to read the line, find the undefined, and stop it coming back.",
    keywords: "cannot read properties of undefined, cannot read properties of undefined reading, typeerror cannot read property of undefined, cannot read properties of null, optional chaining undefined, javascript undefined property error",
    h1: "Cannot read properties of undefined — the object was never there",
    lede: "The message reads TypeError: Cannot read properties of undefined (reading 'name'), and it contains exactly one fact: a property called name was read from a value that was undefined. It does not say which variable held the undefined, which line produced it, or whether the value was missing, misspelled or not loaded yet. In a component tree or a chain like a.b.c.d that is the whole difficulty, and the console points at the line where a.b.c was read rather than at the step that left it empty. This page is about reading the message precisely, finding the undefined in one pass, and choosing between a default, a guard and optional chaining — three fixes with different consequences for the code after them.",
    definition: "Cannot read properties of undefined is the TypeError thrown when a property access or method call is applied to the value undefined, which has no properties and no methods at all.",
    quick: {
      head: "Something on the left of the dot was undefined — name the step, then decide how it should be handled",
      lines: [
        "<b>What you see:</b> <code>TypeError: Cannot read properties of undefined (reading 'name')</code>, or <code>... of null ...</code> when the value was null instead.",
        "<b>What it means:</b> the value on the left of the property access was undefined; <code>undefined.name</code> cannot exist, so the engine throws instead of returning something.",
        "<b>Where it is named:</b> only the property is quoted. In <code>a.b.c</code> the failing read is <code>.c</code>, so the undefined is whatever <code>a.b</code> returned.",
        "<b>The three fixes:</b> a default at the source, a guard that skips the block, or <code>?.</code> at the access — each changes what happens next, so pick deliberately.",
      ],
    },
    sections: [
      {
        h2: "Reading the message exactly",
        blocks: [
          { p: "The message has three slots: the name, the value, and the property being read. The name is always TypeError; the value is undefined or null, and the two are different bugs; the property is the key that was being accessed, or a numeric index for an array element. Nothing else in the line is information — the rest is the stack." },
          { table: {
            head: ["Code", "Message (Node 22.14.0)", "What to look at"],
            rows: [
              ["<code>o.a.b</code>", "<code>Cannot read properties of undefined (reading 'b')</code>", "<code>o.a</code> was undefined."],
              ["<code>a[0][1]</code>", "<code>Cannot read properties of undefined (reading '1')</code>", "<code>a[0]</code> was undefined — the array had no element 0."],
              ["<code>u.length</code>", "<code>Cannot read properties of undefined (reading 'length')</code>", "<code>u</code> was undefined; the length is fine on strings and arrays."],
              ["<code>undefined()</code>", "<code>undefined is not a function</code>", "A different message: the call target was undefined."],
              ["<code>null.x</code>", "<code>Cannot read properties of null (reading 'x')</code>", "The value was null, which usually means it was set deliberately."],
            ],
          } },
          { note: "Older engines said \"Cannot read property 'b' of undefined\", and older answers still use that wording. The current message puts the value first and the property in parentheses, which is why searching the exact new line finds different results from searching the old one." },
        ],
      },
      {
        h2: "Finding it in one pass",
        blocks: [
          { p: "The stack trace names the file and line, and in a browser the source map usually gets you to the original code. From there the job is to find which sub-expression produced the undefined, and a chain makes that ambiguous unless you break it apart." },
          { ol: [
            "Rewrite the chain into one binding per step: <code>const a1 = a; const b1 = a1 &amp;&amp; a1.b; const c1 = b1 &amp;&amp; b1.c;</code>. The first line that is undefined is the answer.",
            "Log each step with its type rather than its value, because printing undefined, null and a missing key all look like nothing.",
            "Check the producer: an API response, a cache, a state store or an argument. The undefined is usually created where the value should have been assigned.",
            "Check the spelling and the case: a field named <code>userName</code> read as <code>username</code> is undefined, not an error, and JSON keys are case-sensitive.",
          ] },
          { p: "In a render path the answer is often timing rather than naming: the first render happens before the data arrives, so a value that will exist is undefined for one pass. That is a different fix from a value that never exists, and the distinction is visible in whether the second render succeeds." },
        ],
      },
      {
        h2: "undefined versus null, and why it matters",
        blocks: [
          { p: "Both values throw, and they mean different things. undefined is the absence of a value: a property that is not there, a parameter not passed, a function with no return, a variable declared and not assigned. null is a value that was set deliberately to mean nothing. When the message says null, something in the code chose to put it there; when it says undefined, something was missing." },
          { ul: [
            "<b>Message says undefined:</b> look for a missing assignment, a misspelled key, an uninitialised variable or a function that returns nothing.",
            "<b>Message says null:</b> look for the code that set it — a cleared state, a JSON <code>null</code> from an API, <code>document.querySelector</code> finding nothing.",
            "<b><code>typeof null</code></b> is <code>\"object\"</code>, so a type check for object does not exclude it; a guard needs both.",
            "<b>Optional chaining</b> <code>?.</code> treats undefined and null the same way and returns undefined for both.",
          ] },
          { fine: "A deliberate null that reaches a property access is a bug in the code that set it, and defaulting it away hides the decision. An accidental undefined is usually better served by a default at the boundary where the value should have been created." },
        ],
      },
      {
        h2: "The three fixes, and what each one commits you to",
        blocks: [
          { p: "The same line can be repaired in three ways, and they produce different programs. Choosing between them is the real work; the syntax is a sentence each." },
          { table: {
            head: ["Fix", "Code", "What happens when the value is missing"],
            rows: [
              ["Default", "<code>const name = user?.name ?? 'guest'</code>", "The code continues with a substitute value."],
              ["Guard", "<code>if (!user) return;</code>", "The block is skipped; nothing downstream sees a substitute."],
              ["Optional chain", "<code>user?.name</code>", "The expression is undefined, and the failure moves to the next use."],
            ],
          } },
          { p: "The default is right when the missing value has a sensible substitute and every later use is fine with it. The guard is right when the whole block depends on the value. Optional chaining alone is the weakest of the three, because it moves the undefined one step to the right: <code>user?.name.toUpperCase()</code> still throws, while <code>user?.name?.toUpperCase() ?? ''</code> does not." },
          { warn: "Wrapping the whole function body in a try/catch is not a fix. It converts a programming error into a silent no-op, and the symptom reappears as an empty screen or a missing field, which is harder to trace than the original line." },
        ],
      },
      {
        h2: "Where it most often comes from",
        blocks: [
          { p: "The shapes repeat, and knowing them shortens the search. Each one is a different missing value, not a different bug in the language." },
          { ul: [
            "<b>An API response that is not the shape you expect:</b> the field is nested one level deeper, or named in snake_case while the code reads camelCase.",
            "<b>The first render before the data arrives:</b> state starts as undefined and the component reads a field on it; initialise to the shape you will render.",
            "<b>An array method's return:</b> <code>find</code> returns undefined when nothing matches, and the code reads a property on the result.",
            "<b>A DOM query that found nothing:</b> <code>getElementById</code> returns null, and the element is missing because the script ran before the markup.",
            "<b>Destructuring from the wrong level:</b> <code>const { data } = res</code> where the body is <code>res.body.data</code> gives undefined without an error.",
          ] },
          { p: "For each of these the fix is at the boundary: validate the response shape once, initialise state to a known shape, check a find result, run the script after the markup, and read one level at a time. A codebase that does this at its edges needs far fewer optional chains in the middle." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which variable was undefined, only the property that was read from it. It cannot tell you whether the value was missing, misspelled, late or deliberately cleared — those are four different causes with one message. And in a minified bundle it cannot even give you a readable chain, since the names are shortened and only the source map recovers them." },
          { p: "It cannot tell you whether the same line is safe on the next render. A value that arrives later makes the error intermittent, which is why a fix that only adds a default can look correct in testing and still be wrong about the data." },
          { fine: "Log the type and the keys of the value one step to the left. <code>Object.keys(x)</code> on the producer's output answers the naming question immediately, and undefined with no keys is the signature of a value that was never assigned." },
        ],
      },
    ],
    fix: {
      name: "Name the step that was undefined, then choose the handling",
      intro: "Five steps from the console line to a fix that matches the reason the value was missing.",
      steps: [
        ["Read the property, not the variable", "The message names the property that was read; in a chain, that tells you which step returned undefined, and the step to its left is the value to inspect."],
        ["Split the chain into one binding per step", "Assign each access to its own const and log its type and keys; the first binding that is undefined is the missing value."],
        ["Check the producer for the value", "Look at where the value should have been created: the API response shape, the state initialiser, the argument, or the DOM element that the query did not find."],
        ["Pick default, guard or optional chain deliberately", "Use a default when a substitute is valid downstream, a guard when the block depends on the value, and ?. only when an undefined result is acceptable to every later use."],
        ["Make the failure legible next time", "Validate the shape at the boundary — a schema check or an explicit throw naming the endpoint — so a missing field fails as itself rather than as a property read."],
      ],
    },
    tools: [
      ["JSON formatter", "Paste the API response and read its actual nesting and key names against the ones the code reads.", "/dev/json-formatter.html"],
      ["CSV to JSON converter", "When the data comes from a spreadsheet export, see the keys the conversion produces before the code expects them.", "/dev/csv-json-converter.html"],
      ["SQL formatter", "For a query result that changed shape, read the select list and its aliases as the source of the missing column.", "/dev/sql-formatter.html"],
      ["Regex tester", "When the value comes from parsing text, check whether the pattern matched at all and returned undefined.", "/dev/regex-tester.html"],
    ],
    faq: [
      ["Why does the message name the property rather than the variable?", "Because the engine only knows what it tried to do. It evaluated a property access on a value, found the value undefined, and reported the property. The variable name, the chain that produced the value and the reason it was empty are all outside the operation, so they are not in the message."],
      ["What is the difference between this and 'undefined is not a function'?", "The property access and the call are different operations. Reading a property of undefined throws 'Cannot read properties of undefined (reading ...)', while calling undefined throws 'undefined is not a function'. The second usually means a method name is wrong or a library is not loaded, rather than a data field being missing."],
      ["Does optional chaining fix it?", "It stops that one access from throwing and returns undefined instead, which is only a fix if every use after it tolerates undefined. user?.name.toUpperCase() still throws, and an undefined that flows into a template renders as an empty string that hides the bug. Use it where an absent value is a legitimate state, not as a blanket guard."],
      ["Why does it only happen sometimes?", "Because the value arrives asynchronously. The first render or the first call runs before the data exists, so the access sees undefined; a later pass sees the value. The fix is to initialise the state to the shape the render assumes, or to guard the render, rather than to scatter optional chains along the path."],
    ],
    related: ["err-ossl-evp-unsupported", "maximum-call-stack-size-exceeded", "json-unexpected-token-lt"],
  },
];

module.exports = { ERRORS9 };
