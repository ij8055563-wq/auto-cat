#!/usr/bin/env node
/* =====================================================================
   Batch 14a (2026-12-20): browser answers one to ten — the Chrome and Edge
   errors people type into Google every day: ERR_CONNECTION_TIMED_OUT,
   ERR_SSL_PROTOCOL_ERROR, DNS_PROBE_FINISHED_NXDOMAIN,
   STATUS_ACCESS_VIOLATION, Aw Snap, Your connection is not private,
   ERR_CACHE_MISS, ERR_TOO_MANY_REDIRECTS, WebGL not supported and
   microphone/camera permission blocked.

   Facts were read from Microsoft Learn, the Chromium source and the
   WHATWG HTML standard on 20 December 2026; the code-point table on the
   full-width page was run in Node v22.14.0. Nothing here asks a reader to
   paste a password or a token anywhere.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "chrome-err-connection-timed-out",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · network",
    question: "How do I fix ERR_CONNECTION_TIMED_OUT in Chrome or Edge?",
    shortQ: "What ERR_CONNECTION_TIMED_OUT means and how to fix it",
    title: "ERR_CONNECTION_TIMED_OUT in Chrome: Causes and Fixes | AutoCat",
    desc: "ERR_CONNECTION_TIMED_OUT means Chrome sent a TCP SYN and nothing came back before its timer expired. What it is not, how to test the route, and the fixes in order.",
    keywords: "err_connection_timed_out, chrome connection timed out, this site can't be reached took too long to respond, err_connection_timed_out fix windows 11, chrome timeout error, connection timed out edge, test-netconnection port 443, netsh winsock reset",
    lede: "The page is not broken and the site has not said no — it said nothing at all. Chrome resolved the name, opened a TCP connection attempt to the server, and waited until its own timer expired. That single fact narrows the cause to the path between your PC and the server, and a handful of tests tell you where on that path the silence starts.",
    short: [
      { b: "It is silence, not a refusal.", t: "Chrome sent a TCP SYN to port 443 and never received a SYN-ACK. A server that rejects the connection answers with a reset (ERR_CONNECTION_REFUSED); a timeout means the request or the reply was dropped somewhere on the way." },
      { b: "Test from somewhere else first.", t: "Open the same address on a phone over mobile data, or run curl -v --connect-timeout 10 https://example.com. If that times out too, the server or its firewall is at fault and nothing on your PC will change it." },
      { b: "Reset the local path afterwards.", t: "Turn the VPN and proxy off, check firewall and antivirus, then reset Winsock and TCP/IP and flush DNS. In that order, because a reset that runs first hides which of the earlier causes was real." }
    ],
    blocks: [
      {
        h: "What the error page is telling you",
        p: [
          "Chrome prints: <b>This site can't be reached — example.com took too long to respond</b>, with the code <code>ERR_CONNECTION_TIMED_OUT</code> at the bottom. Behind that sentence is the TCP three-way handshake: after DNS returns an IP address, the browser sends a SYN packet to port 443 (HTTPS) or 80 (HTTP) and waits for the server to reply with SYN-ACK. When no reply arrives before the connect timer expires, the browser gives up and shows this page.",
          "A packet is dropped without a reply when a firewall is configured to drop rather than reject, when the route to that IP goes nowhere, when a VPN tunnel drops the traffic, or when the server's backlog is full. In every one of those cases the browser sees exactly the same thing: nothing."
        ],
        code: {
          lines: [
            "$ curl -v --connect-timeout 10 https://example.com",
            "*   Trying 93.184.216.34:443...",
            "* connect to 93.184.216.34 port 443 after 10001 ms: Timed out",
            "* Failed to connect to example.com port 443 after 10001 ms: Timed out",
            "curl: (28) Connection timed out after 10001 milliseconds"
          ]
        }
      },
      {
        h: "The five Chrome connection errors, side by side",
        p: [
          "Each message names a different layer failing. Reading the exact code is faster than guessing, because the fix for each one is in a different place."
        ],
        table: {
          head: ["Chrome code", "What happened on the wire", "Where to look"],
          rows: [
            ["<code>ERR_CONNECTION_TIMED_OUT</code>", "SYN sent, no reply before the timer", "server down or firewalled, VPN, firewall, ISP, dropped route"],
            ["<code>ERR_CONNECTION_REFUSED</code>", "the server answered with a TCP reset (RST)", "nothing listening on that port, or a local firewall rejecting"],
            ["<code>ERR_CONNECTION_RESET</code>", "the connection opened, then was reset", "antivirus or proxy cutting the stream, server crash, MTU"],
            ["<code>ERR_NAME_NOT_RESOLVED</code> / <code>DNS_PROBE_FINISHED_NXDOMAIN</code>", "DNS returned nothing — no TCP was sent at all", "DNS server, hosts file, router, VPN DNS"],
            ["<code>ERR_INTERNET_DISCONNECTED</code>", "Windows has no working interface or route", "Wi-Fi adapter, cable, airplane mode, driver"]
          ]
        }
      },
      {
        h: "Three tests that locate the failure",
        p: [
          "Run these before changing any setting. The first answers whether the problem is on your side at all; the second shows whether a TCP connection to that port can be made at all; the third shows where packets stop if the first two point outside your PC."
        ],
        code: {
          lines: [
            "# PowerShell — is port 443 reachable from this PC?",
            "Test-NetConnection example.com -Port 443",
            "#   ComputerName     : example.com",
            "#   RemoteAddress    : 93.184.216.34",
            "#   TcpTestSucceeded : False",
            "",
            "# does a well-known address answer, to rule out the whole network?",
            "Test-NetConnection 1.1.1.1 -Port 443",
            "",
            "# where do the hops stop?",
            "tracert -d example.com"
          ]
        },
        note: "A failed ping proves little — many servers drop ICMP on purpose — but a successful ping does prove the host is reachable. Test-NetConnection on port 443 is the test that matches what Chrome actually does."
      },
      {
        h: "Fixes on the PC, in order",
        ol: [
          "<b>Rule out the browser.</b> Try the address in an InPrivate window and in Edge. If Edge works and Chrome does not, the cause is a Chrome extension or a profile setting, not Windows.",
          "<b>Rule out the VPN and proxy.</b> Disconnect any VPN, then check Settings → Network &amp; internet → Proxy and run <code>netsh winhttp show proxy</code>; the only line you want is <code>Direct access (no proxy server)</code>.",
          "<b>Check the firewall and security suite.</b> Look for a rule blocking Chrome or Edge, and temporarily disable a third-party antivirus web shield to see if the timeout disappears. Turn it back on afterwards.",
          "<b>Reset the network stack.</b> In an administrator Command Prompt: <code>netsh winsock reset</code>, <code>netsh int ip reset</code>, <code>ipconfig /flushdns</code>, then restart Windows.",
          "<b>Change DNS to a public resolver.</b> Set 1.1.1.1 and 8.8.8.8 on the adapter (or use DNS over HTTPS in Chrome), in case your ISP's resolver is handing out a dead or blocked address.",
          "<b>Check for a captive portal.</b> Hotel, café and campus Wi-Fi often let DNS resolve and then drop port 443 until you sign in on the portal page — open <code>http://neverssl.com</code> to trigger it."
        ]
      },
      {
        h: "When the fix is on the server, not the PC",
        p: [
          "If the phone on mobile data and curl from another network both time out, the address is either down, blocked for your country, or its hosting provider's firewall is dropping packets. A site owner seeing the same thing should check the hosting status page, the firewall or security group rules on port 443, and the server's own load. Nothing done to Windows will change it.",
          "One more detail helps when you report the problem: curl's <code>* Trying &lt;ip&gt;:443...</code> line shows the IP your machine actually tried. If that IP is not the site you expected, the timeout is really DNS handing you a wrong or stale address — switch to the DNS section above."
        ]
      }
    ],
    faq: [
      { q: "What does ERR_CONNECTION_TIMED_OUT mean in simple words?", a: "Chrome asked the server to open a connection and the server never answered before the timer ran out. The request or the reply was dropped somewhere between your PC and the server — a firewall, VPN, router, ISP or the server itself." },
      { q: "Is ERR_CONNECTION_TIMED_OUT my internet or the website?", a: "Test another site on the same PC first. If other sites load, it is that website or your path to it; if nothing loads, look at your Wi-Fi, router and network adapter. Opening the same address on mobile data tells you whether the site is up for everyone else." },
      { q: "Does flushing DNS fix ERR_CONNECTION_TIMED_OUT?", a: "Usually not by itself: the name already resolved, which is why a TCP attempt was made. It is still worth doing as part of a network reset because a stale address can point at a host that is gone. The more likely fixes are turning off a VPN or proxy and checking the firewall." },
      { q: "Why does only one website time out?", a: "A single site timing out while others work usually means that site is down, geo-blocked or dropping your region at its firewall, or that your DNS returns an old address for it. Try the site over mobile data and compare the IP curl prints with the IP the site's own status page shows." },
      { q: "Do I need to reinstall Windows to fix a timeout?", a: "No. A timeout is a network-path fault. The tests in this answer separate a browser, VPN, firewall, DNS and server cause in a few minutes; resetting the network stack covers the local software side. Reinstalling Windows removes your files and changes none of those causes." }
    ],
    links: [
      { h: "/qa/http-502-bad-gateway-vs-504-timeout.html", t: "502 vs 504: when the gateway timed out instead", d: "If curl reaches a proxy and the proxy returns 504, the timeout happened at the gateway — what that code means and whether a retry is safe." },
      { h: "/qa/chrome-err-connection-reset.html", t: "ERR_CONNECTION_RESET: the other connection failure", d: "The connection opened and then was reset — how it differs from a timeout and which local settings to check." },
      { h: "/qa/chrome-dns-probe-finished-nxdomain.html", t: "DNS_PROBE_FINISHED_NXDOMAIN", d: "For the timeout's cousin: when the name never resolves, no TCP connection is ever attempted." },
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "HTTP status codes cheat sheet", d: "What each status code says about which side failed, and which ones a client may retry." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "chrome-err-ssl-protocol-error",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · HTTPS",
    question: "How do I fix ERR_SSL_PROTOCOL_ERROR in Chrome?",
    shortQ: "Why ERR_SSL_PROTOCOL_ERROR happens and how to fix it",
    title: "ERR_SSL_PROTOCOL_ERROR: What It Means and How to Fix It | AutoCat",
    desc: "ERR_SSL_PROTOCOL_ERROR means the server was reached but the TLS handshake failed. The common causes — HTTPS on the wrong port, old TLS, antivirus, wrong clock — and fixes.",
    keywords: "err_ssl_protocol_error, chrome ssl protocol error, this site can't provide a secure connection, err_ssl_protocol_error fix, tls handshake failed chrome, openssl s_client, tls 1.2 chrome, ssl protocol error windows 11",
    lede: "Unlike a timeout, this error proves the server answered — it just could not agree with Chrome on a secure connection. The TLS handshake failed partway through, and the reason is one of a small set: the address speaks plain HTTP on the HTTPS port, the server only offers a protocol version Chrome has disabled, a security program is intercepting the traffic, or the computer's clock is wrong.",
    short: [
      { b: "The server was reached; TLS failed.", t: "Chrome connected to the host and started the TLS handshake, but the two sides could not complete it. That is a different failure from a timeout or a refused connection." },
      { b: "Most common cause: the wrong port or a plain-HTTP server.", t: "An https:// address sent to a port that only speaks HTTP — or a server whose certificate is not configured for TLS 1.2 or newer — produces this error at once." },
      { b: "Check antivirus, clock and browser before the server.", t: "HTTPS-scanning security software, a system clock years off, an outdated browser and a corporate proxy are the local causes; openssl s_client and curl show the server's side." }
    ],
    blocks: [
      {
        h: "What the handshake needs to agree on",
        p: [
          "TLS 1.2 and TLS 1.3 begin with a ClientHello from Chrome listing the protocol versions and cipher suites it supports. The server answers with a ServerHello picking one, then sends its certificate. If no version or suite overlaps, or the bytes on the wire are not TLS at all, the connection is closed and Chrome shows <code>ERR_SSL_PROTOCOL_ERROR</code>.",
          "Chrome and Edge have required TLS 1.2 as a minimum since 2020 and support TLS 1.3; a server left on TLS 1.0 or 1.1, or one with only obsolete ciphers turned on, cannot complete the handshake with a current browser."
        ],
        code: {
          lines: [
            "$ openssl s_client -connect example.com:443 -servername example.com",
            "CONNECTED(00000003)",
            "---",
            "Protocol: TLSv1.3",
            "Cipher  : TLS_AES_256_GCM_SHA384",
            "Verify return code: 0 (ok)",
            "",
            "# a failure looks like this instead:",
            "#   140735...:error:0A00010B:SSL routines::wrong version number",
            "#   no protocols available"
          ]
        }
      },
      {
        h: "The four causes, and how to tell them apart",
        table: {
          head: ["Symptom", "Likely cause", "Test"],
          rows: [
            ["fails immediately, every browser on every device", "server is on plain HTTP at that port, or has TLS 1.0/1.1 only", "<code>curl -v https://host</code> shows a TLS alert or <i>wrong version number</i>"],
            ["works on your phone but not on this PC", "antivirus HTTPS scanning, corporate proxy, or Windows Internet Options TLS settings", "disable the web shield for one test; check Internet Options → Advanced → TLS 1.2/1.3"],
            ["fails with a certificate or clock message in another browser", "system date and time are wrong", "Windows Settings → Time &amp; language → Date &amp; time → Sync now"],
            ["only this site fails, only in Chrome", "a QUIC or flag change, or an extension that rewrites HTTPS", "try Edge or an InPrivate window with extensions off"]
          ]
        }
      },
      {
        h: "Fixes for the browser and Windows",
        ol: [
          "<b>Check the address.</b> Make sure the site really is HTTPS: try <code>http://</code> in the address bar once. If the plain address loads and the HTTPS one fails, the site's certificate is broken — tell the site, do not keep retrying.",
          "<b>Turn on TLS 1.2 and 1.3 in Windows.</b> Run <code>inetcpl.cpl</code> → Advanced → scroll to Security → tick Use TLS 1.2 (and TLS 1.3 where listed) → Apply. Chrome uses its own stack, but some proxies and Edge settings on Windows still read these toggles.",
          "<b>Turn off HTTPS scanning in security software.</b> Antivirus web shields that decrypt and re-sign traffic can break the handshake when their own root certificate is missing or blocked. Disable the web shield briefly to test; re-enable it afterwards.",
          "<b>Fix the clock.</b> A clock more than a few minutes out makes certificates look not-yet-valid or expired. Sync the time and set the time zone correctly.",
          "<b>Update the browser.</b> Chrome → Help → About Google Chrome checks for updates and relaunches.",
          "<b>Disable VPN or proxy, then retry.</b> If the site loads without the VPN, the tunnel's DNS or TLS interception is the cause."
        ]
      },
      {
        h: "What a site owner should check",
        p: [
          "If the error appears for every visitor, the server is the cause. Run <code>curl -v https://your-domain</code> and read the TLS line: <i>wrong version number</i> means the port is speaking HTTP; <i>protocol_version</i> means the server only offers a version the client refuses; <i>no shared cipher</i> means the cipher list is too narrow. Then check that the certificate chain includes the intermediate — a missing intermediate often works in desktop Chrome but fails on phones and Android.",
          "On nginx the minimum-version line is <code>ssl_protocols TLSv1.2 TLSv1.3;</code>; on Apache it is <code>SSLProtocol all -SSLv3 -TLSv1 -TLSv1.1</code>. Keeping old protocols on for one legacy client is what makes browsers show this error for everyone else."
        ],
        note: "A certificate that is expired or issued for another name gives <i>Your connection is not private</i> instead. ERR_SSL_PROTOCOL_ERROR happens before the certificate is ever checked, so looking at the certificate dates first is wasted effort."
      }
    ],
    faq: [
      { q: "What does ERR_SSL_PROTOCOL_ERROR mean?", a: "Chrome reached the server but the TLS handshake failed: the two sides could not agree on a protocol version or cipher, the port answered with plain HTTP, or something between them rewrote the traffic. The certificate has not been checked yet at that point." },
      { q: "Is ERR_SSL_PROTOCOL_ERROR dangerous?", a: "It is not a warning that the site is unsafe — it is a failure to connect securely at all. Treat it as a sign that something on the path is broken, and do not bypass warnings if you reach the site another way; in particular do not enter passwords or card details on a site whose HTTPS is failing." },
      { q: "How do I fix ERR_SSL_PROTOCOL_ERROR in Windows 11?", a: "First check with another browser and another device. On the PC, turn off the VPN, disable antivirus HTTPS scanning for a test, confirm the date and time are correct, tick TLS 1.2 and 1.3 in Internet Options, and update Chrome. If every device fails, the site's server is misconfigured." },
      { q: "Does changing the DNS fix ERR_SSL_PROTOCOL_ERROR?", a: "Rarely. If DNS returns the wrong host — for example a parked page or a captive portal — the TLS error can follow. If curl -v shows the correct IP address, DNS is fine and the problem is TLS itself." },
      { q: "Why does only one site show this error?", a: "A site-specific failure is usually the server's TLS configuration: too-old protocol versions, an incomplete certificate chain, or an SNI requirement it does not handle. A local cause would normally break several sites, so open two or three other HTTPS sites in the same browser to test." }
    ],
    links: [
      { h: "/qa/chrome-your-connection-is-not-private.html", t: "Your connection is not private", d: "The other HTTPS interstitial: certificate expired, wrong name or untrusted issuer — and which errors come from the clock." },
      { h: "/qa/chrome-err-connection-timed-out.html", t: "ERR_CONNECTION_TIMED_OUT", d: "When the server never answers at all, before any TLS handshake can start." },
      { h: "/errors/err-cert-date-invalid.html", t: "ERR_CERT_DATE_INVALID", d: "Certificate date errors: the clock, the certificate and the exact fix." },
      { h: "/cheatsheets/http-headers-security-cheatsheet.html", t: "HTTP security headers", d: "HSTS, CSP and the response headers that decide how a browser connects to a site." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "chrome-dns-probe-finished-nxdomain",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · DNS",
    question: "How do I fix DNS_PROBE_FINISHED_NXDOMAIN in Chrome?",
    shortQ: "Why DNS_PROBE_FINISHED_NXDOMAIN appears and how to fix it",
    title: "DNS_PROBE_FINISHED_NXDOMAIN: Meaning and Fix (Chrome) | AutoCat",
    desc: "DNS_PROBE_FINISHED_NXDOMAIN means the DNS lookup answered: no such domain. Typo, expired domain, bad DNS server, hosts file or VPN — and how to test each in seconds.",
    keywords: "dns_probe_finished_nxdomain, chrome dns error, dns probe finished no internet, nxdomain fix, err_name_not_resolved, ipconfig flushdns, nslookup check domain, chrome secure dns, windows hosts file",
    lede: "NXDOMAIN is a real DNS answer, not a failure to ask. The resolver reached a name server and that server said the name does not exist. Chrome wraps that answer in the code DNS_PROBE_FINISHED_NXDOMAIN, which is why the same site can work on your phone and not on your PC: the two machines are asking different DNS servers, or one of them has a stale entry that says the name is gone.",
    short: [
      { b: "The name was not found, by an answer.", t: "NXDOMAIN means a server replied that the domain has no record. It differs from a timeout: the query went out and came back with a definite 'no such name'." },
      { b: "It is usually DNS, not the website.", t: "A typo, a domain that expired or was not registered yet, a wrong DNS server, a hosts-file entry, a VPN that pushes its own DNS, or Chrome's Secure DNS all land on this code." },
      { b: "Check it with nslookup in one line.", t: "nslookup example.com answers from your DNS server; nslookup example.com 1.1.1.1 asks Cloudflare. If the second resolves and the first does not, your DNS server is the problem." }
    ],
    blocks: [
      {
        h: "What NXDOMAIN is in DNS",
        p: [
          "When Chrome needs to open <code>example.com</code>, it asks a DNS resolver for an A (IPv4) and AAAA (IPv6) record. The resolver walks root, <code>.com</code> and the domain's own name servers. If the authoritative server says the name does not exist, the resolver returns RCODE 3, NXDOMAIN. Chrome's built-in asynchronous resolver reports that as <code>DNS_PROBE_FINISHED_NXDOMAIN</code>.",
          "The closely related code <code>ERR_NAME_NOT_RESOLVED</code> is the older, broader message for a name that did not resolve. In practice they point to the same place: the name lookup, before any TCP connection was attempted."
        ],
        code: {
          lines: [
            "$ nslookup example.com",
            "Server:  UnKnown",
            "Address:  192.168.0.1",
            "",
            "Non-authoritative answer:",
            "Name:    example.com",
            "Addresses:  2606:2800:21f:cb07:6820:80da:af6b:8b2c",
            "            93.184.216.34",
            "",
            "$ nslookup example.com 1.1.1.1",
            "# asks Cloudflare directly — does the name exist at all?"
          ]
        }
      },
      {
        h: "Where the wrong answer comes from",
        table: {
          head: ["Cause", "How to confirm", "Fix"],
          rows: [
            ["typo or wrong domain ending", "read the address bar; <code>nslookup</code> on the exact name", "correct the spelling — <code>.com</code> vs <code>.co</code>, <code>www</code> vs none"],
            ["domain expired or not registered yet", "<code>nslookup -type=NS example.com</code>; a whois lookup", "wait for DNS propagation (minutes to hours), contact the site"],
            ["your DNS server is wrong or stale", "<code>nslookup example.com 1.1.1.1</code> resolves, the default does not", "set DNS to 1.1.1.1 / 8.8.8.8, or restart the router"],
            ["a hosts file entry", "<code>ping example.com</code> shows 127.0.0.1 or ::1", "remove the line from <code>C:\\Windows\\System32\\drivers\\etc\\hosts</code>"],
            ["VPN or corporate DNS", "only fails while the VPN is connected", "disconnect the VPN, or split DNS in the VPN client"],
            ["Chrome Secure DNS (DoH)", "fails in Chrome only, works in Edge and nslookup", "chrome://settings/security → Use secure DNS → turn off or pick another provider"]
          ]
        }
      },
      {
        h: "The local fixes, in order",
        ol: [
          "<b>Flush the resolver cache.</b> In Command Prompt: <code>ipconfig /flushdns</code>, or in PowerShell <code>Clear-DnsClientCache</code>. This removes an old NXDOMAIN that was cached before the domain existed.",
          "<b>Compare two resolvers.</b> <code>nslookup example.com</code> and <code>nslookup example.com 1.1.1.1</code>. Different answers mean your configured DNS server is the one to change.",
          "<b>Change the adapter's DNS.</b> Settings → Network &amp; internet → Wi-Fi/Ethernet → Hardware properties → DNS server assignment → Edit → Manual, IPv4 <code>1.1.1.1</code> and <code>8.8.8.8</code>. Or <code>Set-DnsClientServerAddress -InterfaceAlias 'Wi-Fi' -ServerAddresses 1.1.1.1,8.8.8.8</code> in an administrator PowerShell.",
          "<b>Check the hosts file.</b> Open <code>C:\\Windows\\System32\\drivers\\etc\\hosts</code> in Notepad as administrator and look for the domain; a line mapping it to <code>0.0.0.0</code> or <code>127.0.0.1</code> is often left by an ad blocker or a support forum.",
          "<b>Turn off Chrome Secure DNS to test.</b> <code>chrome://settings/security</code> → Use secure DNS. A private resolver that is itself blocked or misbehaving produces NXDOMAIN only in Chrome.",
          "<b>Restart the router and the DNS Client service.</b> A router that hands out its own unreachable resolver is a common home cause; a reboot clears it."
        ]
      },
      {
        h: "If you are the one running the domain",
        p: [
          "Check that the name servers in the registrar panel match the zone: <code>nslookup -type=NS example.com</code>. A domain that was just bought or whose name servers were changed recently is NXDOMAIN until the delegation propagates — usually within minutes, sometimes hours. A wildcard record that was removed, or a DNS zone file saved without the trailing dot on the domain name, also answers NXDOMAIN for every subdomain.",
          "If only some ISPs see NXDOMAIN, ask them to check DNS filtering. Some Korean and public Wi-Fi networks return NXDOMAIN for blocked or adult-listed hosts as a matter of policy, which looks exactly like a broken domain to the browser."
        ],
        warn: "Do not disable Windows Defender Firewall or install a 'DNS fixer' program for this error. NXDOMAIN is an ordinary DNS answer; the six checks above are all that is needed to find which server is giving it."
      }
    ],
    faq: [
      { q: "What does DNS_PROBE_FINISHED_NXDOMAIN mean?", a: "Chrome asked DNS for the name and the DNS server answered that the domain does not exist (NXDOMAIN). The website is not refusing the connection — no connection was attempted, because there was no address to connect to." },
      { q: "Is DNS_PROBE_FINISHED_NXDOMAIN the same as ERR_NAME_NOT_RESOLVED?", a: "They are two messages for the same layer. ERR_NAME_NOT_RESOLVED is Chrome's general 'could not resolve this name' and DNS_PROBE_FINISHED_NXDOMAIN is the specific case where the resolver got a definite NXDOMAIN answer. The checks are the same for both." },
      { q: "Why does one website fail with NXDOMAIN while others work?", a: "Because the failing name itself is the problem: a typo, an expired or new domain, a hosts-file entry for that name, or the DNS server answering wrongly for that domain only. nslookup against 1.1.1.1 tells you whether the name exists on the public internet." },
      { q: "Does flushing DNS fix it?", a: "It fixes the case where the domain was looked up before it existed and your Windows DNS cache still holds the old NXDOMAIN. ipconfig /flushdns clears it immediately. If the answer stays NXDOMAIN after a flush, the configured DNS server is still saying the name does not exist." },
      { q: "Can Chrome's Secure DNS cause this error?", a: "Yes. With Secure DNS (DNS over HTTPS) Chrome sends queries to its own selected provider instead of your system DNS. If that provider is unreachable or filters the name, Chrome fails while Edge and nslookup succeed. Turn Secure DNS off or choose another provider in chrome://settings/security to confirm." },
      { q: "Is it a virus?", a: "No. NXDOMAIN is a normal DNS response. A hosts file changed by adware or a tool can cause it for specific sites, which is why checking the hosts file is on the list, but the error itself is not a malware symptom." }
    ],
    links: [
      { h: "/qa/chrome-err-connection-timed-out.html", t: "ERR_CONNECTION_TIMED_OUT", d: "When the name resolves and the connection itself is what times out." },
      { h: "/qa/windows-network-folder-0x800704cf.html", t: "0x800704cf on a network folder", d: "The other side of Windows name resolution: a shared folder that cannot be reached by name or IP." },
      { h: "/cheatsheets/ipv4-subnet-cidr-cheatsheet.html", t: "IPv4 and subnet cheat sheet", d: "Gateways, DNS servers and subnet masks in the same table, for when you are reading ipconfig output." },
      { h: "/errors/err-connection-refused.html", t: "ERR_CONNECTION_REFUSED: the server answered no", d: "When the name resolves and the server refuses the port — the opposite of a timeout, and a different fix." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "chrome-status-access-violation",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · crash",
    question: "How do I fix STATUS_ACCESS_VIOLATION in Chrome or Edge?",
    shortQ: "What STATUS_ACCESS_VIOLATION (0xC0000005) means in a browser",
    title: "STATUS_ACCESS_VIOLATION in Chrome and Edge: Fix | AutoCat",
    desc: "STATUS_ACCESS_VIOLATION (0xC0000005) is a Windows access-violation crash inside Chrome or Edge. Extensions, GPU drivers, security software and RAM — tested in order.",
    keywords: "status_access_violation, chrome status_access_violation fix, 0xc0000005 chrome, aw snap status access violation, edge status access violation, chrome crash gpu driver, chrome disable hardware acceleration, status_access_violation windows 11",
    lede: "The tab vanishes and Chrome shows a sad-page icon with STATUS_ACCESS_VIOLATION, or Windows reports the browser crashed with 0xC0000005. The name comes from NTSTATUS: the process tried to read or write memory it does not own, and Windows stopped it. That is a crash, not a virus message — but which component crashed decides the fix, and the browser's own crash list names it.",
    short: [
      { b: "It is an access violation: 0xC0000005.", t: "Windows' NTSTATUS code STATUS_ACCESS_VIOLATION, decimal 3221225477, means a process touched memory outside its own allocation. Chrome's renderer, GPU or network process can each hit it." },
      { b: "Most often an extension or the GPU process.", t: "Bad extensions, outdated GPU drivers and hardware acceleration are the three most common sources; security software that injects into browser processes is the fourth." },
      { b: "Narrow it with one launch, then fix.", t: "Open chrome://extensions and disable all, toggle Settings → System → Use graphics acceleration off, update the GPU driver, and check chrome://crashes to see which process is crashing." }
    ],
    blocks: [
      {
        h: "Where the code comes from",
        p: [
          "<code>STATUS_ACCESS_VIOLATION</code> is the Windows NTSTATUS value <code>0xC0000005</code>. Every Windows program is given memory pages it may use and a guard page it may not; a read or write past that boundary raises an exception. Chrome catches it in the crashed process, writes a crash record, and shows the sad-tab page with the code — Edge shows the same text under its sad-face page.",
          "Because Chrome splits itself into processes, the crash record says which one died: the <b>renderer</b> (a tab's page), the <b>GPU process</b> (drawing), the <b>network service</b> or the <b>browser process</b> itself. A crash on one tab points at the page or an extension in it; every tab crashing points at the GPU or browser process."
        ],
        code: {
          lines: [
            "0xC0000005 = 3221225477  STATUS_ACCESS_VIOLATION      read/write of memory not owned",
            "0x80000003 = 2147483651  STATUS_BREAKPOINT           Chrome's sad-tab crash (often OOB/memory)",
            "0xC000001D = 3221225501  STATUS_ILLEGAL_INSTRUCTION  bad instruction / incompatible CPU feature",
            "0xC0000409 = 3221226505  STATUS_STACK_BUFFER_OVERRUN  stack canary tripped (abort())",
            "",
            "chrome://crashes  ->  lists crash time, cause and crash ID",
            "chrome://gpu      ->  shows whether hardware acceleration is in use"
          ]
        }
      },
      {
        h: "The usual suspects, ranked",
        table: {
          head: ["Source", "How it shows", "Test"],
          rows: [
            ["a Chrome extension", "only certain sites crash; started after installing an extension", "disable all extensions, or open an InPrivate window (extensions off by default)"],
            ["GPU driver / hardware acceleration", "video sites, maps, WebGL or every page crashes", "chrome://settings → System → turn Use graphics acceleration off, relaunch"],
            ["security software injecting a DLL", "crashes started after a security suite update", "temporarily disable the suite's browser protection"],
            ["corrupted Chrome profile", "crashes persist in every tab, clean profile works", "add a new Chrome profile (Settings → You) and test there"],
            ["a damaged page or script", "one site only, especially heavy JavaScript", "open the same page in Edge or Firefox"],
            ["faulty RAM", "random crashes in other apps too", "Windows Memory Diagnostic: mdsched.exe"]
          ]
        }
      },
      {
        h: "The fixes, in order",
        ol: [
          "<b>Relaunch and update.</b> Chrome → Help → About Google Chrome; version updates fix many GPU-process crashes.",
          "<b>Turn hardware acceleration off and on.</b> Settings → System → Use graphics acceleration when available. Off, relaunch, test; if it stops crashing, the GPU driver is the cause — update it from the graphics vendor (Intel, AMD or NVIDIA), not from Windows Update alone, then turn acceleration back on.",
          "<b>Disable extensions one by one.</b> chrome://extensions → Developer mode → switch developers on to see IDs; disable all, then enable in halves until the crash returns. Remove the one that does.",
          "<b>Test a fresh profile.</b> Settings → You → Add profile. A clean profile without the crash means the old profile's extensions or Local Storage are damaged.",
          "<b>Check chrome://crashes.</b> Look at which process and whether a crash key or cause is listed; the IDs are also useful when reporting the bug.",
          "<b>Scan the PC.</b> Windows Security → Virus &amp; threat protection → Scan options → Microsoft Defender Offline scan, then run <code>sfc /scannow</code> in an administrator terminal.",
          "<b>Test the memory.</b> <code>mdsched.exe</code> restarts into the Windows Memory Diagnostic. Random 0xC0000005 crashes across different programs are a classic sign of a failing RAM module."
        ]
      },
      {
        h: "For a site that only crashes for you",
        p: [
          "If one page crashes with STATUS_ACCESS_VIOLATION in Chrome and Edge but loads elsewhere, the page itself (or a browser feature it uses) is the trigger. Chrome's GPU process crashing on a WebGL or canvas page is common. Clearing the site's data — the lock icon → Site settings → Delete data — and disabling hardware acceleration are the two tests to run before reporting the address to the site.",
          "When you report it, include the crash code shown on the sad-tab page and the status text from <code>chrome://crashes</code>. STATUS_ACCESS_VIOLATION alone does not say which component failed; the crash list does."
        ],
        warn: "Do not follow instructions that ask you to download a DLL or a 'crash fix' tool from a search result. Legitimate fixes are the browser settings and Windows tools on this page; a DLL site is a common malware delivery route."
      }
    ],
    faq: [
      { q: "What does STATUS_ACCESS_VIOLATION mean in Chrome?", a: "The tab or browser process tried to use memory that Windows had not given it, and Windows terminated that process. The tab shows Chrome's crash page with the NTSTATUS code 0xC0000005 (3221225477). It is a crash, not a warning that the site is malicious." },
      { q: "Is STATUS_ACCESS_VIOLATION caused by a virus?", a: "Usually not. Its usual causes are a faulty extension, an outdated GPU driver, security software that injects into the browser, or damaged RAM. Malware can cause crashes, so an offline Defender scan is worth running, but it is not the first explanation to assume." },
      { q: "Does disabling hardware acceleration fix it?", a: "It fixes the GPU-process crashes, which are a large share of them. If the crash stops with Use graphics acceleration off and returns with it on, update the graphics driver from Intel, AMD or NVIDIA and retry. If the crash continues with it off, look at extensions and the profile." },
      { q: "Why does Edge show the same error?", a: "Edge and Chrome share the same underlying Chromium engine, so a GPU driver, a problematic extension ported to both, or a Windows-level code injection issue hits both. That pattern points at the GPU or a security suite rather than at Chrome itself." },
      { q: "How do I know which component crashed?", a: "Open chrome://crashes in Chrome or edge://crashes in Edge. Each entry names the process that died (renderer, GPU, browser) and the crash reason. A crash on every tab points at the GPU or the browser process; one page pointing at the renderer points at the page or an extension in it." }
    ],
    links: [
      { h: "/qa/chrome-aw-snap-page-crash.html", t: "Aw, Snap! page crashes", d: "The other sad-tab message: what each Chrome crash code means and how to get a page back." },
      { h: "/qa/chrome-webgl-not-supported.html", t: "WebGL not supported", d: "GPU acceleration disabled or blocklisted — the same GPU settings that cause access violations." },
      { h: "/errors/javascript-heap-out-of-memory.html", t: "JavaScript heap out of memory", d: "When a heavy page crashes from memory rather than an access violation." },
      { h: "/qa/windows-0x80070005-access-is-denied.html", t: "0x80070005: Access is denied", d: "The Windows permission error that is often confused with a browser crash code." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "chrome-aw-snap-page-crash",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · crash",
    question: "What does Aw, Snap! mean and how do I fix it in Chrome?",
    shortQ: "Aw, Snap! page crashes: causes and fixes",
    title: "Aw, Snap! in Chrome: What It Means and How to Fix It | AutoCat",
    desc: "Aw, Snap! means Chrome's renderer process for that tab crashed. Out of memory, STATUS_BREAKPOINT, a bad extension, GPU or cache — what the error code under it says.",
    keywords: "aw snap chrome, aw snap fix, chrome aw snap something went wrong, aw snap out of memory, status_breakpoint chrome, aw snap error code 5, chrome page crashed, clear site data chrome, chrome sandbox",
    lede: "Aw, Snap! is Chrome's sad-tab page for a crashed renderer — the isolated process that was drawing one tab. The page was not closed by the server; Chrome's own process died and the browser drew an obituary in its place. The small line under the message is the useful part: Out of memory, STATUS_BREAKPOINT or another status separates a heavy page from a broken extension from a hardware fault.",
    short: [
      { b: "One tab's process crashed.", t: "Chrome runs each tab in its own renderer process. Aw, Snap! means that process ended unexpectedly; other tabs keep working because they are different processes." },
      { b: "Read the error code under the message.", t: "Out of memory points at the page or the tab count; STATUS_BREAKPOINT and STATUS_ACCESS_VIOLATION point at memory or a broken extension; Error code 11 or a blank code often follows a GPU or sandbox issue." },
      { b: "Try InPrivate, then clear site data, then extensions.", t: "InPrivate disables extensions and uses no existing cookies: if the page loads there, the cause is an extension or the site's stored data, not Windows." }
    ],
    blocks: [
      {
        h: "What the code under Aw, Snap! means",
        p: [
          "Chrome shows the main line <b>Aw, Snap! Something went wrong while displaying this webpage</b> and, when it has one, a cause line. These are the ones you are most likely to see and what each points to:"
        ],
        table: {
          head: ["Line under Aw, Snap!", "What it means", "First thing to try"],
          rows: [
            ["<code>Error code: Out of memory</code>", "the renderer hit its memory ceiling", "close other tabs, reload, split the work across tabs"],
            ["<code>Error code: STATUS_BREAKPOINT</code>", "0x80000003 — Chrome's renderer stopped at a breakpoint (often an out-of-bounds access or a deliberate abort)", "disable extensions, test InPrivate, update Chrome"],
            ["<code>Error code: STATUS_ACCESS_VIOLATION</code>", "0xC0000005 — invalid memory access", "GPU driver / hardware acceleration, extension test"],
            ["<code>Error code: 5</code>", "the renderer was killed by the browser (often the GPU process or an extension conflict)", "disable hardware acceleration, check extensions"],
            ["no code", "the process died before it could report", "reload, check chrome://crashes, restart Chrome"]
          ]
        }
      },
      {
        h: "Why the tab crashed and others did not",
        p: [
          "The renderer is sandboxed: it has a memory limit, cannot touch the system files, and is killed if it stops responding. A page that allocates a gigabyte of JavaScript objects, a WebAssembly module that grows its memory past the limit, or a script in an infinite allocation loop will crash only its own tab with <i>Out of memory</i> — the rest of Chrome stays up.",
          "An extension runs in the same renderer as the page when it injects a content script, so an extension that throws an access violation or aborts the process brings the tab down with it. That is why InPrivate — which turns extensions off by default — is the single most useful test on this page."
        ],
        code: {
          lines: [
            "chrome://extensions     turn extensions off, or test in an InPrivate window",
            "chrome://crashes        recent crash entries with process and cause",
            "chrome://gpu            is hardware acceleration actually in use?",
            "chrome://settings/system  Use graphics acceleration when available",
            "",
            "// from the page's own console: how much memory is this tab using?",
            "performance.memory && performance.memory.usedJSHeapSize / 1048576 + \" MB\""
          ]
        }
      },
      {
        h: "Fixes for visitors",
        ol: [
          "<b>Reload the tab.</b> A one-off crash after a Chrome update or a brief GPU hiccup clears on reload.",
          "<b>Open the page in an InPrivate window.</b> If it works there, an extension is the cause: chrome://extensions, switch everything off, then switch back on in halves until the page crashes again.",
          "<b>Clear the site's data.</b> Lock icon → Site settings → Delete data, or chrome://settings/content/all and search for the site. A corrupted Local Storage entry can crash a page on every load.",
          "<b>Turn off hardware acceleration.</b> Settings → System → Use graphics acceleration when available → off → Relaunch. If the crash stops, update the GPU driver from Intel, AMD or NVIDIA and try turning it back on.",
          "<b>Check disk space and RAM.</b> Chrome's cache and crash dumps need disk space; a nearly full system drive produces repeated renderer failures. Keep at least a few gigabytes free.",
          "<b>Update or reinstall Chrome.</b> Help → About Google Chrome; if it is updated and still crashes on every page, remove and reinstall, or try the Chrome Cleanup tool from chrome://settings (Reset and clean up).",
          "<b>Look at chrome://crashes.</b> The process name and crash ID show whether it is the renderer, the GPU process or the browser. If every page and every browser crashes, run mdsched.exe and sfc /scannow."
        ]
      },
      {
        h: "For the site owner: why a page gets Aw, Snap!",
        p: [
          "If a page you maintain shows Out of memory for some visitors, look for a JavaScript array or Map that grows without bound, a <code>while</code> loop without an exit, a huge JSON payload fetched and kept in memory, or a canvas/WebGL texture larger than the GPU allows. Chrome's renderer limit on a 64-bit desktop is in the gigabytes, but mobile and 4 GB devices reach it much sooner.",
          "A page that crashes with STATUS_BREAKPOINT or STATUS_ACCESS_VIOLATION usually hits a browser bug — often in a WebGL, WebCodecs or WebAssembly path — rather than a logic error in your code. Reproducing with hardware acceleration off narrows it down, and the crash ID from chrome://crashes is what the Chromium bug tracker asks for."
        ],
        note: "Aw, Snap! does not mean the site is down for everyone. Open it on another device before assuming the server or the site's code is the problem."
      }
    ],
    faq: [
      { q: "What does Aw, Snap! mean?", a: "Chrome's renderer process for that tab crashed and was terminated. The browser stays open because each tab runs in its own process; only the tab that crashed is replaced by the Aw, Snap! page." },
      { q: "What is the fix for Aw, Snap! with Out of memory?", a: "Close other tabs to release memory, reload the page, and avoid opening the heaviest pages at once. For a site owner it means the page's JavaScript heap or WebGL memory is too large, so the page needs to allocate less rather than the visitor needing a new PC." },
      { q: "Why do I get Aw, Snap! on only one website?", a: "Because that site's page is what crashes its own renderer — usually through memory use or a browser API bug. Try it in an InPrivate window with extensions off to check whether an extension that injects into that site is the real cause." },
      { q: "Does clearing cache fix Aw, Snap!?", a: "Sometimes: a corrupted cached script or a broken Local Storage entry can make a page crash on every load. Clearing site data for that one site is more targeted than clearing the entire browser cache, and does not sign you out of everything else." },
      { q: "Is Aw, Snap! a virus?", a: "No. It is Chrome's crash page. A malicious extension or a hijacked browser profile can make crashes more frequent, which is why the extension test and a scan are on the list, but the message itself only says a process ended." }
    ],
    links: [
      { h: "/qa/chrome-status-access-violation.html", t: "STATUS_ACCESS_VIOLATION crashes", d: "The specific crash code 0xC0000005 — what it means and which component usually causes it." },
      { h: "/errors/javascript-heap-out-of-memory.html", t: "JavaScript heap out of memory", d: "The Node.js version of the same failure and how to read the heap limit and the cause." },
      { h: "/qa/chrome-webgl-not-supported.html", t: "WebGL not supported", d: "When the GPU path is disabled or blocklisted and a page that needs it fails or crashes." },
      { h: "/dev/json-formatter.html", t: "JSON Formatter & Validator", d: "Check a large payload's real size before blaming the page for running out of memory." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "chrome-your-connection-is-not-private",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · certificates",
    question: "How do I fix Your connection is not private in Chrome?",
    shortQ: "Your connection is not private: which certificate error you have",
    title: "Your Connection Is Not Private in Chrome: Fixes | AutoCat",
    desc: "Your connection is not private means Chrome could not verify the site's TLS certificate. Read the NET::ERR_CERT_ code to tell an expired cert from a wrong clock or a proxy.",
    keywords: "your connection is not private, chrome your connection is not private fix, net::err_cert_authority_invalid, net::err_cert_date_invalid, net::err_cert_common_name_invalid, ssl certificate error chrome, this site can't provide a secure connection, chrome certificate warning",
    lede: "Chrome is not saying the website is a scam. It is saying it could not prove the server is who it claims to be: the certificate presented does not chain to a trusted authority, is past its dates, or was issued for a different name. The line under the message — the NET::ERR_CERT_ code — says which one, and each has a different fix.",
    short: [
      { b: "It is a certificate check that failed.", t: "Chrome verifies the server's TLS certificate against trusted root authorities, the hostname you typed, and the validity dates. If any of those checks fails, the page is blocked with this warning." },
      { b: "The error code tells you which fix.", t: "ERR_CERT_AUTHORITY_INVALID points at a self-signed or intercepted certificate; ERR_CERT_DATE_INVALID at an expired certificate or a wrong clock; ERR_CERT_COMMON_NAME_INVALID at a certificate issued for another domain." },
      { b: "Never click through on a site that asks for a password or a card.", t: "If the certificate failed on your bank, webmail or a shop, close the tab and try another network. A warning on a site you have never visited is often public Wi-Fi or a security product intercepting traffic." }
    ],
    blocks: [
      {
        h: "Read the code under the message",
        p: [
          "Click <b>Advanced</b> on the warning page. The last line is the detail: <code>NET::ERR_CERT_AUTHORITY_INVALID</code>, <code>NET::ERR_CERT_DATE_INVALID</code>, <code>NET::ERR_CERT_COMMON_NAME_INVALID</code>, <code>NET::ERR_CERT_REVOKED</code> or <code>NET::ERR_SSL_VERSION_OR_CIPHER_MISMATCH</code>. Each one names a different check that failed."
        ],
        table: {
          head: ["Code", "What failed", "Most common cause"],
          rows: [
            ["<code>NET::ERR_CERT_AUTHORITY_INVALID</code>", "the certificate is not signed by a trusted CA", "self-signed certificate, a corporate proxy's root CA, or antivirus HTTPS scanning"],
            ["<code>NET::ERR_CERT_DATE_INVALID</code>", "the certificate is expired, or your clock is wrong", "an expired cert on the server, or the PC's date/time is off"],
            ["<code>NET::ERR_CERT_COMMON_NAME_INVALID</code>", "the certificate is for another hostname", "the site was opened by a different name, or a shared host serves the wrong cert"],
            ["<code>NET::ERR_CERT_REVOKED</code>", "the issuer revoked the certificate", "the site must replace its certificate"],
            ["<code>NET::ERR_SSL_VERSION_OR_CIPHER_MISMATCH</code>", "no shared TLS version or cipher", "old server TLS settings — see ERR_SSL_PROTOCOL_ERROR"]
          ]
        }
      },
      {
        h: "Six fixes for the computer you are on",
        ol: [
          "<b>Check the clock first.</b> Windows Settings → Time &amp; language → Date &amp; time → Sync now, and confirm the time zone. A clock months or years off makes every valid certificate look expired or not yet valid.",
          "<b>Check the exact address.</b> A certificate is issued for a name — <code>example.com</code> and <code>www.example.com</code> can have different certificates. If one works and the other fails, the site's DNS or certificate is the cause.",
          "<b>Turn off antivirus HTTPS scanning for the test.</b> Security programs that inspect encrypted traffic install their own root certificate; if that certificate is missing from the browser's trust store, every HTTPS site warns. Disable the web shield briefly and reload.",
          "<b>Disconnect a VPN or proxy.</b> A proxy that terminates TLS without a trusted certificate produces exactly ERR_CERT_AUTHORITY_INVALID. If the warning disappears off the VPN, the VPN is the cause.",
          "<b>Sign in to a Wi-Fi captive portal.</b> Hotels and airports redirect HTTPS to a login page; the certificate belongs to the portal, not to the site you asked for. Open an http:// address to let the portal appear and sign in.",
          "<b>Try another browser and another device on mobile data.</b> If the warning appears everywhere, the server's certificate is the problem and the fix belongs to the site owner."
        ]
      },
      {
        h: "Checking a certificate yourself",
        p: [
          "One openssl command prints the subject, issuer and both valid dates of whatever the server sends — without a browser. If the issuer is your antivirus or your company's proxy, the interception is confirmed."
        ],
        code: {
          lines: [
            "$ openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null \\",
            "    | openssl x509 -noout -subject -issuer -dates",
            "subject=CN = example.com",
            "issuer=CN = R11, O = Let's Encrypt, C = US",
            "notBefore=Sep  5 10:11:12 2026 GMT",
            "notAfter=Dec  4 10:11:11 2026 GMT",
            "",
            "# the issuer shows who signed it; the dates show whether it is valid now"
          ]
        },
        note: "If you manage a site: a certificate chain that omits the intermediate certificate often works in desktop Chrome (which fetches it) and fails in Android, curl and some browsers. <code>openssl s_client -showcerts</code> lists the chain the server actually sends."
      },
      {
        h: "When it is the site's fault",
        ul: [
          "<b>Expired certificate.</b> The site forgot to renew; the browser warning is correct. Contact the site or wait for the renewal.",
          "<b>Name mismatch.</b> The certificate names a different host — often the hosting provider's default or a www/non-www mismatch.",
          "<b>Incomplete chain.</b> The server sends only its own certificate and not the intermediate.",
          "<b>Certificate Transparency problem.</b> Chrome requires certificates issued through a public log; a private CA certificate on a public site is rejected.",
          "<b>Old TLS or cipher list.</b> NET::ERR_SSL_VERSION_OR_CIPHER_MISMATCH, covered in detail on the ERR_SSL_PROTOCOL_ERROR page."
        ]
      },
      {
        h: "What clicking through actually does",
        p: [
          "The <b>Advanced</b> link leads to a <b>Proceed to site (unsafe)</b> button. That tells Chrome to accept this one certificate failure for this session. It is a reasonable choice for a local router admin page or a staging server you control. It is a poor choice for a bank, an email login or a shopping checkout, because the most likely reason for the warning there is that someone can see and change the traffic between you and the site.",
          "Chrome also accepts the keyboard phrase <code>thisisunsafe</code> typed on the warning page as a bypass. It exists for developers and it skips the same check. Do not use it on anything that will receive a password, a card number or a token."
        ],
        warn: "If the warning appears on a site you use every day and has never appeared before, that change is the signal: more often than not a certificate on the server was just replaced or expired, but on public Wi-Fi treat it as interception and move to another network."
      }
    ],
    faq: [
      { q: "What does Your connection is not private mean?", a: "Chrome could not verify the server's identity: its certificate is not trusted, has expired, or is for a different hostname. The connection is blocked until you close the tab or choose to proceed anyway." },
      { q: "How do I fix Your connection is not private in Chrome?", a: "Read the NET::ERR_CERT_ code under Advanced. Correct the system clock, try another network and browser, turn off antivirus HTTPS scanning and VPN for a test, and sign in to Wi-Fi portals. If every device shows it, the site's own certificate needs fixing." },
      { q: "Is it safe to click Advanced and proceed?", a: "Only for a device you control, like a router admin page or a local dev server. On a site that asks for passwords, payment or personal data, do not proceed: the warning means the connection cannot be trusted, and that is exactly when your data could be read." },
      { q: "Why does it happen on every HTTPS site on my PC?", a: "A wrong system clock, a security suite doing HTTPS scanning without its root certificate trusted, a corporate proxy, or a VPN will make every certificate look invalid. Check the clock first, then disable the HTTPS scanner for one test." },
      { q: "What is ERR_CERT_AUTHORITY_INVALID?", a: "The certificate is not signed by an authority Chrome trusts. A self-signed certificate, an internal corporate CA, or an antivirus or proxy that re-signs traffic all produce it. If the issuer line in openssl shows a security product or a proxy you did not set up, that is the cause." }
    ],
    links: [
      { h: "/qa/chrome-err-ssl-protocol-error.html", t: "ERR_SSL_PROTOCOL_ERROR", d: "When the handshake fails before the certificate is checked — old TLS versions, wrong port, interception." },
      { h: "/errors/err-cert-date-invalid.html", t: "ERR_CERT_DATE_INVALID", d: "The date-specific check: expired certificate or wrong clock, and how to tell which." },
      { h: "/qa/http-429-retry-after-header-handling.html", t: "HTTP status codes when the site answers", d: "If the certificate is fine and the page still fails, the status code behind it is the next place to look." },
      { h: "/cheatsheets/http-headers-security-cheatsheet.html", t: "HTTP security headers", d: "HSTS, CSP and the headers that tell the browser how strictly to treat a site's connections." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "chrome-err-cache-miss-form-resubmission",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · forms",
    question: "How do I fix ERR_CACHE_MISS and Confirm Form Resubmission?",
    shortQ: "ERR_CACHE_MISS and the Confirm Form Resubmission dialog",
    title: "ERR_CACHE_MISS and Confirm Form Resubmission Fix | AutoCat",
    desc: "ERR_CACHE_MISS appears when a form is submitted again or a cached page is gone. It is the POST-and-refresh problem, and the fix is Post/Redirect/Get with a 303.",
    keywords: "err_cache_miss, confirm form resubmission chrome, err_cache_miss fix, this form has already been submitted, post redirect get, 303 see other, cache-control no-store, chrome resubmit form, back button resubmit form",
    lede: "This error is not about a cache being full or corrupted. It appears when Chrome must display a page that was the result of a POST — a submitted form, an order confirmation, a search — and it cannot repeat that POST without sending your data again. For a visitor it is the Confirm Form Resubmission dialog; the ERR_CACHE_MISS page is the same situation with nothing to confirm.",
    short: [
      { b: "It is the form-resubmission problem.", t: "A page generated by a POST cannot be simply reloaded: reloading means sending the form again. Chrome asks <b>Confirm Form Resubmission</b> or shows ERR_CACHE_MISS when the cached result is gone." },
      { b: "For visitors: click reload only if you mean to send it again.", t: "On an order or payment confirmation, go back to the site's home page instead of resubmitting. If it is a search or a filter, resubmitting is harmless." },
      { b: "For site owners: redirect after every POST.", t: "The Post/Redirect/Get pattern answers a successful POST with 303 See Other to a GET URL, so refresh and the Back button fetch the page instead of re-submitting the form." }
    ],
    blocks: [
      {
        h: "What Chrome is actually doing",
        p: [
          "When you press Enter in a form, the browser sends <code>POST /checkout</code> with your data. The server replies with a page. That page is not stored like an ordinary web page; it belongs to a request that cannot be repeated safely. If you press Reload or Back to it, Chrome will not silently send the POST again — it shows the <b>Confirm Form Resubmission</b> dialog (Reload / Cancel). If the page has to be rebuilt and its cached response is no longer available, Chrome's own page reads <b>This site can't be reached ... ERR_CACHE_MISS</b>.",
          "In short: the error means Chrome has no cached copy to show and refuses to resend the POST without asking."
        ],
        code: {
          lines: [
            "POST /checkout  ->  200 OK  (page shows the order)",
            "Reload          ->  Chrome asks: Confirm Form Resubmission  (Resend = POST again)",
            "",
            "# the pattern a server should use instead:",
            "POST /checkout  ->  303 See Other",
            "                    Location: /orders/12345",
            "GET  /orders/12345 ->  200 OK   (refresh repeats only the GET)"
          ]
        }
      },
      {
        h: "What happens if the POST is sent twice",
        table: {
          head: ["Second POST arrives", "Result", "Prevented by"],
          rows: [
            ["before the first response is saved", "a duplicate order or a duplicate charge", "an idempotency key stored with the effect"],
            ["the form is simply reloaded", "the same order created again", "Post/Redirect/Get (303 → GET)"],
            ["the Back button reaches the confirmation", "browser re-submits by default in some cases", "<code>Cache-Control: no-store</code> on the result page"],
            ["an API is called without a key", "duplicate row, duplicate email", "idempotency key or duplicate check on the server"]
          ]
        }
      },
      {
        h: "For visitors: the safe choices",
        ul: [
          "<b>On a payment or order page:</b> do not press Reload or Resend. Use the browser Back button to the page before the form, or click the site's logo to go to the home page, then start again if needed.",
          "<b>On a search, filter or login page:</b> resubmitting is harmless; click Reload or Continue.",
          "<b>If ERR_CACHE_MISS appears on a page you did not submit:</b> clear the site's cached files — lock icon → Site settings → Delete data, or Ctrl+Shift+R (hard reload) — and check whether a browser extension is altering requests.",
          "<b>If your login form says ERR_CACHE_MISS on every attempt:</b> the site is probably not redirecting after login, so the login page is cached as a POST result. Try opening the site's home page directly and signing in from there."
        ]
      },
      {
        h: "For site owners: Post/Redirect/Get",
        p: [
          "The fix is the oldest pattern on the web. Handle the POST, do the work, and answer with a redirect to a normal GET address. The browser then loads the GET page, and every refresh, bookmark or Back navigation works normally.",
          "Use 303 when the method must change to GET (the form case). 307 and 308 preserve the method — use those only for APIs where the POST genuinely must be sent to the new URL."
        ],
        code: {
          lines: [
            "// Express",
            "app.post('/checkout', async (req, res) => {",
            "  const order = await orders.create(req.body);   // idempotency key checked here",
            "  res.redirect(303, '/orders/' + order.id);     // 303 See Other -> GET",
            "});",
            "",
            "// a page that must not be cached (an order confirmation with personal data)",
            "res.set('Cache-Control', 'no-store');",
            "",
            "// HTML form page: also no-store, so Back does not show stale data",
            "Cache-Control: no-store, max-age=0"
          ]
        }
      },
      {
        h: "The status codes that decide the behavior",
        table: {
          head: ["Code", "Method after redirect", "Permanent?", "Use for"],
          rows: [
            ["<code>301</code>", "may become GET", "yes", "a changed URL, not a form result"],
            ["<code>302</code>", "may become GET", "no", "same"],
            ["<code>303</code>", "always GET", "no", "the result of a POST (PRG)"],
            ["<code>307</code>", "unchanged", "no", "APIs that must repeat the same method"],
            ["<code>308</code>", "unchanged", "yes", "moved API endpoint with the same method"]
          ]
        },
        note: "A page marked <code>Cache-Control: no-store</code> tells the browser not to keep the response at all; that is the right choice for a confirmation page holding an address or a payment reference. The trade-off is the Back button will re-fetch rather than restore instantly — a fair price for not keeping that data on disk."
      }
    ],
    faq: [
      { q: "What does ERR_CACHE_MISS mean in Chrome?", a: "Chrome could not find a cached response for a page that was produced by a form submission (POST), so it cannot display it again without resending the form. It is Chrome's form-resubmission guard, not a cache that is damaged." },
      { q: "Is Confirm Form Resubmission safe to click?", a: "It is safe when the form was a search, a filter or a login. On an order or payment page, clicking Resend can create a second order or charge, so go back to the site's home page and avoid resubmitting." },
      { q: "How do I stop ERR_CACHE_MISS from appearing on my site?", a: "Answer every successful POST with a redirect: 303 See Other to a GET URL (the Post/Redirect/Get pattern). Then refreshing or going Back loads the GET address, and the browser never has to resend the POST." },
      { q: "Why does pressing Back after checkout say Confirm Form Resubmission?", a: "The previous page was the result of a POST, and Chrome cannot restore it from cache. It asks whether to send the POST again. Returning to the confirmation page via a bookmark or an order history link (a GET URL) avoids the dialog entirely." },
      { q: "Does clearing the cache fix ERR_CACHE_MISS?", a: "Usually no — the page is missing precisely because it was never stored as a cacheable response. Clearing the site data helps only when you did not submit anything and an extension or corrupted stored data is involved." }
    ],
    links: [
      { h: "/qa/http-304-no-body-conditional-request.html", t: "304 Not Modified: how the cache normally works", d: "The conditional-request flow that makes reloads fast — and why it never applies to a POST result." },
      { h: "/qa/http-301-302-vs-307-308-post-body.html", t: "301/302 vs 307/308", d: "Which redirects keep a POST's method and body, and which turn it into a GET." },
      { h: "/dev/json-formatter.html", t: "JSON Formatter & Validator", d: "Check the API response the form is sending back before you decide which redirect to use." },
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "HTTP status codes cheat sheet", d: "3xx redirects, 4xx errors and what a browser does after each one." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "chrome-err-too-many-redirects",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · redirects",
    question: "How do I fix ERR_TOO_MANY_REDIRECTS in Chrome?",
    shortQ: "ERR_TOO_MANY_REDIRECTS: the loop and its fixes",
    title: "ERR_TOO_MANY_REDIRECTS in Chrome: Causes and Fixes | AutoCat",
    desc: "ERR_TOO_MANY_REDIRECTS means Chrome gave up after about 20 redirects — usually an HTTP/HTTPS, www, cookie or Cloudflare loop. See the chain with curl and fix each cause.",
    keywords: "err_too_many_redirects, this page isn't working redirected you too many times, chrome redirect loop fix, cloudflare flexible ssl redirect loop, www https redirect loop, clear cookies redirect loop, wordpress redirect loop, curl -il redirect chain",
    lede: "Chrome followed one redirect, then another, then another, and stopped after about twenty hops. A redirect loop is almost never random: the site is sending you from HTTP to HTTPS and back, from www to the bare domain and back, or back to login because a cookie is not being stored. curl -IL shows the chain in one screen and the pair of addresses that repeats is the answer.",
    short: [
      { b: "Chrome stops after about 20 hops.", t: "Each 3xx response sends the browser to a new URL. When the same pair keeps coming back, Chromium's network stack stops at roughly 20 redirects and shows ERR_TOO_MANY_REDIRECTS." },
      { b: "For visitors, the fix is usually cookies.", t: "A login loop is most often cookies blocked for the site, a third-party cookie setting, or a stale cookie. Clear cookies for that site, allow cookies, and try an InPrivate window." },
      { b: "For site owners, print the chain with curl.", t: "curl -sIL https://example.com | grep -iE '^HTTP/|^location' shows each hop. A loop between http:// and https:// or between www and the apex points at the rewrite rule or the CDN's SSL mode." }
    ],
    blocks: [
      {
        h: "How big is the limit",
        p: [
          "Chromium's <code>net::URLRequest</code> counts every redirect; <code>kMaxRedirects</code> is 20. When the count is reached the request fails with <code>ERR_TOO_MANY_REDIRECTS</code> — the error message in Chrome reads <b>This page isn't working — example.com redirected you too many times</b>. The number is a safety limit, not the bug: the bug is that the site keeps redirecting."
        ],
        code: {
          lines: [
            "$ curl -sIL https://example.com | grep -iE '^HTTP/|^location'",
            "HTTP/2 301",
            "location: https://www.example.com/",
            "HTTP/2 301",
            "location: https://example.com/",
            "HTTP/2 301",
            "location: https://www.example.com/",
            "# ... the same two lines repeat until Chrome stops at 20"
          ]
        }
      },
      {
        h: "The five loops you will actually meet",
        table: {
          head: ["Loop", "What is looping", "Fix"],
          rows: [
            ["HTTP → HTTPS → HTTP", "the site forces HTTPS, but the proxy or CDN still serves HTTP to the origin", "set the CDN SSL mode to Full (strict); make the origin redirect only once"],
            ["www → apex → www", "two rewrite rules point at each other", "choose one canonical host and redirect to it from the other, once"],
            ["login → home → login", "the session cookie is not stored or not accepted", "allow cookies for the site; clear old cookies; check cookie Domain/Secure/SameSite"],
            ["a WordPress address mismatch", "Site Address and WordPress Address differ, or a plugin forces SSL", "set both URLs in Settings → General to https://example.com and check the .htaccess rules"],
            ["Chrome only, one profile", "a site-data problem or an extension rewriting URLs", "clear the site's cookies; test in InPrivate; disable extensions"]
          ]
        }
      },
      {
        h: "For visitors: four things to try",
        ol: [
          "<b>Clear cookies for that one site.</b> Lock icon → Site settings → Delete data, then reload. A stale login cookie is the most common cause of a loop you did not cause.",
          "<b>Allow cookies for the site.</b> chrome://settings/content/cookies — check that the site is not in <i>Not allowed to save data</i>, and that third-party cookies are not required for its login flow.",
          "<b>Try an InPrivate window.</b> No cookies and no extensions. If the page loads there, the problem is your stored data or an extension, not the site.",
          "<b>Type the address with and without www, and with https://.</b> If one form works and the other loops, the site's canonical redirect is misconfigured — report it to the site."
        ]
      },
      {
        h: "For site owners: the checklist",
        ul: [
          "<b>One canonical host and scheme.</b> Redirect every other spelling (http, apex, www) to it exactly once. Do not add a second rule that sends it back.",
          "<b>CDN SSL mode.</b> On Cloudflare, <i>Flexible</i> means the proxy talks plain HTTP to the origin while telling the browser it is HTTPS; an origin that forces HTTPS then redirects back. Use <i>Full</i> or <i>Full (strict)</i>.",
          "<b>Check the X-Forwarded-Proto header.</b> Behind a load balancer, the app must read that header to know the original request was HTTPS; otherwise it redirects to HTTPS in a loop.",
          "<b>Cookies: Domain, Path, Secure, SameSite.</b> A cookie with the wrong Domain or without Secure on an HTTPS-only site may be dropped, and a login loop results.",
          "<b>Limit redirect chains.</b> Google's crawler follows up to a handful of hops; keeping every redirect to one hop is better for SEO as well as for users."
        ],
        code: {
          lines: [
            "# nginx: force HTTPS once, on the server block that listens on 80",
            "server {",
            "  listen 80;",
            "  server_name example.com www.example.com;",
            "  return 301 https://example.com$request_uri;",
            "}",
            "",
            "# Apache (.htaccess) — one rule, not two",
            "RewriteEngine On",
            "RewriteCond %{HTTPS} off [OR]",
            "RewriteCond %{HTTP_HOST} ^www\\. [NC]",
            "RewriteRule ^(.*)$ https://example.com/$1 [R=301,L]"
          ]
        }
      },
      {
        h: "Why it matters beyond the error page",
        p: [
          "A redirect loop burns a request on every hop, doubles the chance of hitting a rate limit, and breaks link previews and crawlers. Google's indexing of a page behind a loop stops; an API client behind one sees a failed request after the same cap. Fixing the loop at the source is one line in a rewrite rule or one setting in the CDN — the two lines from curl tell you which."
        ],
        note: "The <code>20</code> hop cap also applies to Node's <code>fetch</code> (undici default <code>maxRedirections: 20</code> in current versions, 20 in Chromium). A script in a redirect loop fails with the same message family as the browser."
      }
    ],
    faq: [
      { q: "What causes ERR_TOO_MANY_REDIRECTS?", a: "A redirect loop: the site sends the browser to a new URL that sends it straight back, over and over, until Chrome stops after about 20 hops. Common loops are HTTP/HTTPS, www/apex, login with blocked cookies and a CDN SSL mode mismatch." },
      { q: "How do I fix it as a visitor?", a: "Clear cookies for that site and allow cookies for it, then try an InPrivate window. If it works in InPrivate, the cause is your stored cookies or an extension. If it loops in every browser and on your phone, the site's redirect rule is broken." },
      { q: "Why does it only happen on my PC and not my phone?", a: "Usually a cookie the phone has and the PC does not (or the other way round), or an extension on the PC. A site-side loop happens on every device, so opening it on mobile data is the quickest way to tell." },
      { q: "How do I see the redirect chain?", a: "Run curl -sIL https://example.com and look at the HTTP status and location lines. The pair of URLs that keeps repeating is the loop. In Chrome, open DevTools → Network → Preserve log and tick the redirects to see the same chain." },
      { q: "Is ERR_TOO_MANY_REDIRECTS dangerous?", a: "No. It is a configuration problem, not an attack. Treat the page as unreachable and use the site's home page or app instead until the site fixes the loop." }
    ],
    links: [
      { h: "/qa/http-301-302-vs-307-308-post-body.html", t: "301, 302, 307 and 308", d: "How each redirect code treats the HTTP method and the request body, and which one a form result needs." },
      { h: "/qa/http-304-no-body-conditional-request.html", t: "304 Not Modified", d: "The other 3xx response: the cached page that is still valid and sends no body." },
      { h: "/qa/chrome-err-cache-miss-form-resubmission.html", t: "Confirm Form Resubmission", d: "When Back or Reload re-sends a POST — the form-side cousin of a redirect loop." },
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "HTTP status codes cheat sheet", d: "Every 3xx code with what the browser does next." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "chrome-webgl-not-supported",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · graphics",
    question: "Why does Chrome say WebGL is not supported, and how do I fix it?",
    shortQ: "WebGL not supported: why the GPU path is unavailable",
    title: "WebGL Not Supported in Chrome: How to Enable It | AutoCat",
    desc: "WebGL not supported means Chrome could not get a GPU context for the page. Hardware acceleration off, a blocklisted driver, a VM or remote desktop — and the chrome://gpu checks.",
    keywords: "webgl not supported, webgl not supported chrome fix, chrome webgl disabled, your browser does not support webgl, chrome://gpu webgl disabled, enable hardware acceleration chrome, swiftshader webgl, webgl2 not supported windows 11",
    lede: "A page that draws 3D — a game, a map, a charts library, a 3D configurator — asks the browser for a WebGL context, and Chrome returns nothing. The message on the page is usually generic (\"your browser does not support WebGL\"), while Chrome's own diagnosis is on chrome://gpu. The answer is almost always one of four: hardware acceleration is off, the GPU driver is blocklisted, the machine is a VM or remote session, or the page asked for WebGL2 on a context that only offers WebGL1.",
    short: [
      { b: "The browser returned no WebGL context.", t: "JavaScript called canvas.getContext('webgl') or getContext('webgl2') and got null. Chrome does that when graphics acceleration is off, the driver is on its blocklist, or the GPU is not available in this session." },
      { b: "Check chrome://gpu first.", t: "Open chrome://gpu. The WebGL and WebGL2 rows say Hardware accelerated, Software only, Disabled or Unavailable — that line is the answer, before changing anything." },
      { b: "Turn hardware acceleration on and update the driver.", t: "Settings → System → Use graphics acceleration when available, then relaunch. Update the GPU driver from Intel, AMD or NVIDIA. In a VM or remote desktop, allow software WebGL instead." }
    ],
    blocks: [
      {
        h: "What the page is asking for",
        p: [
          "WebGL is a JavaScript API for GPU-accelerated drawing inside a canvas. A page tests support by calling <code>canvas.getContext('webgl')</code> (or <code>'webgl2'</code>); a browser without a usable GPU or with it disabled returns <code>null</code>. Libraries then show \"WebGL not supported\" or \"WebGL is disabled\". You can run the same test from DevTools → Console on any page:"
        ],
        code: {
          lines: [
            "const c = document.createElement('canvas');",
            "const gl2 = c.getContext('webgl2');",
            "const gl1 = c.getContext('webgl') || c.getContext('experimental-webgl');",
            "console.log('webgl2', !!gl2, 'webgl', !!gl1);",
            "",
            "// when gl1 exists, these name the renderer:",
            "const dbg = gl1 && gl1.getExtension('WEBGL_debug_renderer_info');",
            "gl1 && console.log(gl1.getParameter(dbg ? dbg.UNMASKED_RENDERER_WEBGL : gl1.RENDERER));"
          ]
        }
      },
      {
        h: "Read chrome://gpu",
        p: [
          "Type <code>chrome://gpu</code> in the address bar (edge://gpu in Edge). The first block, <b>Graphics Feature Status</b>, lists WebGL, WebGL2, Canvas, Compositing and Video Decode. Each has one of these values:"
        ],
        table: {
          head: ["Status", "What it means", "Fix"],
          rows: [
            ["<i>Hardware accelerated</i>", "the GPU is in use", "nothing to fix here — the page's own check is elsewhere"],
            ["<i>Software only</i>", "WebGL runs on the CPU (SwiftShader) — slower but working", "fine for a VM; update the driver if you want hardware speed"],
            ["<i>Disabled</i>", "Chrome turned the feature off", "turn Use graphics acceleration on in Settings → System, relaunch"],
            ["<i>Unavailable</i>", "the GPU or driver is blocklisted or missing", "update the GPU driver, or use software WebGL in a VM"]
          ]
        }
      },
      {
        h: "Fixes on a normal Windows PC",
        ol: [
          "<b>Turn hardware acceleration on.</b> chrome://settings/system → Use graphics acceleration when available → on → Relaunch.",
          "<b>Update the graphics driver.</b> Get it from Intel, AMD or NVIDIA — the Windows Update version is often older than the blocklist expects. After installing, check chrome://gpu again.",
          "<b>Try the ANGLE graphics backend flag.</b> chrome://flags → search <i>ANGLE</i> → <i>ANGLE graphics backend</i> (Default, D3D11, D3D11on12, OpenGL). Default is right for most PCs; D3D11 is the usual alternative to test.",
          "<b>Disable the GPU blocklist for one test</b> only if you know the driver is current: chrome://flags → <i>Override software rendering list</i>. A blocklisted driver is usually blocklisted for a reason — this is a test, not a permanent setting.",
          "<b>Check Chrome's GPU process didn't crash.</b> chrome://crashes and chrome://gpu show if the GPU process is repeatedly restarting; update the driver and turn acceleration off to confirm.",
          "<b>Do not run Chrome with --disable-gpu</b> if a shortcut or a tool added it: check the shortcut's Target field and chrome://version's Command Line."
        ]
      },
      {
        h: "In a VM, remote desktop or on Linux",
        p: [
          "Virtual machines, Remote Desktop sessions and some cloud desktops expose no hardware GPU. Chrome can still provide WebGL in software through SwiftShader, but recent Chrome versions require an explicit flag for that fallback: <code>--enable-unsafe-swiftshader</code>. On a managed machine where the flag cannot be added, the WebGL feature is simply unavailable — the site should offer a 2D fallback.",
          "On Linux with an NVIDIA driver, the equivalent checks are <code>chrome://gpu</code> and <code>glxinfo -B</code> / <code>nvidia-smi</code>; on a headless server the GPU is not present at all."
        ],
        code: {
          lines: [
            "# Windows shortcut, or chrome://version -> Command Line:",
            "chrome.exe --enable-unsafe-swiftshader",
            "",
            "# check on Linux",
            "$ glxinfo -B | grep -i 'OpenGL renderer'",
            "OpenGL renderer string: NVIDIA GeForce RTX 3060/PCIe/SSE2"
          ]
        },
        note: "Software WebGL is a fallback, not a speed fix. A 3D game that needs 60 frames per second will still be slow on SwiftShader; the real fix on a physical PC is the GPU driver and hardware acceleration."
      },
      {
        h: "For the site owner",
        p: [
          "Detect WebGL before building the scene: try <code>webgl2</code>, then <code>webgl</code>, and show a plain 2D fallback or a message naming the requirement rather than a blank canvas. A <code>webglcontextlost</code> event listener lets you restore the context after a driver reset. And keep in mind that WebGL2 is not available everywhere — Chrome on a software fallback, older Safari versions and some mobile devices give only WebGL1."
        ]
      }
    ],
    faq: [
      { q: "Why does Chrome say WebGL is not supported?", a: "Because canvas.getContext('webgl') returned null. That happens when hardware acceleration is off, the GPU driver is blocklisted or missing, the machine is a VM or remote session without a GPU, or the page requested a context the browser cannot provide." },
      { q: "How do I enable WebGL in Chrome?", a: "Open chrome://settings/system and turn on Use graphics acceleration when available, then relaunch. Update the graphics driver from Intel, AMD or NVIDIA and check chrome://gpu — the WebGL row should read Hardware accelerated or Software only." },
      { q: "What does chrome://gpu Software only mean?", a: "Chrome is rendering WebGL on the CPU with SwiftShader instead of the GPU. WebGL works but is slower. It is normal in virtual machines and remote desktops; on a physical PC with a current driver you should see Hardware accelerated." },
      { q: "Does WebGL not supported mean my graphics card is broken?", a: "Usually not. The blocklist often excludes old drivers rather than broken cards, and hardware acceleration can be switched off in Settings or by a command-line flag. Updating the driver and turning acceleration on resolves most cases." },
      { q: "Why does WebGL work in Edge but not Chrome?", a: "Both are Chromium-based, so the difference is usually a Chrome flag, an extension, a profile setting or a Chrome version. Compare chrome://gpu in both, and check chrome://version's Command Line for flags that disable the GPU." }
    ],
    links: [
      { h: "/qa/chrome-status-access-violation.html", t: "STATUS_ACCESS_VIOLATION in Chrome", d: "When the GPU process crashes instead of returning null — the other side of GPU trouble." },
      { h: "/qa/chrome-aw-snap-page-crash.html", t: "Aw, Snap! page crash", d: "Pages that crash the renderer when they try to draw with the GPU." },
      { h: "/dev/color-converter.html", t: "Colour Converter & Contrast", d: "A tool that works with no GPU at all — useful when testing a machine whose WebGL is unavailable." },
      { h: "/dev/image-compressor.html", t: "Image Compressor", d: "Runs in the tab without WebGL: resize and compress photos with plain canvas 2D." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "chrome-microphone-camera-permission-blocked",
    group: "browser",
    date: "2026-12-20",
    tag: "Chrome · permissions",
    question: "Why is my microphone or camera blocked in Chrome, and how do I allow it?",
    shortQ: "Microphone or camera blocked: browser and Windows permissions",
    title: "Microphone or Camera Blocked in Chrome: How to Allow It | AutoCat",
    desc: "Chrome says your microphone or camera is blocked when the site permission or the Windows privacy switch is off. Check the lock icon, chrome://settings/content and Windows Privacy settings.",
    keywords: "microphone blocked chrome, camera not working chrome, chrome microphone permission blocked, allow microphone chrome, windows 11 camera privacy setting, chrome site settings microphone camera, getusermedia notallowederror, camera not found chrome",
    lede: "Two separate gates have to open before a website gets your camera or microphone: Chrome's permission for that site, and Windows' privacy permission for desktop apps. Either one being off produces a blocked camera or a silent microphone in a video call, and the exact error in the console — NotAllowedError, NotFoundError, NotReadableError — says which gate or which piece of hardware is the problem.",
    short: [
      { b: "There are two permissions, not one.", t: "Chrome asks once per site (lock icon → Microphone/Camera → Allow), and Windows has its own switch under Settings → Privacy &amp; security → Microphone and Camera. Both must be on." },
      { b: "Read the error the site gets.", t: "NotAllowedError means a permission is denied; NotFoundError means no device; NotReadableError means another app has the camera; SecurityError means the page is not on HTTPS." },
      { b: "Check the hardware mute before reinstalling anything.", t: "Laptop function-key camera switches, a physical slider and a muted headset are common causes of a camera that \"does not work\" in every app." }
    ],
    blocks: [
      {
        h: "What the page receives when access fails",
        p: [
          "A site asks with <code>navigator.mediaDevices.getUserMedia({ video: true, audio: true })</code>. The promise rejects with a <code>DOMException</code> whose name tells you the reason:"
        ],
        table: {
          head: ["Exception name", "What it means", "Where to fix"],
          rows: [
            ["<code>NotAllowedError</code>", "the user or policy denied permission", "lock icon → Site settings → Allow; Windows Privacy &amp; security → Camera/Microphone"],
            ["<code>NotFoundError</code>", "no camera or microphone was found", "plug it in, Device Manager, check it is enabled"],
            ["<code>NotReadableError</code>", "the device exists but could not be started", "another app (Teams, Zoom, OBS) is using it; close that app"],
            ["<code>OverconstrainedError</code>", "the requested resolution or device id is not supported", "the site's settings; try a different device"],
            ["<code>SecurityError</code>", "the page is not a secure context", "the site must be served over HTTPS (localhost is allowed)"]
          ]
        },
        code: {
          lines: [
            "navigator.mediaDevices.getUserMedia({ audio: true })",
            "  .then(s => console.log('ok', s.getTracks().map(t => t.label)))",
            "  .catch(e => console.log(e.name, e.message));",
            "",
            "// NotAllowedError   Permission denied",
            "// NotFoundError     Requested device not found",
            "// NotReadableError  Could not start audio source"
          ]
        }
      },
      {
        h: "Step 1: the Chrome site permission",
        ol: [
          "<b>Click the lock or tune icon</b> at the left of the address bar, find Microphone and Camera, and set both to Allow.",
          "<b>Or open the full list:</b> chrome://settings/content/microphone and chrome://settings/content/camera. Remove the site from <i>Not allowed to use your microphone/camera</i>, or add it under <i>Allowed</i>.",
          "<b>Make sure the site uses HTTPS.</b> Chrome only grants camera and microphone on secure origins (<code>https://</code> or <code>http://localhost</code>). A plain http:// page is blocked without ever asking.",
          "<b>Check the default setting.</b> Under <i>Sites can ask to use your microphone</i>, the option should be \"Sites can ask\" rather than \"Don't allow sites to use your microphone\". A policy set by your organization can force it off — chrome://policy shows <i>DefaultMicrophoneSetting</i>.",
          "<b>Reset permissions for the site</b> if the prompt never appears again: lock icon → Site settings → Reset permissions, then reload."
        ]
      },
      {
        h: "Step 2: the Windows privacy switch",
        p: [
          "Windows 10 and 11 have a single switch that disables the camera and microphone for all desktop apps, Chrome included. Open Settings → Privacy &amp; security → Camera (and Microphone), turn on <b>Camera access</b> and <b>Microphone access</b>, and turn on <b>Let desktop apps access your camera</b> and <b>Let desktop apps access your microphone</b>. Chrome is a desktop app, so the second switch is the one that decides."
        ],
        code: {
          lines: [
            "# open the two pages directly (Win + R):",
            "ms-settings:privacy-webcam",
            "ms-settings:privacy-microphone",
            "",
            "# PowerShell: which apps have been using the camera/mic recently?",
            "Get-AppxPackage | Out-Null   # not the desktop list — check the Settings page",
            "",
            "# list capture devices seen by Windows",
            "Get-PnpDevice -Class Camera,AudioEndpoint | Select-Status,FriendlyName"
          ]
        }
      },
      {
        h: "Step 3: hardware and other apps",
        ul: [
          "<b>Another app has the camera.</b> Windows allows one app at a time in most cases; close Teams, Zoom, OBS, the Camera app and browser tabs that are already using it. <i>NotReadableError</i> is the tell.",
          "<b>The laptop's camera switch.</b> Many laptops have a function key (F7, F10, F8 — the one with a camera icon) or a slider on the bezel that cuts the camera at the hardware level.",
          "<b>The microphone mute key.</b> ThinkPad and some other laptops have a mic-mute key with an LED; a headset may have its own inline mute.",
          "<b>Device Manager.</b> Look under Cameras and Audio inputs and outputs; a disabled device has a down-arrow. Right-click → Enable device; for a missing driver right-click → Update driver.",
          "<b>Microphone level.</b> Settings → System → Sound → Input → choose the right device, then test the bar while speaking."
        ]
      },
      {
        h: "Checking quickly with a local test",
        p: [
          "The browser's own camera test needs no third-party site: open a blank tab on <code>https://localhost</code>? Simpler, the site <code>chrome://settings/content/camera</code> shows the list, and the console snippet above tells you the exception name. If you are a developer testing on localhost, both <code>https://localhost</code> and <code>http://localhost</code> count as secure origins; a LAN IP such as <code>http://192.168.0.10</code> does not."
        ],
        note: "When you grant camera or microphone access, the site can see you and hear you until the tab is closed. Only allow it on a site you recognise and trust; the lock icon is always the place to check what a site currently holds."
      }
    ],
    faq: [
      { q: "How do I unblock the microphone in Chrome?", a: "Click the lock icon next to the address, set Microphone to Allow, and reload. If the prompt does not return, open chrome://settings/content/microphone, remove the site from the blocked list or add it to Allowed. On Windows also turn on Settings → Privacy & security → Microphone and Let desktop apps access your microphone." },
      { q: "Why does my camera work in Zoom but not in Chrome?", a: "Zoom may be using the camera device directly while the Chrome tab does not have permission, or Chrome's own camera permission for that site is off. Check the lock icon and chrome://settings/content/camera. If Chrome reports NotReadableError, the Camera app or another browser tab is still holding the device." },
      { q: "What is NotAllowedError in getUserMedia?", a: "The site's request for the camera or microphone was denied — by the site permission in Chrome, by a Windows privacy switch, or by the user dismissing the prompt. It is a permission problem, not a broken device." },
      { q: "Why is the camera not detected at all?", a: "getUserMedia rejects with NotFoundError when Windows has no enabled camera device. Check Device Manager under Cameras, the laptop's camera kill switch and its function key, and whether the camera shows in the Windows Camera app." },
      { q: "Does the site need HTTPS for the camera to work?", a: "Yes. Chrome treats camera and microphone as powerful features and requires a secure context: https:// or http://localhost. A plain http:// page is blocked with SecurityError before any permission prompt appears." }
    ],
    links: [
      { h: "/errors/domexception-the-operation-was-aborted.html", t: "DOMException: The operation was aborted", d: "The other browser DOMException that shows up with media and fetch calls." },
      { h: "/qa/chrome-webgl-not-supported.html", t: "WebGL not supported", d: "Another browser feature that silently fails until you check the right internal page." },
      { h: "/privacy.html", t: "How AutoCat handles data", d: "What this site does and does not collect — no account, no upload, nothing kept from the tools you use." },
      { h: "/qa/chrome-status-access-violation.html", t: "STATUS_ACCESS_VIOLATION", d: "If the tab crashes when the camera starts, the cause may be the GPU or driver rather than the permission." }
    ]
  }
];
