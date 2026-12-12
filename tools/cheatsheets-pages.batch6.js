#!/usr/bin/env node
/* =====================================================================
   The /cheatsheets/ cluster — batch six: two sheets that finish the shelf
   at thirty.

   The 2026-12-12 pass over the cluster found the two subjects a reader
   arrives with most often and this shelf did not answer: the response
   headers that decide whether a page can be framed, scripted and leaked
   across origins, and the nginx directives that decide which block runs,
   which path reaches the application and which header quietly disappears.

   What is measured here and what is read:

     - The HTTP header sheet's table is a real curl -sI dump from four
       live hosts on 12 December 2026 — github.com, www.cloudflare.com,
       autocatsol.com and example.com. Two of the four send no security
       header at all, and the page prints that rather than a recommended
       configuration alone.
     - The nginx sheet was read from the nginx 1.31.11 (mainline) and
       1.30.9 (stable) directive reference on the same day. There is no
       nginx binary on the writing machine, so nothing in it was run and
       the page says so in its own header line, the way the jq, psql and
       Compose sheets do.

   Both pages follow the shelf's rules: one JSON-LD graph with FAQPage
   and BreadcrumbList, the four referral desks and no other outbound
   link, a direct /dev/ tool beside the tables, and no coin vocabulary.
   ===================================================================== */
"use strict";

const PAGES6 = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "http-headers-security-cheatsheet",
    tag: "HTTP · security headers",
    question: "HTTP security headers cheat sheet: CSP, HSTS, and the ones a static host never sends",
    shortQ: "The HTTP security headers cheat sheet",
    card: "What each response header stops, the value that actually works, and the four hosts whose live headers show how often the answer is nothing at all.",
    title: "HTTP Security Headers Cheat Sheet: CSP, HSTS | AutoCat",
    desc: "Content-Security-Policy, HSTS, nosniff, Referrer-Policy, Permissions-Policy and cookie flags: the value that works, what each one stops, and a live dump from four hosts.",
    keywords: "http security headers cheat sheet, content-security-policy header, strict-transport-security max-age, x-content-type-options nosniff, referrer-policy values, x-frame-options vs frame-ancestors, permissions-policy, set-cookie samesite secure, cross-origin-opener-policy",
    lede: "Six response headers carry almost all of the protection a page can ask a browser for, and the four hosts measured below show how unevenly they are deployed: one sends every header but one, one sends the full set and then leaves its own cookies without flags, one sends a permissive CORS header and nothing else, and one sends none. A cheat sheet here is the values that work, the ones that look like protection and are not, and the one place a static page cannot reach.",
    checked: "12 December 2026",
    runtime: "curl 8.14.1 against the four hosts below, read on 12 December 2026; the header semantics from the CSP, HSTS and cookie references of the same day",
    short: [
      { b: "Six headers do the work.", t: "`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and the cookie flags; the rest of the family is either a duplicate of one of those or a hint." },
      { b: "A static host sends none of them by default.", t: "`curl -sI https://autocatsol.com/` answered with `server: GitHub.com`, a content type and `access-control-allow-origin: *` — no CSP, no HSTS, no nosniff — and `example.com` answered with less than that." },
      { b: "`X-Frame-Options` cannot do what `frame-ancestors` does.", t: "`frame-ancestors` takes a list of origins and is ignored in a `&lt;meta&gt;` tag; `ALLOW-FROM` is not implemented by current browsers at all, so the pair to send is `frame-ancestors 'none'` beside `X-Frame-Options: DENY` for old clients." }
    ],
    blocks: [
      {
        h: "Four hosts, one request each",
        p: [
          "The same `HEAD /` to four hosts on 12 December 2026, filtered down to the headers this page is about. `—` means the header was not in the response at all, which is the normal case on a static host and a surprise on a site that has a security page."
        ],
        code: {
          lines: [
            "curl -sI https://github.com/ | grep -iE '^(strict-transport|x-content-type|x-frame|referrer|permissions|cross-origin|content-security)'",
            "strict-transport-security: max-age=31536000; includeSubdomains; preload",
            "x-frame-options: deny",
            "x-content-type-options: nosniff",
            "x-xss-protection: 0",
            "referrer-policy: origin-when-cross-origin, strict-origin-when-cross-origin",
            "content-security-policy: default-src 'none'; base-uri 'self'; ... frame-ancestors 'none'; ...",
            "",
            "curl -sI https://autocatsol.com/ | grep -iE '^(strict-transport|x-content-type|x-frame|referrer|permissions|cross-origin|content-security|access-control)'",
            "access-control-allow-origin: *",
            "",
            "curl -sI https://example.com/ | grep -ciE '^(strict-transport|x-content-type|x-frame|referrer|permissions|cross-origin|content-security)'",
            "0"
          ]
        },
        table: {
          head: ["Header", "github.com", "www.cloudflare.com", "autocatsol.com", "example.com"],
          rows: [
            ["`Strict-Transport-Security`", "max-age=31536000; includeSubdomains; preload", "max-age=31536000; includeSubDomains", "—", "—"],
            ["`Content-Security-Policy`", "default-src 'none', frame-ancestors 'none', script-src pinned by a sha256", "script-src lists 20-odd hosts plus 'unsafe-inline' 'unsafe-eval'", "—", "—"],
            ["`X-Frame-Options`", "deny", "SAMEORIGIN", "—", "—"],
            ["`X-Content-Type-Options`", "nosniff", "nosniff", "—", "—"],
            ["`Referrer-Policy`", "origin-when-cross-origin, strict-origin-when-cross-origin", "strict-origin-when-cross-origin", "—", "—"],
            ["`Permissions-Policy`", "—", "geolocation=(), camera=(), microphone=()", "—", "—"],
            ["`Cross-Origin-Opener-Policy`", "—", "unsafe-none", "—", "—"],
            ["`X-XSS-Protection`", "0", "1; mode=block", "—", "—"],
            ["`Set-Cookie` flags", "HttpOnly; secure; SameSite=Lax", "Path only — no Secure, no SameSite", "—", "—"]
          ]
        },
        after: [
          "Read the columns instead of the rows. The host with the strictest certificate policy is also the one that turned the old XSS filter off with `0`, and the CDN's own site leaves `Cross-Origin-Opener-Policy` at `unsafe-none`, so its pages are not cross-origin isolated. A header being present is not the same as the policy being tight, and the table is here so the difference is visible in one glance."
        ]
      },

      {
        h: "What each header stops",
        p: [
          "Every row below is a header a browser understands without a script, with the value that does the work and the thing that makes it do nothing. The trap column is the part worth reading twice: four of the seven are values that look stricter than they are."
        ],
        table: {
          head: ["Header", "What it stops", "The value that works", "The trap"],
          rows: [
            ["`Content-Security-Policy`", "injected script and injected resources", "`default-src 'self'` plus one list per type, with a nonce or a hash for inline script", "`'unsafe-inline'` in `script-src` cancels most of the protection; with `'strict-dynamic'` in the policy, the allowlists and `'unsafe-inline'` are ignored outright (CSP 3)"],
            ["`Strict-Transport-Security`", "a downgrade to http on the next visit and the cookie that rides on it", "`max-age=31536000; includeSubDomains` — after a week at 300", "ignored when delivered over http, and it cannot be withdrawn before `max-age` runs out on every machine that saw it"],
            ["`X-Content-Type-Options`", "a file treated as a type its `Content-Type` never claimed", "`nosniff`", "it constrains `script` and `style` loads, not images; a wrong `Content-Type` on a script becomes a blocked script, not a sniffed one"],
            ["`Referrer-Policy`", "the full URL of your page arriving at a third party", "`strict-origin-when-cross-origin`, which is what browsers already default to", "a list is legal in the header and not in the `referrerpolicy` attribute, and the last value in the list is the one that is tried"],
            ["`frame-ancestors` + `X-Frame-Options`", "clickjacking: your page framed under someone else's buttons", "`frame-ancestors 'none'` for CSP 2 browsers, `X-Frame-Options: DENY` for the rest", "`ALLOW-FROM` is ignored by current browsers, and `frame-ancestors` is not supported in a `&lt;meta&gt;` element"],
            ["`Permissions-Policy`", "an embedded frame asking for the camera, the microphone or the location", "`camera=(), microphone=(), geolocation=()`", "an empty allowlist blocks your own page too; `self` is the value that keeps it for you"],
            ["`Cross-Origin-Opener-Policy` + `Cross-Origin-Embedder-Policy`", "a cross-origin window keeping a handle on yours, and the timing side channels that need one", "`same-origin` with `require-corp` when you need `crossOriginIsolated`", "`require-corp` also blocks every third-party image and font that does not send `Cross-Origin-Resource-Policy` or CORS headers"]
          ]
        },
        note: "The cookie flags belong in this list and are not headers of their own: `Secure`, `HttpOnly` and `SameSite` ride on `Set-Cookie`, and the browser's enforcement is the header's enforcement."
      },

      {
        h: "The set a server can send in six lines",
        p: [
          "This is the shape worth starting from, before the per-site lists grow: one line per header, the framing pair for old and new browsers, and a policy that names nothing it does not need. Every value here is one the browser reads without a script, and every one has a row in the table above."
        ],
        code: {
          lines: [
            "Strict-Transport-Security: max-age=31536000; includeSubDomains",
            "Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
            "X-Frame-Options: DENY",
            "X-Content-Type-Options: nosniff",
            "Referrer-Policy: strict-origin-when-cross-origin",
            "Permissions-Policy: camera=(), microphone=(), geolocation=()",
            "",
            "# the cookie that carries the flags",
            "Set-Cookie: session=...; Secure; HttpOnly; SameSite=Lax; Path=/",
            "Set-Cookie: theme=dark; Secure; SameSite=Lax; Path=/; Max-Age=31536000"
          ]
        },
        after: [
          "`'self'` is not enough for a page with analytics or ads on it: the policy has to list those origins in `script-src` and `connect-src`, and it should be built by watching `Content-Security-Policy-Report-Only` output for a day before it is enforced. The report-only header blocks nothing, which is exactly why it is the safe first step: send the policy under that name, read the violations, then rename the header."
        ],
        warn: "`Strict-Transport-Security` with a year and no test is the one line here that can take a site down: a subdomain that only speaks http becomes unreachable for a year on every machine that loaded the header. Start at `max-age=300`, confirm every subdomain answers https, then raise it — the same staged ramp the preload list itself documents."
      },

      {
        h: "The three that look like protection",
        ul: [
          "<b>`Access-Control-Allow-Origin: *` is not a security header.</b> It loosens a same-origin rule for other people's scripts rather than tightening anything, and the response that carries it on a static host — the first row of the dump above — is the header most often mistaken for one.",
          "<b>`X-XSS-Protection` protects nothing in a current browser.</b> It is non-standard, deprecated, and the only value worth sending is the `0` github.com sends, which turns the old reflective filter off; the filter itself was removed from Chromium after years of bypasses. A page that needs injection protection needs CSP.",
          "<b>A `&lt;meta&gt;` tag cannot do the framing job.</b> `frame-ancestors` is not supported in a `&lt;meta&gt;` element at all, so the clickjacking protection that a static host cannot send as a header cannot be faked from inside the page either."
        ]
      },

      {
        h: "What a page without a server can still do",
        p: [
          "A static host gives you no header configuration, which is the whole first column of the dump: the page you are reading is served that way. Two of the six can still be delivered from inside the HTML, and knowing which two saves a day of trying the other four."
        ],
        code: {
          lines: [
            "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'; img-src 'self' data:; script-src 'self'; style-src 'self' 'unsafe-inline'\">",
            "<meta name=\"referrer\" content=\"strict-origin-when-cross-origin\">"
          ]
        },
        ul: [
          "<b>CSP through `http-equiv` works, with limits.</b> The meta form is a client-side rendering fallback and it does not support every directive: `frame-ancestors` is not supported there, so the framing pair has to come from a server or a CDN in front of it.",
          "<b>The referrer policy has its own meta name.</b> It is `&lt;meta name=\"referrer\"&gt;`, not an `http-equiv`, and it is the one header on this page a static page can set completely.",
          "<b>The others need a real response.</b> `nosniff`, HSTS and `Permissions-Policy` have no meta equivalent; a CDN rule, a worker that rewrites the response, or a host with header configuration is the only way they reach the browser."
        ],
        note: "A meta CSP is read when the parser meets the tag, so anything the browser loaded before it is not covered. Put it in the first lines of the head, above the stylesheet and the analytics tag, or it polices the second half of the page only."
      },

      {
        h: "Cookies carry the same flags",
        p: [
          "The cookie half of this page is three attributes and one prefix. The prefix is the part people miss: a name beginning `__Host-` is accepted by the browser only with `Secure`, `Path=/` and no `Domain` attribute, which is how a cookie is bound to exactly one host and cannot be set from a sibling subdomain."
        ],
        code: {
          lines: [
            "Set-Cookie: session=abc; Secure; HttpOnly; SameSite=Lax; Path=/",
            "Set-Cookie: __Host-id=1; Secure; Path=/          # no Domain, and none is allowed",
            "Set-Cookie: tracking=1; Secure; SameSite=None    # third-party: needs Secure, and is blocked by default in some browsers",
            "Set-Cookie: broken=1; SameSite=None              # no Secure: the browser ignores the cookie entirely"
          ]
        },
        after: [
          "`SameSite` decides which requests carry the cookie: `Lax` sends it on a top-level navigation and not on a cross-site subresource, `Strict` sends it only from your own site, and `None` sends it everywhere and therefore requires `Secure`. The last line above is the failure that produces no error message at all — the cookie is created on the server, ignored by the client, and the next request arrives without it."
        ],
        warn: "`HttpOnly` hides the cookie from `document.cookie`, not from the network: a page with an XSS hole can still make the browser send it. The pair that matters is `HttpOnly` for the theft path and CSP for the injection path, and neither replaces the other."
      }
    ],
    faq: [
      { q: "Which security header should I add first?", a: "`X-Content-Type-Options: nosniff` and a `Referrer-Policy` are one line each with no way to break a page, so they go first. `Strict-Transport-Security` next, at a short `max-age` and raised over a few weeks. CSP last and in report-only mode first, because it is the only one of the set that can break a working page on the day it ships." },
      { q: "Does a CSP stop every XSS attack?", a: "No. It stops injected script from running when the policy does not allow that script's origin, but `'unsafe-inline'`, a nonce on the wrong element, a JSON endpoint served as JavaScript, or a DOM sink that never goes through the parser all get around it. It is a second layer behind output encoding, not a replacement for it." },
      { q: "Why is my frame-ancestors policy ignored?", a: "Most often because it was delivered in a `&lt;meta&gt;` tag: `frame-ancestors` is not supported in a meta element at all, so the directive is dropped silently. It has to come in the response header, which means a host or a proxy that can set headers. `X-Frame-Options: ALLOW-FROM` is the other silent failure — current browsers do not implement it." },
      { q: "Is X-Frame-Options still needed now that CSP exists?", a: "For current browsers, `frame-ancestors` is the better statement because it takes a list and covers nested frames. `X-Frame-Options` costs one line and is what an older client reads, which is why the pair is sent together; a browser that understands both ignores the older one." },
      { q: "Should I join the HSTS preload list?", a: "Only if every subdomain, including the internal ones, answers https and you intend to keep it that way: the list ships in the browser, so removal takes months. The preload site itself now says preloading is not recommended and that the benefit is small next to plain HSTS, which is worth reading before adding the `preload` token." },
      { q: "Why are my cookies missing on the second request?", a: "Because the browser dropped them. A cookie with `SameSite=None` and no `Secure` is ignored entirely, a `__Host-` cookie with a `Domain` attribute is rejected, and a `Secure` cookie set over http is discarded — three failures that all look like the server forgetting the session." }
    ],
    links: [
      { h: "/dev/jwt-decoder.html", t: "JWT decoder", d: "The `Authorization` header this page leaves alone: paste a bearer token and read the header and claims without a request leaving the tab." },
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "The HTTP status codes sheet", d: "What a 401 and a 403 owe in `WWW-Authenticate`, and the 304 that carries headers and no body." },
      { h: "/cheatsheets/openssl-x509-cheatsheet.html", t: "The OpenSSL x509 sheet", d: "HSTS only means something on a host whose certificate verifies; this is the page that checks the chain and the clock." },
      { h: "/cheatsheets/nginx-config-cheatsheet.html", t: "The nginx config sheet", d: "Where `add_header` actually lands, and why a header set on the server can be missing from one location." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "nginx-config-cheatsheet",
    tag: "nginx · configuration",
    question: "nginx config cheat sheet: location order, proxy_pass and the add_header that is not inherited",
    shortQ: "The nginx config cheat sheet",
    card: "How nginx picks a location, what one trailing slash does to a proxied path, and the three defaults behind a 413, a 502 and a header that never arrived.",
    title: "nginx Config Cheat Sheet: location, proxy_pass | AutoCat",
    desc: "The location matching order, alias against root, the trailing slash that rewrites a proxied path, add_header inheritance, and the defaults behind a 413 and a 502.",
    keywords: "nginx config cheat sheet, nginx location priority, nginx proxy_pass trailing slash, nginx alias vs root, add_header not inherited, client_max_body_size 413, nginx try_files, worker_connections, nginx http2 directive",
    lede: "Almost every nginx surprise is one of four things: a location that was never reached because a regex matched first, a path that arrived at the application with its prefix removed, a header that a nested block dropped, or a default value nobody looked up. This page is those four with the reference values beside them, read from the nginx 1.31.11 documentation on 12 December 2026.",
    checked: "12 December 2026",
    runtime: "the nginx 1.31.11 (mainline) and 1.30.9 (stable) directive reference, read on 12 December 2026 — there is no nginx binary on the writing machine, so nothing below was run",
    short: [
      { b: "Longest prefix first, then regexes in file order.", t: "`=` ends the search, `^~` stops the regexes from being checked at all, and the first matching `~` or `~*` wins — a longer prefix below it never gets a chance." },
      { b: "One trailing slash decides the proxied path.", t: "`proxy_pass http://app/` replaces the matched location prefix, `proxy_pass http://app` passes the request URI unchanged, so `/api/users` arrives as `/users` or as `/api/users` depending on that character." },
      { b: "`add_header` is inherited only if the block adds none.", t: "A `location` with one `add_header` of its own drops every `add_header` from `server` and `http` — the HSTS line that vanished — unless 1.29.3's `add_header_inherit merge` is set." }
    ],
    blocks: [
      {
        h: "The order nginx chooses a location in",
        p: [
          "The reference reads in three steps, and every one of them is a place where a config that looks right does nothing. The longest prefix match is found and remembered first; then the regular expressions are tried in the order they appear in the file, and the first match is used; then predicate locations are tried, and only if none of those matched does the remembered prefix block run."
        ],
        code: {
          lines: [
            "location = /health { return 200 \"ok\"; }        # exact match: the search ends here",
            "location ^~ /static/ { ... }                    # longest prefix, and no regex is checked after it",
            "location ~  \\.php$ { ... }                      # regexes: in file order, the first match wins",
            "location ~* \\.(png|jpg)$ { ... }                # case-insensitive regex, same queue as ~",
            "location /api/ { ... }                          # the longest plain prefix: used only if nothing above matched",
            "location $is_mobile { ... }                     # predicate (1.31.5): matches when the variable is not empty and not 0"
          ]
        },
        table: {
          head: ["Modifier", "Matches", "Position in the search"],
          rows: [
            ["`=`", "the URI exactly", "first, and the search stops whether it matches or not"],
            ["`^~`", "the longest prefix, and then nothing else", "prefix stage, but it turns the regex queue off"],
            ["`~`", "a case-sensitive PCRE", "after every prefix, in the order written"],
            ["`~*`", "a case-insensitive PCRE", "the same queue as `~`, in the order written"],
            ["none", "a prefix", "remembered first, used last"],
            ["`$var`", "the variable is neither empty nor `0` (1.31.5)", "after the regexes, before the remembered prefix"]
          ]
        },
        after: [
          "So `location ~ \\.php$` written at the bottom of a file still beats `location /api/` written at the top: the regex queue is checked before the plain prefix is used. And a `^~` block is the only way to say \"this prefix and no regex\" — `= /static/` would match that one URI and nothing under it."
        ],
        warn: "A regex location is matched against the URI after decoding and dot-segment normalisation, not against the raw request line: percent-encoded dots and `..` segments are resolved before the pattern sees them, so `location ~ /\\.git` catches some requests that never look like `/.git` in a log and misses others that do. Deny a path by location only after a test with the raw request, not with a browser."
      },

      {
        h: "alias and root: the path is written once, in one of them",
        p: [
          "`root` appends the full request URI to the directory it names; `alias` replaces the part of the URI that the location matched. With a location whose pattern ends where the directory does, the two lines are the same file — and with a location that does not, one of them quietly points outside the directory the reader expects."
        ],
        code: {
          lines: [
            "location /images/ { root  /var/www; }            # /images/a.png -> /var/www/images/a.png",
            "location /images/ { alias /var/www/images/; }    # /images/a.png -> /var/www/images/a.png",
            "location /img/    { alias /var/www/; }          # /img/a.png    -> /var/www/a.png",
            "",
            "# the missing trailing slash is the classic:",
            "location /img { alias /var/www/; }               # /img/a.png    -> /var/www//a.png",
            "location ~ ^/users/(.+)$ { alias /data/users/$1; }   # a capture in the alias needs the regex location"
          ]
        },
        ul: [
          "<b>`root` has no place to put a capture.</b> A regex location has no prefix to append, so `root` uses the whole URI and drops what the pattern matched; the reference's own example puts `alias` beside the capture, and that is the only form that keeps it.",
          "<b>The trailing slash has to appear in both places or neither.</b> `location /img/` with `alias /var/www` loses the directory join, and `location /img` with `alias /var/www/` doubles the slash — both produce a path that resolves, sometimes, on a filesystem that forgives it.",
          "<b>When the location ends where the directory does, use `root`.</b> The reference says so in as many words for the `/images/` shape above: the alias form repeats the path, and the repeat is what drifts when the directory is renamed."
        ]
      },

      {
        h: "proxy_pass, and the character that rewrites the path",
        p: [
          "The reference rule is one sentence: if `proxy_pass` is given with a URI, the part of the normalised request URI that matches the location is replaced by that URI. Without one, the request URI is passed on unchanged. Everything that surprises people about `/api` behind nginx is that sentence."
        ],
        code: {
          lines: [
            "location /api/ { proxy_pass http://app/; }    # /api/users  -> http://app/users",
            "location /api/ { proxy_pass http://app; }     # /api/users  -> http://app/api/users",
            "location /api  { proxy_pass http://app/; }    # /apix       -> http://app/x",
            "",
            "location /api/ {",
            "    proxy_pass http://app/;",
            "    proxy_set_header Host              $host;",
            "    proxy_set_header X-Real-IP         $remote_addr;",
            "    proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;",
            "    proxy_set_header X-Forwarded-Proto $scheme;",
            "}"
          ]
        },
        table: {
          head: ["Request", "`proxy_pass http://app/`", "`proxy_pass http://app`"],
          rows: [
            ["`/api/users`", "`http://app/users`", "`http://app/api/users`"],
            ["`/api/`", "`http://app/`", "`http://app/api/`"],
            ["`/apix` (location `/api`)", "`http://app/x`", "`http://app/apix`"]
          ]
        },
        after: [
          "The third row is the one to read twice: a location without a trailing slash is a prefix match, so `/apix` was matched by `location /api`, and the remainder that got replaced was `/api`, not `/apix`. When an application answers 404 on every route after a proxy was added, the request line in its own log is the fastest way to see which of these two shapes it is receiving."
        ],
        warn: "Unless `Host` is set, the upstream sees the name from `proxy_pass`, not the browser's host, and every absolute URL the application builds — a redirect, a cookie domain, a password-reset link — carries the wrong name. `proxy_set_header Host $host;` and `X-Forwarded-Proto $scheme` are the two lines that keep an application behind a proxy honest about the URL it is serving."
      },

      {
        h: "add_header is inherited only when the block adds none",
        p: [
          "The reference sentence: `add_header` directives are inherited from the previous configuration level if and only if there are no `add_header` directives defined on the current level. That is not a merge — one header in the `location` replaces the whole inherited set, which is how a site-wide HSTS line disappears from exactly one path."
        ],
        code: {
          lines: [
            "server {",
            "    add_header Strict-Transport-Security \"max-age=31536000\" always;",
            "    add_header X-Content-Type-Options nosniff always;",
            "",
            "    location /api/ {",
            "        add_header X-Api-Version \"3\";      # HSTS and nosniff are gone from /api/ responses",
            "    }",
            "}",
            "",
            "# 1.29.3 and later: ask for the merge instead",
            "http {",
            "    add_header_inherit merge;              # default is on, which is the old replacement rule",
            "}"
          ]
        },
        ul: [
          "<b>`always` is a separate question from inheritance.</b> Without it, `add_header` applies only to 200, 201, 204, 206, 301, 302, 303, 304, 307 and 308 — so the 502 page and the 404 page carry none of the security headers, which is the moment they matter most.",
          "<b>`add_header_inherit` is new in 1.29.3.</b> The default `on` keeps the historical rule; `merge` makes a nested block add to its parent's headers instead of replacing them, and `off` stops inheritance entirely. On a build before 1.29.3 the directive is unknown and `nginx -t` refuses the config.",
          "<b>`expires` is not `add_header`.</b> A location with `expires 1h` sets `Cache-Control` and `Expires` itself and does not affect the inheritance of `add_header`; the two families are counted separately, which is why one can survive where the other vanished."
        ]
      },

      {
        h: "The defaults that explain a 413, a 502 and a header nobody set",
        p: [
          "Half of a debugging afternoon is spent looking for a directive that was never written, because the value in force is the default. These are the ones that come up, with the version they were read from."
        ],
        table: {
          head: ["Directive", "Default", "What it does when nobody sets it"],
          rows: [
            ["`client_max_body_size`", "`1m`", "an upload over a megabyte is answered 413 before the application is reached"],
            ["`worker_connections`", "`512`", "the ceiling per worker, counting proxied connections as well as client ones"],
            ["`keepalive_timeout`", "`75s`", "an idle client connection is closed after 75 seconds"],
            ["`ssl_protocols`", "`TLSv1.2 TLSv1.3`", "TLS 1.0 and 1.1 are off unless the line is written"],
            ["`gzip`", "`off`", "nothing is compressed until `gzip on;` appears"],
            ["`gzip_types`", "`text/html`", "only HTML is compressed, even after `gzip on` — CSS, JS and JSON need naming"],
            ["`http2`", "`off`", "`listen 443 ssl;` is HTTP/1.1 until `http2 on;` (1.25.1) is added"]
          ]
        },
        note: "The `http2` row is the one that changed: the `listen … http2` parameter is deprecated in favour of the `http2 on;` directive since 1.25.1, and a config copied from a 2022 tutorial still has the parameter form."
      },

      {
        h: "try_files: the last argument is the only one that may not exist",
        p: [
          "`try_files` checks each name in order and uses the first that exists; if none does, the last argument is an internal redirect, a named location, or a code. That makes the last argument the fallback and everything before it a test, which is why the order of the first two decides whether a directory request becomes a file or an index."
        ],
        code: {
          lines: [
            "location / { try_files $uri $uri/ /index.html; }     # a single-page app: every unknown path renders the app",
            "location /assets/ { try_files $uri =404; }           # a static tree: a missing file is a 404, not the app",
            "location /download/ { try_files $uri @backend; }     # fall through to a named location",
            "location @backend { proxy_pass http://app; }",
            "",
            "# $uri is the normalised, decoded path; $request_uri is the raw request line",
            "location = /echo { return 200 \"$uri | $request_uri\\n\"; }"
          ]
        },
        after: [
          "`=404` in the last position is the way to say \"no fallback\": without it, `try_files $uri $uri/` on a missing file hands the request to the next matching location, and on a PHP setup that is how a missing image becomes a request for `index.php`. The two variables at the end are worth one test of their own: `$uri` loses the query string and normalises `..`, while `$request_uri` keeps the request exactly as it arrived."
        ],
        warn: "A `try_files` fallback to `/index.html` returns 200 for every URL that does not exist, including the ones a crawler should see as 404. A single-page app wants that for routes and not for assets, which is why the second line in the block above has its own location."
      },

      {
        h: "What to check first when it does not behave",
        ul: [
          "<b>`nginx -t` before every reload, and `nginx -T` when the file you edited is not the file in force.</b> `-T` prints the whole merged configuration including every `include`, which is the only reliable answer to \"is this directive even loaded\".",
          "<b>The error log names the request.</b> `error_log /var/log/nginx/error.log notice;` adds the messages a 502 hides, and the `upstream` line beside `no live upstreams` is the one that shows which address was dialled and why it failed.",
          "<b>`if` inside `location` is not a general branch.</b> Keep it to `return` and `rewrite … last`, and use `try_files`, `map` or a named location for the rest: the condition runs at rewrite time, before the location's own content phase, and a directive that depends on the request body or on variables set later does not see what it expects.",
          "<b>Reload, do not restart.</b> `nginx -s reload` starts new workers with the new configuration and drains the old ones; a restart drops the connections that a reload keeps, which matters on the one host that terminates every TLS session."
        ]
      }
    ],
    faq: [
      { q: "Why is my location block never matched?", a: "Because a regex location matched first, or because an exact `=` location consumed the URI. The search takes the longest prefix, then tries every regular expression in file order and uses the first match, before falling back to that prefix — so a `location /api/` written above `location ~ \\.php$` loses to it. `nginx -T` plus an `error_log … debug` line on the request shows which block ran." },
      { q: "Why did my add_header disappear in one location?", a: "Because `add_header` is inherited only when the current level adds none: one `add_header` in a `location` replaces everything inherited from `server` and `http` instead of adding to it. Either repeat the header there, or set `add_header_inherit merge;` on a 1.29.3 or later build; on an older one, the repeat is the fix." },
      { q: "Why does my API see a different path than the browser sent?", a: "Because `proxy_pass` was given a URI. `proxy_pass http://app/;` replaces the part of the request URI that matched the location, so `/api/users` becomes `/users`; `proxy_pass http://app;` without a URI passes `/api/users` through unchanged. One of the two shapes is right for the application, and its own access log says which one it is receiving." },
      { q: "Why do uploads fail with 413?", a: "`client_max_body_size` defaults to 1m, and the 413 comes from nginx before the request reaches the application, so the application's own limit log says nothing. Raise it in the `server` or the `location` that takes the upload, and check that the application and any proxy in front of nginx have a limit at least as large." },
      { q: "What does the 502 mean here?", a: "The upstream did not answer in a form nginx accepts: nothing listening on the address in `proxy_pass`, a connection refused or reset, a timeout, or a response with broken headers. The error log's `upstream` line names which of those it was, and `no live upstreams` with an empty `upstream {}` block means every address in the group failed its health check." },
      { q: "Does ^~ /static/ stop regex locations from being checked?", a: "Yes, and that is exactly what it is for. When the longest matching prefix carries `^~`, nginx skips the regular expressions and predicate locations and uses that block. Without the modifier, the same prefix loses to any regex location that matches — which is how a static file ends up handled by the PHP block." }
    ],
    links: [
      { h: "/dev/regex-tester.html", t: "Regex tester", d: "The `location ~` pattern before it goes into the config: test the expression against real URIs, remembering that nginx uses PCRE and the page runs JavaScript's engine." },
      { h: "/dev/diff-checker.html", t: "Diff checker", d: "The config you just changed against the one that worked: the `nginx -T` output on both sides shows an inherited `add_header` that moved." },
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "The HTTP status codes sheet", d: "Where the 413, the 404 and the 502 come from, and which header each response owes." },
      { h: "/cheatsheets/openssl-x509-cheatsheet.html", t: "The OpenSSL x509 sheet", d: "The certificate half of `listen 443 ssl`: the chain, the SAN and the expiry check, read from the wire with the same command line." }
    ]
  }
];

/* the date this batch went live — kept apart from the rebuild date so a
   regeneration does not rewrite the datePublished of the older sheets. */
PAGES6.forEach(p => { p.published = "2026-12-12"; });

module.exports = { PAGES6 };
