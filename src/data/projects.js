export const projects = [
  {
    id: "wazuh-soc-lab",
    title: "Wazuh SOC Monitoring & Windows Detection Lab",
    shortDescription:
      "Engineered a two-node virtual SOC environment pairing Wazuh manager on Kali Linux with a Windows 10 endpoint, authoring custom detection rules to catch authentication brute-force activity.",
    category: "Security Operations & SIEM",
    status: "Completed Lab",
    github: "https://github.com/Puja2059",
    githubLabel: "Puja2059 (Profile / Security Labs)",
    technologies: ["Wazuh", "Kali Linux", "Windows 10", "VirtualBox", "Windows Security Events", "XML Rules"],

    problemObjective:
      "Deploy a functional home SIEM lab environment to understand how endpoint telemetry is collected, transferred, parsed, and alerted upon during unauthorized authentication attempts. The primary objective was to observe Windows Event ID 4625 (failed login) generation in real time, build custom Wazuh detection logic, and investigate alerts in the SOC dashboard.",

    environmentArchitecture:
      "Two virtual machines deployed on an isolated VirtualBox internal network: (1) Kali Linux hosting Wazuh Manager, Filebeat, and Wazuh Indexer/Dashboard; (2) Windows 10 endpoint running Wazuh Agent with active Security Event Channel telemetry streaming to the manager.",

    architectureFlow: [
      { step: "Windows Endpoint", detail: "Target workstation generating security telemetry" },
      { step: "Windows Security Events", detail: "Event ID 4625 (failed logon) logged in Security channel" },
      { step: "Wazuh Agent", detail: "Lightweight agent collects and forwards logs securely over port 1514" },
      { step: "Wazuh Manager", detail: "Decodes log fields and evaluates rule engine against ruleset" },
      { step: "Detection Rule", detail: "Custom XML rule triggers on frequency > threshold within timeframe" },
      { step: "Alert", detail: "Severity-elevated alert generated and indexed in dashboard" },
      { step: "Investigation", detail: "SOC triage of affected account, source workstation, and timestamp sequence" }
    ],

    whatIImplemented: [
      "Configured Wazuh Manager and established agent communication over encrypted channel.",
      "Configured the Windows agent's ossec.conf to collect the Windows Security event channel (eventchannel log format).",
      "Simulated repeated failed logons against the Windows 10 endpoint to generate telemetry.",
      "Analyzed Windows Security Event ID 4625 fields (LogonType, FailureReason, TargetUserName, WorkstationName).",
      "Authored a custom Wazuh XML detection rule to correlate multiple failed logons occurring within a 60-second window.",
      "Configured alert escalation and verified that single failures remained low-priority while burst failures triggered Level 10 alerts.",
      "Conducted post-alert analysis within the Wazuh dashboard to document attack timeline and source evidence."
    ],

    securityRelevance:
      "Authentication attacks such as password spraying and brute-forcing are among the most common initial access vectors in enterprise environments. Understanding how SIEM agents collect endpoint events and how rule thresholds differentiate accidental user typos from automated attacks is fundamental for SOC triage.",

    // TODO(puja): confirm failures were network logons (Type 3). If you used local interactive logons (Type 2), restore LogonType 2 and replace <same_source_ip /> with <same_field>win.eventdata.targetUserName</same_field> in the rule. Also create a dedicated GitHub repo for this lab (local_rules.xml, ossec.conf snippet, screenshots, alert write-up) and update github/githubLabel.
    sampleLabData: {
      title: "Example / Lab Data: Custom Wazuh Detection Rule & Event Telemetry",
      type: "xml-log",
      code: `<!-- Custom Wazuh Rule for High-Frequency Failed Logins (local_rules.xml) -->
<group name="windows,authentication_failures,">
  <rule id="100100" level="10" frequency="5" timeframe="60">
    <if_matched_sid>60122</if_matched_sid> <!-- Base Windows Event ID 4625 rule -->
    <same_source_ip />
    <description>Multiple failed Windows logons from one source (possible brute force)</description>
    <mitre>
      <id>T1110.001</id>
    </mitre>
  </rule>
</group>

[LAB EVENT SAMPLE - Windows Event ID 4625]
TimeCreated: 2026-09-12 14:22:08
TargetUserName: Administrator
WorkstationName: WIN10-VICTIM
LogonType: 3 (Network)
IpAddress: 192.168.1.105
Status: 0xC000006D (STATUS_LOGON_FAILURE)
SubStatus: 0xC000006A (STATUS_WRONG_PASSWORD)
Rule Match: Rule 100100 fired (Level 10) -> Alert sent to Wazuh Dashboard`
    },

    whatILearned: [
      "SIEM Concepts: How centralized log ingestion, normalization, and decoders work under the hood.",
      "Security Event Collection: The importance of configuring proper audit policies on Windows endpoints.",
      "Authentication Monitoring: Reading and understanding Windows Event ID 4624 (success) vs 4625 (failure) logon types.",
      "Detection Rules: Writing and tuning XML-based SIEM rules using frequency, timeframe, and grouping parameters.",
      "Alert Investigation: Methodically reviewing alerts to extract targeted accounts, hostnames, and time boundaries.",
      "SOC Workflow: Experiencing the complete operational loop from telemetry generation to alert triaging."
    ]
  },

  {
    id: "nitishield-ai",
    title: "NitiShield AI – Web Vulnerability Assessment Platform",
    shortDescription:
      "Engineered an automated web security platform performing SSL/TLS cipher audits, HTTP security header verification, and OWASP ZAP API integration with Celery asynchronous task queues.",
    category: "Web Security & Vulnerability Assessment",
    status: "Completed Project",
    github: "https://github.com/Puja2059/Major_PartA",
    githubLabel: "Puja2059/Major_PartA",
    technologies: ["Python", "Flask", "Streamlit", "OWASP ZAP", "Celery", "Redis", "Sqlite3", "ChromaDB"],

    problemObjective:
      "Web applications frequently suffer from misconfigured security headers, legacy SSL/TLS ciphers, and unpatched web vulnerabilities. The objective was to build an automated assessment platform that orchestrates multiple audit routines without blocking user requests, normalizes findings, and maps them to actionable remediation guidance.",

    // TODO(puja): confirm database (technologies list says Sqlite3)
    environmentArchitecture:
      "Modular Python architecture featuring a Flask/Streamlit interface, asynchronous Celery task workers backed by Redis, OWASP ZAP automated scanner daemon, SQLite database for scan persistence, and ChromaDB/BM25 for security knowledge retrieval.",

    architectureFlow: [
      { step: "Web Application Target", detail: "Target URL submitted for defensive security audit" },
      { step: "Security Scanner Engine", detail: "Coordinates scanner workflows and worker tasks" },
      { step: "Python / SSL / HTTP Checks", detail: "Direct socket handshakes for TLS protocols, cipher suites & headers" },
      { step: "OWASP ZAP Integration", detail: "Automated active/passive vulnerability scanning via REST API" },
      { step: "Celery + Redis", detail: "Distributed queue managing long-running security scan jobs" },
      { step: "Finding Processing", detail: "Deduplication, severity categorization, and normalization" },
      { step: "ChromaDB / BM25", detail: "Retrieval of remediation documentation and security standards" },
      { step: "Assessment Report", detail: "Generated structured report outlining findings and fixes" }
    ],

    whatIImplemented: [
      "Built custom Python socket and SSL inspection routines to evaluate TLS versions (TLS 1.2, 1.3) and deprecated ciphers.",
      "Implemented HTTP response header validation (Content-Security-Policy, Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options).",
      "Integrated OWASP ZAP via its Python API client for passive and active web vulnerability scanning.",
      "Decoupled scan execution from web interface using Celery workers backed by a Redis message broker.",
      // TODO(puja): restore "CVSS-aligned" only if you actually compute CVSS scores
      "Normalized raw scan findings into standardized JSON structures with High/Medium/Low severity ratings.",
      "Integrated ChromaDB vector store and BM25 search to retrieve context-aware security remediation guidance.",
      "Mapped findings to OWASP Top 10 (2021) categories.",
      "Generated structured markdown and HTML vulnerability assessment reports."
    ],

    securityRelevance:
      "Vulnerability assessment is a foundational practice in proactive cybersecurity. Understanding how automated scanners interact with web servers, how headers mitigate browser-side attacks (such as clickjacking and MIME-sniffing), and how to properly document findings helps bridge the gap between discovery and remediation.",

    // TODO(puja): replace this sample with real output printed by your tool. testphp.vulnweb.com is a deliberately vulnerable public test site and may not serve HTTPS, so verify the tls_audit block is realistic.
    sampleLabData: {
      title: "Example / Lab Data: Scanner Audit Telemetry & Header Evaluation",
      type: "json-log",
      code: `[NitiShield-AI Audit Engine Output - Target: testphp.vulnweb.com]
{
  "scan_id": "NS-2026-0814",
  "tls_audit": {
    "protocol_negotiated": "TLSv1.3",
    "certificate_valid": true,
    "deprecated_protocols_detected": false
  },
  "security_headers": {
    "Strict-Transport-Security": {"present": false, "severity": "MEDIUM", "issue": "Missing HSTS"},
    "Content-Security-Policy": {"present": false, "severity": "HIGH", "issue": "Missing CSP"},
    "X-Frame-Options": {"present": true, "value": "SAMEORIGIN", "status": "SECURE"},
    "X-Content-Type-Options": {"present": false, "severity": "LOW", "issue": "Missing nosniff"}
  },
  "owasp_zap_status": "COMPLETED",
  "findings_count": { "High": 1, "Medium": 2, "Low": 3, "Info": 4 },
  "compliance_mapping": ["OWASP-A05:2021-Security Misconfiguration"]
}`
    },

    whatILearned: [
      "Vulnerability Assessment Workflows: Orchestrating scans systematically without causing denial of service.",
      "SSL/TLS Security: Understanding handshake negotiation, certificate validation, and cipher strength.",
      "HTTP Header Defenses: Why CSP, HSTS, and X-Frame-Options are vital first lines of defense.",
      "Asynchronous Task Architecture: Handling heavy security scans concurrently with Celery and Redis.",
      "OWASP ZAP Tooling: Automating spidering, passive rules, and active scans programmatically.",
      "Knowledge Retrieval: Indexing security remediation documents with vector and keyword search."
    ]
  },

  {
    id: "juice-shop-pentest",
    title: "OWASP Juice Shop – Web Application Penetration Test",
    shortDescription:
      "Performed a self-hosted lab penetration test against OWASP Juice Shop (an intentionally vulnerable training app) in an isolated Kali Linux and Docker environment, confirming 4 findings across OWASP Top 10 categories: SQL injection auth bypass, DOM-based XSS, IDOR, and security misconfigurations.",
    category: "Web Security & Vulnerability Assessment",
    status: "Completed Lab",
    github: "https://github.com/Puja2059/juice-shop-pentest",
    githubLabel: "Puja2059/juice-shop-pentest",
    technologies: ["OWASP Juice Shop", "Burp Suite Community", "OWASP ZAP", "Nmap", "Kali Linux", "Docker", "OWASP Top 10"],

    problemObjective:
      "Practice the complete penetration testing workflow — scoping, reconnaissance, application mapping, exploitation, and structured reporting — against a realistic modern web application (OWASP Juice Shop) following the OWASP Top 10 (2021) and OWASP Web Security Testing Guide in an isolated local environment.",

    environmentArchitecture:
      "Kali Linux attacker VM targeting a self-hosted OWASP Juice Shop container running in Docker bound exclusively to localhost (127.0.0.1:3000), evaluated with Nmap 7.98, Burp Suite Community Edition, and OWASP ZAP.",

    architectureFlow: [
      { step: "Scope & Lab Setup", detail: "Defined rules of engagement and launched OWASP Juice Shop Docker container on 127.0.0.1:3000" },
      { step: "Recon & App Mapping", detail: "Fingerprinted port 3000 with Nmap and mapped REST endpoints via Burp Suite HTTP history & site map" },
      { step: "SQLi Auth Bypass", detail: "Exploited unsanitized SQL in POST /rest/user/login (' OR 1=1--) to obtain an admin JWT session" },
      { step: "DOM XSS & IDOR", detail: "Confirmed client-side XSS in search (#/search?q=) and horizontal IDOR on GET /rest/basket/{id}" },
      { step: "Header & Config Audit", detail: "Identified wildcard CORS (Access-Control-Allow-Origin: *), missing CSP, and unauthenticated admin endpoints" },
      { step: "Reporting & Remediation", detail: "Documented PoCs, risk ratings (1 Critical, 2 High, 1 Medium), and parameterized/RBAC remediations" }
    ],

    whatIImplemented: [
      "Defined lab scope, in-scope REST APIs (/rest/ and /api/), and rules of engagement against a self-hosted Docker instance.",
      "Conducted port/service reconnaissance with Nmap (-sV -p 3000) and mapped application endpoints using Burp Suite Community and OWASP ZAP.",
      "Exploited Critical SQL Injection in POST /rest/user/login using `' OR 1=1--` to bypass authentication and obtain a valid JWT for `admin@juice-sh.op`.",
      "Confirmed High-severity DOM-Based XSS in the Angular search feature (`#/search?q=`) using an `<iframe src=\"javascript:alert(...)\">` payload executed client-side.",
      "Exploited High-severity Broken Access Control (IDOR) on `GET /rest/basket/{id}` to retrieve another user's basket contents (`UserId: 1`) without ownership verification.",
      "Identified Medium-severity misconfigurations including wildcard CORS (`Access-Control-Allow-Origin: *`), missing Content-Security-Policy header, and unauthenticated `/rest/admin/application-version` and `application-configuration` endpoints.",
      "Compiled per-finding markdown dossiers with HTTP request/response screenshots and a final penetration test report with remediation guidance."
    ],

    securityRelevance:
      "Understanding offensive web exploitation directly sharpens defensive engineering and SOC triage. Observing how SQL injection authentication bypasses, DOM-based XSS payloads, and IDOR flaws manifest in HTTP requests, JWT issuance, and response headers enables defenders to tune WAF/SIEM detections and enforce proper server-side authorization and security headers.",

    sampleLabData: {
      title: "Example / Lab Data: Engagement Recon & Confirmed Findings Summary",
      type: "terminal-log",
      code: `[RECON - Nmap 7.98 & HTTP Headers on 127.0.0.1:3000]
PORT     STATE SERVICE
3000/tcp open  OWASP Juice Shop (Docker bound to localhost)
Observed Headers: Access-Control-Allow-Origin: * | Missing: Content-Security-Policy
Unauthenticated Endpoints: GET /rest/admin/application-version, /rest/admin/application-configuration

[CONFIRMED FINDINGS - OWASP Top 10 (2021)]
1. [CRITICAL | A03:2021] SQL Injection Auth Bypass (POST /rest/user/login)
   Payload: ' OR 1=1--  ->  HTTP 200 JWT returned for admin@juice-sh.op
2. [HIGH     | A03:2021] DOM-Based XSS in Search (#/search?q=)
   Payload: <iframe src="javascript:alert('xss')">  ->  Client-side execution in DOM
3. [HIGH     | A01:2021] Broken Access Control / IDOR (GET /rest/basket/{id})
   Action: Modified numeric basket ID (/rest/basket/1)  ->  HTTP 200 returned UserId: 1 basket
4. [MEDIUM   | A05:2021] Wildcard CORS (*), Missing CSP, Unauthenticated Admin Metadata`
    },

    whatILearned: [
      "Pentest Lifecycle: Executing an engagement end-to-end from formal scoping and recon to PoC documentation and executive reporting.",
      "Authentication & SQLi: How unsanitized string-concatenated login queries lead to complete administrative account takeover.",
      "Client-Side DOM Sinks: Why SPA URL fragments require safe framework binding and a strict Content-Security-Policy.",
      "Object-Level Authorization: Why sequential numeric IDs on REST endpoints must enforce server-side user ownership checks.",
      "HTTP Proxy Analysis: Intercepting, filtering, and replaying API requests in Burp Suite Repeater and OWASP ZAP.",
      "Actionable Remediation: Translating exploited flaws into parameterized queries, CORS allowlists, and RBAC enforcement."
    ]
  },

  {
    id: "linux-log-forensics",
    title: "Linux Security Telemetry & Log Forensics Lab",
    shortDescription:
      "Investigated Linux authentication failures, PAM subsystem events, and privilege escalation telemetry in /var/log/auth.log using Bash, regular expressions, and timeline reconstruction.",
    category: "Log Analysis & Host Forensics",
    status: "Completed Lab",
    github: "https://github.com/Puja2059/linux-log-forensics-lab",
    githubLabel: "Puja2059/linux-log-forensics-lab",
    technologies: ["Kali Linux", "PAM", "Rsyslog", "Syslog", "Bash", "Regular Expressions", "Grep / Awk"],

    problemObjective:
      "When a host is compromised or subjected to unauthorized access attempts, system logs represent the primary forensic artifact. The goal of this lab was to generate controlled security events on Linux, inspect the resulting log telemetry in /var/log/auth.log, write regex parsing scripts to extract key forensic fields, and construct an accurate chronological incident timeline.",

    environmentArchitecture:
      "Kali Linux standalone workstation running systemd-journald and rsyslog, configured to capture authentication events across SSH, local TTY, su, and sudo subsystems.",

    architectureFlow: [
      { step: "Raw Log", detail: "Unstructured auth.log and syslog stream generated by system daemons" },
      { step: "Log Parsing", detail: "Bash, grep, and regex patterns isolate targeted authentication events" },
      { step: "Event Extraction", detail: "Extraction of timestamps, UID/EUID, process ID, source IP, and target username" },
      { step: "Timeline Reconstruction", detail: "Chronological sequencing of authentication failures and escalations" },
      { step: "Security Interpretation", detail: "Separating suspicious activity from benign administration and noting what the evidence does and does not prove" }
    ],

    whatIImplemented: [
      "Simulated controlled unauthorized access events, including multiple failed SSH logins and bad sudo password entries.",
      "Monitored and examined `/var/log/auth.log` in real time using `tail -f` and `journalctl`.",
      "Analyzed Pluggable Authentication Module (PAM) messages, noting the transition from pam_unix failure to authentication rejection.",
      "Constructed Bash scripts using regular expressions, grep, awk, and sed to parse out high-value forensic attributes.",
      "Extracted UID and EUID (effective user ID) transitions during `sudo` and `su` commands to track privilege use.",
      "Filtered out benign administrative noise from anomalous repetitive login attempts.",
      "Reconstructed a chronological timeline of the failed SSH attempts and the later sudo command, documenting what the logs prove and what they do not."
    ],

    securityRelevance:
      "In any security operations center, log analysis is the core investigative activity. Defenders must know how to parse raw log strings without relying solely on automated GUIs, identifying the exact timestamp, account, and process associated with suspicious behavior.",

    sampleLabData: {
      title: "Example / Lab Data: Raw auth.log Parsing & Timeline Extraction",
      type: "terminal-log",
      code: `[RAW LOG TELEMETRY - /var/log/auth.log]
Sep 18 10:14:02 kali sshd[24810]: Failed password for invalid user admin from 192.168.1.105 port 49210 ssh2
Sep 18 10:14:05 kali sshd[24814]: Failed password for invalid user admin from 192.168.1.105 port 49214 ssh2
Sep 18 10:14:09 kali sshd[24819]: Failed password for user student from 192.168.1.105 port 49218 ssh2
Sep 18 10:15:22 kali sudo:   student : TTY=pts/1 ; PWD=/home/student ; USER=root ; COMMAND=/bin/cat /etc/shadow

[FORENSIC EXTRACTION & INTERPRETATION]
[10:14:02 - 10:14:09] 3 failed SSH logins from 192.168.1.105 (accounts tried: admin [invalid user], student)
  -> Pattern consistent with password guessing: one source, multiple usernames, seconds apart.
[10:15:22] User 'student' used sudo to read /etc/shadow (sensitive file, sudo-authorized).
Assessment: Failed logins suggest guessing; the sudo use is a separate event. No successful SSH login
appears in this excerpt, so the two events cannot be linked without more logs.
Next step: search auth.log for 'Accepted' entries from 192.168.1.105 and review the student session history.`
    },

    whatILearned: [
      "Linux Logging Architecture: The interplay between systemd-journald, rsyslog, and /var/log facilities.",
      "PAM Lifecycle: How Linux verifies identity and records success/failure through pluggable authentication modules.",
      "Command-Line Forensics: Crafting precise regular expressions and awk pipelines to extract forensic fields.",
      "UID / EUID Mechanics: Tracking user identifier changes during privilege elevation commands.",
      "Timeline Reconstruction: Transforming scattered log events into a coherent incident story.",
      "Investigative Mindset: Validating whether an event represents malicious intent or benign administrative maintenance."
    ]
  },

  {
    id: "basic-network-sniffer",
    title: "Basic Network Sniffer – Packet Capture Tool",
    shortDescription:
      "Developed a Python network traffic capture and packet decoding utility that unpacks Ethernet frames, decodes IPv4 headers, and dissects TCP, UDP, and ICMP protocols at the socket level.",
    category: "Network Security & Packet Analysis",
    status: "Completed Project",
    github: "https://github.com/Puja2059/Basic-Network-Sniffer",
    githubLabel: "Puja2059/Basic-Network-Sniffer",
    // TODO(puja): confirm whether Scapy is actually used; if not, remove it from technologies and environmentArchitecture
    technologies: ["Python", "Raw Sockets", "Scapy", "TCP/IP", "UDP", "ICMP", "Ethernet 802.3"],

    problemObjective:
      "Gain a deep, protocol-level understanding of how network data travels over the wire. Rather than viewing traffic only through finished tools like Wireshark, the objective was to write socket-level Python code that intercepts raw byte streams, parses header bitfields, and extracts security-relevant protocol parameters.",

    environmentArchitecture:
      "Linux/Kali development environment using Python 3, raw network sockets (AF_PACKET / SOCK_RAW), and Scapy library for packet capture, structured dissection, and packet inspection.",

    architectureFlow: [
      { step: "Network Interface", detail: "Promiscuous / raw socket binding captures incoming frames" },
      { step: "Ethernet Frame Decode", detail: "Unpacks 14-byte header: Source MAC, Destination MAC, Protocol Type" },
      { step: "IPv4 Header Parse", detail: "Extracts Version, Header Length, TTL, Protocol ID, Source/Dest IP" },
      { step: "Transport Layer Dissect", detail: "Branches into TCP (ports/flags), UDP (ports), or ICMP (type/code)" },
      { step: "Payload Inspection", detail: "Decodes application payload bytes into formatted hex/ASCII output" }
    ],

    whatIImplemented: [
      "Initialized raw sockets to capture link-layer frames across local network interfaces.",
      "Implemented binary unpacking (`struct.unpack`) to parse 14-byte Ethernet headers and determine EtherType.",
      "Extracted and formatted source and destination MAC addresses in standard hexadecimal notation.",
      "Decoded IPv4 packets: calculating Internet Header Length (IHL), extracting Time To Live (TTL), and identifying upper-layer protocol numbers.",
      "Dissected TCP segments: extracted source/dest ports, sequence and ACK numbers, and parsed individual flag bits (SYN, ACK, FIN, RST, PSH, URG).",
      "Dissected UDP datagrams and ICMP echo requests/replies.",
      "Formatted packet summaries in real time to aid quick triage of network conversations."
    ],

    securityRelevance:
      "Deep packet inspection (DPI) is essential for security analysts. Understanding packet-level traffic is foundational for network troubleshooting, anomaly detection, spotting port scans (e.g. TCP SYN sweeps), detecting cleartext protocol exposures, and analyzing command-and-control traffic.",

    sampleLabData: {
      title: "Example / Lab Data: Sniffer Packet Dissection Output",
      type: "terminal-log",
      code: `[BASIC NETWORK SNIFFER - REAL-TIME CAPTURE]
[+] Ethernet Frame:
    Destination: 00:0c:29:4f:8e:12, Source: 00:0c:29:a1:33:04, Protocol: 0x0800 (IPv4)
    [+] IPv4 Packet:
        Version: 4, Header Length: 20 bytes, TTL: 64
        Protocol: 6 (TCP)
        Source IP: 192.168.1.105  ->  Destination IP: 192.168.1.1
        [+] TCP Segment:
            Source Port: 54122  ->  Destination Port: 80 (HTTP)
            Sequence: 104829104, Acknowledgment: 0
            Flags: [ SYN ] (Flag value: 0x002) - Connection initiation (a single SYN is not a scan)
            Payload Data (0 bytes - Handshake Packet)`
    },

    whatILearned: [
      "Protocol Anatomy: Concrete understanding of Ethernet, IP, TCP, and UDP binary header structures.",
      "Bitwise Operations: Parsing packed bitfields such as TCP flags and IP header lengths in Python.",
      "Traffic Analysis: How network scanners manipulate TCP flags (SYN vs FIN vs NULL scans) to map hosts.",
      "Cleartext Risks: Directly observing how protocols lacking encryption expose data payloads to any sniffer on the segment.",
      "Foundations for Wireshark: Gaining intuition for what GUI tools like Wireshark and Tshark do behind the scenes."
    ]
  },

  {
    id: "cisco-network-security",
    title: "Cisco Switched Network Security & Routing",
    shortDescription:
      "Designed an enterprise segmented network in Cisco Packet Tracer with VLAN isolation, 802.1Q trunking, Router-on-a-Stick inter-VLAN routing, Layer-2 port security, and ACL boundary controls.",
    category: "Network Defense & Infrastructure",
    status: "Completed Project",
    github: "https://github.com/Puja2059/cisco-network-security",
    githubLabel: "Puja2059/cisco-network-security",
    technologies: ["Cisco Packet Tracer", "VLANs", "802.1Q", "ACLs", "Port Security", "Inter-VLAN Routing"],

    problemObjective:
      "Flat, unsegmented networks allow attackers to move laterally with zero impedance once a single machine is compromised. The objective of this project was to design an enterprise-style segmented network topology, isolate distinct departments using VLANs, implement controlled inter-VLAN routing, and harden the switched access layer against Layer-2 attacks.",

    environmentArchitecture:
      "Multi-switch enterprise architecture in Cisco Packet Tracer featuring Cisco 2960 Access switches, Cisco 3560 Core/Distribution switches, and Cisco 1941 Router configured for Router-on-a-Stick subinterface routing.",

    architectureFlow: [
      { step: "Access Layer", detail: "End devices connect to switchports with Layer-2 Port Security enabled" },
      { step: "VLAN Segmentation", detail: "Departments segmented into isolated broadcast domains (VLAN 10, 20, 30)" },
      { step: "802.1Q Trunking", detail: "Inter-switch links carry tagged frames across the switching fabric" },
      { step: "Router-on-a-Stick", detail: "Router subinterfaces route traffic between authorized VLANs" },
      { step: "ACL Enforcement", detail: "Standard and extended ACLs filter unauthorized cross-department and ICMP traffic" }
    ],

    whatIImplemented: [
      "Designed and configured separate VLANs for different organizational roles (Management, Engineering, Guest).",
      "Configured 802.1Q trunk links between switches with dedicated native VLANs for security hardening.",
      "Configured Router-on-a-Stick with dot1q subinterfaces to serve as default gateways for each VLAN.",
      "Configured Layer-2 Port Security on access ports: set maximum MAC addresses to 1, enabled sticky MAC learning, and set violation mode to `shutdown`.",
      "Implemented Extended Access Control Lists (ACLs) to block the Guest VLAN from reaching internal VLANs while permitting outbound DNS and web access.",
      "Applied Standard ACLs to restrict administrative VTY (Telnet/SSH) access exclusively to the management VLAN subnet.",
      "Executed testing procedures: validated that VLAN separation prevented broadcast spills and verified ACL blocks using simulated ping and HTTP requests."
    ],

    securityRelevance:
      "Network segmentation is a foundational security control required by major security frameworks (NIST, CIS). Restricting lateral movement through VLANs and ACLs prevents an initial beachhead from escalating into a full domain compromise. Layer-2 port security additionally stops rogue device attachment and MAC flooding attacks.",

    // TODO(puja): verify VLAN numbers, subnets and interface names match your .pkt file
    sampleLabData: {
      title: "Example / Lab Data: Cisco IOS Port Security & ACL Configuration",
      type: "terminal-log",
      code: `! Hardening access ports with port security
Switch(config)# interface range FastEthernet 0/1 - 10
Switch(config-if-range)# switchport mode access
Switch(config-if-range)# switchport access vlan 10
Switch(config-if-range)# switchport port-security
Switch(config-if-range)# switchport port-security maximum 1
Switch(config-if-range)# switchport port-security mac-address sticky
Switch(config-if-range)# switchport port-security violation shutdown

! Extended ACL: Guest VLAN 30 may browse the web but not reach internal VLANs 10 and 20
Router(config)# ip access-list extended GUEST_IN
Router(config-ext-nacl)# deny ip 192.168.30.0 0.0.0.255 192.168.10.0 0.0.0.255
Router(config-ext-nacl)# deny ip 192.168.30.0 0.0.0.255 192.168.20.0 0.0.0.255
Router(config-ext-nacl)# permit udp 192.168.30.0 0.0.0.255 any eq 53
Router(config-ext-nacl)# permit tcp 192.168.30.0 0.0.0.255 any eq 80
Router(config-ext-nacl)# permit tcp 192.168.30.0 0.0.0.255 any eq 443
Router(config-ext-nacl)# deny ip any any log
Router(config)# interface GigabitEthernet0/0.30
Router(config-subif)# ip access-group GUEST_IN in`
    },

    whatILearned: [
      "Layer 2 Attack Vectors: How MAC flooding, DHCP starvation, and rogue devices threaten access switches.",
      "Port Security Operation: The mechanics of shutdown violation mode and sticky MAC caching.",
      "VLAN Segmentation: Eliminating flat networks to contain broadcast storms and lateral attack paths.",
      "Subinterface Routing: Configuring Router-on-a-Stick and understanding encapsulation overhead.",
      "ACL Logic & Order: Managing implicit deny statements and positioning extended ACLs closest to the source of traffic."
    ]
  }
];
