/* =====================================================================
   Batch 11 of the /errors/ cluster: the ten messages that take the
   cluster to one hundred, errors 91-100. Every one of them was searched
   for by name and none of them shares a slug, a code label or a title
   with the ninety before it.

     Node ESM:    err-module-not-found-esm (ERR_MODULE_NOT_FOUND)
     Sockets:     econnreset (read ECONNRESET / socket hang up)
                  etimedout (connect ETIMEDOUT)
     HTTP:        http-413-payload-too-large
                  http-405-method-not-allowed
     JavaScript:  window-is-not-defined
                  assignment-to-constant-variable
                  domexception-the-operation-was-aborted
                  json-unexpected-string-in-json
     TLS:         err-cert-date-invalid (net::ERR_CERT_DATE_INVALID)

   What was run or read on 12 December 2026 rather than remembered. The
   second column is the engine that printed it:

     ERR_MODULE_NOT_FOUND  Node 22.14.0 (V8 12.4.254.21-node.22): a
                       relative specifier with no extension, a bare
                       package that is not installed, and a package whose
                       "exports" map omits the subpath (which raises
                       ERR_PACKAGE_PATH_NOT_EXPORTED instead) — the full
                       error objects, code and url fields printed. Node
                       18.20.4 (V8 10.2.154.26-node.37) printed
                       "SyntaxError: Cannot use import statement outside a
                       module" for the same .js file that Node 22.14.0 ran.
     ECONNRESET       a TCP server calling resetAndDestroy() on the first
                       byte printed "Error: read ECONNRESET" with code
                       ECONNRESET, errno -104, syscall read; the same reset
                       seen through http.request printed "socket hang up"
                       with code ECONNRESET and no errno. nginx's own
                       documentation was read for keepalive_timeout 75s and
                       keepalive_requests 1000.
     ETIMEDOUT        net.connect to 10.255.255.1:80 (a blackholed
                       address) raised "connect ETIMEDOUT 10.255.255.1:80"
                       after 133.4 s with errno -110 and syscall connect;
                       /proc/sys/net/ipv4/tcp_syn_retries read 6, and a
                       socket timeout of 6,000 ms fired only the 'timeout'
                       event, with no error code. os.constants.errno gives
                       ECONNRESET 104 and ETIMEDOUT 110.
     413              RFC 9110 section 15.5.14 (Content Too Large) and RFC
                       7231 section 6.5.11 (Payload Too Large) read from
                       rfc-editor.org; nginx client_max_body_size defaults
                       to 1m and its own text says a larger body returns
                       413; body-parser's README gives limit '100kb' and
                       the entity.too.large error at status 413; and a
                       Node 22.14.0 http server accepted a 2,097,152-byte
                       POST with no cap, while express 4.22.3 with
                       express.json() answered 413 with err.limit 102400
                       and err.length 204808.
     405              RFC 9110 section 15.5.6 (the MUST on Allow, and
                       heuristic cacheability) read from rfc-editor.org; an
                       express 4.22.3 route declared for GET answered 404
                       with no Allow header to POST and PUT; python3 -m
                       http.server 3.12.16 answered 501 "Unsupported
                       method ('POST')" with no Allow header either.
     window, const,    Node 22.14.0 and Node 18.20.4 printed
     AbortError, JSON  "ReferenceError: window is not defined",
                       "TypeError: Assignment to constant variable.",
                       and the frozen-object pair "Cannot assign to read
                       only property 'a' of object '#<Object>'" /
                       "Cannot add property 1, object is not extensible";
                       fetch aborted with a signal printed a DOMException
                       named AbortError with code 20 and the message
                       "This operation was aborted", AbortSignal.timeout
                       printed a TimeoutError with code 23, and the same
                       eight broken JSON texts were parsed on V8 10.2 and
                       V8 12.4 for the two message generations in the
                       table.
     CERT_DATE_INVALID Chromium net/base/net_error_list.h gives
                       CERT_DATE_INVALID -201 with its three stated causes
                       (an old certificate, a misconfigured server, our
                       clock); openssl 3.5.7 verified a CA-signed leaf at
                       its own time (OK) and at +20 days (error 10 at 0
                       depth lookup: certificate has expired); and
                       openssl s_client read autocatsol.com's own
                       certificate, notBefore 4 Dec 2026, notAfter 4 Mar
                       2027, issuer Let's Encrypt YR1.

   Same shape as the ninety (see tools/errors-pages.data.js for the field
   list) and the same rules: free public data only, no wallet, no promise
   of profit, no holder count, and every page ends with what its
   explanation cannot prove.
   ===================================================================== */
"use strict";

const ERRORS11 = [
  /* ======================= 91 · ERR_MODULE_NOT_FOUND ======================= */
  {
    slug: "err-module-not-found-esm",
    code: "ERR_MODULE_NOT_FOUND",
    short: "Cannot find module (ESM)",
    eyebrow: "Error 91 · Node ESM resolution",
    title: "Error [ERR_MODULE_NOT_FOUND]: the Path Node Actually Resolved",
    desc: "ERR_MODULE_NOT_FOUND is Node's ES module resolver failing: ESM adds no extension and opens no directory index, and a package can exist yet not export the subpath.",
    keywords: "err_module_not_found, cannot find module imported from, node esm cannot find module, err_module_not_found node_modules, cannot find package imported from",
    h1: "ERR_MODULE_NOT_FOUND — the specifier is not the file",
    lede: "The line is Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/app/lib/format' imported from /app/main.mjs, and the first useful fact is in the second half of it: Node is telling you the two exact paths it compared. The resolver took the specifier as written, joined it to the importing module's own directory, and found nothing at that spelling. Not because the file is absent — often it is right there, one .js away — but because an ES module import performs no extension search, opens no index.js inside a directory, and refuses a package subpath its exports map does not name. This page shows how to read the message, which of the three failures it is, and what to change.",
    definition: "ERR_MODULE_NOT_FOUND is the error Node's ECMAScript module resolver raises when the specifier an import statement names cannot be resolved to a file, because the spelling is wrong, the package is absent or its exports map omits that path.",
    quick: {
      head: "The resolver looked exactly where ESM looks, and nothing was there",
      lines: [
        "<b>What you see:</b> <code>Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/app/lib/format' imported from /app/main.mjs</code>, or the same code with <code>Cannot find package 'left-pad'</code> for a bare name.",
        "<b>What it means:</b> the path and the importing file in the message are the two values Node compared. It added no <code>.js</code>, looked for no <code>index.js</code>, and searched no other extension.",
        "<b>The three shapes:</b> a relative specifier that does not exist at that spelling, a package that is not installed, and a package that is installed but whose <code>exports</code> map does not include the subpath — that last one prints a different code.",
        "<b>The fix:</b> write the file name with its extension, resolve from <code>import.meta.url</code> instead of trusting the working directory, and read the package's <code>exports</code> before importing a subpath.",
      ],
    },
    sections: [
      {
        h2: "The message names two paths, and both are checkable",
        blocks: [
          { p: "Node prints the specifier it could not resolve and the module that imported it. The first half is the specifier as written, after URL joining — a relative <code>'./format'</code> in <code>/app/main.mjs</code> becomes <code>/app/format</code>, which is why a relative import shows an absolute path in the error. The second half is the importer. Copy both into a shell and <code>ls</code> them: one of the two is not what you thought." },
          { table: {
            head: ["What the import said", "What the message prints", "What was actually wrong"],
            rows: [
              ["<code>import x from './format'</code>", "<code>Cannot find module '/app/lib/format' imported from /app/lib/main.mjs</code>", "The file on disk is <code>format.js</code>. ESM does not add the extension."],
              ["<code>import x from './lib'</code>", "<code>Cannot find module '/app/lib' imported from /app/main.mjs</code>", "<code>lib/index.js</code> is not opened. ESM has no directory index resolution."],
              ["<code>import x from 'left-pad'</code>", "<code>Cannot find package 'left-pad' imported from /app/main.mjs</code>", "Not installed, or installed for a different Node root, or a typo in the name."],
              ["<code>import x from 'pkg/tool.js'</code>", "<code>Package subpath './tool.js' is not defined by \"exports\"</code>", "The package exists; its exports map does not publish that path. Different code: ERR_PACKAGE_PATH_NOT_EXPORTED."],
            ],
          } },
          { p: "The error object carries one more field worth printing: on the file case, <code>url</code> holds the file URL the resolver tried, such as <code>file:///app/lib/format</code>. That turns the guess into a copy-pasteable path, and it is the field a log aggregator will show even when the message is truncated." },
          { note: "The package form has no <code>url</code> field, because there was no file to name. A script that reads <code>err.url</code> to report the miss will print undefined for every missing dependency — read <code>err.code</code> first and switch on the message shape." },
        ],
      },
      {
        h2: "ESM resolves literally, which is the whole difference from require",
        blocks: [
          { p: "CommonJS resolution is a search: it tries the exact name, then the name with .js, .json and .node, then a directory's package.json main, then index.js. ES module resolution is a lookup: the specifier either names the file or it does not. That single change is responsible for most ERR_MODULE_NOT_FOUND reports, because the code being converted worked under require for years." },
          { ul: [
            "<b>Extension required:</b> <code>'./format.js'</code>, not <code>'./format'</code>. TypeScript's <code>NodeNext</code> mode keeps the extension in the emitted import for exactly this reason.",
            "<b>No directory index:</b> <code>'./lib'</code> does not open <code>lib/index.js</code>; import <code>'./lib/index.js'</code>.",
            "<b>No implicit node_modules for relative paths:</b> a bare name is a package, and a package is found by walking up node_modules directories, not by looking beside the file.",
            "<b>Builtins take the node: prefix</b> — <code>'node:fs/promises'</code> is unambiguous and cannot be shadowed by a package of the same name.",
          ] },
          { p: "Two runs on this page make the difference concrete. In Node 22.14.0, <code>import { v } from './real-file'</code> beside a real <code>real-file.js</code> printed <code>ERR_MODULE_NOT_FOUND</code> with the path <code>/…/real-file</code>; the same import written <code>'./real-file.js'</code> printed the value. And the same <code>.js</code> file containing an <code>import</code> statement ran under Node 22.14.0 but threw <code>SyntaxError: Cannot use import statement outside a module</code> on Node 18.20.4, with the warning that names the cure: set \"type\": \"module\" or use an .mjs extension." },
        ],
      },
      {
        h2: "The four messages that arrive instead, and what each one means",
        blocks: [
          { p: "Four different failures wear the word module, and the fix differs for each. Reading the code rather than the sentence is what separates them." },
          { table: {
            head: ["Printed", "Code", "Actual cause"],
            rows: [
              ["<code>Cannot find module 'x'</code>, ESM import", "<code>ERR_MODULE_NOT_FOUND</code>", "ESM could not resolve the specifier to a file."],
              ["<code>Cannot find module 'x'</code>, with a Require stack", "<code>MODULE_NOT_FOUND</code>", "CommonJS <code>require</code> could not find it; the stack lists who asked."],
              ["<code>Package subpath './y' is not defined by \"exports\"</code>", "<code>ERR_PACKAGE_PATH_NOT_EXPORTED</code>", "The package is installed and deliberately does not publish that path."],
              ["<code>Cannot use import statement outside a module</code>", "<code>SyntaxError</code>", "The file was loaded as CommonJS; the loader never reached resolution."],
            ],
          } },
          { p: "The third row catches people converting to ESM packages: the subpath is real on disk, and the import still fails. Both runs were reproduced for this page with a local package whose <code>exports</code> named only <code>./index.js</code>: importing <code>'pkg/other.js'</code> printed the subpath error, and importing <code>'pkg/index.js'</code> would have worked because the map says so." },
          { warn: "An exports map also blocks the deep imports that used to work — <code>pkg/dist/internal/util.js</code>. The package did not break; it published a smaller surface. Use the documented entry point or ask the maintainer for an export." },
        ],
      },
      {
        h2: "Bare names, node_modules and the paths the resolver walks",
        blocks: [
          { p: "For a bare specifier, Node walks up from the importing file's directory looking for <code>node_modules/&lt;name&gt;</code>, at every level to the filesystem root — not from the process's working directory. A file in <code>/app/src/deep/x.mjs</code> finds <code>/app/node_modules</code>; a file outside the project tree does not, however the process was started." },
          { ol: [
            "Print both sides: <code>console.log(import.meta.url)</code> in the importer, and the specifier as written.",
            "Check the install from the project root: <code>npm ls &lt;name&gt;</code> — a package that is present but extraneous, or resolved to a different version, shows up here.",
            "In a monorepo or a workspace, confirm which <code>node_modules</code> the file's directory chain reaches; a linked package can sit one level above the project.",
            "In a container, confirm the file was copied: a <code>COPY</code> that missed a directory produces this error for a whole folder at once.",
          ] },
          { fine: "Symlinks: ESM resolves a module's real path by default, so a symlinked workspace package reports the path it points at. <code>--preserve-symlinks</code> changes the base the resolver walks from, and that is why the same tree can resolve in one command and not another." },
        ],
      },
      {
        h2: "Where it appears in a project that used to work",
        blocks: [
          { p: "The message is a resolution failure, so it arrives when the environment moved rather than when the code did. These are the shapes that repeat." },
          { ul: [
            "<b>A dynamic import with a variable:</b> <code>await import(dir + '/handler.js')</code> gives the resolver a string it cannot check at build time; a missing slash or an undefined segment lands here.",
            "<b>A build step that rewrites paths:</b> a bundler alias that works for the app can leave the emitted server bundle importing a path that only exists in the source tree.",
            "<b>A test runner on a different resolver:</b> Jest and Vitest have their own module maps; a specifier that Vite resolves can fail in a Node script run directly.",
            "<b>An .mjs file inside a CommonJS package:</b> the file is ESM by extension, so its relative imports must carry extensions even though its neighbours do not.",
          ] },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you why the file is absent, and it cannot tell you whether the package was ever installed — only that resolution failed from this importer at this moment. A file can exist and still produce it when the specifier carries a wrong case on a case-sensitive filesystem, when a symlink points at nothing, or when a bundler rewrote the path after the file was moved." },
          { p: "It also says nothing about the module's contents. A resolution that succeeds can still fail at link time with a missing named export, and that is a different error with a different fix. Fix the specifier first, then read the next message on its own terms." },
          { fine: "Reproduced on Node 22.14.0 and 18.20.4 on 12 December 2026; the wording of the resolver's messages is Node's, and a future major version may reword them while keeping the code." },
        ],
      },
    ],
    fix: {
      name: "Find the dressing that did not resolve, then fix the spelling or the install",
      intro: "Five steps in the order the resolver works: the specifier, the file, the package, the export map, the environment.",
      steps: [
        ["Read the two paths in the message", "The specifier becomes an absolute path beside the importer. Compare both with the real tree before changing code; one of them is not what you expected."],
        ["Add the extension and the index", "Write './format.js' rather than './format', and './lib/index.js' rather than './lib'. ESM performs no extension or directory search."],
        ["Resolve relative to the module, not the cwd", "Build paths from import.meta.url through fileURLToPath and path.join, so a script started from another directory resolves against its own file."],
        ["Check the install and the export map", "Run npm ls <name> from the project root, then read the package's exports field: a blocked subpath raises ERR_PACKAGE_PATH_NOT_EXPORTED, not this error, and needs a different import."],
        ["Check the module type of the importing file", "A .js file loads as CommonJS unless the nearest package.json says type module; on older Node that surfaces as Cannot use import statement outside a module rather than a resolution error."],
      ],
    },
    tools: [
      ["JSON formatter", "Read package.json with its exports map laid out, instead of guessing which subpaths are published.", "/dev/json-formatter.html"],
      ["Diff checker", "Compare package.json or a lockfile between the machine that works and the one that does not.", "/dev/diff-checker.html"],
      ["Regex tester", "Find every import in a tree with a pattern for relative specifiers that lack an extension.", "/dev/regex-tester.html"],
      ["Base64 encoder", "Decode an inline source map or data URL to see the specifier that actually shipped.", "/dev/base64-url.html"],
    ],
    faq: [
      ["Why does ERR_MODULE_NOT_FOUND appear after I converted require to import?", "Because the two resolvers search differently. require tries extensions and directory indexes; ESM does not. Every relative specifier that relied on the omitted .js, or on a folder's index.js, has to be written out in full after the conversion, and a name that only existed through extension inference now resolves to nothing."],
      ["The file exists — why can't Node find it?", "Check the spelling Node printed against the spelling on disk. Case differences fail on Linux and in containers even though they work on a macOS default filesystem, a trailing space is invisible in both, and a symlinked directory changes the base the resolver walks from. The printed path is the ground truth; compare it byte for byte."],
      ["What is the difference between MODULE_NOT_FOUND and ERR_MODULE_NOT_FOUND?", "MODULE_NOT_FOUND is the CommonJS loader, and its message usually carries a Require stack naming the files that asked in turn. ERR_MODULE_NOT_FOUND is the ES module resolver, and its message names the importing module inline. The code tells you which loader to reason about, and the two have different rules about extensions."],
      ["Can I make ESM behave like require?", "Not by configuration in the import itself. You can import with an explicit path, or use createRequire from node:module to call require for a CommonJS-only dependency. A bundler's resolver plugin can add extension inference at build time, but it changes the build, not the language's rules."],
    ],
    related: ["module-not-found-cant-resolve", "enoent-no-such-file-or-directory", "cannot-read-properties-of-undefined"],
  },

  /* ======================= 92 · ECONNRESET ======================= */
  {
    slug: "econnreset",
    code: "ECONNRESET",
    short: "read ECONNRESET / socket hang up",
    eyebrow: "Error 92 · TCP connection",
    title: "read ECONNRESET and socket hang up: Which Side Reset It",
    desc: "ECONNRESET is errno 104 from the kernel: the peer sent a reset instead of a clean close. What read, write and socket hang up each say about where it happened.",
    keywords: "econnreset, read econnreset, socket hang up, write econnreset, node econnreset, errno -104, keep-alive econnreset, nginx 499",
    h1: "ECONNRESET — the other side stopped answering and closed hard",
    lede: "The line is Error: read ECONNRESET, or in an HTTP client Error: socket hang up with code ECONNRESET, and it means one specific thing at the network layer: a TCP reset arrived. Not a clean close with a FIN — a reset, which tells the kernel to throw away whatever was in flight. That is why the error carries a syscall name: read when the reset arrived while waiting for bytes, write when the socket had already been torn down and the next send met it. The connection is gone either way, but which side set it and why is what the fix depends on, and the syscall field is the first clue.",
    definition: "ECONNRESET is the error for errno 104 on Linux (ECONNRESET in POSIX terms): the remote peer, or a device on the path, sent a TCP RST, so the connection ended with unread or unsent data discarded rather than closed gracefully.",
    quick: {
      head: "A reset arrived — the connection was destroyed, not closed politely",
      lines: [
        "<b>What you see:</b> <code>Error: read ECONNRESET</code> with <code>code: 'ECONNRESET'</code>, <code>errno: -104</code> and <code>syscall: 'read'</code>; over HTTP the same reset prints <code>socket hang up</code> with the same code and no errno.",
        "<b>What it means:</b> the peer sent RST. Data in flight on both sides is discarded, so a request may have been processed even though the client saw no response.",
        "<b>The usual cause:</b> the server crashed or killed the worker mid-request, an idle keep-alive connection was closed exactly as the client reused it, or a proxy or load balancer hit its own timeout.",
        "<b>The fix:</b> retry only idempotent work with backoff, keep the client's idle timeout shorter than the server's keep-alive window, and read the server log at the same timestamp before blaming the network.",
      ],
    },
    sections: [
      {
        h2: "What the kernel actually reported",
        blocks: [
          { p: "A TCP connection can end in two ways that look the same in application code and are not. A FIN is an orderly close: everything sent before it is delivered. An RST is an abort: the kernel discards the receive buffer and refuses further data. ECONNRESET is the second one, and Node turns it into an Error whose message starts with the syscall that met it." },
          { table: {
            head: ["Printed", "syscall", "What was happening"],
            rows: [
              ["<code>Error: read ECONNRESET</code>", "<code>read</code>", "The socket was open and waiting for data when the reset arrived — typically a response that never came."],
              ["<code>Error: write ECONNRESET</code>", "<code>write</code>", "A write went out after the peer had already reset; the local buffer was rejected."],
              ["<code>Error: socket hang up</code> (code ECONNRESET)", "HTTP layer", "node:http saw the connection end before a complete response; no errno is attached."],
              ["<code>Error: read EPIPE</code>", "<code>write</code>", "The peer closed its read side and the local process wrote again — a broken pipe, not a reset."],
            ],
          } },
          { p: "The HTTP client hides the difference on purpose: a request that got its headers and then lost the connection mid-body is not the same failure as one that never saw a status, but both are reported as socket hang up. The response object, when it exists, is the only evidence of which happened." },
          { note: "Both shapes were produced for this page on Node 22.14.0 with a local server. Calling <code>resetAndDestroy()</code> on the first byte printed <code>Error: read ECONNRESET</code> with code ECONNRESET, errno -104 and syscall read; destroying the socket under an in-flight http.request printed <code>socket hang up</code> with code ECONNRESET and no errno." },
        ],
      },
      {
        h2: "The four reasons a peer sends a reset",
        blocks: [
          { p: "A reset is deliberate at some layer, even when nobody wrote the word. These are the sources worth checking in order, because each one leaves a different trace." },
          { ul: [
            "<b>The process died.</b> A crash, an OOM kill or a deploy that stopped the container mid-request leaves the kernel to reset every open connection. The server log has an entry; the client only sees the reset.",
            "<b>A timeout above the application.</b> When a proxy, load balancer or gateway gives up, it commonly resets both legs rather than forwarding a 504. nginx's <code>keepalive_timeout</code> defaults to 75 s and it closes 1,000 requests per connection by default — a client that holds a connection longer than the server allows will race the close.",
            "<b>A keep-alive race.</b> The server decides an idle connection is done and sends FIN; the client, microseconds earlier, wrote a request onto it. The server's stack answers the unexpected data with RST, and the client sees ECONNRESET on a request it believed was healthy.",
            "<b>A middlebox with an opinion.</b> Firewalls, NAT tables and TLS-inspecting appliances drop state after their own idle period, and many send RST instead of FIN. The same request works when sent sooner and fails after a pause, which is the signature.",
          ] },
          { p: "Only the first and third leave a message on the server side. That is why the client-side error alone is rarely enough: the timestamp is the thing to carry to the server's log, and the syscall tells you whether the reset interrupted a read or a write." },
        ],
      },
      {
        h2: "Did the request happen? The question that decides the retry",
        blocks: [
          { p: "A reset tells you nothing about the other side's state. The server may have processed the request and died before answering, or never received it. For a read that is harmless; for a transfer or a payment it decides whether a retry double-charges." },
          { ol: [
            "Look for the request in the server's log by its id, path and timestamp, not by whether a response was sent.",
            "If the operation has an idempotency key, retry with the same key — the server can then recognise the repeat.",
            "If it does not, make the retry safe before making it automatic: a status read-back, or a unique constraint the second attempt cannot violate.",
            "Retry with exponential backoff and jitter, and cap the attempts; a reset storm retried tightly becomes an outage.",
          ] },
          { warn: "A retry loop around a non-idempotent POST is how one order becomes two. The connection error is a transport symptom; the safety question belongs to the application." },
        ],
      },
      {
        h2: "Why it appears after a quiet minute, and not under load",
        blocks: [
          { p: "The most confusing ECONNRESET reports are the ones from a service that works all day and fails after an idle period. That pattern points at a lifetime mismatch rather than at capacity: whichever layer has the shortest idle timeout closes first, and the layer above it has no way to know." },
          { table: {
            head: ["Layer", "Its own idle limit", "What the client sees"],
            rows: [
              ["Your HTTP client's pool", "Whatever keep-alive you configured", "It reuses a connection the server already closed."],
              ["nginx in front of the app", "<code>keepalive_timeout 75s</code>, 1,000 requests per connection", "A reuse that lands on a closing connection gets RST."],
              ["A cloud load balancer", "Usually shorter than the app's — often 60 s or less", "Idle resets that look like the app crashing."],
              ["A NAT or firewall", "Minutes to an hour, per vendor", "Resets after a pause, with no server-side log at all."],
            ],
          } },
          { p: "The remedy is arithmetic: set the client's idle timeout shorter than the tightest hop's, so the client closes first and never reuses a connection the other side has abandoned. Turning keep-alive off entirely works too, at the cost of a handshake per request." },
        ],
      },
      {
        h2: "Telling it apart from its neighbours",
        blocks: [
          { p: "Four connection errors share a shape and have four different fixes. The errno value is the fastest way to tell them apart, because Node reports it as the negative of the platform number." },
          { table: {
            head: ["Code", "errno (Linux)", "Meaning"],
            rows: [
              ["<code>ECONNRESET</code>", "104", "The peer sent RST; the connection was destroyed."],
              ["<code>ECONNREFUSED</code>", "111", "Nothing was listening at that address and port; the SYN got RST."],
              ["<code>ETIMEDOUT</code>", "110", "The SYN or the handshake went unanswered until the kernel gave up."],
              ["<code>EPIPE</code>", "32", "A write to a socket whose read side is already closed."],
              ["<code>EHOSTUNREACH</code>", "113", "No route to the host at this moment — often a network or firewall rule."],
            ],
          } },
          { fine: "The numbers above are Node's own os.constants.errno values on Linux, checked on Node 22.14.0. They are the platform's errno numbers negated, so the same code prints a different errno on Windows and none at all when the failure is raised by Node rather than by a system call." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which side sent the reset. The kernel reports that one arrived, not who wrote it: a server, a load balancer, a NAT device or a firewall all look identical from the socket. Nor can it say whether the request was processed, which is the only question that matters for a retry." },
          { p: "It also cannot separate a network fault from an application crash at the same instant. A reset at 14:02:11 during a deploy and a reset at 14:02:11 because the process ran out of memory are the same error on the client and different incidents on the server; only the server's own record distinguishes them." },
          { fine: "The two message shapes and the errno values on this page were produced on Node 22.14.0 on 12 December 2026; the keep-alive defaults are nginx's own documentation for the release current on that date." },
        ],
      },
    ],
    fix: {
      name: "Read the syscall, then fix the lifetime before adding a retry",
      intro: "Five steps: what the error says, whether the work happened, which layer timed out, the timeout arithmetic, and only then the retry policy.",
      steps: [
        ["Read syscall and errno together", "read means the reset interrupted a wait for data; write means the socket was already gone. errno -104 confirms ECONNRESET rather than a refused connection or a timeout."],
        ["Check whether the request reached the server", "Match the timestamp against the server log and any request id. If it was processed, the retry must carry an idempotency key rather than repeat the action blindly."],
        ["Compare the idle timeouts of every hop", "Client pool, proxy, load balancer and NAT each have one. The shortest decides where a connection dies; write the four values down instead of guessing."],
        ["Make the client close first", "Set the client's idle or keep-alive timeout below the tightest hop's, and refresh long-lived connections on a timer so they are never reused while closing."],
        ["Retry idempotent work with backoff", "Exponential backoff with jitter, a cap of three to five attempts, and a log line per attempt. A tight retry loop turns a reset into a self-inflicted outage."],
      ],
    },
    tools: [
      ["Timestamp converter", "Line up the client's reset time with the server's log in one timezone before concluding which side moved.", "/dev/timestamp-converter.html"],
      ["JSON formatter", "Read the response body that did arrive — a truncated JSON body is ECONNRESET's most common visible symptom.", "/dev/json-formatter.html"],
      ["UUID / hash generator", "Make a request id you can search for on both sides, and an idempotency key for the retry.", "/dev/uuid-hash.html"],
      ["Regex tester", "Turn a log line into fields — syscall, errno, peer — so one pattern covers every reset in the file.", "/dev/regex-tester.html"],
    ],
    faq: [
      ["Is ECONNRESET my code's fault?", "Usually not in the sense people mean: the reset came from the network path or the peer, not from a bug on the line that printed it. It can still be caused by your side, most often by reusing a kept-alive connection the server had already decided to close, which is a configuration problem you control."],
      ["Why does socket hang up have no errno?", "Because the HTTP client detects it at its own layer. Node's http client sees a connection end before the response completed and raises an error with code ECONNRESET and the message socket hang up; there is no failing system call at that moment to attach an errno to. The underlying cause is still a reset or a close."],
      ["Can a proxy cause ECONNRESET while returning 502?", "Yes. When a proxy cannot get a valid response from the upstream it may reset the client leg and, depending on configuration, still write a 502. The client's own error and the proxy's status are two views of the same event, so both logs are needed to read it."],
      ["Does retrying always fix it?", "No. A retry fixes a transient reset on an idempotent request. It cannot fix a server that crashes under that request, a payload the peer always rejects, or a timeout shorter than the work takes; those need the cause removed, not the attempt repeated."],
    ],
    related: ["err-connection-refused", "etimedout", "failed-to-fetch"],
  },

  /* ======================= 93 · ETIMEDOUT ======================= */
  {
    slug: "etimedout",
    code: "ETIMEDOUT",
    short: "connect ETIMEDOUT",
    eyebrow: "Error 93 · TCP timeout",
    title: "connect ETIMEDOUT: the 133 Seconds Behind a Silent Connect",
    desc: "ETIMEDOUT is errno 110: the kernel gave up on a connect after its SYN retries. Why it takes about two minutes, when the 'timeout' event is a different thing.",
    keywords: "etimedout, connect etimedout, errno 110, node etimedout, socket timeout event, esockettimedout, tcp syn retries",
    h1: "ETIMEDOUT — the connect went out and nothing came back",
    lede: "The line is Error: connect ETIMEDOUT 10.255.255.1:80, with code ETIMEDOUT, errno -110 and syscall connect. It does not mean slow: it means no answer at all. The kernel sent a SYN, retried on its own schedule, and after the last retry reported that the attempt expired. That is why the delay is measured in minutes rather than in the timeout you thought you set — the number in this error belongs to the operating system, not to your client's option, and the two are easy to confuse. This page shows where each number comes from and which one to change.",
    definition: "ETIMEDOUT is the error for errno 110 on Linux: a connect, send or receive waited through the kernel's own retry schedule without any response from the peer and expired, so no connection was ever established.",
    quick: {
      head: "Nothing answered — the connection attempt expired, it was not refused",
      lines: [
        "<b>What you see:</b> <code>Error: connect ETIMEDOUT 10.255.255.1:80</code> with <code>code: 'ETIMEDOUT'</code>, <code>errno: -110</code>, <code>syscall: 'connect'</code> — and, on this machine, 133.4 seconds after the attempt began.",
        "<b>What it means:</b> packets left and no reply came back. A refusal would have been immediate; this is silence, so a firewall, a routing rule or a dead host is dropping the SYN.",
        "<b>Not the same as a socket timeout:</b> <code>socket.setTimeout(6000)</code> fires a <code>timeout</code> event with no error and no code; it is your timer, not the kernel's.",
        "<b>The fix:</b> put your own connect deadline in front of the call, so a blackholed address fails in seconds instead of minutes, and read the route before retrying.",
      ],
    },
    sections: [
      {
        h2: "Two timeouts share the name, and only one is an error",
        blocks: [
          { p: "Node exposes both, and they behave nothing alike. One is the operating system deciding the attempt is over; the other is a timer on the socket that tells you it has been quiet. Confusing them produces code that waits two minutes for a failure it could have caught in five seconds." },
          { table: {
            head: ["Name", "Who owns it", "What you get"],
            rows: [
              ["<code>ETIMEDOUT</code>", "The kernel's TCP stack", "An error event with code ETIMEDOUT and errno -110, after the retry schedule ends."],
              ["<code>'timeout'</code> event", "<code>socket.setTimeout(ms)</code>", "An event only. The socket stays open, no error is raised, and nothing closes unless you do it."],
              ["<code>AbortSignal.timeout(ms)</code>", "The platform's fetch and timers", "A DOMException named TimeoutError when the signal fires — a deliberate abort, not a network error."],
              ["<code>ESOCKETTIMEDOUT</code>", "Some HTTP client libraries", "A library-level name for the same idea; it is not Node's error code."],
            ],
          } },
          { p: "The measurement on this page is the clearest way to see the difference: a <code>net.connect</code> to a blackholed address with <code>setTimeout(6000)</code> printed only the timeout event at 6,003 ms, with no code and no errno, while the same connect left alone raised <code>connect ETIMEDOUT</code> after 133.4 seconds." },
          { note: "If a library offers a connect timeout, use it and keep it short. Node's own <code>net.connect</code> has no connect deadline — the <code>timeout</code> option, where a library offers one, is implemented on top of the socket event and still needs a destroy to end the attempt." },
        ],
      },
      {
        h2: "Where 133 seconds comes from",
        blocks: [
          { p: "A TCP connect retries the SYN. Linux's default <code>tcp_syn_retries</code> is 6 on this machine, and the retries back off: roughly 1, 3, 7, 15, 31 and 63 seconds after the first attempt, which adds up to about two minutes before the stack gives up. The run above measured 133.4 seconds end to end, which is that arithmetic plus scheduling and any jitter." },
          { table: {
            head: ["Setting", "Value read on 12 December 2026", "What it controls"],
            rows: [
              ["<code>/proc/sys/net/ipv4/tcp_syn_retries</code>", "6", "How many times a SYN is retried before ETIMEDOUT."],
              ["<code>os.constants.errno.ETIMEDOUT</code> (Node 22.14.0)", "110", "The platform number behind errno -110."],
              ["Measured connect to a blackholed address", "133.4 s", "The whole schedule, observed once from start to error."],
            ],
          } },
          { p: "This is why the same code behaves differently in a container and on a laptop: the host's sysctl is inherited, and a tuned production host may give up in 20 seconds where a default kernel takes over two minutes. The client cannot tell which schedule it is on until it fails." },
        ],
      },
      {
        h2: "What silences a connect, in order of likelihood",
        blocks: [
          { p: "ETIMEDOUT is a statement about packets, and every cause below either drops the SYN or drops the reply. A refusal is the other case entirely: something was listening and said no immediately, which is ECONNREFUSED." },
          { ul: [
            "<b>A security group or firewall rule</b> that drops rather than rejects. Drop produces silence and this error; reject produces ECONNREFUSED and arrives at once.",
            "<b>An address that has no route</b> from this network — a private range reached from outside, or a subnet the container cannot see.",
            "<b>A host that is down or suspended</b> with no device left to answer for it, so nothing replies on its behalf.",
            "<b>A stateful middlebox</b> that accepted the flow earlier and lost it, then drops the new SYN as unexpected.",
            "<b>A wrong port with a filtered host</b> — the port matters less than whether anything answers at the address at all.",
          ] },
          { p: "The discrimination test is cheap: connect to a port that is certainly closed on a host you can reach. An immediate ECONNREFUSED proves the path is fine and the port is the issue; a silent two minutes proves the path is not delivering SYNs to anything that answers." },
        ],
      },
      {
        h2: "Setting a deadline you control",
        blocks: [
          { p: "Since the kernel's schedule belongs to the host, the deadline you can reason about has to be set above it. In Node the pattern is a race: start the connect, and destroy the socket when your own timer fires, carrying the reason so the caller can tell your timeout from the network's." },
          { ol: [
            "Decide the budget from the caller's side — a page request deserves three seconds, a background job can afford thirty.",
            "Start the connect and a timer together; on the timer, call <code>socket.destroy()</code> with a custom error, so the failure is attributable.",
            "Keep the kernel's ETIMEDOUT as the backstop, not as the plan; a two-minute default is longer than most request budgets.",
            "Log both: your deadline fired at 3 s, or the kernel's error at 133 s. The two tell you different things about the path.",
          ] },
          { warn: "Setting the socket timeout and expecting it to close the connection is the classic mistake. The event is a notification; without a destroy it will fire, and the connect will keep retrying behind it." },
        ],
      },
      {
        h2: "When the timeout is on the server's side of the story",
        blocks: [
          { p: "The same code appears when a server's send or a client's read gives up, not only on connect. Read the syscall: connect means no connection was made, read or write means it existed and went quiet." },
          { table: {
            head: ["syscall", "Where the wait was", "What to check"],
            rows: [
              ["<code>connect</code>", "Before the handshake completed", "Firewall, route, wrong host or port, the peer not running."],
              ["<code>read</code>", "Waiting for bytes on an open connection", "A slow upstream, a proxy that never answered, a half-open connection."],
              ["<code>write</code>", "Sending into a full window", "A peer that stopped reading, or a buffer far larger than the link allows."],
            ],
          } },
          { fine: "A connect that fails in 133 seconds and one that fails in 3 seconds are the same code and different incidents; the timestamp and the syscall are what separate them in a log." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you where the packets stopped. A local firewall, a cloud security group, a route blackhole and a dead host all produce silence, and the client sees the same error for each. It also cannot tell you whether the service is healthy: a working service behind a dropped rule looks exactly like one that is down." },
          { p: "Nor does the elapsed time prove anything about the far end's speed. The number is your host's retry schedule, so two machines checking the same dead address can report different durations and neither says the peer is slow — only absent." },
          { fine: "Measured on Node 22.14.0 against 10.255.255.1:80 on 12 December 2026, with tcp_syn_retries read from the same host; a different kernel or sysctl will produce a different duration for the same silence." },
        ],
      },
    ],
    fix: {
      name: "Put a deadline in front of the connect, then read the path",
      intro: "Five steps: confirm it is silence rather than a refusal, set a deadline you own, then work out which hop is dropping the packets.",
      steps: [
        ["Read syscall and code together", "connect with ETIMEDOUT is a silent SYN. ECONNREFUSED at the same address is an immediate answer, and read or write with ETIMEDOUT means a connection existed first."],
        ["Time the failure", "A failure near two minutes is the kernel's SYN schedule; one at your own budget is your timer. The duration tells you which timer fired."],
        ["Set a connect deadline above the call", "Race the connect against your own timer and destroy the socket when it fires, so a blackholed address fails inside the request budget."],
        ["Probe the path from the same host", "Connect to a known-closed port on a reachable host: an immediate refusal proves the route works, and silence moves the suspicion to rules between you and the target."],
        ["Fix the layer that drops", "Open the security group or firewall for the port, correct the route, or move the client to a network that can reach the address — and keep the deadline in place for the next time."],
      ],
    },
    tools: [
      ["Timestamp converter", "Put the connection attempt and the failure on one clock when the two logs come from different hosts.", "/dev/timestamp-converter.html"],
      ["Regex tester", "Extract syscall, address and elapsed time from a stack trace so one pattern covers every timeout in a log.", "/dev/regex-tester.html"],
      ["JSON formatter", "Read a health endpoint's payload when the connect succeeds but the check behind it is the thing that is slow.", "/dev/json-formatter.html"],
      ["Diff checker", "Compare the two hosts' configurations — one that fails in 20 seconds and one that fails in 133 — before changing either.", "/dev/diff-checker.html"],
    ],
    faq: [
      ["Why did ETIMEDOUT take over two minutes when my timeout is set to five seconds?", "Because the two are not the same timer. Your five seconds is a JavaScript timer on the socket that emits a timeout event and changes nothing by itself; the two minutes are the kernel's SYN retry schedule, which runs whether or not your event fired. Destroy the socket when your timer fires if you want the shorter deadline to be the real one."],
      ["What is the difference between ETIMEDOUT and ECONNREFUSED?", "A refusal is an answer: the host replied with a reset because nothing was listening on that port, so it arrives at once. ETIMEDOUT is silence: nothing replied at all, and the kernel ran out of retries. The first points at the port or the process; the second points at a firewall, a route, or a host that is not there."],
      ["Does ETIMEDOUT mean the server is down?", "Not necessarily. A host can be up and healthy while a security group, a route or a middlebox drops the packets, which produces the same silence from outside. Checking from a different network, or against a port that must answer, is what separates a dead host from a blocked path."],
      ["Should I just raise the timeout?", "Raising it makes the wait longer without making the failure useful. A connect that will never complete should fail inside the caller's budget; the fix is to shorten the deadline you control and correct the path, not to give the kernel more minutes to be ignored."],
    ],
    related: ["econnreset", "err-connection-refused", "solana-rpc-504-gateway-timeout"],
  },

  /* ======================= 94 · 413 ======================= */
  {
    slug: "http-413-payload-too-large",
    code: "413",
    short: "413 Payload / Content Too Large",
    eyebrow: "Error 94 · HTTP status",
    title: "413 Payload Too Large or Content Too Large: Which Limit",
    desc: "413 means a server refused a request body over its limit. It is named Payload Too Large in RFC 7231 and Content Too Large in RFC 9110, and the limit lives in one layer.",
    keywords: "413 payload too large, 413 content too large, request entity too large, nginx client_max_body_size, express json limit 100kb, entity.too.large, body too large upload",
    h1: "413 — the body was larger than one layer agreed to read",
    lede: "The response is HTTP/1.1 413 Payload Too Large, or 413 Content Too Large on a server built to the newer standard, and in nginx's body it still says Request Entity Too Large. Three phrases, one status code, and one meaning: the request body exceeded a limit that some layer enforces. HTTP itself has no such limit — a status code is not a size. The limit belongs to a proxy, a framework's body parser, or the application's own check, and finding which one set it is the whole job. This page works through the layers in the order a request meets them, with the default each one ships.",
    definition: "413 is the HTTP status code for a request the server refuses because its content is larger than the server is willing or able to process; RFC 9110 calls it Content Too Large and the earlier RFC 7231 called it Payload Too Large.",
    quick: {
      head: "A layer refused the body — the status does not say which one",
      lines: [
        "<b>What you see:</b> <code>413 Payload Too Large</code>, <code>413 Content Too Large</code> or <code>413 Request Entity Too Large</code>, sometimes with an HTML error page from the proxy rather than your app's JSON.",
        "<b>What it means:</b> a body larger than a configured maximum arrived. The request may not have reached your code at all, which is why your own logs are empty.",
        "<b>Where the limit usually is:</b> a proxy (<code>client_max_body_size</code>, 1m by default in nginx) or a body parser (<code>express.json()</code>, 100kb by default) — and Node's own http server has none.",
        "<b>The fix:</b> find the layer from the response's server header and body shape, raise the limit there if the size is legitimate, and otherwise compress or stream the payload instead of sending it whole.",
      ],
    },
    sections: [
      {
        h2: "One code, three names",
        blocks: [
          { p: "The status code 413 has been stable since HTTP/1.1; its reason phrase has not. RFC 2068 and RFC 2616 called it Request Entity Too Large, RFC 7231 called it Payload Too Large, and RFC 9110 renamed it Content Too Large to match the vocabulary that replaced entity with content." },
          { table: {
            head: ["Standard", "Name", "The sentence that defines it"],
            rows: [
              ["RFC 9110 §15.5.14", "413 Content Too Large", "The server is refusing to process a request because the request content is larger than the server is willing or able to process."],
              ["RFC 7231 §6.5.11", "413 Payload Too Large", "The server is refusing to process a request because the request payload is larger than the server is willing or able to process."],
              ["nginx documentation", "413 Request Entity Too Large", "The phrasing nginx's own directive text uses when client_max_body_size is exceeded."],
            ],
          } },
          { p: "The rename matters for search and for nothing else: the code is 413 either way, and a server built to either standard will accept a properly sized retry. But it explains why the same failure produces three different sentences in three different tickets." },
          { note: "RFC 9110 also says the server MAY terminate the request when the protocol allows, and SHOULD send Retry-After when the condition is temporary. A 413 that arrives with Retry-After is telling you the size limit is a rate or capacity issue rather than a fixed rule." },
        ],
      },
      {
        h2: "The limit is in a layer, and the layers differ",
        blocks: [
          { p: "A request body passes through several components before your function sees it, and any of them can refuse it. Their defaults are wildly different, which is why the same upload works locally and fails in production." },
          { table: {
            head: ["Layer", "Default limit", "What it does at the limit"],
            rows: [
              ["Node's own http server", "None", "Accepted a 2,097,152-byte POST in a run for this page; it streams the body to your handler."],
              ["Express with express.json()", "102,400 bytes (100kb)", "Answered 413 with err.limit 102400 and err.length 204808 in a run here."],
              ["body-parser's own error", "—", "status 413, type 'entity.too.large', with the limit and the actual length attached."],
              ["nginx", "<code>client_max_body_size 1m</code>", "Returns 413 before the request reaches the app; the response body is nginx's, not yours."],
              ["A CDN or API gateway", "Vendor default, often a few megabytes", "Usually answers before the origin sees anything, and often logs it in its own console."],
            ],
          } },
          { p: "The Node row surprises people: a bare http server has no body cap, so a service that never adds a parser accepts a body as large as the client will send until memory runs out. The 413 in that stack comes from the framework or the proxy in front of it, which is also why changing the app's configuration can have no effect on the error." },
        ],
      },
      {
        h2: "Reading the error your framework raises",
        blocks: [
          { p: "When a body parser refuses, it usually gives you a structured error rather than a bare status. In body-parser, the middleware behind express.json and express.urlencoded, that error carries the limit and the length, which is everything needed to decide whether to raise the cap or change the client." },
          { ul: [
            "<b><code>err.status</code></b> — 413, so a generic error handler can map it straight to the response.",
            "<b><code>err.type</code></b> — <code>'entity.too.large'</code>, which separates it from a parse failure (<code>'entity.parse.failed'</code>) that also arrives as a 4xx.",
            "<b><code>err.limit</code></b> — the byte ceiling in force, for example 102400.",
            "<b><code>err.length</code></b> — the size actually received, for example 204808.",
          ] },
          { p: "The measured pair from the run behind this page is the useful part: a 204,808-byte JSON body to an express 4.22.3 route with express.json() produced 413, type entity.too.large, limit 102400, length 204808, message request entity too large. Two numbers that answer the question the status alone raises." },
          { warn: "A custom error handler that swallows the middleware's error and returns a generic 500 turns a diagnosable 413 into a mystery. Check err.status first, before any branch that writes its own status." },
        ],
      },
      {
        h2: "Why the body is bigger than you measured",
        blocks: [
          { p: "The number the client thinks it sent and the number the server counts are rarely the same. Each transformation on the way adds bytes, and the limit applies to what arrives, not to what you meant to send." },
          { table: {
            head: ["What you sent", "What the server counts", "Why"],
            rows: [
              ["A 900 KB image in a multipart form", "Over 900 KB plus boundaries and headers", "Each part repeats its own Content-Disposition and Content-Type lines."],
              ["A 700 KB image as a base64 field", "About 933 KB", "Base64 encodes 3 bytes as 4 characters, a third more before the JSON quotes."],
              ["A JSON array of 200 rows", "The rows plus keys, quotes and commas", "JSON repeats every property name in every object."],
              ["A file streamed with chunked encoding", "The file, with no Content-Length", "Some proxies buffer the whole body to know its size, and refuse it at their own cap."],
            ],
          } },
          { p: "The base64 row is the one that catches uploads through JSON APIs: a limit of 1 MB set to protect memory is really a 750 KB file limit, and a client that checks its own file size will believe it is under." },
        ],
      },
      {
        h2: "The fix, in the order that keeps the limit honest",
        blocks: [
          { p: "Raising the limit is sometimes right and always the second step. The first is establishing which layer refused, because a client-side change is wasted if the proxy is the one saying no, and a proxy change is wasted if the parser is." },
          { ol: [
            "Identify the layer from the response: a proxy's 413 has the proxy's server header and an HTML body; a framework's usually has JSON and your app's own headers.",
            "Measure the body in bytes at the client, not the file size, and compare it with the limit the error reports.",
            "If the size is legitimate, raise the limit at that layer — client_max_body_size in nginx, the limit option in the parser — and record the new number in both places.",
            "If it is not, shrink before sending: compress an image, split the batch, or upload directly to object storage and send the key instead of the bytes.",
            "Return a clear 413 from your own code for the sizes you do enforce, with Retry-After only when the limit really is temporary.",
          ] },
          { fine: "Two limits usually exist at once — the proxy's and the parser's — and the smaller one wins. Raising only the larger changes nothing, which is the most common outcome of an afternoon spent on this error." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you the limit. 413 is a refusal, not a measurement: the number lives in the configuration of whichever layer refused, and a server is free to enforce different limits per route, per content type or per user. Without the layer's own error detail, the response says only that the threshold was crossed." },
          { p: "It also cannot tell you whether the body was read. Some servers terminate the request when the limit is hit, some read and discard the rest, and some close the connection — which decides whether a client retry is safe and whether the client saw a partial write succeed." },
          { fine: "The RFC text quoted here is from rfc-editor.org, and the two default limits are the vendors' own documentation; the Node and express results were run on this machine on 12 December 2026 and will move with the framework's next major version." },
        ],
      },
    ],
    fix: {
      name: "Find the layer that refused, then change the number that refused it",
      intro: "Five steps from the response back to the configuration, with the payload reduced before the limit is raised.",
      steps: [
        ["Read the response's server header and body shape", "An HTML 413 with a proxy's server header means the app never ran. A JSON 413 with your own headers means a parser in your code refused it."],
        ["Compare the byte count with the limit", "Measure the encoded body, not the file: base64 adds a third and multipart adds headers. The parser's err.limit and err.length give both numbers when it is the one that refused."],
        ["Raise the limit at the smallest layer", "Set client_max_body_size on the proxy and the limit option on the parser, and make the smaller of the two the one you document."],
        ["Shrink or stream the payload instead", "Compress images, split batches, or upload to object storage and pass a reference. A body that never approaches the limit cannot hit it."],
        ["Answer with your own 413 where you enforce a size", "Return a machine-readable error naming the limit, and reserve Retry-After for limits that are genuinely temporary."],
      ],
    },
    tools: [
      ["Image compressor", "Resize a photo before upload instead of raising a limit to fit a file that did not need to be that large.", "/dev/image-compressor.html"],
      ["PDF merge", "Combine or trim documents in the tab so the upload is one small file rather than several large ones.", "/dev/pdf-merge.html"],
      ["Base64 encoder", "See how much a base64 field adds to a JSON upload before the server counts it.", "/dev/base64-url.html"],
      ["JSON formatter", "Inspect the payload and the error body — a parser's 413 carries limit and length as JSON fields.", "/dev/json-formatter.html"],
    ],
    faq: [
      ["Is 413 a client error or a server error?", "It is a 4xx, so it is reported as a client error, but the limit is the server's choice. The same body can be refused by one deployment and accepted by another, and the honest read is that the request was refused on size rather than that the request was malformed."],
      ["Why does nginx say 413 Request Entity Too Large while my app returns JSON?", "Because nginx refused before proxying. Its client_max_body_size defaults to 1m and it answers with its own HTML error page, which never reaches your framework. Raising the parser's limit in the app has no effect on that response."],
      ["Should I just raise the limit to a gigabyte?", "No. The limit exists so that one request cannot exhaust a worker's memory, and body-parser's own documentation warns that large limits increase memory use and response time. Raise it to the size the route legitimately needs and move large files to a direct-to-storage upload."],
      ["What is the difference between 413 and 414?", "413 is about the body; 414 URI Too Long is about the target URI, usually a query string a client accidentally built into a GET. A POST with a long query string can produce either, which is why the URL and the body are worth measuring separately."],
    ],
    related: ["http-405-method-not-allowed", "rpc-429-rate-limit", "rpc-403-forbidden"],
  },

  /* ======================= 95 · 405 ======================= */
  {
    slug: "http-405-method-not-allowed",
    code: "405",
    short: "405 Method Not Allowed",
    eyebrow: "Error 95 · HTTP status",
    title: "405 Method Not Allowed: the Allow Header Is the Answer",
    desc: "405 means the path exists but the method does not. RFC 9110 requires an Allow header in the response, which is why a 405 without one is the first clue it came from a proxy.",
    keywords: "405 method not allowed, allow header, 405 vs 404, 405 vs 501, options preflight 405, post to get endpoint, method not allowed nginx",
    h1: "405 — the resource is there, the method is not",
    lede: "The response is 405 Method Not Allowed, and the sentence to hold on to is the one in RFC 9110: the method was known to the origin server but is not supported by the target resource. That is a narrower statement than it sounds. The path exists — otherwise this would be a 404 — and the server understands the verb — otherwise this would be a 501. What failed is the pairing. The standard also requires something most error pages never show: an Allow header listing what the resource does accept. When it is missing, that absence is itself evidence about which layer answered.",
    definition: "405 is the HTTP status code for a request whose method is known to the server but not supported by the target resource; the response must carry an Allow header listing the methods the resource does support.",
    quick: {
      head: "The URL is fine and the verb is fine — this pair is not",
      lines: [
        "<b>What you see:</b> <code>405 Method Not Allowed</code>, and in a correct response an <code>Allow</code> header such as <code>Allow: GET, HEAD</code> naming what the resource does accept.",
        "<b>What it means:</b> the resource exists and the server implements the method somewhere — just not at this path. A 404 would mean no such path; a 501 would mean no such method anywhere.",
        "<b>Where it comes from:</b> a route declared for one method, a static file server refusing POST, or a proxy rule that permits only some verbs.",
        "<b>The fix:</b> send a method from Allow, add the route the client is actually calling, or handle OPTIONS when the 405 is a failing CORS preflight.",
      ],
    },
    sections: [
      {
        h2: "What the standard says, exactly",
        blocks: [
          { p: "RFC 9110 §15.5.6 defines three things at once: the meaning, a requirement on the server, and a warning about caches. The requirement is the useful one, because it turns the response into a discovery mechanism." },
          { ul: [
            "<b>The method is known</b> to the origin server — the server understands the verb, so this is not a parsing failure.",
            "<b>But not supported</b> by this target resource — the path is addressed, and no handler for the pair exists.",
            "<b>The server MUST generate an Allow header</b> listing the methods the resource currently supports.",
            "<b>The response is heuristically cacheable</b> unless the method's definition or explicit cache controls say otherwise.",
          ] },
          { p: "That third line is the diagnostic. If a 405 arrives with <code>Allow: GET, HEAD</code>, the server is telling you precisely what to send; if it arrives with no Allow at all, the response probably did not come from a server that implements the standard — which in practice means a proxy, a CDN or a static file server wrote it." },
          { note: "The cacheability point is easy to miss and expensive: a shared cache may store a 405 and replay it for a URL whose methods later changed. When a deployment adds the missing method and clients still see 405, look at a cache before looking at the code." },
        ],
      },
      {
        h2: "Why you often get 404, 501 and 403 instead",
        blocks: [
          { p: "Half the difficulty with this status is that many stacks never send it. The same wrong method produces four different answers depending on which framework or proxy met it, and each answer suggests a different — often wrong — fix." },
          { table: {
            head: ["Answer", "Who sends it", "What it means about the route"],
            rows: [
              ["<code>404 Not Found</code>", "Express 4.22.3, as measured here", "The path matched no route for that method, so the router fell through to the not-found handler. No Allow header."],
              ["<code>501 Not Implemented</code>", "python3 -m http.server 3.12.16, as measured here", "The server had no handling for the verb at all — its body read Unsupported method ('POST')."],
              ["<code>403 Forbidden</code>", "Proxies and WAFs", "A rule rejected the request before routing; the method may be fine and the rule is the problem."],
              ["<code>405</code>", "Frameworks that route by method, and static file servers", "The path exists, the verb is not allowed there — the standard's own case."],
            ],
          } },
          { p: "The run behind the first row is worth stating plainly: an express 4 route declared with app.get('/api/thing') answered 200 to GET, then 404 with no Allow header to POST and PUT. Express does not implement the standard's 405 for a route that exists under another method, so a client debugging by status code alone will chase a missing URL that is not missing." },
        ],
      },
      {
        h2: "The five situations that produce a real 405",
        blocks: [
          { p: "When the status is genuinely 405, the cause is one of a small set. Each is visible in a different place, so the order below is the order that finds it fastest." },
          { ol: [
            "<b>A form or client posting to a read-only endpoint</b> — an HTML form defaults to GET; a fetch that forgot <code>method: 'POST'</code> sends GET; a link sends GET to a path that expects POST.",
            "<b>A static file server with a write request</b> — asking nginx or S3 for a POST or PUT on a path it serves as an object.",
            "<b>A route that exists under another method</b> — <code>/api/orders</code> defined for POST and called with PATCH.",
            "<b>A proxy or API gateway allow-list</b> — the verb is dropped at the edge even though the origin supports it.",
            "<b>A CORS preflight</b> — the browser sends OPTIONS first, and the route answers 405 because no OPTIONS handler exists, so the real request never happens.",
          ] },
          { p: "The last one is the most misread, because the visible failure in the browser is a CORS error rather than a 405; the 405 is only in the Network tab. A route that works from curl and fails from a browser is usually this." },
        ],
      },
      {
        h2: "Reading the response like a diagnostic",
        blocks: [
          { p: "Three fields in the response narrow the cause before any code is read. They are cheap to look at and each eliminates half the possibilities." },
          { table: {
            head: ["Look at", "If it says", "It means"],
            rows: [
              ["<code>Allow</code> header", "GET, HEAD, OPTIONS", "The resource is read-only from this server's view; the client is writing where it must read."],
              ["<code>Allow</code> header", "absent", "Probably a proxy, CDN or static server, or a framework that does not implement the requirement."],
              ["<code>Server</code> header", "nginx, cloudfront, envoy", "The refusal may be at the edge; the origin's own logs will be empty."],
              ["Response body", "HTML error page or JSON", "HTML from an edge component, JSON from your app — the shape names the layer."],
            ],
          } },
          { p: "An OPTIONS request to the same URL, sent deliberately, is the other half: an <code>Allow</code> in that reply is the server stating its own method list, which is exactly what the client should have been told by the 405." },
          { fine: "OPTIONS is not universally permitted: some proxies block it, and some frameworks answer 405 to OPTIONS itself, which is why the preflight case exists at all." },
        ],
      },
      {
        h2: "The fix depends on which of the two things is wrong",
        blocks: [
          { p: "There are only two honest fixes: change the request, or change what the resource accepts. Choosing between them is a question about intent, not about the error." },
          { ul: [
            "<b>If the client is wrong</b>, send the method from Allow. A form that should POST gets <code>method=\"post\"</code>; a fetch that should send a body gets its method and Content-Type set together.",
            "<b>If the server is wrong</b>, add the handler for that method at that path — and make sure the router's method table, not a catch-all, is what answers.",
            "<b>If it is a preflight</b>, answer OPTIONS on the route with the Access-Control-Allow-Methods list that includes the real verb, and let the browser retry.",
            "<b>If it is an edge rule</b>, allow the verb at the proxy or gateway, then confirm the origin's own log now shows the request arriving.",
          ] },
          { warn: "Do not answer every method with 200 to make the error disappear: a GET handler wired to a POST route will run write logic on a request that carried no body, which converts a clear 405 into a corrupt record." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the URL is the one you meant. A 405 proves the path resolved to a resource, not that it resolved to the resource the client intended: a typo that lands on another route with a single method answers 405 as readily as the correct URL does." },
          { p: "It also cannot tell you who answered. Without an Allow header and with a proxy's server header, the origin may never have seen the request; the same status from your own framework means the route table was consulted. The headers decide which of those stories you are in." },
          { fine: "The framework behaviours quoted here were run on 12 December 2026 against express 4.22.3 and Python 3.12.16; both change across versions, so re-check the version in front of you before concluding a framework cannot send 405." },
        ],
      },
    ],
    fix: {
      name: "Read Allow, then change the request or the route",
      intro: "Five steps: confirm the status came from the origin, learn the allowed set, and change whichever side is wrong.",
      steps: [
        ["Check who answered", "A proxy's server header and an HTML body mean the origin may never have seen the request. Your own JSON error body means the route table was consulted."],
        ["Read the Allow header", "If it lists methods, send one of them. If it is absent, treat the response as coming from a layer that does not implement 405's requirement and check the edge configuration."],
        ["Send OPTIONS to the same URL", "The reply's Allow is the server stating its own method list. Some proxies and frameworks block OPTIONS, and that is itself informative."],
        ["Change the client or the server, not the status", "Fix the method on the request, or add the handler for that method at that path. Do not wire a write verb into a read handler to silence the error."],
        ["For a CORS preflight, answer OPTIONS", "Return Access-Control-Allow-Methods including the real verb and Access-Control-Allow-Headers for the headers the request sends, so the browser can make the real request."],
      ],
    },
    tools: [
      ["JSON formatter", "Read the error body and the OpenAPI document that lists which methods each path actually declares.", "/dev/json-formatter.html"],
      ["Regex tester", "Scan a route table or an access log for the path with a pattern, to see which methods were registered and which arrived.", "/dev/regex-tester.html"],
      ["Diff checker", "Compare the same request against staging and production, where one has an Allow header and the other does not.", "/dev/diff-checker.html"],
      ["Base64 encoder", "Decode a Basic Authorization header to rule the credentials out before blaming the method.", "/dev/base64-url.html"],
    ],
    faq: [
      ["Why do I get 405 instead of 404 when the URL is right?", "Because the URL is right: 405 says the resource exists and only the method is unsupported, while 404 says no resource was found at that path. If you expected 404 and got 405, the path is matching a resource you may not know about."],
      ["Why is there no Allow header in my 405?", "Either the response came from a component that does not implement the requirement — a proxy, a CDN, a static file server, or a framework that maps the case itself — or it came from a framework whose 405 path does not set the header. RFC 9110 requires it of an origin server, so a missing one is a bug worth reporting."],
      ["Can a 405 break CORS even though the endpoint works in curl?", "Yes. The browser sends an OPTIONS preflight first, and if the route has no OPTIONS handler the server may answer 405, which fails the preflight and prevents the real request. The endpoint can be perfectly reachable by curl and unreachable from a page."],
      ["Is 405 ever temporary?", "The status is about capability, not capacity, so a 405 normally means the method is not allowed at all. A configuration change, a deploy that adds the route, or a cache holding an old 405 are the ways it changes — not waiting."],
    ],
    related: ["http-413-payload-too-large", "rpc-403-forbidden", "cors-missing-allow-origin"],
  },
  /* ======================= 96 · window is not defined ======================= */
  {
    slug: "window-is-not-defined",
    code: "window",
    short: "ReferenceError: window is not defined",
    eyebrow: "Error 96 · JavaScript runtime",
    title: "ReferenceError: window is not defined — Where It Ran",
    desc: "window is not defined is a ReferenceError from a context with no browser: Node, a worker, a prerender. typeof is safe, a bare reference is not, and the fix is at import time.",
    keywords: "window is not defined, referenceerror window is not defined, nextjs window is not defined, document is not defined ssr, window is not defined jest",
    h1: "window is not defined — there is no browser in this context",
    lede: "The line is ReferenceError: window is not defined, and it is the most literal error in JavaScript: the code asked for a global named window, and the runtime executing it has none. That happens wherever the DOM is absent — a Node script, a worker, a server render, a prerender at build time, a test running in the node environment. The error is precise about what is missing and silent about why the file was loaded there, which is the part that takes the work. Two changes close nearly every case: ask with typeof before touching the global, and move the browser-only work to a point where the browser is the thing running it.",
    definition: "window is not defined is a ReferenceError raised when JavaScript code reads the identifier window in a runtime that has no browser global object, such as Node or a server-side render.",
    quick: {
      head: "The scope that ran this line has no window, and typeof is the safe way to ask",
      lines: [
        "<b>What you see:</b> <code>ReferenceError: window is not defined</code>, and usually a stack that names the module the server loaded rather than the component the user clicked.",
        "<b>What it means:</b> the line ran in Node, a worker, a prerender or a test environment. The browser global exists only where a document exists.",
        "<b>The safe check:</b> <code>typeof window !== 'undefined'</code> answers 'undefined' instead of throwing for an undeclared name; a bare <code>window.location</code> throws.",
        "<b>The fix:</b> guard the module-level code, move the work into an effect or a mounted hook, or import the browser-only module lazily so it is never evaluated on the server.",
      ],
    },
    sections: [
      {
        h2: "What the error is, in the engine's own terms",
        blocks: [
          { p: "A ReferenceError is what the engine raises when a name cannot be resolved in any scope on the chain, including the global object. In a browser, window is a property of that global object, so the identifier resolves. In Node the global object is globalThis, which has no window property, so the same source line cannot resolve the name and throws before any of your logic runs." },
          { table: {
            head: ["Expression", "In Node 22.14.0", "Why"],
            rows: [
              ["<code>typeof window</code>", "<code>'undefined'</code>", "typeof does not throw on an unresolvable name; it answers with the string."],
              ["<code>window</code>", "<code>ReferenceError: window is not defined</code>", "Resolving the identifier fails, so evaluation stops."],
              ["<code>globalThis.window</code>", "<code>undefined</code>", "A property read on an existing object is not an error; it simply has no value."],
              ["<code>globalThis.window = {...}</code>", "The shim exists", "After the assignment the identifier resolves, which is why shims look like a fix."],
            ],
          } },
          { note: "Both readings were produced for this page on Node 22.14.0, and the shim was confirmed to make a later window.location read print a value. That is the trap: a shim makes the error disappear without making the code run in a browser." },
        ],
      },
      {
        h2: "The five places this code actually runs",
        blocks: [
          { p: "The error is about context, so the question is which context loaded the module. These are the ones that produce it, in the order they usually appear." },
          { ul: [
            "<b>A server-side render.</b> The framework renders the page in Node so the first paint has HTML; every module the page imports is evaluated there, including ones that touch window at the top level.",
            "<b>A static prerender at build time.</b> Same rule, earlier: the build machine has no browser either, and the failure appears as a failed build rather than a broken page.",
            "<b>A test in the node environment.</b> A unit test that imports a component to assert its markup evaluates the module before any DOM exists, unless the test declares a browser-like environment.",
            "<b>A worker.</b> A web worker has self and no window, so a shared module that assumed window breaks only when a worker imports it.",
            "<b>A plain Node script or CLI.</b> Code copied from a browser example reads window.location for a base URL; in Node there is neither.",
          ] },
          { fine: "The stack trace names the module and the line, not the reason it was loaded. Reading the first three frames usually answers that: a render function, a build entry, or a test file." },
        ],
      },
      {
        h2: "Module top level is the wrong place for browser work",
        blocks: [
          { p: "Most of these errors are one design decision away. A module's top level runs when the module is first imported, which in a server render is during the request — long before any browser exists — and once per process rather than once per page. Anything that reads window there commits the module to being browser-only." },
          { table: {
            head: ["Written at module top level", "What it commits you to", "Where it belongs instead"],
            rows: [
              ["<code>const w = window.innerWidth</code>", "The module can only be imported in a browser", "A resize handler inside an effect or a mounted hook."],
              ["<code>localStorage.getItem('k')</code>", "A server import throws, and the value is shared per process", "A read after mount, guarded by typeof, or a client-only store."],
              ["<code>document.getElementById('root')</code>", "The server has no document and no element", "An effect that runs once the DOM exists."],
              ["<code>new AudioContext()</code>", "The constructor is missing on the server", "Inside the click handler that starts playback."],
            ],
          } },
          { p: "The exception is a module that genuinely cannot exist without a browser, such as a canvas chart library. Those should be imported lazily at the point of use, so the server render never evaluates them; a dynamic import inside an effect is enough in most frameworks." },
        ],
      },
      {
        h2: "The three fixes, and what each one promises",
        blocks: [
          { p: "Each fix answers a different question, and choosing the wrong one produces code that works and misleads." },
          { ol: [
            "<b>Guard the read.</b> <code>if (typeof window !== 'undefined')</code> around the module-level code. The module stays importable everywhere, at the cost of running nothing on the server — so a value computed there is undefined during the render.",
            "<b>Move the work.</b> Put it in an effect, a mounted hook or a DOMContentLoaded listener, so it runs only where a document exists. This is the fix when the work is genuinely browser work.",
            "<b>Import lazily.</b> Load the browser-only module with a dynamic import at the moment of use, so neither the server render nor the build ever evaluates it.",
          ] },
          { warn: "A fourth option that looks like a fix — defining a fake window — makes the module evaluate on the server and produce values that describe no real screen. The page then hydrates against markup computed from invented numbers, a subtler bug than the error it silenced." },
        ],
      },
      {
        h2: "Why the same component works on one route and not another",
        blocks: [
          { p: "A page that renders on the client only never evaluates its imports on the server, while a page that is prerendered or server-rendered does. That is why a component can work for weeks and then fail when a route is added to the prerender list, or when a link makes it reachable at build time." },
          { ul: [
            "<b>Prerender lists</b> decide which modules the build evaluates; a new static route is a new chance to hit this error.",
            "<b>A shared layout</b> is imported by every page, so its top-level code runs in the strictest context the app has.",
            "<b>A test added later</b> imports a component that was only ever exercised through a browser before.",
          ] },
          { fine: "When the error appears only in CI, check which step ran it: a build, a prerender and a unit test are three different runtimes and only one of them may be new." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which import pulled the module in, only that the module ran somewhere without a window. A dependency three levels deep can import a browser-only library and land on your component's stack frame. Nor can it separate a genuine browser-only need from a convenience: a value read from window at the top level and a value read inside a click handler produce the same error and want different fixes." },
          { p: "And it says nothing about hydration. A module that guards every read can still render differently on server and client, which produces a mismatch warning rather than this error — a separate problem with a separate cause." },
          { fine: "The Node readings on this page were taken on 22.14.0 on 12 December 2026; a worker or an edge runtime shows the same message with a different stack, because the missing global is the same one." },
        ],
      },
    ],
    fix: {
      name: "Ask with typeof, then move the work to where a document exists",
      intro: "Five steps from the stack trace to a fix that keeps the module importable in every runtime.",
      steps: [
        ["Read the stack trace for the loader", "The first frames name the render function, the build entry or the test file that imported the module — that is the context with no window."],
        ["Find the browser read at module level", "Search the file for window, document, localStorage and navigator outside any function; a top-level read runs on import, in whatever runtime imported it."],
        ["Guard it with typeof, not a bare reference", "typeof window !== 'undefined' is safe on an undeclared name; window.location in a condition is not, because the read happens before the test."],
        ["Move the work into an effect or a mounted hook", "Anything that measures layout, plays audio or reads storage belongs after mount, where the browser is the thing executing it."],
        ["Import browser-only modules lazily", "Use a dynamic import inside the effect so the server render and the build never evaluate a module that cannot exist without a DOM."],
      ],
    },
    tools: [
      ["Regex tester", "Find every top-level window, document and localStorage reference in a file set with one pattern.", "/dev/regex-tester.html"],
      ["Diff checker", "Compare the browser bundle with the server bundle to see which module was pulled into both.", "/dev/diff-checker.html"],
      ["JSON formatter", "Read the error payload a framework logs with a render failure, including the component stack.", "/dev/json-formatter.html"],
      ["Base64 encoder", "Decode an inline source map to find the original line a minified stack frame points at.", "/dev/base64-url.html"],
    ],
    faq: [
      ["Why does window exist in my browser test but not in CI?", "Because the two run in different environments. A browser test runs in a real page or a simulated one; CI may run the same file in Node with no DOM. Declaring that environment is part of the test setup, and a test file added without it runs in the strictest default the runner has."],
      ["Is defining global.window a valid fix?", "It makes the error stop and is almost never the fix. A fake window answers questions about a screen that does not exist, so any value computed from it during a server render is invented, and the page then hydrates against markup built from those invented numbers. Guard or move the code instead."],
      ["Why does document is not defined appear alongside it?", "Because they are the same failure for two sibling globals. Code that touches document at the top level throws for document if that line comes first, and for window otherwise. Fixing one does not fix the other; search for both names."],
      ["Can typeof hide a real bug?", "It can, if it is used to skip work the page needs. A guard is honest when the work is browser-only and the server has a legitimate alternative path; it is a bug when the server render silently produces different data because the guard skipped the only code that computes it."],
    ],
    related: ["cannot-read-properties-of-undefined", "hydration-failed-text-content", "json-unexpected-string-in-json"],
  },

  /* ======================= 97 · Assignment to constant variable ======================= */
  {
    slug: "assignment-to-constant-variable",
    code: "const",
    short: "Assignment to constant variable",
    eyebrow: "Error 97 · JavaScript types",
    title: "TypeError: Assignment to Constant Variable — Which const Moved",
    desc: "Assignment to constant variable is a TypeError about the binding, not the value: a const object can still be mutated, and its three neighbouring messages have different fixes.",
    keywords: "assignment to constant variable, typeerror assignment to constant variable, const reassign, cannot assign to read only property, object is not extensible, const object mutation",
    h1: "Assignment to constant variable — the name was reassigned, not the object",
    lede: "The line is TypeError: Assignment to constant variable. It is short, it is accurate, and it is usually read as the opposite of what it says. const does not make a value immutable; it makes a binding final. The object a const names can be changed all day, which is why the same program both mutates its constants happily and throws on one line where it tried to point the name somewhere else. Finding that line is the whole task, and the three messages that look similar are the reason people misdiagnose this as a freeze.",
    definition: "Assignment to constant variable is the TypeError V8 raises when an assignment targets a binding declared with const; it is about the binding, not about the value the binding holds being immutable.",
    quick: {
      head: "A const name was reassigned — the value it holds may still be mutable",
      lines: [
        "<b>What you see:</b> <code>TypeError: Assignment to constant variable.</code>, with the throwing line in the stack; the message names no variable, which is why the stack matters.",
        "<b>What it means:</b> an assignment targeted the binding. <code>const o = {}; o.a = 1</code> is fine; <code>const o = {}; o = {}</code> is this error.",
        "<b>Its two neighbours:</b> a frozen object throws <code>Cannot assign to read only property</code>, and a frozen array throws <code>Cannot add property</code> — different messages, different fixes.",
        "<b>The fix:</b> declare the name with let if it must be reassigned, mutate the object instead of replacing it, or freeze the value when immutability is what you actually wanted.",
      ],
    },
    sections: [
      {
        h2: "A binding is not a value",
        blocks: [
          { p: "A const declaration creates a binding whose reference cannot be changed after initialisation. The value it refers to is unaffected: an object's properties, an array's elements and a Map's entries are all reachable through the binding and all writable unless something else stops them. That is why the error names the assignment, not the object." },
          { table: {
            head: ["Code", "Result", "Why"],
            rows: [
              ["<code>const o = {}; o.a = 1;</code>", "Works", "A property write on the value; the binding is untouched."],
              ["<code>const o = {}; o = { a: 1 };</code>", "<code>TypeError: Assignment to constant variable.</code>", "The assignment targets the binding."],
              ["<code>const a = []; a.push(1);</code>", "Works", "A method call on the array, not an assignment to the name."],
              ["<code>const n = 1; n++;</code>", "<code>TypeError: Assignment to constant variable.</code>", "Increment is a compound assignment to the binding."],
              ["<code>import { v } from './m.js'; v = 2;</code>", "<code>TypeError: Assignment to constant variable.</code>", "An imported binding is const-like: the exporting module owns it."],
            ],
          } },
          { p: "V8's message does not name the variable, and that is the practical difficulty: the TypeError is thrown at the assignment, so the stack's top frame is the line to read. Both the module-scope case and the imported-binding case were run for this page on Node 22.14.0 and printed the identical sentence." },
          { note: "The error is thrown at the moment of assignment, not at declaration. Code that never takes the bad path never sees it, which is why a test with one branch misses it and production hits it on the second call." },
        ],
      },
      {
        h2: "Where the assignment actually happens",
        blocks: [
          { p: "Almost nobody writes <code>const x = 1; x = 2;</code> on purpose. The assignment arrives by refactor, and these are the shapes that carry it in." },
          { ul: [
            "<b>A branch that overwrites a computed value:</b> <code>const total = base;</code> followed, three screens later, by <code>total = base + tax</code> in one branch only.",
            "<b>A counter or accumulator:</b> <code>const count = 0;</code> with <code>count++</code> inside a loop — the loop runs, the first increment throws.",
            "<b>A destructuring assignment:</b> <code>const a = 1;</code> then <code>[a] = [2]</code>, which assigns to the existing binding rather than declaring a new one.",
            "<b>A for-of loop variable:</b> <code>for (const item of list) { item = normalize(item) }</code> — legal-looking, and the assignment is to a per-iteration const binding.",
            "<b>A cached reference:</b> <code>const el = document.querySelector(...)</code> followed by <code>el = ...</code> in a retry or re-render path.",
          ] },
          { p: "A linter set to prefer-const reports the declaration, not the assignment, which is why the two can disagree: the declaration looks correct in isolation and only the later write is wrong. Reading the throwing line is faster than searching for const." },
        ],
      },
      {
        h2: "The three messages that look alike",
        blocks: [
          { p: "Four different protections produce four different sentences, and each one has its own fix. Reading the sentence rather than assuming a category is what saves the afternoon." },
          { table: {
            head: ["Message", "What stopped it", "The fix"],
            rows: [
              ["<code>TypeError: Assignment to constant variable.</code>", "The binding is const", "Use let, or mutate the value instead of reassigning the name."],
              ["<code>TypeError: Cannot assign to read only property 'a' of object '#<Object>'</code>", "<code>Object.freeze</code>, or a getter-only property", "Remove the freeze, or copy the object and write to the copy."],
              ["<code>TypeError: Cannot add property 1, object is not extensible</code>", "<code>Object.preventExtensions</code>, <code>seal</code> or <code>freeze</code>", "Do not add properties; build the final shape up front."],
              ["<code>TypeError: Cannot delete property 'a' of #<Object></code>", "A non-configurable property", "Change how the property is defined, or leave it in place."],
            ],
          } },
          { p: "The frozen-object pair was reproduced here: under strict mode, writing to a frozen object printed the read-only sentence and pushing to a frozen array printed the not-extensible one. Both are TypeErrors and neither one is the const error, even though all three arrive when code tries to change something it was told not to." },
        ],
      },
      {
        h2: "Why the same mistake is silent in one file and fatal in the next",
        blocks: [
          { p: "Writes to a frozen object throw in strict mode and fail silently in sloppy mode. Everything that is strict by definition — a class body, an ES module, any file with 'use strict' — throws; an old script without it quietly keeps the old value, and the bug surfaces later as wrong data rather than an error." },
          { ul: [
            "<b>ES modules are always strict</b>, so the same helper copied from a legacy script changes behaviour when moved into an import.",
            "<b>Bundlers usually emit modules</b>, which is why a bug that never appeared in the branded script appears in the build.",
            "<b>The const error itself is not mode-dependent</b>: assigning to a const binding throws in both modes, because it is a static rule rather than a runtime permission check.",
          ] },
          { fine: "That last distinction is useful when triaging: if the assignment threw, a const binding is a likely cause regardless of mode; if nothing threw and the value did not change, look for a frozen or non-writable property instead." },
        ],
      },
      {
        h2: "Choosing between let, mutation and a freeze",
        blocks: [
          { p: "The fix is a statement about intent, so make it deliberately. Three options cover every case, and picking the wrong one trades a clear error for a quiet bug." },
          { ol: [
            "If the name must point at a different value later, declare it with <b>let</b> and give it a sensible initial value; a let that is never reassigned should go back to const when the branch settles.",
            "If the value should change in place, <b>mutate it</b> — assign to a property, push to the array, set on the map — and keep the binding const, which is the pattern most of the ecosystem means by const.",
            "If nothing should change after construction, <b>freeze it</b> — shallowly for a flat object, and deliberately for nested data, because freeze is shallow and a nested object stays writable.",
            "If a module must expose a mutable box, export an object with a setter rather than an exported let, so the assignment happens inside the module that owns the binding.",
          ] },
          { warn: "Replacing every const with let to silence this error removes a useful guarantee and hides the next reassignment from the linter. Change the one binding that needs it." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which variable, which module, or whether the reassignment was a mistake. The message is the same for a typo, a refactor and an imported binding, and only the stack frame and the surrounding code separate them." },
          { p: "It also cannot tell you whether your data is actually immutable. A program full of consts can still mutate every object it touches, and a frozen top-level object can still hold a nested array that anyone can push to. The error is about names; immutability is a separate design decision that no binding enforces deeply." },
          { fine: "The messages quoted here are V8's, printed by Node 22.14.0 on 12 December 2026; other engines word the freeze sentences differently while sharing the const one." },
        ],
      },
    ],
    fix: {
      name: "Find the throwing line, then decide whether the name or the value changes",
      intro: "Five steps: locate the assignment, classify the message, then pick the declaration that matches the intent.",
      steps: [
        ["Read the top stack frame", "The error is thrown at the assignment, and the message names no variable. That frame, not the declaration, is where the answer is."],
        ["Classify the message before fixing", "Assignment to constant variable is a binding rule; Cannot assign to read only property and Cannot add property are freeze or non-extensibility rules. The fixes do not overlap."],
        ["Decide what actually changes", "If the name must point somewhere else, use let. If the value must change in place, keep const and mutate the object or array."],
        ["Watch the compound assignments", "Increment, destructuring assignment and compound operators all assign to the binding. A loop variable declared const cannot be reassigned inside the body."],
        ["Add a test for the branch that throws", "The error only fires on the path that takes the assignment, so a test that never enters that branch will keep passing while production throws."],
      ],
    },
    tools: [
      ["Regex tester", "Find const declarations and later assignments to the same name with two patterns, instead of reading every file.", "/dev/regex-tester.html"],
      ["Diff checker", "Compare the file before and after a refactor to see which declaration changed from let to const.", "/dev/diff-checker.html"],
      ["JSON formatter", "Inspect a frozen or copied object as JSON to confirm which nested value the mutation actually needed to change.", "/dev/json-formatter.html"],
      ["UUID / hash generator", "Compare two object states by hashing their JSON, to check whether a mutation happened at all.", "/dev/uuid-hash.html"],
    ],
    faq: [
      ["Does const make an object immutable?", "No. const makes the binding final, so the name cannot point at another value; the object's properties remain writable. Object.freeze is what stops property writes, and it is shallow — a nested object inside a frozen one can still be changed unless it is frozen too."],
      ["Why do I get this error in a for-of loop?", "Because each iteration's loop variable is its own const binding when you declare it with const. Assigning to the variable inside the body targets that binding. Use a separate local for the normalised value, or declare the loop variable with let if the body really must reassign it."],
      ["Is the error different in strict mode?", "The const rule is the same in both modes: assigning to a const binding always throws. Strict mode changes how a write to a frozen or non-writable property behaves — it throws instead of failing silently — so the neighbouring messages you see depend on the mode, while this one does not."],
      ["What does an imported binding have to do with it?", "An imported name is owned by the exporting module and behaves like a constant in the importer. Assigning to it throws the same sentence, which is why a mutable value is usually exported as an object or through a setter function rather than as a let."],
    ],
    related: ["cannot-read-properties-of-undefined", "maximum-call-stack-size-exceeded", "window-is-not-defined"],
  },

  /* ======================= 98 · DOMException: AbortError ======================= */
  {
    slug: "domexception-the-operation-was-aborted",
    code: "AbortError",
    short: "DOMException: The operation was aborted",
    eyebrow: "Error 98 · Abort and cancellation",
    title: "DOMException: The Operation Was Aborted — AbortError vs Timeout",
    desc: "AbortError is a DOMException, not an Error: name AbortError, code 20, raised when a signal fired. TimeoutError at code 23 is a different cause with a different fix.",
    keywords: "domexception the operation was aborted, aborterror, abortcontroller fetch, the user aborted a request, signal is aborted, timeout error domexception",
    h1: "The operation was aborted — a signal fired, and this is its receipt",
    lede: "The line reads DOMException: The operation was aborted, and both halves matter. It is a DOMException rather than an Error, so instanceof Error is false and a logger that formats Errors will print it as an empty object. It was aborted rather than failed, which means something deliberately cancelled the work: your AbortController, a timeout signal, or the page going away. The name field, not the message, is what to switch on — the message is engine-specific text, while name and code are the contract, and they are what tells an intentional cancellation apart from a timeout.",
    definition: "AbortError is a DOMException with the name AbortError and the legacy code 20, raised when an operation is cancelled through an AbortSignal; a timeout raised by AbortSignal.timeout uses the name TimeoutError and code 23 instead.",
    quick: {
      head: "Something cancelled this on purpose — read name and code, not the sentence",
      lines: [
        "<b>What you see:</b> a <code>DOMException</code> with <code>name: 'AbortError'</code>, <code>code: 20</code> and a message such as <code>This operation was aborted</code> — a message that differs between engines.",
        "<b>What it means:</b> an <code>AbortSignal</code> was aborted while the operation was waiting. Nothing failed; the work was called off, usually by your own <code>controller.abort()</code>.",
        "<b>Its neighbour:</b> <code>AbortSignal.timeout(ms)</code> raises a <code>TimeoutError</code> with <code>code: 23</code>, so a deadline and a cancellation are distinguishable without parsing text.",
        "<b>The fix:</b> check <code>err.name === 'AbortError'</code> and treat it as expected control flow; if it was not expected, find which controller owns the signal and who called abort.",
      ],
    },
    sections: [
      {
        h2: "A DOMException, not an Error",
        blocks: [
          { p: "AbortError is not a subclass of Error. It is a DOMException, the platform's own exception type, which carries a name and a numeric code instead of a stack-first design. That one fact explains most of the confusion around it: code that catches, formats and rethrows Errors loses its type, and JSON.stringify of a DOMException is a pair of braces because its fields are not enumerable." },
          { table: {
            head: ["Property", "What it holds", "Why it matters"],
            rows: [
              ["<code>name</code>", "<code>'AbortError'</code> or <code>'TimeoutError'</code>", "The stable part. Switch on this, never on the message."],
              ["<code>code</code>", "<code>20</code> for abort, <code>23</code> for timeout", "The legacy numeric form of the same distinction, still read by older code."],
              ["<code>message</code>", "Engine-specific prose", "Node 22.14.0 printed This operation was aborted; browsers word it differently."],
              ["<code>signal.reason</code>", "The DOMException itself, by default", "The reason can be your own value if you pass one to abort()."],
              ["<code>instanceof Error</code>", "<code>false</code>", "A generic Error formatter will print nothing useful."],
            ],
          } },
          { p: "The values in the table were printed for this page on Node 22.14.0 and repeated identically on 18.20.4: fetching from a server that never answered, with a controller aborted after 100 ms, produced a DOMException named AbortError with code 20 and the message This operation was aborted, and the signal's own reason was that same DOMException." },
          { note: "Log <code>err.name</code>, <code>err.code</code> and <code>err.constructor.name</code> together the first time. It takes one run to learn that you are looking at a DOMException, and that run saves an hour of wondering why the stack is empty." },
        ],
      },
      {
        h2: "The four things that abort an operation",
        blocks: [
          { p: "A signal can be aborted by code you wrote, code a framework wrote, or the platform itself. Which one it was decides whether the error is expected." },
          { ul: [
            "<b>Your own controller.</b> A component unmounted, a user pressed cancel, a newer request replaced this one — the usual and correct case, where the error should be silent.",
            "<b>A timeout signal.</b> <code>AbortSignal.timeout(ms)</code> aborts with a TimeoutError, so the deadline case is distinguishable from a cancellation if you read the name.",
            "<b>A navigational abort in a browser.</b> Leaving the page, or a document replaced, can abort in-flight fetches; a page close is not an error worth reporting.",
            "<b>A framework's cleanup.</b> Effect cleanup functions commonly abort the previous request; the abort arrives after the code that awaited it has already been superseded.",
          ] },
          { p: "The three that are not your code share one consequence: the operation was abandoned on purpose by whoever owns the signal, and the catch block should return without logging a failure. A page that reports every AbortError as an error fills its own dashboards with its users clicking away." },
        ],
      },
      {
        h2: "Why the message is the wrong thing to match",
        blocks: [
          { p: "The name and code are specified; the sentence is not. Node's fetch printed This operation was aborted on both versions tested here, while browsers phrase the same DOMException in their own words, and a match on the text breaks the day an engine changes it — or the day the code runs in a different runtime." },
          { table: {
            head: ["Check written", "Holds up because", "Breaks when"],
            rows: [
              ["<code>err.name === 'AbortError'</code>", "name is part of the DOM contract", "Never for an abort — but it will not catch a TimeoutError."],
              ["<code>err.code === 20</code>", "The legacy numeric form is still set", "Some platforms omit the legacy constants in future work."],
              ["<code>err instanceof DOMException</code>", "The type is the platform's", "A non-browser runtime may not expose the constructor globally."],
              ["<code>/aborted/i.test(err.message)</code>", "Nothing", "Any engine wording change, and it also matches a TimeoutError."],
            ],
          } },
          { warn: "A catch that treats every AbortError as a failure will also swallow the TimeoutError case if it matches on text, which is the failure mode that hides a real deadline being missed in production." },
        ],
      },
      {
        h2: "The patterns that keep cancellation readable",
        blocks: [
          { p: "Cancellation is a design, not a catch. A few patterns keep it from leaking into the rest of the error handling." },
          { ol: [
            "Own one controller per logical operation, and abort it where the operation stops being relevant — on unmount, on a new request, on a route change.",
            "Pass the signal down rather than creating controllers in leaf functions, so a single abort cancels the whole tree of work.",
            "Use <code>AbortSignal.timeout(ms)</code> for deadlines and keep them separate from user cancellation, because the two deserve different responses.",
            "Combine them with <code>AbortSignal.any([userSignal, timeoutSignal])</code> where both apply, then read <code>signal.reason.name</code> to see which one fired.",
            "Check <code>signal.aborted</code> before starting expensive work, so a signal that fired a moment ago does not begin a request that will be thrown away.",
          ] },
          { fine: "In a browser, an effect that creates a controller and aborts it in cleanup is the pattern that makes double-invoked mounts harmless: the first run's work is cancelled rather than left racing the second." },
        ],
      },
      {
        h2: "What happens to the response you never read",
        blocks: [
          { p: "Aborting a request mid-flight is not the same as refusing to read its body. When the signal fires before the response headers, the promise rejects with the AbortError; when it fires while the body is streaming, the reader's next read rejects, and the connection is closed rather than drained." },
          { ul: [
            "<b>Streams:</b> a reader reading a body that is aborted throws the same DOMException, so a loop that catches per chunk must rethrow it rather than retrying the read.",
            "<b>Event listeners:</b> the <code>signal</code> option removes a listener when it aborts, which is a silent, deliberate effect rather than an error.",
            "<b>Cache and partial writes:</b> a body abandoned mid-stream leaves nothing written; a request the server already processed is a different question, and the signal cannot tell you which happened.",
          ] },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you who aborted. The signal carries a reason, and with <code>abort(reason)</code> that reason can name the cause — but the default reason is the DOMException itself, so unless you pass a reason, every abort looks the same." },
          { p: "It also cannot tell you whether the server saw the request. An abort stops the client from waiting; it does not unsend what was already written, so a cancelled write may still have been applied. That is an application question, and it is why cancellation of a mutating request deserves an idempotency key rather than a shrug." },
          { fine: "The name and code values, and the quoted message, were printed by Node 22.14.0 and 18.20.4 on 12 December 2026; a browser prints the same names and codes with its own sentence." },
        ],
      },
    ],
    fix: {
      name: "Treat an abort as control flow, and prove which signal fired",
      intro: "Five steps that keep a deliberate cancellation from being logged as a failure — and from hiding a real timeout.",
      steps: [
        ["Read name and code, not the message", "AbortError with code 20 is a cancellation; TimeoutError with code 23 is a deadline. The message text differs between engines and is not part of the contract."],
        ["Find the owner of the signal", "One controller per operation, aborted on unmount, on replacement or on cancel. If you cannot name the owner, the abort came from a dependency or the platform."],
        ["Return early instead of logging", "A cancelled operation is expected: check signal.aborted in the catch and return without a failure log, so dashboards count real failures only."],
        ["Separate the deadline case", "Use AbortSignal.timeout for deadlines and handle TimeoutError on its own path, with a retry or a message to the user rather than silence."],
        ["Guard work that starts after the abort", "Check signal.aborted before a request or a write begins, so a fired signal does not start work whose result will be discarded."],
      ],
    },
    tools: [
      ["Timestamp converter", "Line up when the signal fired against the request log, to tell a user cancel from a deadline.", "/dev/timestamp-converter.html"],
      ["JSON formatter", "Inspect the partial response body if the abort landed after the headers arrived.", "/dev/json-formatter.html"],
      ["Pomodoro timer", "Time a manual reproduction with a real countdown instead of guessing how long the operation took before it was cancelled.", "/dev/pomodoro-timer.html"],
      ["Regex tester", "Pull name, code and message out of a log line so one pattern separates aborts from timeouts across the file.", "/dev/regex-tester.html"],
    ],
    faq: [
      ["Why is instanceof Error false for this exception?", "Because it is a DOMException, the platform's own exception type, which does not inherit from Error. Code that formats Errors therefore prints almost nothing for it. Check name and code, and treat DOMException as its own case in error handling."],
      ["How do I tell a timeout from a user cancellation?", "Read the name. AbortSignal.timeout aborts with a TimeoutError, code 23, while a controller's own abort gives AbortError, code 20. If both signals feed one operation through AbortSignal.any, the reason's name still records which one fired."],
      ["The message says the user aborted a request — did the user?", "Not necessarily. That wording appears when a request is aborted, including by a page unload, a framework cleanup or a timeout signal in some libraries. The name and code are the reliable part; the sentence is a hint at best."],
      ["Should I retry after an AbortError?", "Only if the abort was a deadline you want to retry within a larger budget. A cancellation by the user or by cleanup should not be retried — the work is no longer wanted, and retrying it recreates the request the signal was meant to stop."],
    ],
    related: ["failed-to-fetch", "json-unexpected-string-in-json", "cannot-read-properties-of-undefined"],
  },

  /* ======================= 99 · Unexpected string in JSON ======================= */
  {
    slug: "json-unexpected-string-in-json",
    code: "Unexpected string",
    short: "Unexpected string in JSON at position",
    eyebrow: "Error 99 · JSON parsing",
    title: "SyntaxError: Unexpected string in JSON at Position N",
    desc: "Unexpected string in JSON at position N is V8 10's wording for a value where a comma belonged. What the same text prints today, and the three inputs behind it.",
    keywords: "unexpected string in json at position, syntaxerror unexpected string in json, json parse missing comma, unexpected token json, json not valid json node 22",
    h1: "Unexpected string in JSON — a string arrived where a comma belonged",
    lede: "The line is SyntaxError: Unexpected string in JSON at position 8, and the interesting word is string. The parser had finished a value and was ready for either a comma and another member or the closing brace; what it met was the opening quote of a string, so it reported the kind of token that surprised it. Every search result for this message dates from the same generation of the engine, because current V8 words the same failure differently. This page prints both wordings for the same inputs, shows how to read the position, and names the three mistakes that produce it.",
    definition: "Unexpected string in JSON at position N is a SyntaxError from V8 up to version 10: a JSON text put a string where the grammar required a comma, a colon or a closing bracket, and the number is the zero-based offset of that string's first character.",
    quick: {
      head: "A string turned up where the grammar wanted punctuation",
      lines: [
        "<b>What you see (V8 10 / Node 18):</b> <code>SyntaxError: Unexpected string in JSON at position 8</code>; current V8 prints <code>Expected ',' or '}' after property value in JSON at position 8 (line 1 column 9)</code> for the same text.",
        "<b>What it means:</b> a value ended and a string began, so the comma between two members — or the closing bracket — is missing, or a quote inside a string ended it early.",
        "<b>Reading the number:</b> the position is a zero-based character offset to the string it met, not to the missing comma; the comma belongs just before it, usually at the end of the previous line.",
        "<b>The fix:</b> add the missing comma or escape the quote, and build the text with <code>JSON.stringify</code> rather than by joining strings.",
      ],
    },
    sections: [
      {
        h2: "One fault, two generations of wording",
        blocks: [
          { p: "The same broken text produces different sentences depending on the engine's version, which is why this search returns answers that no longer match what a current console prints. Both columns below were produced for this page by running the same inputs on two engines: V8 10.2.154.26-node.37, the engine in Node 18.20.4, and V8 12.4.254.21-node.22, the engine in Node 22.14.0." },
          { table: {
            head: ["Input", "V8 10.2 (Node 18.20.4)", "V8 12.4 (Node 22.14.0)"],
            rows: [
              ["<code>{\"a\": 1 \"b\": 2}</code>", "<code>Unexpected string in JSON at position 8</code>", "<code>Expected ',' or '}' after property value in JSON at position 8 (line 1 column 9)</code>"],
              ["<code>[1 \"a\"]</code>", "<code>Unexpected string in JSON at position 3</code>", "<code>Expected ',' or ']' after array element in JSON at position 3 (line 1 column 4)</code>"],
              ["<code>\"a\" \"b\"</code>", "<code>Unexpected string in JSON at position 4</code>", "<code>Unexpected non-whitespace character after JSON at position 4 (line 1 column 5)</code>"],
              ["<code>{\"a\":1,}</code>", "<code>Unexpected token } in JSON at position 7</code>", "<code>Expected double-quoted property name in JSON at position 7 (line 1 column 8)</code>"],
              ["<code>{'a':1}</code>", "<code>Unexpected token ' in JSON at position 1</code>", "<code>Expected property name or '}' in JSON at position 1 (line 1 column 2)</code>"],
            ],
          } },
          { p: "The old wording names the token it found; the new one names what it expected. Neither is more correct, and both point at the same character. The practical consequence is that a search for this exact sentence finds advice written for Node 18 and older, while the console in front of you may be printing the newer form." },
          { note: "That the two engines are Node 18.20.4 and Node 22.14.0 is a fact about the binaries run here, not a rule about when the change landed; a different binary with the same V8 major prints the same wording." },
        ],
      },
      {
        h2: "Reading the position",
        blocks: [
          { p: "In the older message the number is a zero-based character offset. In the newer one the same number is kept and a line and column are added, one-based, which is friendlier but not a different fact. Count from the start of the text: position 8 means the ninth character." },
          { ul: [
            "<b>In <code>{\"a\": 1 \"b\": 2}</code></b>, position 8 is the opening quote of the second key. The missing comma belongs at position 7, right after the 1.",
            "<b>In <code>[1 \"a\"]</code></b>, position 3 is the quote; the comma belongs after the 1 at position 2.",
            "<b>The reported character is where the parser noticed</b>, which is one token later than the place that needs fixing; that is the single most useful thing to know about parser positions.",
            "<b>With multi-line text</b>, use the line and column when the engine gives them, and otherwise split on newlines and count — a position of 240 in a 12-line document is not a thing anyone can eyeball.",
          ] },
          { warn: "A position that lands at the start of a line almost always means the fault is at the end of the line above. That is where the missing comma is, and it is where an editor's cursor should go — not where the number points." },
        ],
      },
      {
        h2: "The three inputs that put a string where punctuation belongs",
        blocks: [
          { p: "The word string narrows the cause to three shapes. Each is a value followed by another string with no separator between them." },
          { ol: [
            "<b>A missing comma between members.</b> The most common by far: a property line added above another and the comma left off the line above it, which is what a diff usually shows as an added line rather than a broken one.",
            "<b>An unescaped double quote inside a string value.</b> Writing a quote in prose — a measurement, a quotation — ends the string early, and the rest of the value then arrives as a new string where the parser expected a comma.",
            "<b>Two values concatenated at the top level.</b> A template that produced the object twice, or a response body with the JSON appended to itself, gives a string after a complete value, which is exactly this error at the boundary.",
          ] },
          { p: "In the first two cases the fix is local and mechanical; in the third, the producer is the bug, and fixing the text by hand hides a double-append that will happen again on the next request." },
        ],
      },
      {
        h2: "JSON is not JavaScript, and the difference is where people start",
        blocks: [
          { p: "The inputs people try first are the ones JavaScript accepts, and every one of them is rejected by JSON. These were run on Node 22.14.0 for this page." },
          { table: {
            head: ["Written", "Result", "What JSON requires instead"],
            rows: [
              ["<code>{'a':1}</code>", "<code>Expected property name or '}' in JSON at position 1</code>", "Double quotes for every key and string."],
              ["<code>{\"a\":1,}</code>", "<code>Expected double-quoted property name in JSON at position 7</code>", "No trailing comma after the last member."],
              ["<code>{/*x*/}</code>", "<code>Expected property name or '}' in JSON at position 1</code>", "No comments of either kind."],
              ["<code>NaN</code>", "<code>\"NaN\" is not valid JSON</code>", "A finite number, or null."],
              ["<code>{a:1}</code>", "<code>Expected property name or '}' in JSON at position 1</code>", "A quoted key, every time."],
            ],
          } },
          { p: "On V8 10.2 the same inputs printed the older style — <code>Unexpected token } in JSON at position 7</code> for the trailing comma, <code>Unexpected token / in JSON at position 1</code> for the comment, <code>Unexpected token N in JSON at position 0</code> for NaN — which is why advice written for this error often starts with a list of characters rather than a list of rules." },
        ],
      },
      {
        h2: "Build the text instead of assembling it",
        blocks: [
          { p: "Nearly every instance of this error comes from producing JSON by concatenation: a template string with a value slipped in, or a hand-written object with a field spliced into it. The escaping rules are what break, and the engine's position report is the only clue you get." },
          { ol: [
            "Build with <code>JSON.stringify(value)</code> and let it handle quotes, backslashes and control characters.",
            "Feed it values that are already JSON-safe: a Date becomes an ISO string through toJSON, undefined properties are dropped rather than written as null, and a BigInt throws TypeError rather than producing invalid text.",
            "Validate the response at the boundary — parse a fixture in a test, and log the first 200 characters plus the length when a parse fails, because a truncated body is a different error that looks like this one in support tickets.",
            "If a human has to edit the text, keep the file one member per line and let an editor's bracket matching find the comma, instead of hand-counting characters from a position.",
          ] },
          { fine: "A double-encoded payload is the other producer worth checking: a string that itself contains JSON parses once and yields a string, and the second parse is where the error surfaces — far from the code that encoded it." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you that the comma is at the position. The number points at the token that surprised the parser, and the fix is usually one token earlier. Nor can it tell you whether the text was truncated: a body cut off mid-string produces a different message — Unexpected end of JSON input on older engines, Unterminated string in JSON at position 13 on Node 22.14.0 for the input <code>\"unterminated</code> — and a body cut off after a complete value can produce this one." },
          { p: "It also says nothing about where the text came from. A hand-edited fixture, an API response and a template that concatenated two objects all arrive as one string with one position, and only the caller knows which of those produced it." },
          { fine: "Every quoted message on this page was produced by running the input on the two Node versions named, on 12 December 2026; other engines use their own sentences for the same grammar." },
        ],
      },
    ],
    fix: {
      name: "Read the position as a pointer, then fix the token before it",
      intro: "Five steps from the number in the message to the character that needs changing.",
      steps: [
        ["Read the position as zero-based", "Position 8 is the ninth character. Newer engines add a one-based line and column for the same offset, which is easier to use in a long document."],
        ["Look one token before the pointer", "The parser reports what surprised it. The comma or bracket that belongs there is just before, usually at the end of the previous line."],
        ["Check for an unescaped quote inside a string", "A quote in prose ends the string early, and the remainder arrives as the string in the message. Escape it, or build the value with JSON.stringify."],
        ["Validate the producer, not the text", "If the JSON came from a template, a double encode or a double append, fix that code path — editing the string by hand fixes one response and hides the next."],
        ["Distinguish truncation from punctuation", "Unexpected end of JSON input and Unterminated string mean the text was cut; a position pointing at a real character means the grammar was broken in place."],
      ],
    },
    tools: [
      ["JSON formatter", "Paste the exact text and see the error position against formatted output, which makes the missing comma obvious.", "/dev/json-formatter.html"],
      ["CSV to JSON converter", "Produce valid JSON from tabular data instead of hand-building an array of objects.", "/dev/csv-json-converter.html"],
      ["Base64 encoder", "Decode a base64 payload to check whether the JSON inside it was double-encoded.", "/dev/base64-url.html"],
      ["Diff checker", "Compare a working response with a failing one character by character to find the comma that went missing.", "/dev/diff-checker.html"],
    ],
    faq: [
      ["Why does my console print a different message for the same JSON?", "Because V8 reworded its JSON.parse errors. Older versions named the token they found — Unexpected string in JSON at position 8 — and current versions name what they expected, adding a line and column. The input is the same and so is the fix; only the sentence changed."],
      ["What does the position number count?", "Characters from the start of the text, starting at zero. Newer engines also give a one-based line and column for the same offset. It points at the character that surprised the parser, which is normally one token after the place that needs the comma."],
      ["Is a trailing comma the same error?", "No. A trailing comma puts a closing bracket where the parser expects a property name, so it reports a different message — Unexpected token } on older V8 and Expected double-quoted property name on current. Same family, different sentence, same fix: remove the comma."],
      ["Can this error mean the response was truncated?", "It can, if the cut landed between two complete values. A cut inside a string usually reports an unexpected end or an unterminated string instead. When you see it on a network response, log the length and the first characters before assuming the payload was malformed."],
    ],
    related: ["json-unexpected-token-lt", "json-unexpected-end-of-input", "cannot-read-properties-of-undefined"],
  },

  /* ======================= 100 · ERR_CERT_DATE_INVALID ======================= */
  {
    slug: "err-cert-date-invalid",
    code: "ERR_CERT_DATE_INVALID",
    short: "net::ERR_CERT_DATE_INVALID",
    eyebrow: "Error 100 · TLS certificate",
    title: "net::ERR_CERT_DATE_INVALID: Expired Certificate or Wrong Clock",
    desc: "ERR_CERT_DATE_INVALID is Chromium -201: the certificate's validity window did not contain your clock's time. Check the clock first, then the server's renewal.",
    keywords: "err_cert_date_invalid, net err_cert_date_invalid, certificate expired, your clock is behind, ssl certificate not yet valid, chrome certificate date invalid",
    h1: "ERR_CERT_DATE_INVALID — the certificate was fine at a different time",
    lede: "The browser says NET::ERR_CERT_DATE_INVALID and offers no way past it, and the message is more precise than it looks: the certificate's validity window did not contain the moment your machine believes it is. Two clocks are involved — the certificate's notBefore and notAfter, written by the issuer, and your device's own time — and the check compares them in UTC. That is why the same site opens for everyone else and not for one laptop, and why the fix is so often a clock rather than a certificate. This page shows which side to check first and how to read the window itself.",
    definition: "net::ERR_CERT_DATE_INVALID is Chromium's network error -201, raised when a server's certificate is not valid at the local machine's current time — either past its notAfter or before its notBefore.",
    quick: {
      head: "Your clock and the certificate's window disagreed",
      lines: [
        "<b>What you see:</b> <code>NET::ERR_CERT_DATE_INVALID</code> in Chrome or Edge, with a page that will not load and no bypass; the certificate details show the validity dates.",
        "<b>What it means:</b> Chromium error -201. The certificate's notBefore and notAfter did not include the device's current time, compared in UTC.",
        "<b>Two causes, in order:</b> the device's clock is wrong — a dead CMOS battery, a suspended VM, a manually set date — or the server's certificate really has expired and its renewal failed.",
        "<b>The fix:</b> check the clock in UTC first, then read the certificate's dates from the server; only one of those two clocks is yours to correct.",
      ],
    },
    sections: [
      {
        h2: "What the browser compared, and what it reported",
        blocks: [
          { p: "A certificate carries a validity field: notBefore, the earliest instant it is valid, and notAfter, the last. The TLS client reads both and compares them with its own clock. Chromium raises one error code for the whole class of failure, which is why the message says the date is invalid rather than naming which end of the window was missed." },
          { table: {
            head: ["Chromium code", "Number", "What it means"],
            rows: [
              ["<code>ERR_CERT_COMMON_NAME_INVALID</code>", "-200", "The certificate is for a different name than the address bar shows."],
              ["<code>ERR_CERT_DATE_INVALID</code>", "-201", "The certificate is not valid at the local machine's current time."],
              ["<code>ERR_CERT_AUTHORITY_INVALID</code>", "-202", "The certificate is signed by an authority this device does not trust."],
            ],
          } },
          { p: "The numbers above are Chromium's own, from net/base/net_error_list.h. Its comment on -201 names three causes in plain terms: an attacker presenting an old certificate for which the private key was obtained, a server that is misconfigured and not presenting a valid certificate, and the local clock being wrong. The third is by far the most common in practice, and it is the only one you can fix from the machine showing the error." },
          { note: "The same certificate can be valid and invalid for two users at once, because each client checks with its own clock. That is the observation that separates this error from every other certificate failure: it is time-dependent, and it heals or spreads on its own." },
        ],
      },
      {
        h2: "The clock, which is yours to check",
        blocks: [
          { p: "A device clock drifts or jumps for ordinary reasons: a laptop that sat with a dead battery, a virtual machine restored from a snapshot, a dual-boot machine whose Windows and Linux disagree about UTC, a phone that has been offline for a week. Any of them produces this error on a site whose certificate is perfectly current." },
          { ol: [
            "Read the time in UTC, not local time: <code>date -u</code> on a Unix-like system, and compare it with a source you trust — another device, or the time the same network reports.",
            "Check the date rather than the hour: a clock that is a few minutes off is tolerated by most services, while one that is weeks off fails every certificate it meets.",
            "On a virtual machine, check whether the clock was frozen during a suspend and never resynchronised.",
            "Let the device sync automatically rather than setting the time by hand; a manual offset is the most common self-inflicted version of this error.",
          ] },
          { warn: "The timezone is not the problem. Certificates are compared in absolute time, so a machine set to the wrong zone with the correct instant still validates them. Correcting the clock without correcting the instant, or the reverse, does not fix it." },
        ],
      },
      {
        h2: "The certificate, which is the server's to fix",
        blocks: [
          { p: "When the clock is right and the error persists, the certificate really is outside its window. That is visible from anywhere with a single command, and it is worth reading before opening a support ticket." },
          { ul: [
            "<b>Read the dates:</b> <code>openssl s_client -connect example.com:443 -servername example.com</code> followed by <code>openssl x509 -noout -dates</code> prints notBefore and notAfter.",
            "<b>Read the issuer:</b> a short-lived certificate from an automated authority renews on a timer, so a failure to renew shows up within days rather than within a year.",
            "<b>Compare with the clock:</b> a window that ended yesterday and a window that starts next week both produce this error, and only the certificate says which.",
          ] },
          { p: "A live reading taken for this page from the site's own host is the shape of a healthy window: subject CN=autocatsol.com, issuer Let's Encrypt YR1, notBefore 4 December 2026 17:46:54 GMT, notAfter 4 March 2027 17:46:53 GMT — a ninety-day window, issued eight days before the reading and expiring eighty-two days after it. A certificate that had not been renewed would show a notAfter in the past and every client with a correct clock would refuse it." },
        ],
      },
      {
        h2: "The check, demonstrated on a certificate you control",
        blocks: [
          { p: "The validation step is easy to see without waiting for a real certificate to expire: verify the same certificate at two times. OpenSSL's verify command accepts an evaluation time, which is exactly the comparison a browser makes." },
          { table: {
            head: ["Run", "Command shape", "Result"],
            rows: [
              ["At the certificate's own time", "<code>openssl verify -CAfile ca.pem leaf.pem</code>", "<code>leaf.pem: OK</code>"],
              ["Evaluated 20 days later", "<code>openssl verify -CAfile ca.pem -attime $FUTURE leaf.pem</code>", "<code>error 10 at 0 depth lookup: certificate has expired</code>"],
            ],
          } },
          { p: "The certificate in that run was valid from 12 December to 22 December 2026, and evaluating it on 1 January 2027 turned the same file into an error. No part of the certificate changed between the two runs: the leaf, the CA and the signature were identical. Only the clock moved, which is the whole mechanism behind ERR_CERT_DATE_INVALID." },
          { fine: "Error 10 is OpenSSL's verify code for an expired certificate; a not-yet-valid one is a different code. Chromium folds both into -201, which is why the browser's message does not tell you which end of the window you missed." },
        ],
      },
      {
        h2: "Why the browser will not let you through, and when that is right",
        blocks: [
          { p: "There is no click-through for this error in current Chromium, and the design reason is that an expired certificate is a signal that a certificate was not maintained — the same care that keeps a private key private. A site whose automation broke may still be the site you meant, but the browser cannot tell that from the other case." },
          { ul: [
            "<b>On a site you operate:</b> read the certificate first. If it is expired, renew it and reload; the error is a monitoring signal that arrived in the browser instead of in an alert.",
            "<b>On a site you visit:</b> check your clock before assuming the site is broken. If the clock is right and the error persists for everyone, the site's operator has work to do.",
            "<b>With HSTS,</b> a bypass does not exist even if a browser offered one for other errors — the policy forbids plain HTTP, so there is no weaker fallback to reach.",
          ] },
          { warn: "An intercepting proxy, an antivirus TLS scanner or a corporate gateway can present its own certificate with a validity window of its own; that usually shows as an authority error rather than a date one, but a badly configured scanner produces both. If the error appears only on one network, the network is part of the story." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which end of the validity window failed. Expired and not-yet-valid are one code, and the certificate's own dates are the only way to see which. A server that was restored from a backup with an older certificate and a server whose renewal simply stopped produce the same page." },
          { p: "It also says nothing about whether the site is honest. A valid date range proves only that the certificate was issued and is current; it is a statement about time, not about intent, and a phishing site can hold a certificate that passes this check perfectly." },
          { fine: "The Chromium codes and comment are from net/base/net_error_list.h, the RFC 9110 text is from rfc-editor.org, and the certificate dates and the verify results were read on 12 December 2026 from the hosts named." },
        ],
      },
    ],
    fix: {
      name: "Check your clock, then read the certificate's window",
      intro: "Five steps that separate the two clocks, in the order that finds the cause fastest.",
      steps: [
        ["Read the clock in UTC", "Compare the device's time with a source you trust. A date that is weeks out fails every certificate, while minutes are usually tolerated."],
        ["Check the timezone is not the story", "Certificates are compared in absolute time, so a wrong zone with the right instant still validates. Fix the instant, not the label."],
        ["Read notBefore and notAfter from the server", "openssl s_client followed by openssl x509 -noout -dates shows the window the issuer wrote, which tells you which end failed."],
        ["Reproduce the check with an evaluation time", "openssl verify -attime on a certificate you control proves the mechanism: the same file passes and fails as the clock moves."],
        ["Fix the side you own", "Renew or reissue the certificate if the window is wrong, and resynchronise the clock if the device is wrong. Both are real fixes; clicking through is not one."],
      ],
    },
    tools: [
      ["Timestamp converter", "Turn notBefore and notAfter into a readable instant in UTC and in your own zone, to see which side of the window you are on.", "/dev/timestamp-converter.html"],
      ["Base64 encoder", "Decode the base64 body of a PEM certificate to inspect its fields, starting with the validity dates.", "/dev/base64-url.html"],
      ["UUID / hash generator", "Fingerprint a certificate to confirm two machines are being served the same one.", "/dev/uuid-hash.html"],
      ["Diff checker", "Compare the certificate dates two hosts report, when one fails and the other does not.", "/dev/diff-checker.html"],
    ],
    faq: [
      ["Why does the site work on my phone but fail on my laptop?", "Because each device checks the certificate against its own clock. If the laptop's date is wrong, the same certificate that is valid for the phone is outside its window for the laptop. That asymmetry is the strongest hint that the error is local."],
      ["Does ERR_CERT_DATE_INVALID mean the certificate was hacked?", "No. It means the validity window did not contain your clock's time, which is usually an expiry or a clock problem. Chromium's own comment lists an attacker presenting an old certificate as one possible cause, but a misconfigured server and a wrong local clock are the ordinary ones."],
      ["Can I bypass it to see the site?", "Current Chromium does not offer a bypass for this error, and on an HSTS host there would be no weaker fallback even if it did. If you need the content, fix the clock or wait for the operator to renew; the error is not a warning that can be dismissed."],
      ["How long is a certificate valid?", "It depends on the issuer and the certificate's own notAfter. The site read for this page held a ninety-day certificate from Let's Encrypt, issued on 4 December 2026 and expiring on 4 March 2027. Short-lived certificates make a failed renewal visible within days, which is also why automated renewal is the difference between an outage and a routine."],
    ],
    related: ["err-ossl-evp-unsupported", "err-connection-refused", "cors-missing-allow-origin"],
  },
];

module.exports = { ERRORS11 };
