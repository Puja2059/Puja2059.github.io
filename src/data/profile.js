export const personalInfo = {
  name: "Puja Bhatt",
  headline: "Cybersecurity | SOC | Network Security",
  roleTitle: "Computer Engineering Student & SOC Aspirant",
  location: "Kanchanpur, Nepal",
  institution: "Far Western University, Nepal",
  degree: "Bachelor of Computer Engineering",
  email: "bhattpuja2059@gmail.com",
  github: "https://github.com/Puja2059",
  linkedin: "https://www.linkedin.com/in/puja-bhatt-927011358",
  
  heroSummary:
    "Computer Engineering student who writes Wazuh detection rules, dissects packet captures, and investigates Linux authentication logs in hands-on labs.",
  
  primaryTarget:
    "Cybersecurity / SOC Analyst internships and entry-level security operations opportunities.",

  aboutNarrative: [
    "I am a Computer Engineering student at Far Western University, Nepal, who developed an early fascination with the defensive side of computing. Rather than viewing software solely from a functional standpoint, I became driven by understanding how systems behave under stress and attack.",
    "My hands-on exploration centers around five critical operational areas: how networks communicate across layers, how unauthorized activities and attacks appear in raw logs, how suspicious anomalies can be detected through SIEM rules, how security events are methodically investigated, and how vulnerable systems can be hardened and secured.",
    "My immediate goal is to contribute to a security operations team as an entry-level SOC Analyst or Intern, while systematically expanding into advanced network defense and AI-assisted security engineering."
  ],

  coreInterests: [
    {
      title: "Security Operations (SOC)",
      desc: "SIEM rule engineering, event collection, alert triage, log correlation, and incident triage workflows.",
      icon: "ShieldAlert"
    },
    {
      title: "Network Security",
      desc: "Deep packet inspection, protocol analysis (TCP/IP, DNS, ICMP), VLAN segmentation, ACL enforcement, and traffic analysis.",
      icon: "Network"
    },
    {
      title: "Incident Detection & Response",
      desc: "Analyzing authentication anomalies, brute force signatures, suspicious endpoint behavior, and post-incident investigation.",
      icon: "Search"
    },
    {
      title: "Web Application Security",
      desc: "Auditing SSL/TLS configs, validating HTTP security headers (CSP, HSTS), OWASP ZAP automated analysis, and vulnerability remediation.",
      icon: "Globe"
    }
  ],

  journeyTimeline: [
    {
      step: 1,
      title: "Computer Engineering Foundation",
      institution: "Far Western University",
      description: "Rigorous training in computer architecture, operating systems, data structures, and computer networking principles.",
      tags: ["Operating Systems", "Computer Architecture", "Algorithms", "C / C++"],
      status: "completed"
    },
    {
      step: 2,
      title: "Networking & Protocol Fundamentals",
      institution: "Self-Directed & Academic Labs",
      description: "Hands-on study of the OSI and TCP/IP models, packet lifecycle, subnetting, DNS resolution, and routing mechanics.",
      tags: ["TCP/IP", "Wireshark", "Subnetting", "DNS / DHCP"],
      status: "completed"
    },
    {
      step: 3,
      title: "Linux & Windows Systems Security",
      institution: "Lab Environments",
      description: "Understanding operating system telemetry, Windows Event Viewer (Security Log IDs 4624/4625), Linux PAM authentication, and syslog pipelines.",
      tags: ["Kali Linux", "Windows Events", "Syslog", "PAM", "Bash"],
      status: "completed"
    },
    {
      step: 4,
      title: "Security Monitoring & Wazuh SIEM Lab",
      institution: "SOC Lab Project",
      description: "Configured a Wazuh manager and a Windows 10 agent on VirtualBox, created a custom XML detection rule, and analyzed authentication alerts.",
      tags: ["Wazuh Manager", "Custom Rules", "SIEM", "Brute Force Detection"],
      status: "completed"
    },
    {
      step: 5,
      title: "Network Security & Packet Tooling",
      institution: "Hands-on Project Development",
      description: "Engineered Python socket-level packet sniffer and implemented enterprise VLAN segmentation and ACL security in Cisco Packet Tracer.",
      tags: ["Raw Sockets", "Scapy", "VLANs", "802.1Q", "ACLs"],
      status: "completed"
    },
    // TODO(puja): state whether NitiShield was solo or a team project and your specific role
    {
      step: 6,
      title: "Web Security & Vulnerability Assessment",
      institution: "NitiShield AI Platform",
      description: "Engineered automated security scanner evaluating SSL ciphers, TLS configurations, security headers, and integrating OWASP ZAP API with Celery queues.",
      tags: ["OWASP ZAP", "SSL/TLS", "CSP/HSTS", "Celery", "Flask"],
      status: "completed"
    },
    {
      step: 7,
      title: "Virtual SOC Analyst Trainee Program",
      institution: "TechBiz Academy (Remote)",
      description: "Completed a simulation-based program (Aug–Sep 2026) covering alert triage, authentication analysis, log correlation and structured incident reporting.",
      tags: ["Alert Triage", "Log Correlation", "Incident Reporting"],
      status: "completed"
    },
    {
      step: 8,
      title: "SOC Internship & Entry-Level Role",
      institution: "Primary Immediate Target",
      description: "Actively seeking a SOC Analyst trainee or internship opportunity to apply alert analysis, log triage, and defensive operations in a production environment.",
      tags: ["Alert Triage", "Ticket Lifecycle", "Incident Response", "Shift Operations"],
      status: "current"
    },
    {
      step: 9,
      title: "Advanced Network Security & Threat Hunting",
      institution: "Upcoming Specialization",
      description: "Deep dive into network forensics, Zeek/Suricata IDS/IPS deployments, advanced packet dissection, and perimeter defense strategies.",
      tags: ["Suricata", "Zeek", "Threat Hunting", "PCAP Forensics"],
      status: "future"
    },
    {
      step: 10,
      title: "AI Security & Adversarial Defense",
      institution: "Long-term Research Direction",
      description: "Exploring machine learning security, prompt injection defenses, model telemetry monitoring, and AI-augmented security operations.",
      tags: ["AI Security", "Adversarial ML", "Automated Triage", "SOC Copilots"],
      status: "future"
    }
  ]
};
