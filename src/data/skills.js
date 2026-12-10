export const skillCategories = [
  {
    name: "Security Operations (SOC)",
    description: "Defensive telemetry, SIEM engineering, log inspection, and alert investigation workflows.",
    icon: "ShieldAlert",
    skills: [
      { name: "Wazuh", level: "Hands-on (Lab)", note: "Manager, Agent, XML Rule Customization" },
      { name: "SIEM Monitoring", level: "Working Knowledge", note: "Event collection, normalization & alerting" },
      { name: "Log Analysis", level: "Hands-on (Lab)", note: "Windows Event Logs & Linux auth.log" },
      { name: "Alert Investigation", level: "Hands-on (Lab)", note: "Triage, scope determination, IOC extraction" },
      { name: "Incident Response", level: "Foundational", note: "Triage steps, timeline building & reporting" }
    ]
  },
  {
    name: "Network Security",
    description: "Protocol dissection, switched security architecture, and packet analysis.",
    icon: "Network",
    skills: [
      { name: "TCP/IP & OSI Model", level: "Working Knowledge", note: "Handshakes, flags, subnetting, bitfields" },
      { name: "DNS Analysis", level: "Working Knowledge", note: "Query inspection, record types, DNS traffic" },
      { name: "VLANs & 802.1Q", level: "Hands-on (Lab)", note: "Layer-2 isolation & trunking" },
      { name: "ACLs", level: "Hands-on (Lab)", note: "Standard & Extended access control lists" },
      { name: "Port Security", level: "Hands-on (Lab)", note: "Sticky MAC learning, maximums, shutdown mode" },
      { name: "Wireshark", level: "Hands-on (Lab)", note: "Packet filtering, stream following, protocol decode" },
      { name: "Cisco Packet Tracer", level: "Hands-on (Lab)", note: "Enterprise topology design & security testing" }
    ]
  },
  {
    name: "Web Security",
    description: "Vulnerability assessment, security header verification, and automated scanning.",
    icon: "Globe",
    skills: [
      { name: "OWASP ZAP", level: "Hands-on (Lab)", note: "Automated active/passive scanning" },
      { name: "SSL/TLS", level: "Working Knowledge", note: "Cipher validation, certificates, handshakes" },
      { name: "CSP & HSTS", level: "Working Knowledge", note: "HTTP response header hardening" },
      { name: "Vulnerability Assessment", level: "Project-built", note: "NitiShield AI scanner and Juice Shop lab" }
    ]
  },
  {
    name: "Systems & Environments",
    description: "Operating systems, virtualization, and administrative scripting.",
    icon: "Terminal",
    skills: [
      { name: "Kali Linux", level: "Hands-on (Lab)", note: "Security tools, system diagnostics, permissions" },
      { name: "Windows 10 / Server", level: "Hands-on (Lab)", note: "Event Viewer, Security Auditing, Registry" },
      { name: "VirtualBox", level: "Hands-on (Lab)", note: "Isolated host-only networks, snapshot management" },
      { name: "Docker", level: "Working Knowledge", note: "Containerized environments & service staging" },
      { name: "Bash Scripting", level: "Hands-on (Lab)", note: "Regex filtering, log automation, text parsing" }
    ]
  },
  {
    name: "Programming & Scripting",
    description: "Developing custom security utilities, parsing scripts, and web platforms.",
    icon: "Code",
    skills: [
      { name: "Python", level: "Project-built", note: "Raw sockets, Scapy, automation, Flask/Streamlit" },
      { name: "Flask", level: "Project-built", note: "Web API development & scanner orchestrator" },
      { name: "Streamlit", level: "Project-built", note: "Security dashboards & data presentation" },
      { name: "C / C++", level: "Academic", note: "Low-level memory model, systems programming" },
      { name: "Java", level: "Academic", note: "Object-oriented software development" }
    ]
  },
  {
    name: "Security & Dev Tools",
    description: "Essential engineering and investigative toolset.",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub", level: "Regular use", note: "Version control, repository management" },
      { name: "Burp Suite Community", level: "Hands-on (Lab)", note: "Intercepting and replaying requests (Juice Shop lab)" },
      { name: "Nmap", level: "Working Knowledge", note: "Service/version scanning (-sV)" }
    ]
  }
];
