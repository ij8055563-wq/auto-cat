#!/usr/bin/env node
/* =====================================================================
   Batch 14b (2026-12-20): browser answers eleven to fourteen — a failed
   download, a corrupted Chrome extension, the localStorage
   QuotaExceededError and ERR_CONNECTION_RESET — then the first six
   Windows answers: the Korean IME's 한/영 switch, full-width characters
   like ｗａｋｅ, a stuck Ctrl key and Sticky Keys, 0x80070005, 0x80070002
   and 0x800f0922.

   The code-point table was run in Node v22.14.0; the Windows error codes
   are the documented HRESULT/Win32 values (0x80070005 = E_ACCESSDENIED,
   etc.) and the IME shortcuts are the ones Microsoft Learn documents.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 11 */
  {
    slug: "chrome-download-failed-network-error",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · downloads",
    question: "How do I fix Download failed - Network error in Chrome?",
    shortQ: "Download failed - Network error: causes and fixes",
    title: "Download Failed - Network Error in Chrome: Fixes | AutoCat",
    desc: "Chrome's Failed - Network error means the download stream broke — connection drop, antivirus scan, disk space or a server that cannot resume. How to tell which and fix it.",
    keywords: "download failed network error, chrome download failed network error fix, failed network error edge, chrome download interrupted, curl -C - resume download, chrome download location, download failed insufficient permissions, chrome downloads stuck",
    lede: "Chrome's download list shows Failed - Network error when the connection carrying the file ended before the last byte arrived. The file may be large and the server may not support resuming, but the cause is often local: a security suite scanning the file, a download-manager extension, a disk that is full or a folder Chrome cannot write to. The same download retried with curl tells you in one line whether the network or the PC broke it.",
    short: [
      { b: "The download stream ended early.", t: "Chrome retries a dropped connection only if the server supports range requests. If the server does not, or the drop repeats, the item is marked Failed - Network error." },
      { b: "Try the same file with curl to see whose fault it is.", t: "curl -L -C - -O &lt;url&gt; resumes an interrupted download and prints the exact error. If curl also fails, the network or server is the cause; if curl succeeds, Chrome, an extension or the folder is." },
      { b: "Then clear Chrome's side: space, folder, extensions, antivirus.", t: "Check free disk space, change the download folder, disable download-manager extensions, and pause the antivirus web scan for the test." }
    ],
    blocks: [
      {
        h: "What Chrome's download messages mean",
        p: [
          "Chrome's download shelf and <code>chrome://downloads</code> print a short reason after the file name. Each one points at a different layer:"
        ],
        table: {
          head: ["Message in chrome://downloads", "What failed", "Where to fix"],
          rows: [
            ["<code>Failed - Network error</code>", "the connection carrying the file closed before completion", "connection, server resume support, antivirus, download extension"],
            ["<code>Failed - Server problem</code>", "the server returned an error or a bad partial response", "the site; try later or a mirror"],
            ["<code>Failed - Insufficient permissions</code>", "Chrome cannot write to the chosen folder", "change the download location, check folder permissions"],
            ["<code>Failed - Disk full</code>", "no space left on the drive", "free space or choose another drive"],
            ["<code>Failed - Blocked</code> / <code>Insecure download blocked</code>", "the file was blocked as unsafe or mixed content", "the site's HTTPS, SmartScreen/Chrome Safe Browsing; download from the official source"],
            ["<code>Failed - Virus detected</code>", "Windows Security or Chrome found malware in the file", "do not bypass; delete the file"]
          ]
        }
      },
      {
        h: "The one command that separates network from PC",
        p: [
          "curl performs the same HTTP download without Chrome's extensions or profile. The <code>-C -</code> option resumes from where the previous file stopped, and <code>-L</code> follows redirects; if the server does not support range requests curl will simply start again."
        ],
        code: {
          lines: [
            "$ curl -L -C - -O https://example.com/big-file.zip",
            "  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current",
            " 50 2048M   50 1024M    0     0  12.4M      0  0:01:22  0:01:22 --:--:-- 12.1M",
            "curl: (18) end of response with 1048576 bytes missing",
            "",
            "# exit 18 = partial file (server closed early / no resume support)",
            "# exit 56 = recv failure (connection reset) — a network path problem",
            "# exit 28 = timeout — see ERR_CONNECTION_TIMED_OUT"
          ]
        }
      },
      {
        h: "Fixes in Chrome, in order",
        ol: [
          "<b>Free disk space and pick a local folder.</b> chrome://settings/downloads → Location → a folder on a drive with room, not a OneDrive-synced folder that may be offline. Keep at least twice the file size free.",
          "<b>Disable download-manager and antivirus extensions.</b> chrome://extensions → switch off anything that intercepts downloads or adds a download button, then retry. Download managers that reopen connections are a frequent cause of network errors on servers that allow one connection.",
          "<b>Pause the antivirus web scan for one test.</b> A security suite that scans the stream can close it on a large file. Disable only the web/download scan briefly, retry, and turn it back on.",
          "<b>Try without the VPN or proxy.</b> VPNs that drop idle tunnels and proxies that time out large transfers both end the stream early.",
          "<b>Retry in an InPrivate window.</b> This removes extensions and cookies; if the download works there, the cause is in your profile or an extension.",
          "<b>Check the server.</b> If curl shows exit 18 or the file size in Content-Length exceeds what arrives, the server does not support resuming or closes long transfers. Download later, from a mirror, or with a client that supports resume."
        ]
      },
      {
        h: "For a site owner: making downloads resumable",
        p: [
          "Chrome retries a dropped download only when the server answers range requests. The server should send <code>Accept-Ranges: bytes</code> and answer a <code>Range: bytes=1024-</code> request with <code>206 Partial Content</code> and a correct <code>Content-Range</code> header. A CDN or proxy that buffers the whole object before sending it also increases the chance of a mid-stream timeout — tune the proxy's response timeout for large files."
        ],
        code: {
          lines: [
            "HTTP/1.1 206 Partial Content",
            "Accept-Ranges: bytes",
            "Content-Range: bytes 1048576-2147483647/2147483648",
            "Content-Length: 2146435072",
            "",
            "# nginx: allow large transfers without buffering the whole response",
            "proxy_read_timeout 300s;",
            "proxy_buffering off;",
            "client_max_body_size 0;"
          ]
        },
        note: "If the server sends a <code>Content-Length</code> that does not match the bytes it sends, Chrome reports a network error at the end of the download. That is a server bug, not a user's network."
      }
    ],
    faq: [
      { q: "What does Failed - Network error mean in Chrome?", a: "The connection carrying the file ended before the last byte arrived and Chrome could not resume it. Causes include a dropped connection, a server without range support, antivirus scanning, a download-manager extension, a full disk or an unwritable folder." },
      { q: "How do I fix a failed network error download?", a: "Retry; if it keeps failing, free disk space and change the download folder, disable download-manager extensions, pause the antivirus web scan for one test, turn off the VPN, and try an InPrivate window. If curl -L -C - -O on the same URL fails too, the server or network is the cause." },
      { q: "Why do large downloads fail but small ones work?", a: "A long transfer gives more time for an idle timeout, a proxy limit or an antivirus scanner to cut the stream, and servers that do not support range requests cannot resume. Use a wired connection, avoid VPNs and test the server with curl." },
      { q: "Is Failed - Network error dangerous?", a: "No. It is a failed transfer, not a malware warning. If the message says Failed - Virus detected or Insecure download blocked, that is a different message and the file should be deleted or downloaded from the official source." },
      { q: "Can I resume a Chrome download after it fails?", a: "Chrome resumes automatically when the server supports range requests. If the download shows Resume and it fails again, the server does not support resuming; a client such as curl -C - can retry from the same file, or you can download again later." }
    ],
    links: [
      { h: "/errors/network-request-failed.html", t: "Network request failed", d: "The browser fetch error behind many failed downloads and uploads, and how to tell a CORS error from a network one." },
      { h: "/qa/chrome-err-connection-reset.html", t: "ERR_CONNECTION_RESET", d: "The connection was reset mid-stream — the same failure that ends a download with a network error." },
      { h: "/qa/chrome-err-connection-timed-out.html", t: "ERR_CONNECTION_TIMED_OUT", d: "When the server stops answering during a transfer instead of closing the connection." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "curl cheat sheet", d: "Resume, redirects, headers and exit codes for testing a download from the command line." }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "chrome-extension-corrupted-could-not-load-manifest",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · extensions",
    question: "How do I fix a corrupted Chrome extension or 'Could not load manifest'?",
    shortQ: "Corrupted extension and manifest load errors in Chrome",
    title: "Chrome Extension Corrupted or Could Not Load Manifest: Fix | AutoCat",
    desc: "Chrome says an extension may have been corrupted or could not load manifest.json. What the manifest needs, why unpacked extensions fail, and how to reinstall cleanly.",
    keywords: "chrome extension corrupted, could not load manifest, manifest file is missing or unreadable, chrome extension may have been corrupted, load unpacked manifest error, manifest_version 3, chrome://extensions errors, fix chrome extension corrupted",
    lede: "A Chrome extension is just a folder with a manifest.json file, and the manifest has to be valid JSON with a recent manifest_version. 'Could not load manifest' or 'This extension may have been corrupted' means Chrome could not read or accept that folder — usually a missing or invalid manifest for a developer's unpacked extension, or a store extension whose files were damaged on disk.",
    short: [
      { b: "An extension is a folder plus manifest.json.", t: "The manifest names the extension, its version, its permissions and its scripts. If it is missing, unreadable, not valid JSON, or has no manifest_version, Chrome refuses to load the folder." },
      { b: "For a store extension: remove and reinstall.", t: "Chrome's Extensions page (chrome://extensions) → Remove, then install again from the Chrome Web Store. Developers should reproduce with Developer mode on and Load unpacked." },
      { b: "For your own extension: validate the JSON first.", t: "JSON has no comments and no trailing commas. Paste manifest.json into a JSON validator, check manifest_version is 3, and load the folder that directly contains manifest.json." }
    ],
    blocks: [
      {
        h: "What a minimal valid manifest looks like",
        p: [
          "Chrome reads <code>manifest.json</code> as strict JSON and checks <code>manifest_version</code> first: 2 is no longer accepted for new store uploads and 3 is current. A minimal Manifest V3 extension has these fields:"
        ],
        code: {
          lines: [
            "{",
            "  \"manifest_version\": 3,",
            "  \"name\": \"My extension\",",
            "  \"version\": \"1.0.0\",",
            "  \"action\": { \"default_popup\": \"popup.html\" }",
            "}",
            "",
            "// validate it before loading:",
            "$ node -e \"JSON.parse(require('fs').readFileSync('manifest.json','utf8')); console.log('ok')\"",
            "// SyntaxError: Unexpected token } in JSON at position ...  -> a trailing comma"
          ]
        }
      },
      {
        h: "Why the manifest fails to load",
        table: {
          head: ["Message or symptom", "Cause", "Fix"],
          rows: [
            ["<code>Manifest file is missing or unreadable</code>", "Load unpacked pointed at the parent folder, or the file has no read permission", "select the folder that directly contains <code>manifest.json</code>"],
            ["<code>Could not load manifest.</code>", "invalid JSON — a comment, a trailing comma, a stray quote", "paste it into a JSON validator and fix the line it reports"],
            ["<code>Manifest version 2 is no longer supported</code>", "old <code>manifest_version: 2</code>", "migrate to 3: <code>action</code> instead of <code>browser_action</code>, <code>host_permissions</code>, service worker"],
            ["<code>Invalid value for 'permissions[0]'</code>", "a permission name that is not valid in MV3, or an unknown key", "check the error button on the card and remove the unknown permission"],
            ["<code>This extension may have been corrupted</code>", "a store extension's files changed or were deleted on disk", "Remove the extension and reinstall from the Chrome Web Store"],
            ["extension loads then disables itself", "no service worker / background script, or a CSP violation", "open the Errors button and read the first error line"]
          ]
        }
      },
      {
        h: "Reinstalling a store extension cleanly",
        ol: [
          "Open chrome://extensions, find the card with the corrupted message, and click <b>Remove</b>.",
          "Check that no copy of the folder remains: the store copy lives in your profile's <code>Extensions</code> folder, but the Remove button is the supported way to delete it.",
          "If Chrome reports the profile's extension data is damaged, restart Chrome, then reinstall from the Chrome Web Store page — do not install a .crx from a download site.",
          "If the same extension corrupts again after a Windows crash or disk error, run <code>sfc /scannow</code> and check the drive's health, because the damage is below Chrome.",
          "For a developer build: chrome://extensions → Developer mode → <b>Load unpacked</b> → select the folder, then read the card's <b>Errors</b> button after every change."
        ]
      },
      {
        h: "Debugging an unpacked extension",
        p: [
          "With Developer mode on, every extension card shows an <b>Errors</b> button and an <b>Inspect views</b> link for its service worker. A red badge with a number means the manifest parsed but something inside failed: a script path that does not exist, a CSP violation (no inline scripts in MV3), or a permission the page does not have.",
          "Check the file list: the popup or service worker path in the manifest is relative to the manifest's folder and must exist with the exact name and case. On Windows the file system is case-insensitive, but Chrome's extension loader and the Chrome Web Store compare names exactly."
        ],
        code: {
          lines: [
            "// service worker (MV3): links use plain strings, no 'unsafe-eval'",
            "\"background\": { \"service_worker\": \"background.js\" },",
            "",
            "// host permissions live here in MV3, not inside permissions:",
            "\"host_permissions\": [\"https://api.example.com/*\"],",
            "",
            "// popup.html must not contain inline <script>...</script> or onclick=",
            "// <script src=\"popup.js\"></script>   <- this is the allowed form"
          ]
        }
      },
      {
        h: "If Chrome itself will not start the extension page",
        p: [
          "When chrome://extensions does not open or every extension shows disabled, the profile's Preferences or Extension State files may be damaged. Creating a new Chrome profile (Settings → You → Add) and installing the extensions there separates a profile problem from a browser install problem. A managed device can also disable extensions by policy — chrome://policy lists them, and an administrator must change the policy."
        ],
        note: "Do not install an extension from a .crx file downloaded outside the Chrome Web Store. The store verifies the extension's signature; a .crx from another site is a common malware delivery method, and Chrome will flag or block it anyway."
      }
    ],
    faq: [
      { q: "Why does Chrome say my extension may have been corrupted?", a: "The files Chrome stored for that extension no longer match what it expects — often after a crash, a disk error, a cleanup tool or a second program that touched Chrome's profile. Remove the extension in chrome://extensions and reinstall it from the Chrome Web Store." },
      { q: "What does Could not load manifest mean?", a: "Chrome could not read or accept the extension's manifest.json. The file is missing, is not valid JSON (comments or trailing commas are not allowed), has an unsupported manifest_version, or the Load unpacked dialog pointed at the wrong folder." },
      { q: "Why does manifest_version 3 matter?", a: "Chrome no longer accepts Manifest V2 for new uploads, and MV2 extensions are being disabled in current Chrome versions. A manifest with manifest_version: 2 reports a manifest error; migrating to 3 means action, host_permissions and a service worker." },
      { q: "How do I load an unpacked extension without errors?", a: "Turn on Developer mode on chrome://extensions, click Load unpacked, and choose the folder that directly contains manifest.json. Validate the JSON first, make sure every path in the manifest exists, and read the Errors button on the extension's card." },
      { q: "Can a corrupted extension be a virus?", a: "A legitimately installed store extension that became corrupted is a file problem, not malware. An extension from a .crx file or an unknown site can be malicious. Stick to the Chrome Web Store, check the extension's publisher, and remove anything you do not recognise." }
    ],
    links: [
      { h: "/errors/chunk-load-error.html", t: "ChunkLoadError", d: "When a web page's own script chunk fails to load — the page-side cousin of a missing extension file." },
      { h: "/dev/json-formatter.html", t: "JSON Formatter & Validator", d: "Paste manifest.json to see the exact line of a trailing comma or comment before Chrome refuses it." },
      { h: "/ext/privacy.html", t: "AutoCat Quick Tools extension policy", d: "What a minimal, permission-free Chrome extension looks like — this site's own extension requests no permissions." },
      { h: "/qa/chrome-aw-snap-page-crash.html", t: "Aw, Snap! page crashes", d: "When an extension is what crashes the tab instead of failing to load." }
    ]
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "localstorage-quota-exceeded",
    group: "browser",
    date: "2026-12-20",
    tag: "Web · storage",
    question: "Why does Local Storage throw QuotaExceededError, and how do I fix it?",
    shortQ: "localStorage QuotaExceededError: the limit and the fix",
    title: "Local Storage QuotaExceededError: Causes and Fix | AutoCat",
    desc: "localStorage throws QuotaExceededError when an origin hits its storage limit — about 5 to 10 MiB, counted in UTF-16 code units. Measure it, catch it, and move big data to IndexedDB.",
    keywords: "quotaexceedederror localstorage, failed to execute setitem on storage exceeded the quota, localstorage limit chrome, domexception quotaexceedederror code 22, localstorage full, indexeddb vs localstorage quota, storage quota 5mb, localstorage 10mb utf-16",
    lede: "Chrome throws Failed to execute 'setItem' on 'Storage': Setting the value of 'x' exceeded the quota when an origin tries to store more than its localStorage allowance. The allowance is small and is counted in characters, not bytes of English text: MDN documents 5 MiB of localStorage plus 5 MiB of sessionStorage per origin, while a 2026 measurement of Chrome stopped at 10 MiB for localStorage alone. A stored draft, a cached API response or a base64 image is what fills it.",
    short: [
      { b: "Each origin has a small localStorage allowance.", t: "The HTML standard sets no number; MDN documents 5 MiB of localStorage and 5 MiB of sessionStorage per origin, and a measured Chrome 152 accepted 10 MiB of localStorage on its own. Key names count too." },
      { b: "It is counted in UTF-16 code units.", t: "Each character costs two bytes whatever the script: an emoji is two code units, a Korean syllable is one. 5,242,880 code units is 10,485,760 bytes — 10 MiB." },
      { b: "Catch it, or move big data to IndexedDB.", t: "Wrap setItem in try/catch and remove old keys when it fails; put documents, images and long lists in IndexedDB or the Cache API, whose quota is a share of the disk." }
    ],
    blocks: [
      {
        h: "The error, exactly as Chrome throws it",
        p: [
          "localStorage is synchronous: a write either succeeds or throws. Chrome throws a <code>DOMException</code> named <code>QuotaExceededError</code> with legacy code 22. The message names the key that failed, and the failed write stores nothing — earlier keys stay intact."
        ],
        code: {
          lines: [
            "try {",
            "  localStorage.setItem('draft', bigString);",
            "} catch (e) {",
            "  // e.name    = \"QuotaExceededError\"",
            "  // e.code    = 22",
            "  // e.message = \"Failed to execute 'setItem' on 'Storage': Setting the value of 'draft' exceeded the quota.\"",
            "}",
            "",
            "// how much is this origin using? count key + value characters, then double for bytes",
            "let chars = 0;",
            "for (let i = 0; i < localStorage.length; i++) {",
            "  const k = localStorage.key(i);",
            "  chars += k.length + localStorage.getItem(k).length;",
            "}",
            "console.log(chars, 'code units =', chars * 2, 'bytes');"
          ]
        }
      },
      {
        h: "The sizes, side by side",
        table: {
          head: ["Store", "Documented limit", "Counted in"],
          rows: [
            ["<code>localStorage</code>", "5 MiB per origin (MDN); measured 10 MiB in Chrome 152", "UTF-16 code units — key + value, 2 bytes each"],
            ["<code>sessionStorage</code>", "5 MiB per origin, separate from localStorage", "same, cleared when the tab closes"],
            ["<code>document.cookie</code>", "about 4 KB per cookie, a few dozen per domain", "bytes, sent to the server on every request"],
            ["<code>IndexedDB</code> / Cache API / OPFS", "a share of the disk (Chromium allows up to 60% of disk)", "bytes; asynchronous, no 5 MiB ceiling"],
            ["<code>navigator.storage.estimate()</code>", "reports IndexedDB/Cache quota, not localStorage", "bytes"],
            ["<code>JSON.stringify(localStorage).length</code>", "not a valid measurement", "adds quotes, braces and escaping"]
          ]
        }
      },
      {
        h: "Three ways to fix it in your code",
        ol: [
          "<b>Wrap every write and degrade gracefully.</b> try/catch around setItem: on QuotaExceededError, remove the oldest or least important keys and retry once; if it still fails, keep the data in memory for the session and tell the user it will not be saved.",
          "<b>Measure before you write.</b> Count the characters you are about to add against a budget (for example 4,500,000 code units) and prune before writing instead of after the exception.",
          "<b>Move anything large to IndexedDB.</b> Drafts, images as data URLs, cached JSON responses and long logs belong in IndexedDB or the Cache API. Those stores are asynchronous, counted in bytes, and can hold hundreds of megabytes on a desktop."
        ],
        code: {
          lines: [
            "function save(key, value) {",
            "  try {",
            "    localStorage.setItem(key, value);",
            "    return true;",
            "  } catch (e) {",
            "    if (e.name !== 'QuotaExceededError' && e.code !== 22) throw e;",
            "    // drop the oldest keys we own and retry once",
            "    const keys = Object.keys(localStorage).filter(k => k.startsWith('cache:'));",
            "    keys.slice(0, Math.ceil(keys.length / 2)).forEach(k => localStorage.removeItem(k));",
            "    try { localStorage.setItem(key, value); return true; } catch (e2) { return false; }",
            "  }",
            "}"
          ]
        }
      },
      {
        h: "Why QuotaExceededError appears with almost nothing stored",
        ul: [
          "<b>Storage is blocked for the site.</b> Chrome settings → Cookies and site data → <i>Don't allow sites to save data</i> makes setItem throw QuotaExceededError even when the store is empty. Safari's private browsing behaved the same way in older versions.",
          "<b>The origin is shared.</b> Storage is per origin — scheme, host and port. Two apps under one domain (or a preview and production host that share a subdomain) share the same 5 to 10 MiB.",
          "<b>One key is huge.</b> A single base64 photo can be several megabytes. A data URL of a 3 MB JPEG is about 4 million characters = 8 MB of UTF-16 — over the whole limit at once.",
          "<b>An iframe or another tab filled it.</b> Same origin means same storage; a widget embedded on the page can have consumed the space."
        ]
      },
      {
        h: "Same-origin rules and what to store where",
        p: [
          "localStorage survives tab closes and browser restarts and is never sent to the server, which is why it is the default for a draft or a theme preference. It is also synchronous on the main thread and has no indexes or queries, so it is the wrong place for anything more than a few hundred kilobytes. IndexedDB is the browser's database: object stores, indexes, transactions, large limits, and a quota manager that can request persistent storage with <code>navigator.storage.persist()</code>."
        ],
        note: "Do not store tokens or personal data in localStorage as a convenience. Any script on the same origin can read it, and it stays on the machine after the tab closes. A session cookie with HttpOnly is the safer place for a credential."
      }
    ],
    faq: [
      { q: "What is the localStorage limit in Chrome?", a: "MDN documents 5 MiB of localStorage per origin plus 5 MiB of sessionStorage; a 2026 measurement of Chrome 152 accepted 10 MiB (5,242,880 UTF-16 code units) for localStorage alone. The HTML standard sets no number, so measure the browser you target." },
      { q: "What is QuotaExceededError code 22?", a: "The DOMException Chrome throws when setItem would exceed the origin's storage quota. The name is QuotaExceededError and the legacy code is 22; the message names the key that failed. Nothing from that write is stored." },
      { q: "How do I calculate how much localStorage I have used?", a: "Sum key.length + value.length over localStorage.key(i) for every key. That is UTF-16 code units; multiply by 2 for bytes. JSON.stringify(localStorage).length adds escaping and punctuation, and navigator.storage.estimate() does not count localStorage at all." },
      { q: "Why does setItem throw when localStorage is empty?", a: "Usually because the browser is blocking site data for that origin (Chrome's Don't allow sites to save data, or Safari private browsing in older versions), and the block surfaces as QuotaExceededError. Check the site data setting for the site." },
      { q: "Should I use IndexedDB instead of localStorage?", a: "For anything larger than a few hundred kilobytes — cached API responses, drafts with images, logs — yes. IndexedDB is asynchronous, measured in bytes, and its quota is a share of the disk. Keep localStorage for small preferences and flags." }
    ],
    links: [
      { h: "/qa/javascript-structuredclone-vs-json-roundtrip.html", t: "structuredClone vs JSON round trip", d: "What survives cloning and serializing — the same limits that decide what you can put in storage." },
      { h: "/errors/javascript-heap-out-of-memory.html", t: "JavaScript heap out of memory", d: "When the data is not stored but held in memory, and the tab runs out of room." },
      { h: "/dev/json-formatter.html", t: "JSON Formatter & Validator", d: "See how large a payload really is before putting it in localStorage." },
      { h: "/qa/chrome-aw-snap-page-crash.html", t: "Aw, Snap! page crashes", d: "A page that keeps growing its memory can crash the renderer — the heap side of the same problem." }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "chrome-err-connection-reset",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · network",
    question: "How do I fix ERR_CONNECTION_RESET in Chrome or Edge?",
    shortQ: "ERR_CONNECTION_RESET: the connection opened and was cut",
    title: "ERR_CONNECTION_RESET in Chrome: Causes and Fixes | AutoCat",
    desc: "ERR_CONNECTION_RESET means the TCP connection was opened and then reset by the server or something between. Antivirus, VPN, Winsock corruption, MTU — the tests and fixes.",
    keywords: "err_connection_reset, chrome err_connection_reset fix, this site can't be reached connection was reset, err_connection_reset windows 11, connection reset by peer browser, netsh winsock reset, mtu ping test, recv failure connection was reset curl",
    lede: "ERR_CONNECTION_RESET is the middle child of connection errors: the server was found and the connection actually opened, then one side — or something in the middle — sent a reset and cut it. That pattern narrows the suspects to software that inspects or intercepts traffic (antivirus, VPN, proxy), a network stack damaged by a filter driver, a server that crashed, or an MTU mismatch on some links.",
    short: [
      { b: "The connection opened, then was reset.", t: "Chrome reached the server and the TCP handshake completed; an RST then ended the connection before a response was read. That is different from a timeout (no answer) and from a refusal (RST at connect)." },
      { b: "Software in the middle is the usual cause.", t: "Antivirus web shields, VPN clients and some proxies send or trigger resets. Turning each off for one test is the fastest diagnosis." },
      { b: "Then reset Winsock and check MTU.", t: "netsh winsock reset, netsh int ip reset and a reboot clear damaged LSP filters; a fragmented-packet test (ping -f -l 1472 host) finds a path MTU problem." }
    ],
    blocks: [
      {
        h: "What a reset is, compared with the other connection errors",
        p: [
          "TCP connections end in one of three ways: a normal close (FIN), a reset (RST), or nothing at all until a timer expires. Chrome gives each its own code, so the first step is to read the exact line on the error page:"
        ],
        table: {
          head: ["Chrome code", "Where it happens", "What it usually means"],
          rows: [
            ["<code>ERR_CONNECTION_RESET</code>", "connected, then RST", "security software or proxy cutting the stream, server crash, MTU, damaged Winsock filter"],
            ["<code>ERR_CONNECTION_TIMED_OUT</code>", "SYN sent, no reply", "firewall dropping packets, VPN, server down, dead route"],
            ["<code>ERR_CONNECTION_REFUSED</code>", "SYN answered with RST", "nothing listening on that port, local firewall rejecting"],
            ["<code>ERR_EMPTY_RESPONSE</code>", "connected, closed with no data", "server or proxy closed the socket before sending an HTTP response"],
            ["<code>ERR_CONNECTION_CLOSED</code>", "connected, closed unexpectedly", "server closed mid-response (see also download network errors)"]
          ]
        }
      },
      {
        h: "See the reset in curl",
        p: [
          "curl prints the same failure with the errno, which is more specific than the browser code: <code>Recv failure: Connection was reset</code> is the moment bytes were expected and an RST arrived."
        ],
        code: {
          lines: [
            "$ curl -v https://example.com",
            "* Connected to example.com (93.184.216.34) port 443",
            "* TLSv1.3 (IN), TLSv1.3 (OUT), TLS change cipher, Change cipher spec (1)",
            "* Recv failure: Connection was reset",
            "curl: (56) Recv failure: Connection was reset",
            "",
            "# 56 = recv failure; the reset happened after the TCP/TLS setup"
          ]
        }
      },
      {
        h: "Fixes, from the most likely to the least",
        ol: [
          "<b>Turn off the VPN or proxy and retry.</b> VPN tunnels and TLS-inspecting proxies are the most common source of mid-connection resets.",
          "<b>Pause the antivirus web shield for one test.</b> Web shields inspect HTTPS and can reset a connection they cannot handle, for example a pinned certificate or a large upload.",
          "<b>Try another browser or device on the same network.</b> If every device resets, the server or the router's proxy is the cause; if only this PC, it is a local filter.",
          "<b>Reset Winsock and TCP/IP.</b> Administrator Command Prompt: <code>netsh winsock reset</code>, <code>netsh int ip reset</code>, <code>ipconfig /flushdns</code>, then restart.",
          "<b>Check the MTU.</b> Some DSL, VPN and mobile links drop fragments. <code>ping -f -l 1472 example.com</code>: if it fails with fragments must be fragmented while a smaller size works, lower the adapter's MTU (for example to 1492 or 1400) in the adapter's advanced properties or with <code>netsh interface ipv4 set subinterface</code>.",
          "<b>Update or reinstall the network driver.</b> A driver from the PC maker or the chip vendor replaces the Windows Update copy.",
          "<b>Check for a third-party firewall or filter driver.</b> Disable it briefly; uninstall the ones you no longer use."
        ]
      },
      {
        h: "Testing the MTU from the command line",
        p: [
          "An ICMP ping with the Don't Fragment flag and a payload of 1472 bytes makes a 1500-byte packet (20 bytes IP + 28 bytes ICMP+header). If that fails but 1400 bytes succeeds, the path drops full-size packets and TCP's larger segments from HTTPS get reset or stall."
        ],
        code: {
          lines: [
            "$ ping -f -l 1472 example.com",
            "Packet needs to be fragmented but DF set.   <- path MTU < 1500",
            "",
            "$ ping -f -l 1400 example.com",
            "Reply from 93.184.216.34: bytes=1400 time=12ms TTL=56",
            "",
            "# find the largest working size, then set MTU = size + 28",
            "$ netsh interface ipv4 show subinterfaces",
            "$ netsh interface ipv4 set subinterface \"Wi-Fi\" mtu=1460 store=persistent"
          ]
        }
      },
      {
        h: "If you are the one running the server",
        p: [
          "A server that resets connections for clients but not for you usually has a limit being hit: <code>client_max_body_size</code> in nginx (oversized uploads are reset or answered with 413), a WAF or rate limit, <code>keepalive_timeout</code> closing a reused connection while the client is about to write, or a PHP-FPM/worker pool that crashes. Check the access and error logs at the exact time of the reset; the front-end proxy's log line names the cause better than Chrome ever can."
        ],
        warn: "Do not install a 'Winsock repair' tool from a search ad. The two netsh commands above do what those tools do, and the rest of the fixes are settings you can change yourself."
      }
    ],
    faq: [
      { q: "What does ERR_CONNECTION_RESET mean?", a: "Chrome opened a TCP connection to the server, and one side sent a TCP reset to end it before the page could be read. It points at software or a device in the middle — antivirus, VPN, proxy, a damaged network filter, an MTU problem — or at a server that crashed or closed the connection." },
      { q: "How is ERR_CONNECTION_RESET different from ERR_CONNECTION_TIMED_OUT?", a: "A timeout means no reply came at all; a reset means the connection was established and then explicitly cut. Timeouts usually point at a firewall dropping packets or a dead route; resets point at interception, a server crash or a broken network stack." },
      { q: "Does netsh winsock reset fix ERR_CONNECTION_RESET?", a: "It fixes the cases caused by a broken Winsock filter or LSP from a removed VPN or security product. It resets the Winsock catalog to a clean state and requires a reboot. If the reset persists, the cause is more likely a security suite still installed or the server." },
      { q: "Why does it happen only on some websites?", a: "Pinned-certificate sites, large uploads and sites behind strict corporate proxies are the ones most often reset by TLS-inspecting software. A site that resets for every visitor has a server-side limit — its logs will say which." },
      { q: "Can a wrong MTU cause connection resets?", a: "Yes. If the path drops full-size packets, the TLS handshake may finish on small packets but the first large data segment stalls or is reset. A ping test with -f -l shows the largest packet that passes; setting the adapter MTU just under it is the fix." }
    ],
    links: [
      { h: "/errors/econnreset.html", t: "ECONNRESET in Node.js", d: "The same TCP reset as seen by a server or script, with the errno and what usually throws it." },
      { h: "/qa/chrome-err-connection-timed-out.html", t: "ERR_CONNECTION_TIMED_OUT", d: "When no answer comes at all instead of a reset." },
      { h: "/qa/chrome-download-failed-network-error.html", t: "Download failed - Network error", d: "The reset that arrives in the middle of a download and what Chrome does about it." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "curl cheat sheet", d: "Read the verbose output and exit code to tell a reset from a timeout." }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "windows-korean-ime-hangul-not-typing",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · Korean IME",
    question: "Why can't I type Korean or switch with the Hangul key on Windows 11?",
    shortQ: "한영 전환이 안 될 때: Windows Korean IME fixes",
    title: "Windows Korean IME Not Typing: Fix 한/영 Switch (Win 11/10) | AutoCat",
    desc: "Korean typing broken on Windows 11 or 10 — the 한/영 key does nothing, English only, or no Korean keyboard. Fix the Microsoft IME, the language list, Hancom IME conflicts and ctfmon.",
    keywords: "한영 전환 안됨, 윈도우 11 한글 입력 안됨, microsoft 입력기 한영 전환, 한컴 입력기 삭제, windows korean ime not working, 한/영 키 안먹힘, 우측 알트 한영, ctfmon 재시작, 윈도우 키 스페이스 한글",
    lede: "Korean typing on Windows runs through the Microsoft IME, and the 한/영 switch is owned by that input method, not by the keyboard or the website. When the right Alt key or the 한/영 key does nothing, the causes are almost always one of four: the Korean keyboard was removed from the language list, another input method such as Hancom's took over, the default input method was overridden, or the IME process (ctfmon) is not running. All four are fixed in Settings, without reinstalling Windows.",
    short: [
      { b: "The 한/영 key is part of the Korean IME.", t: "With the Korean Microsoft IME active, the right Alt key (or the 한/영 key on a Korean keyboard) toggles 가 (Hangul) and A (English). If the Korean keyboard is not installed at all, the key has nothing to switch." },
      { b: "Check Settings → Language & region first.", t: "Korean must be in the language list with the Microsoft IME keyboard. Windows + Space switches between installed layouts; the tray should show 한 when Korean is active." },
      { b: "Then remove the conflict.", t: "Hancom Office's 한컴 입력기, a duplicate Microsoft IME entry, or a default-override for English will keep stealing the switch. Remove the extra input method, set Microsoft 입력기 as the only one, and restart ctfmon if needed." }
    ],
    blocks: [
      {
        h: "How the Korean IME is supposed to work",
        p: [
          "Microsoft Learn's Korean IME documentation describes the states: the system tray shows <b>한</b> when the Korean Microsoft IME is active, with an <b>A</b> icon beside it for English input mode. Click the A icon or press the <b>right Alt</b> key to switch to <b>가</b> (Hangul) mode. <b>Windows key + Space</b> switches between installed keyboard layouts, and <b>Alt + Shift</b> is the default language switch when more than one language is installed.",
          "The right-click menu on the A/가 icon holds the settings, including the character width (전각/반각) option covered on the full-width page."
        ],
        table: {
          head: ["Key", "What it does with the Korean IME active"],
          rows: [
            ["<b>Right Alt</b> (or the 한/영 key)", "toggle Hangul (가) and English (A) input mode"],
            ["<b>Right Ctrl</b> (or the 한자 key)", "convert the word to Hanja"],
            ["<b>Windows key + Space</b>", "switch between installed keyboard layouts (ENG / 한국어)"],
            ["<b>Alt + Shift</b>", "switch input language when several languages are installed"],
            ["<b>Shift + Space</b> / Alt + =", "toggle full-width and half-width characters (see the full-width page)"]
          ]
        }
      },
      {
        h: "Step 1: make sure the Korean keyboard exists",
        ol: [
          "Open Settings → Time &amp; language → Language &amp; region (Windows 11) or Time &amp; language → Language (Windows 10).",
          "Under <b>Preferred languages</b>, check that 한국어 (Korean) is installed. If not, click Add a language → 한국어 → Next → Install.",
          "Click the ... next to 한국어 → <b>Language options</b> → under Keyboards, make sure <b>Microsoft 입력기</b> is listed. If it is missing, click <b>Add a keyboard</b> → Microsoft 입력기.",
          "If there are two <b>Microsoft 입력기</b> entries, remove one — a duplicate is a known cause of the switch behaving erratically.",
          "Open Notepad and press Windows key + Space. The tray icon at the bottom right should cycle between ENG and 한."
        ]
      },
      {
        h: "Step 2: remove the input method that fights it",
        p: [
          "Korean Windows users often have a second Korean input method installed by Hancom Office (한컴 입력기) or a Japanese IME. Windows switches to whichever input method is active in the tray, and the 한/영 key's behaviour then belongs to that IME, not to Microsoft's. Users report full-width characters and broken 한/영 switching most often after Hancom Office is installed.",
          "In Language options → Keyboards, remove <b>한컴 입력기</b> (or any input method other than Microsoft 입력기) by selecting it and clicking Remove. If Hancom Office is not used on this PC, uninstalling it is the permanent fix."
        ],
        code: {
          lines: [
            "# list installed language layouts and their keyboards (PowerShell)",
            "Get-WinUserLanguageList",
            "",
            "# shows entries such as:",
            "#  ko-KR   한국어  InputMethodTips : 0412:{...}  (Microsoft IME)",
            "#  ko-KR   한국어  InputMethodTips : 0412:{...}  (한컴 입력기)",
            "",
            "# restart the Text Services / IME process (Windows key + R -> taskmgr if no PATH):",
            "taskkill /f /im ctfmon.exe",
            "start ctfmon.exe"
          ]
        }
      },
      {
        h: "Step 3: the Windows 11 IME compatibility switch",
        p: [
          "Windows 11 has a redesigned Microsoft Korean IME. Some programs — older office software, games, some web editors — misbehave with the new IME, and older guides tell you to turn on <b>Compatibility → Previous version of Microsoft IME</b>. If typing is broken only in one program, toggle it: Settings → Time &amp; language → Language &amp; region → 한국어 → Language options → Compatibility → <i>Previous version of the Microsoft IME</i>. If it is broken everywhere, leave the compatibility mode at its default and fix the keyboard list first.",
          "Also check <b>Advanced keyboard settings</b> in the same Settings page: the input-language switch shortcut (Left Alt + Shift) and the keyboard-layout switch (Ctrl + Shift) can be changed or turned off, and <b>Override for default input method</b> should be Microsoft 입력기 rather than English if you want Korean to be ready at sign-in."
        ]
      },
      {
        h: "Step 4: if only one app or the login screen ignores the switch",
        ul: [
          "<b>Run the app as administrator and retry.</b> A non-elevated IME cannot type into an elevated window — a classic case of Korean not working in an administrator Command Prompt or a game client.",
          "<b>Check the app's own input-method setting.</b> Some games and editors have an in-app IME toggle and ignore the Windows IME.",
          "<b>At the sign-in screen</b> only ENG appears if the default input method is English; set 한국어 → Microsoft 입력기 as the default in Advanced keyboard settings.",
          "<b>ctfmon not running.</b> If neither 한 nor A appears in the tray at all, the Text Services Framework process is not running: Task Manager → Run new task → <code>ctfmon.exe</code>, and check that <code>C:\\Windows\\System32\\ctfmon.exe</code> is not disabled in Startup.",
          "<b>After a Windows update</b> the language list can be reset: re-check Step 1 and reboot."
        ],
        note: "If you type Korean rarely and only need it on a US keyboard, remember the right Alt key is the 한/영 key in the Microsoft IME — you do not need a Korean-labelled keyboard to type Hangul. A Korean 101/103-key keyboard simply adds a dedicated 한/영 key where right Alt sits."
      }
    ],
    faq: [
      { q: "Why is the 한/영 key not working in Windows 11?", a: "The Korean Microsoft IME is not the active input method, or the Korean keyboard is not installed. Check Settings → Language & region → 한국어 → Language options that Microsoft 입력기 is listed, remove 한컴 입력기 or duplicate entries, and press Windows key + Space to switch the layout." },
      { q: "How do I type Korean without a Korean keyboard?", a: "Install 한국어 (Korean) with the Microsoft 입력기 keyboard, switch to it with Windows key + Space, and press the right Alt key to toggle Hangul (가) and English (A). The IME does not require a keyboard with Korean labels." },
      { q: "Why does Korean work in Notepad but not in a game or an administrator window?", a: "An administrator window runs at a higher integrity level than the normal IME process and refuses its input. The classic fix is to avoid typing Korean into elevated windows, or enable the IME's compatibility option for the app. For games, use the game's own IME setting when it has one." },
      { q: "What does Microsoft 입력기 vs 한컴 입력기 mean?", a: "They are two Korean input methods. Microsoft 입력기 ships with Windows; 한컴 입력기 is installed with Hancom Office and takes over the 한/영 key and character width when active. If Hancom Office is not needed, remove 한컴 입력기 from the Korean keyboard list." },
      { q: "Does the Microsoft Korean IME compatibility mode fix typing problems?", a: "It fixes programs that were written for the older IME on Windows 10. It is a per-language toggle: Settings → Language & region → 한국어 → Language options → Compatibility → Previous version of Microsoft IME. If typing fails in every program, fix the keyboard list and default input method first." }
    ],
    links: [
      { h: "/qa/windows-fullwidth-halfwidth-hangul-wake.html", t: "Why typing shows full-width ｗａｋｅ", d: "The other half of the Korean IME: full-width characters and the shortcut that turns them on." },
      { h: "/qa/windows-ctrl-key-stuck-sticky-keys.html", t: "Ctrl stuck or shortcuts misfiring", d: "When the modifier keys themselves misbehave — Sticky Keys, Filter Keys and stuck Ctrl." },
      { h: "/qa/utf8-bom-excel-garbled-korean-csv.html", t: "Excel garbles Korean CSV", d: "When the Korean text was typed correctly but arrives as mojibake in Excel." },
      { h: "/qa/windows-0x80070002-file-not-found.html", t: "0x80070002 file not found", d: "If the IME files themselves are missing or Windows Update fails, check the system file repair page." }
    ]
  },

  /* ------------------------------------------------------------------ 16 */
  {
    slug: "windows-fullwidth-halfwidth-hangul-wake",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · Korean IME",
    question: "Why is my Korean keyboard typing full-width letters like ｗａｋｅ?",
    shortQ: "Full-width letters like ｗａｋｅ: the IME width switch",
    title: "Typing Shows Full-Width Letters (ｗａｋｅ)? Fix on Windows | AutoCat",
    desc: "Full-width letters like ｗａｋｅ are different Unicode characters (U+FF57, not U+0077). The Korean IME's 전각/반각 mode, the shift that turns it on, and how to switch it back.",
    keywords: "전각 문자, 반각 전자, ㄱ ㅏ wide letters, full width characters korean, ｗａｋｅ typing, korean ime full width mode, alt+= 전각, shift space 전각, 한컴 입력기 전각, nfkc normalize fullwidth",
    lede: "When typed English and numbers come out wide like ｗａｋｅ or １２３, the keyboard is not broken and the font is not wrong — the Korean IME is in full-width (전각) mode, which sends entirely different Unicode characters. The single fix is to switch character width back to half-width, and the useful extra step is knowing which shortcut or input method turned it on so it does not happen again mid-sentence.",
    short: [
      { b: "Full-width characters are different code points.", t: "Half-width w is U+0077 (1 byte in UTF-8); full-width ｗ is U+FF57 (3 bytes, EF BD 97). A password or ID typed in full-width mode is a different string and will not match." },
      { b: "The IME width mode is the cause.", t: "The Korean Microsoft IME has a half-width (반각) and full-width (전각) mode. Shift+Space per Microsoft's IME documentation — and Alt+= reported by Windows 10/11 Korean IME users — toggles it; the tray icon's right-click menu has 문자 너비 → 반자." },
      { b: "Switch back in one step.", t: "Right-click the 가 or A tray icon → 문자 너비 → 반자, or press the toggle shortcut. If it keeps happening, switch the input method to Microsoft 입력기 (not 한컴 입력기) or disable the shortcut in PowerToys." }
    ],
    blocks: [
      {
        h: "The characters, measured in Node v22.14.0",
        p: [
          "The two shapes look alike because the full-width glyphs were designed for East Asian vertical and grid typesetting. They are not the same character, and every comparison, search and login treats them as different. The table below was printed by Node v22.14.0 on 20 December 2026:"
        ],
        table: {
          head: ["Half-width", "Code point", "UTF-8 bytes", "Full-width", "Code point", "UTF-8 bytes"],
          rows: [
            ["<code>w</code>", "U+0077", "<code>77</code>", "<code>ｗ</code>", "U+FF57", "<code>EF BD 97</code>"],
            ["<code>a</code>", "U+0061", "<code>61</code>", "<code>ａ</code>", "U+FF41", "<code>EF BD 81</code>"],
            ["<code>1</code>", "U+0031", "<code>31</code>", "<code>１</code>", "U+FF11", "<code>EF BC 91</code>"],
            ["<code>A</code>", "U+0041", "<code>41</code>", "<code>Ａ</code>", "U+FF21", "<code>EF BC A1</code>"],
            ["space", "U+0020", "<code>20</code>", "full-width space", "U+3000", "<code>E3 80 80</code>"]
          ]
        }
      },
      {
        h: "How to switch back",
        ol: [
          "<b>The tray menu.</b> Click or right-click the <b>가</b> or <b>A</b> icon in the notification area → <b>문자 너비</b> → <b>반자</b> (half-width). This is the route Microsoft Learn documents for the Korean IME's character width.",
          "<b>The shortcut.</b> Microsoft's IME documentation lists <b>Shift + Space</b> as the character-width toggle; Windows 10 and 11 users with the Korean layout also report <b>Alt + =</b> switching 전각/반각 at once. Try whichever fires on your build. In full-width mode the tray icon usually shows <b>Ａ</b> instead of 가.",
          "<b>Check the active input method.</b> Press Windows key + Space and choose <b>Microsoft 입력기</b>. Hancom's 한컴 입력기 is widely reported to switch into full-width mode on its own; removing it from the Korean keyboard list stops the problem.",
          "<b>Make the switch persistent.</b> The IME remembers the width per input method. If it returns to full-width after every reboot, the setting is being saved per method — switch while Microsoft 입력기 is the active one."
        ]
      },
      {
        h: "Why it happens right after a key combination",
        p: [
          "The character-width toggle shares keys with ordinary typing: Shift is held for capital letters and symbols, and Space or = is pressed right after. A fast keyboard shortcut like Shift+Space or Alt+= lands without the user noticing — gamers especially report it when a skill key sits next to = or when Alt is part of the game's controls. Nothing on screen changes except the letters become wide, so the cause is easy to miss until someone points at the shape.",
          "If it keeps happening and you cannot avoid the shortcut, remap or disable it: Microsoft PowerToys → Keyboard Manager → Remap a key → press Alt+= (it appears as <i>IME Junja</i>) → Send to <b>Disable</b>. That stops the width toggle without touching the IME itself."
        ]
      },
      {
        h: "Fix the text you already typed",
        p: [
          "Text that already contains full-width characters can be normalized back. Unicode normalization form NFKC maps full-width ASCII to its half-width equivalent — the compatibility decomposition that exists exactly for this. It does not turn Korean syllables into anything else."
        ],
        code: {
          lines: [
            "> 'ｗａｋｅ'.length",
            "4",
            "> 'ｗａｋｅ'.normalize('NFKC')",
            "'wake'",
            "> 'ｗａｋｅ１２３'.normalize('NFKC')",
            "'wake123'",
            "",
            "# Python:",
            ">>> import unicodedata",
            ">>> unicodedata.normalize('NFKC', 'ｗａｋｅ')",
            "'wake'"
          ]
        },
        note: "NFKC also changes some deliberate typography (ligatures, superscripts), so apply it to fields where you know full-width input is a mistake — an ID, an email address, a password field that shows the dot shapes — rather than to every string on a site."
      },
      {
        h: "Where full-width text breaks things",
        ul: [
          "<b>Logins and IDs.</b> A full-width account name or password is a different string; the server rejects it or creates a second account.",
          "<b>Search.</b> A search for 반각 <code>wake</code> will not find a document stored as <code>ｗａｋｅ</code> unless the search normalizes.",
          "<b>URLs and email addresses.</b> Browsers may map full-width domains through IDNA, but a full-width path or email local part is usually wrong.",
          "<b>Number fields.</b> A form that expects digits fails validation on １２３ — or a database stores the full-width string as text.",
          "<b>Code.</b> A full-width semicolon or bracket looks like the ASCII one in some fonts and is a syntax error; the editor error column is where you see it."
        ]
      }
    ],
    faq: [
      { q: "Why am I typing ｗａｋｅ instead of wake?", a: "The Korean IME is in full-width (전각) mode. Full-width letters are different Unicode characters (ｗ is U+FF57, not U+0077). Switch character width back to half-width: tray icon right-click → 문자 너비 → 반자, or the IME width shortcut." },
      { q: "What is the shortcut to switch full-width and half-width in Korean Windows?", a: "Microsoft's IME documentation lists Shift + Space as the character-width toggle; Windows 10/11 Korean IME users also report Alt + =. Either way, the indicator changes between Ａ and 가, and the tray menu's 문자 너비 → 반자 always works." },
      { q: "Why does full-width mode keep turning back on?", a: "A shortcut such as Shift+Space or Alt+= is being pressed during typing or gaming, or a second input method such as 한컴 입력기 is switching it. Remove 한컴 입력기 from the Korean keyboard list, or disable the shortcut in PowerToys Keyboard Manager." },
      { q: "How do I convert full-width text back to normal?", a: "Use Unicode NFKC normalization: 'ｗａｋｅ'.normalize('NFKC') returns 'wake' in JavaScript, and unicodedata.normalize('NFKC', 'ｗａｋｅ') in Python. It maps full-width ASCII and ideographic space to their ordinary equivalents." },
      { q: "Is full-width text a virus or keyboard fault?", a: "No. It is a mode of the Korean input method: the same keys send the full-width variants. The keyboard is fine and no software is damaged; switching to 반자 mode restores normal characters." }
    ],
    links: [
      { h: "/qa/windows-korean-ime-hangul-not-typing.html", t: "Korean IME 한/영 switch not working", d: "The wider IME setup: keyboard list, Microsoft 입력기 vs 한컴 입력기, the Windows 11 compatibility toggle and ctfmon." },
      { h: "/qa/utf8-bom-excel-garbled-korean-csv.html", t: "Excel garbles UTF-8 Korean CSV", d: "A different text problem: the bytes are fine but Excel reads them with the wrong code page." },
      { h: "/dev/base64-url.html", t: "Base64 & URL Encoder", d: "See what the string really contains — full-width characters encode to three-byte UTF-8 sequences." },
      { h: "/qa/windows-ctrl-key-stuck-sticky-keys.html", t: "Ctrl stuck or shortcuts misfiring", d: "When a modifier key stays held and changes what the next keystrokes do." }
    ]
  },

  /* ------------------------------------------------------------------ 17 */
  {
    slug: "windows-ctrl-key-stuck-sticky-keys",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · keyboard",
    question: "Why is my Ctrl key stuck or are my shortcuts misfiring on Windows?",
    shortQ: "A stuck Ctrl key, Sticky Keys and shortcuts misfiring",
    title: "Ctrl Key Stuck or Shortcuts Misfiring on Windows: Fix | AutoCat",
    desc: "A stuck Ctrl key, Sticky Keys turned on by pressing Shift five times, or Filter Keys delaying input — how to tell a Windows accessibility mode from a hardware fault.",
    keywords: "ctrl key stuck, ctrl stuck windows 11, sticky keys turn off, sticky keys shift 5 times, filter keys right shift 8 seconds, keyboard shortcuts not working windows, ctrl alt click opens link new tab, sticky keys won't turn off, osk on screen keyboard",
    lede: "When Windows behaves as if Ctrl is held down — clicking a link opens a new tab, E opens Explorer, typing triggers shortcuts — the cause is one of three: a modifier key that Windows still thinks is pressed, an accessibility mode such as Sticky Keys that was switched on by a keyboard shortcut, or a physical key that is actually stuck. The On-Screen Keyboard shows which of the three it is in five seconds.",
    short: [
      { b: "Windows thinks a modifier is held.", t: "If clicking opens links in new tabs or every letter fires a menu shortcut, Windows believes Ctrl or Alt is down. Tap both Ctrl keys, both Alt keys and Shift once each to clear a phantom press." },
      { b: "Sticky Keys is switched on by Shift five times.", t: "Windows turns Sticky Keys on when you press Shift five times in a row, Filter Keys when you hold Right Shift for eight seconds, and Toggle Keys when Num Lock is held for five seconds." },
      { b: "Check the On-Screen Keyboard, then turn it off in Settings.", t: "Open osk.exe, look at which keys stay lit, and turn the accessibility modes off in Settings → Accessibility → Keyboard (ms-settings:easeofaccess-keyboard)." }
    ],
    blocks: [
      {
        h: "Which mode was switched on, and by what",
        p: [
          "Three Windows accessibility features are turned on by pressing a key repeatedly or holding it. A game, a stuck key or a keyboard shortcut in another app can trigger them by accident, and then the keyboard behaves differently without any obvious dialog."
        ],
        table: {
          head: ["Mode", "Shortcut that turns it on", "What it does to typing"],
          rows: [
            ["<b>Sticky Keys</b> (고정 키)", "press <b>Shift</b> five times", "a modifier (Ctrl, Alt, Shift, Windows) stays active until the next key — shortcuts fire without holding anything"],
            ["<b>Filter Keys</b> (필터 키)", "hold <b>Right Shift</b> for 8 seconds", "brief or repeated keystrokes are ignored; typing feels slow or drops letters"],
            ["<b>Toggle Keys</b> (토글 키)", "hold <b>Num Lock</b> for 5 seconds", "a beep and screen indicator when Caps Lock, Num Lock or Scroll Lock is on"],
            ["<b>Mouse Keys</b>", "Left Alt + Left Shift + Num Lock", "the numeric keypad moves the mouse pointer"],
            ["<b>Windows key stuck</b>", "a hardware key or RDP session", "every letter opens a Windows shortcut — Start, Settings, E for Explorer"]
          ]
        }
      },
      {
        h: "Find out what Windows thinks is pressed",
        p: [
          "Open the On-Screen Keyboard: press Windows key + R, type <code>osk.exe</code> and press Enter. It highlights every key Windows currently sees as down. If Ctrl is lit when you are not touching the keyboard, the phantom press is real. Then press each Ctrl, Alt, Shift and the Windows key once on the physical keyboard and watch the highlight go off."
        ],
        code: {
          lines: [
            "# open the accessibility keyboard settings directly:",
            "ms-settings:easeofaccess-keyboard",
            "",
            "# On-Screen Keyboard:",
            "osk.exe",
            "",
            "# in a browser console, this logs what the page receives on every key:",
            "addEventListener('keydown', e => console.log(e.key, e.ctrlKey, e.altKey, e.shiftKey, e.metaKey));",
            "addEventListener('keyup',   e => console.log('up', e.key, e.ctrlKey, e.altKey, e.shiftKey));"
          ]
        }
      },
      {
        h: "The fixes, in order",
        ol: [
          "<b>Clear a phantom modifier.</b> Tap both Ctrl keys, both Alt keys, both Shift keys and the Windows key once. On a laptop, press the keys the other way round too — some keyboards latch a modifier after a dropped key-up event.",
          "<b>Turn Sticky Keys off.</b> Press Shift five times again to toggle it off, or Settings → Accessibility → Keyboard → Sticky keys → off. In the same panel, turn off the shortcut <i>Allow the shortcut key to start Sticky keys</i> so it cannot be triggered by accident.",
          "<b>Turn Filter Keys and Toggle Keys off</b> in the same Accessibility → Keyboard page, and switch their shortcut toggles off as well.",
          "<b>In a Remote Desktop session, press the modifier twice.</b> RDP is famous for a stuck Alt or Ctrl after Ctrl+Alt+End; pressing Alt or Ctrl twice releases it.",
          "<b>Restart Windows Explorer</b> if the screen still acts as if Ctrl is held: Task Manager → Windows Explorer → Restart.",
          "<b>Check the hardware.</b> Unplug and replug the keyboard, try another USB port, and test with the On-Screen Keyboard: if the highlight clears when the physical keyboard is unplugged, the key switch is stuck — tap it firmly several times, check for crumbs or liquid, or test a spare keyboard.",
          "<b>Check remapping tools.</b> PowerToys Keyboard Manager, AutoHotkey scripts and gaming keyboard software (Razer Synapse, Logitech G HUB, iCUE) can hold or remap Ctrl. Exit them to test."
        ]
      },
      {
        h: "Why Ctrl-click opens links in a new tab",
        p: [
          "Chrome, Edge and Firefox treat <code>Ctrl + click</code> as open in a new tab, <code>Ctrl + W</code> as close tab, <code>Ctrl + T</code> as new tab and <code>Ctrl + F</code> as find. When the browser receives <code>ctrlKey: true</code> on every event, ordinary clicks and keystrokes turn into those shortcuts — which is why a stuck Ctrl looks like \"my browser is opening everything in new tabs\" rather than \"Ctrl is down\". The console two-liner above prints <code>true</code> for the extra flags on an ordinary key press and proves it in one second.",
          "On macOS the equivalent is the Command key; on Windows the Windows key stuck does the same with the Start menu and Win+ shortcuts."
        ],
        note: "Sticky Keys is meant to help people who cannot hold two keys at once. Turning off its shortcut does not disable the feature itself — it only stops Shift five times from switching it on by accident. The feature stays available under Accessibility → Keyboard."
      }
    ],
    faq: [
      { q: "Why is my Ctrl key stuck on Windows 11?", a: "Windows may still think Ctrl is pressed after a lost key-up event, a Remote Desktop session, a remapping tool or a physically stuck key. Tap both Ctrl keys once, check the On-Screen Keyboard (osk.exe) to see which key is lit, turn off Sticky Keys, and test another keyboard if the highlight stays." },
      { q: "How do I turn off Sticky Keys?", a: "Press Shift five times to toggle it off, or open Settings → Accessibility → Keyboard → Sticky keys → off. On the same page, turn off Allow the shortcut key to start Sticky keys so it does not come back during typing or gaming." },
      { q: "Why do my keyboard shortcuts open random things?", a: "Either a modifier is stuck (most often Ctrl or the Windows key) or Sticky Keys is on so the last modifier stays active. Open the On-Screen Keyboard to see which keys are highlighted, then tap the physical modifier keys or turn the accessibility mode off." },
      { q: "What is Filter Keys and why does my typing skip letters?", a: "Filter Keys is an accessibility feature that ignores brief or repeated keystrokes. It turns on when Right Shift is held for eight seconds. Turn it off in Settings → Accessibility → Keyboard, and switch off its shortcut there too." },
      { q: "Is a stuck Ctrl key a hardware problem?", a: "Sometimes. If the On-Screen Keyboard keeps Ctrl highlighted with the physical keyboard unplugged, Windows is holding the state; if the highlight disappears when you unplug the keyboard, the key switch or a wireless dongle is sending the press. Test a second keyboard to be sure." }
    ],
    links: [
      { h: "/qa/windows-korean-ime-hangul-not-typing.html", t: "Korean IME 한/영 switch", d: "When modifier keys like right Alt behave differently because the active input method changed." },
      { h: "/qa/windows-fullwidth-halfwidth-hangul-wake.html", t: "Full-width letters ｗａｋｅ", d: "Another key combination that silently changes what the next keystrokes produce." },
      { h: "/qa/windows-0x80070002-file-not-found.html", t: "0x80070002 file not found", d: "For the case where Windows itself is missing a file or a shortcut target." },
      { h: "/qa/windows-smartscreen-protected-your-pc.html", t: "Windows protected your PC", d: "The other Windows popup that blocks a key or an app unexpectedly." }
    ]
  },

  /* ------------------------------------------------------------------ 18 */
  {
    slug: "windows-0x80070005-access-is-denied",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · permissions",
    question: "How do I fix Windows error 0x80070005 (Access is denied)?",
    shortQ: "0x80070005 Access is denied: what it is and how to fix it",
    title: "Windows Error 0x80070005 (Access Is Denied): Fix | AutoCat",
    desc: "0x80070005 is E_ACCESSDENIED — Windows error 5, Access is denied. Not admin, ACL ownership, Controlled Folder Access, Update components or registry permissions: how to tell and fix.",
    keywords: "0x80070005, access is denied 0x80070005, 0x80070005 windows update fix, e_accessdenied, error code 5 access denied, takeown icacls, controlled folder access, windows store 0x80070005, run as administrator access denied",
    lede: "0x80070005 is not a Windows Update code of its own: it is the HRESULT wrapper around Win32 error 5, ERROR_ACCESS_DENIED (E_ACCESSDENIED, decimal 2147942405). The same code appears in Update, the Store, Office activation, file copies and system restore because every one of them eventually asks Windows for a permission Windows refuses. Finding which permission — the account, the folder's ACL, a controlled folder, or the update components — decides the fix.",
    short: [
      { b: "It is Win32 error 5: access denied.", t: "The low 16 bits of 0x80070005 are 0x0005 — ERROR_ACCESS_DENIED, E_ACCESSDENIED, decimal 2147942405. It appears wherever a process asks for a permission it does not have." },
      { b: "First: is the process elevated, and is the account allowed?", t: "Run the tool or installer as administrator. If it still fails, check the folder's ACL and ownership, or Controlled Folder Access in Windows Security." },
      { b: "For Windows Update: reset its components.", t: "Stop wuauserv and bits, rename C:\\Windows\\SoftwareDistribution and Catroot2, restart, and run DISM and SFC. That clears the update cache without touching your files." }
    ],
    blocks: [
      {
        h: "Reading the code",
        p: [
          "An HRESULT on Windows is 0x8 + a facility + a Win32 error in the low 16 bits. <code>0x80070005</code> = severity 1, facility 7 (Win32), code 0x0005 = ERROR_ACCESS_DENIED. That is why guides call it both \"0x80070005\" and \"error 5\". The neighbouring codes are the same pattern:"
        ],
        table: {
          head: ["HRESULT", "Win32", "Name", "Meaning"],
          rows: [
            ["<code>0x80070005</code>", "5", "ERROR_ACCESS_DENIED", "permission refused"],
            ["<code>0x80070002</code>", "2", "ERROR_FILE_NOT_FOUND", "a file the operation expects is missing"],
            ["<code>0x80070003</code>", "3", "ERROR_PATH_NOT_FOUND", "a folder in the path is missing"],
            ["<code>0x80070020</code>", "32", "ERROR_SHARING_VIOLATION", "another process has the file open"],
            ["<code>0x800704cf</code>", "1231", "ERROR_NETWORK_UNREACHABLE", "the network location cannot be reached"]
          ]
        }
      },
      {
        h: "Where 0x80070005 shows up and what it means there",
        table: {
          head: ["Context", "What Windows was trying to do", "Usual cause"],
          rows: [
            ["Windows Update", "write update files or change a service", "update component permissions or a leftover partial update — reset SoftwareDistribution"],
            ["Microsoft Store / app updates", "write to C:\\Program Files\\WindowsApps", "the AppX deployment service state; re-register the Store"],
            ["copying or deleting a folder", "change files the account does not own", "the folder's ACL or owner; take ownership and grant permissions"],
            ["opening a document or saving", "write inside a protected folder", "Controlled Folder Access in Windows Security"],
            ["registry edit / script", "write a key that needs elevation", "run as administrator; check key permissions"],
            ["Office activation", "read the license store", "run Office as admin once or repair the activation; check date/time"]
          ]
        }
      },
      {
        h: "The fixes, in order",
        ol: [
          "<b>Run as administrator.</b> Right-click the app or installer → Run as administrator. A standard user gets 0x80070005 for anything writing to Program Files or HKLM.",
          "<b>Check Controlled Folder Access.</b> Windows Security → Virus &amp; threat protection → Ransomware protection → Manage ransomware protection. If Controlled folder access is on, a blocked app can be allowed there; this is a frequent cause for tools that save to Documents or Pictures.",
          "<b>Take ownership and grant the folder.</b> Only for a folder you own or administer. In an administrator Command Prompt: <code>takeown /f \"C:\\Path\" /r /d y</code> then <code>icacls \"C:\\Path\" /grant \"%USERNAME%\":(OI)(CI)F /T</code>.",
          "<b>Reset Windows Update components</b> when the error is an update failing: stop wuauserv, bits, cryptsvc and trustedinstaller; rename SoftwareDistribution and Catroot2; restart the services; run the update again.",
          "<b>Run DISM and SFC.</b> <code>DISM /Online /Cleanup-Image /RestoreHealth</code> then <code>sfc /scannow</code> repair damaged system components that can cause permission failures during updates.",
          "<b>Re-register the Store</b> when the error is in app downloads: <code>wsreset.exe</code>, or PowerShell <code>Get-AppxPackage -AllUsers | Foreach {Add-AppxPackage -DisableDevelopmentMode -Register \"$($_.InstallLocation)\\AppXManifest.xml\"}</code>.",
          "<b>Check the account.</b> A corrupted user profile causes access denied for files the account should own; create a new local administrator account to test whether the problem follows the profile."
        ],
        code: {
          lines: [
            "# reset the Windows Update cache (administrator Command Prompt)",
            "net stop wuauserv & net stop bits & net stop cryptsvc",
            "ren C:\\Windows\\SoftwareDistribution SoftwareDistribution.old",
            "ren C:\\Windows\\System32\\catroot2 catroot2.old",
            "net start wuauserv & net start bits & net start cryptsvc",
            "",
            "# take ownership of one folder and grant the current user full control",
            "takeown /f \"D:\\Projects\" /r /d y",
            "icacls \"D:\\Projects\" /grant \"%USERNAME%\":(OI)(CI)F /T"
          ]
        }
      },
      {
        h: "What not to do",
        ul: [
          "<b>Do not grant Everyone full control on C:\\.</b> A guide that says to take ownership of the whole Windows folder breaks the TrustedInstaller-protected files and the next update.",
          "<b>Do not disable Windows Update or Defender</b> to get around the code. It is a permission error, not a Defender error.",
          "<b>Do not delete the WindowsApps folder</b> when the Store fails; its permissions are owned by TrustedInstaller on purpose. Use wsreset and the Store's own repair.",
          "<b>Do not run untrusted 'permission fixer' executables</b> downloaded from support forums."
        ]
      }
    ],
    faq: [
      { q: "What is error 0x80070005?", a: "It is E_ACCESSDENIED, the HRESULT version of Win32 error 5 (Access is denied). Windows refused a permission the operation needed — the account is not elevated, the folder's ACL or owner says no, Controlled Folder Access blocked it, or the Windows Update components have bad permissions." },
      { q: "How do I fix 0x80070005 in Windows Update?", a: "Stop the update services, rename C:\\Windows\\SoftwareDistribution and Catroot2, restart the services, then run DISM /Online /Cleanup-Image /RestoreHealth and sfc /scannow. Running Windows Update as an administrator and checking the date and time also clears the common non-permission causes." },
      { q: "Is 0x80070005 fixed by running as administrator?", a: "Often, yes: an installer or tool that writes to Program Files or HKLM needs elevation. If the error persists as administrator, the cause is a folder's ACL, Controlled Folder Access or the Windows Update component permissions — not the elevation level." },
      { q: "How do I take ownership of a folder correctly?", a: "In an administrator terminal: takeown /f \"path\" /r /d y and then icacls \"path\" /grant \"%USERNAME%\":(OI)(CI)F /T. Apply it to one folder you control, not to C:\\Windows or Program Files, whose owner TrustedInstaller is meant to protect." },
      { q: "Does Controlled Folder Access cause this error?", a: "Yes. Controlled Folder Access blocks unknown apps from writing to Documents, Pictures and other protected folders, and the failure surfaces as access denied. Windows Security → Virus & threat protection → Ransomware protection lists the blocked apps and lets you allow one." }
    ],
    links: [
      { h: "/errors/eacces-permission-denied.html", t: "EACCES permission denied (Node.js)", d: "The same access-denied error in a script, with the errno and the path it failed on." },
      { h: "/qa/another-program-is-currently-using-this-file.html", t: "Another program is using this file", d: "0x80070020 — when the permission is fine but another process holds the file open." },
      { h: "/qa/windows-0x80070002-file-not-found.html", t: "0x80070002 file not found", d: "The sibling HRESULT: the file the operation wanted does not exist." },
      { h: "/qa/windows-sfc-scannow-dism-restorehealth.html", t: "SFC and DISM system file repair", d: "How to run the two repair tools this page uses and read their logs." }
    ]
  },

  /* ------------------------------------------------------------------ 19 */
  {
    slug: "windows-0x80070002-file-not-found",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · update",
    question: "How do I fix Windows error 0x80070002 (The system cannot find the file specified)?",
    shortQ: "0x80070002: the system cannot find the file specified",
    title: "Windows Error 0x80070002: The System Cannot Find the File | AutoCat",
    desc: "0x80070002 is Win32 error 2, ERROR_FILE_NOT_FOUND: a file Windows Update or sign-in expects is missing. Update cache reset, SFC/DISM, time sync and the ProfileList check.",
    keywords: "0x80070002, the system cannot find the file specified, windows update error 0x80070002 fix, error code 2 file not found windows, 0x80070002 startup repair, profilelist 0x80070002, software distribution rename, windows store 0x80070002",
    lede: "0x80070002 is the HRESULT for Win32 error 2: ERROR_FILE_NOT_FOUND — the system cannot find the file specified. Unlike 0x80070005, nobody refused the operation; the file or registry entry it depends on is simply not there. Windows Update, the Store, backup and even a sign-in can return it, and the fix is to restore the missing piece: rebuild the update cache, repair system files, or point the profile back at its folder.",
    short: [
      { b: "It is Win32 error 2: file not found.", t: "0x80070002 means ERROR_FILE_NOT_FOUND, decimal 2147942402. The operation could not continue because a file or key it expects is absent — not because it lacked permission." },
      { b: "For Windows Update, reset the cache and repair.", t: "Rename SoftwareDistribution and Catroot2, restart the update services, and run DISM /Online /Cleanup-Image /RestoreHealth and sfc /scannow to restore missing system files." },
      { b: "For a sign-in \"profile not found\", check the ProfileList key.", t: "If the user profile folder was renamed or missing, HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\ProfileList holds a ProfileImagePath that no longer points at the folder — fix the path or restore the folder." }
    ],
    blocks: [
      {
        h: "What the code tells you",
        p: [
          "As with its sibling 0x80070005, the low 16 bits of 0x80070002 are the Win32 error: 0x0002 = ERROR_FILE_NOT_FOUND. A file, a folder, a registry value or a download fragment that an operation expected is missing. That is why the same code shows up in three different places — check where it appeared before choosing a fix."
        ],
        code: {
          lines: [
            "0x80070002 = 2147942402   ERROR_FILE_NOT_FOUND      \"The system cannot find the file specified.\"",
            "0x80070003 = 2147942403   ERROR_PATH_NOT_FOUND      a directory in the path is missing",
            "0x80070005 = 2147942405   ERROR_ACCESS_DENIED       permission refused (different fix)",
            "0x800f081f = CBS_E_SOURCE_MISSING                    DISM cannot find the repair source",
            "0x8007000e = E_OUTOFMEMORY                           not enough memory"
          ]
        }
      },
      {
        h: "The three places it appears",
        table: {
          head: ["Where you see 0x80070002", "What is missing", "Fix section below"],
          rows: [
            ["Windows Update fails to download or install", "a stale partial update file in SoftwareDistribution or a damaged component", "A — update cache reset"],
            ["Microsoft Store / app install", "the package file in the download cache", "A — plus wsreset"],
            ["Sign-in: \"The user profile service failed the sign-in\" / profile not found", "the profile folder named in ProfileList is missing or renamed", "C — ProfileList"],
            ["Windows Backup / System Image", "a backup file or a path that no longer exists", "check the backup destination exists and is connected"],
            ["Startup repair or an app launch", "a system DLL or exe is gone", "B — SFC and DISM"]
          ]
        }
      },
      {
        h: "A — Reset the Windows Update cache",
        ol: [
          "Open Command Prompt as administrator.",
          "Stop the update services: <code>net stop wuauserv</code>, <code>net stop bits</code>, <code>net stop cryptsvc</code>.",
          "Rename the caches: <code>ren C:\\Windows\\SoftwareDistribution SoftwareDistribution.old</code> and <code>ren C:\\Windows\\System32\\catroot2 catroot2.old</code>.",
          "Restart the services, then Settings → Windows Update → Check for updates. Windows recreates the folders cleanly.",
          "If the update still fails, download the update from the Microsoft Update Catalog and install it manually; the error message names the KB number."
        ],
        code: {
          lines: [
            "net stop wuauserv",
            "net stop bits",
            "net stop cryptsvc",
            "ren C:\\Windows\\SoftwareDistribution SoftwareDistribution.old",
            "ren C:\\Windows\\System32\\catroot2 catroot2.old",
            "net start wuauserv",
            "net start bits",
            "net start cryptsvc"
          ]
        }
      },
      {
        h: "B — Repair the system files that are missing",
        p: [
          "DISM repairs the component store from Windows Update; SFC checks the protected files against that store and replaces any that are missing or damaged. Run DISM first when SFC itself cannot repair. Both need an administrator terminal."
        ],
        code: {
          lines: [
            "DISM /Online /Cleanup-Image /CheckHealth",
            "DISM /Online /Cleanup-Image /ScanHealth",
            "DISM /Online /Cleanup-Image /RestoreHealth",
            "sfc /scannow"
          ]
        },
        note: "If DISM returns 0x800f081f (source files could not be found), point it at the Windows install media: DISM /Online /Cleanup-Image /RestoreHealth /Source:E:\\sources\\install.wim /Index:1 /LimitAccess. The files are then copied from the ISO, not the internet."
      },
      {
        h: "C — When the file is your user profile",
        p: [
          "A sign-in that ends with \"The User Profile Service failed the sign-in\" or a temporary profile on every boot can carry 0x80070002 in the event log when the profile folder named in the registry no longer exists. Open <code>regedit</code> as administrator and look under <code>HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\ProfileList</code>. Each subkey is a SID with a <code>ProfileImagePath</code> value pointing at <code>C:\\Users\\name</code>. If the folder was renamed or moved, correct the path; if the profile is corrupted, sign in with another administrator account, back up the <code>C:\\Users\\name</code> folder, and create a fresh profile for the account (System → Advanced system settings → User Profiles → Settings → Copy to)."
        ],
        warn: "Do not delete the C:\\Users\\name folder to \"reset\" the profile — that is the user's files. Copy it somewhere safe first, and check the ProfileImagePath before changing any registry value."
      }
    ],
    faq: [
      { q: "What does error 0x80070002 mean?", a: "It is Win32 error 2, ERROR_FILE_NOT_FOUND — the system cannot find the file specified. A file, folder or registry path that Windows Update, the Store or the sign-in process expected is missing or has been renamed." },
      { q: "How do I fix 0x80070002 in Windows Update?", a: "Stop the Windows Update services, rename C:\\Windows\\SoftwareDistribution and C:\\Windows\\System32\\catroot2, restart the services, then run DISM /Online /Cleanup-Image /RestoreHealth and sfc /scannow. If one update still fails, install that KB from the Microsoft Update Catalog." },
      { q: "Why does the error come back after resetting the update cache?", a: "Because the missing file is not in the cache but in the system component store or the profile. SFC and DISM restore component-store files; if the event log points at the user profile, the ProfileList registry path is the place to look." },
      { q: "Is 0x80070002 the same as 0x80070005?", a: "No. 0x80070002 is file not found (error 2); 0x80070005 is access denied (error 5). The second needs permission or elevation, the first needs the missing file restored or the path corrected." },
      { q: "Can 0x80070002 stop me from signing in?", a: "Yes, when the profile folder named in HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\ProfileList\\&lt;SID&gt;\\ProfileImagePath is missing. Sign in as another administrator, back up the user's folder, then fix the path or create a new profile." }
    ],
    links: [
      { h: "/qa/windows-0x80070005-access-is-denied.html", t: "0x80070005 Access is denied", d: "The permission sibling: same HRESULT pattern, different cause and fix." },
      { h: "/qa/windows-sfc-scannow-dism-restorehealth.html", t: "SFC and DISM repair", d: "The full procedure for the two repair tools, their logs and their exit codes." },
      { h: "/errors/enoent-no-such-file-or-directory.html", t: "ENOENT no such file or directory", d: "The same error in Node and Linux tools — useful when a script fails with a missing path." },
      { h: "/qa/windows-user-profile-service-failed-sign-in.html", t: "User Profile Service failed the sign-in", d: "The sign-in error that 0x80070002 often accompanies, with the ProfileList steps." }
    ]
  },

  /* ------------------------------------------------------------------ 20 */
  {
    slug: "windows-0x800f0922-update-error",
    group: "windows",
    date: "2026-12-20",
    tag: "Windows · update",
    question: "How do I fix Windows Update or .NET error 0x800f0922?",
    shortQ: "0x800f0922: the update error that is usually disk space",
    title: "Windows Update Error 0x800f0922: Causes and Fixes | AutoCat",
    desc: "0x800f0922 usually means the System Reserved or EFI partition lacks free space, or .NET Framework 3.5 cannot reach its source. Check the partitions, CBS.log and use an offline .NET source.",
    keywords: "0x800f0922, windows update error 0x800f0922 fix, 0x800f0922 net framework 3.5, system reserved partition full, efi partition free space, dism netfx3 source sxs, cbs.log 0x800f0922, windows 11 upgrade 0x800f0922",
    lede: "0x800f0922 is a Windows Update error that reads like a mystery because Windows does not say which part failed: the update was packaged, downloaded and started, then rolled back. In practice it has two well-known causes: the small System Reserved or EFI partition does not have the free space the update needs, and the .NET Framework 3.5 feature cannot reach Windows Update for its source files. Both can be checked in a few minutes.",
    short: [
      { b: "Usually a full System Reserved or EFI partition.", t: "Updates and especially Windows 11 upgrades write into the System Reserved (about 500 MB) or EFI System Partition. Less than roughly 200–300 MB free there makes the update roll back with 0x800f0922." },
      { b: "For .NET Framework 3.5, it is a missing source.", t: "Enabling NetFx3 with Windows Update blocked or offline returns 0x800f0922 or 0x800f081f. Use the Windows install media's sources\\sxs folder as an offline source with DISM." },
      { b: "Read CBS.log before guessing.", t: "C:\\Windows\\Logs\\CBS\\CBS.log (and the latest rollback lines) name the component or partition that failed; Get-WindowsUpdateLog collects them into one file." }
    ],
    blocks: [
      {
        h: "What 0x800f0922 means in the servicing stack",
        p: [
          "Windows updates are applied by the servicing stack (CBS) in two phases: stage the files, then commit them at restart and roll back if commit fails. <code>0x800f0922</code> is <code>CBS_E_NOT_ENOUGH_SPACE</code> in the Windows Update error mapping — the update could not commit because a required partition lacked space. Microsoft's own Windows 11 setup troubleshooting lists 0x800f0922 among the errors caused by insufficient space on the System Reserved or EFI System Partition. The same code appears for an offline .NET Framework 3.5 install when the source files are not available."
        ],
        code: {
          lines: [
            "0x800f0922  Windows Update / DISM: the update could not commit",
            "   cause 1  System Reserved or EFI partition too small or too full",
            "   cause 2  .NET Framework 3.5 (NetFx3) enabled without a source",
            "   cause 3  a WSUS server or a policy that blocks the feature's source",
            "",
            "0x800f081f  DISM: source files could not be found (same NetFx3 family)",
            "0x800f0906  .NET 3.5 could not download the source files from Windows Update"
          ]
        }
      },
      {
        h: "Step 1: look at the partitions",
        p: [
          "Open an administrator PowerShell and list the partitions and their free space. The System Reserved partition is typically 50–550 MB, unlettered; the EFI System Partition is 100–300 MB, FAT32. Compare the free space with the size — a 100 MB EFI partition with 15 MB free is the classic 0x800f0922 candidate."
        ],
        code: {
          lines: [
            "Get-Partition | Select-Object DiskNumber, PartitionNumber, DriveLetter, Size, Type | Format-Table",
            "",
            "# free space needs a volume; mount an unlettered partition temporarily to look:",
            "diskpart",
            "  select disk 0",
            "  list partition",
            "  select partition 1",
            "  assign letter=Z",
            "  exit",
            "Get-Volume -DriveLetter Z | Format-List DriveLetter, FileSystemLabel, Size, SizeRemaining",
            "diskpart   # then remove letter=Z again so nothing writes to it by accident"
          ]
        }
      },
      {
        h: "How to make room on the small partition",
        ul: [
          "<b>Do not shrink the Windows (C:) partition to grow it.</b> Changing the EFI or System Reserved partition size with third-party partition tools has a real risk of an unbootable PC; on a modern GPT disk the recommended fix is a clean install of Windows 11 on a layout that meets the requirements.",
          "<b>Free the Recovery partition and the update cache first.</b> Settings → System → Storage → Temporary files; run Disk Cleanup as administrator; and reset the Windows Update cache (rename SoftwareDistribution) — sometimes the space is only short by a few megabytes.",
          "<b>Remove old Windows Update rollback files</b> with <code>Dism /Online /Cleanup-Image /StartComponentCleanup /ResetBase</code> (run only when you do not need to uninstall existing updates).",
          "<b>Check the disk's health</b> with <code>chkdsk C: /f</code> and the drive's SMART status — a failing disk reports space problems that are not real.",
          "<b>If it is a Windows 11 upgrade</b> failing on a small EFI partition, Microsoft's documented answer is a clean installation; back up your files first."
        ]
      },
      {
        h: "Step 2: .NET Framework 3.5 with an offline source",
        p: [
          "Enabling NetFx3 from <i>Turn Windows features on or off</i> needs Windows Update unless you give Windows the files. On a PC whose update source is blocked (WSUS, metered connection, offline), DISM with the Windows media's <code>sources\\sxs</code> folder is the fix:"
        ],
        code: {
          lines: [
            "dism /online /enable-feature /featurename:NetFx3 /All /LimitAccess /Source:E:\\sources\\sxs",
            "",
            "# E: = the Windows ISO mounted as a drive, or a USB stick made from the ISO.",
            "# /LimitAccess stops DISM from trying Windows Update at all.",
            "# for a double-layer ISO, mount install.wim index 1 if sources\\sxs is not present:",
            "dism /online /enable-feature /featurename:NetFx3 /All /LimitAccess /Source:E:\\sources\\sxs"
          ]
        }
      },
      {
        h: "Step 3: collect the log and try the repair pass",
        p: [
          "If neither partition space nor NetFx3 explains it, read the log. <code>Get-WindowsUpdateLog</code> merges the Windows Update ETL logs into <code>%USERPROFILE%\\Desktop\\WindowsUpdate.log</code>; the CBS lines are in <code>C:\\Windows\\Logs\\CBS\\CBS.log</code>. Search for <code>0x800f0922</code> or <code>NOT_ENOUGH_SPACE</code> around the failure time. Then run the standard repair pair — <code>DISM /Online /Cleanup-Image /RestoreHealth</code> and <code>sfc /scannow</code> — and retry the update from Settings → Windows Update → Update history."
        ],
        note: "Before trying a Windows 11 upgrade again, unplug unnecessary USB devices and check that your BIOS has the latest firmware: Microsoft's upgrade troubleshooting mentions firmware and driver issues alongside the partition cause for this error."
      }
    ],
    faq: [
      { q: "What does Windows Update error 0x800f0922 mean?", a: "The update staged but could not commit at restart. The most common cause is too little free space on the System Reserved or EFI System Partition; the same code appears when .NET Framework 3.5 is enabled without a reachable source for its files." },
      { q: "How do I fix 0x800f0922 on Windows 11?", a: "Check free space on the EFI System Partition and System Reserved partition with Get-Partition/Get-Volume; free the update cache and temporary files; for .NET 3.5 use dism /online /enable-feature /featurename:NetFx3 /All /LimitAccess /Source:E:\\sources\\sxs. If an upgrade still fails on a tiny EFI partition, Microsoft's documented path is a clean installation." },
      { q: "Why does enabling .NET Framework 3.5 give this error?", a: "NetFx3 needs source files from Windows Update or from the Windows install media. When Windows Update is blocked, metered or offline, enablement fails with 0x800f0922 or 0x800f081f. Point DISM at the sources\\sxs folder on the ISO or USB with /LimitAccess." },
      { q: "Can I shrink C: to enlarge the EFI partition?", a: "You can, but with third-party partition tools it risks making the PC unbootable, and free Windows tools do not move the EFI partition. Free space elsewhere first and check the log; if the partition truly is too small for the upgrade, the safe documented route is a clean install." },
      { q: "Where is the log for 0x800f0922?", a: "C:\\Windows\\Logs\\CBS\\CBS.log has the servicing details, and Get-WindowsUpdateLog in an administrator PowerShell produces WindowsUpdate.log on the desktop. Search for 0x800f0922 or NOT_ENOUGH_SPACE around the time of the failure." }
    ],
    links: [
      { h: "/qa/windows-sfc-scannow-dism-restorehealth.html", t: "SFC and DISM repair", d: "How to run the repair pair this error's last step uses, and how to read their logs." },
      { h: "/qa/windows-0x80070002-file-not-found.html", t: "0x80070002 file not found", d: "The other update error that appears when a needed file is missing rather than a partition being full." },
      { h: "/qa/windows-0x80070005-access-is-denied.html", t: "0x80070005 Access is denied", d: "The permission failure that also stops updates from committing." },
      { h: "/qa/the-file-is-too-large-for-the-destination-file-system.html", t: "The file is too large for the destination file system", d: "The other disk-space error: a 4 GB limit on FAT32, and how to move the file to exFAT or NTFS." }
    ]
  }
];
