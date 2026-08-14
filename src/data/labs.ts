// src/data/labs.ts

export interface Lab {
  id: string;
  title: string;
  category: string;
  environment: string;
  tools: string[];
  objective: string;
  investigation: string;
  learning: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  color: 'green' | 'cyan' | 'amber';
  status: 'completed' | 'in-progress' | 'planned';
}

export const labs: Lab[] = [
  {
    id: 'sql-injection',
    title: 'SQL Injection Analysis',
    category: 'Web Application Security',
    environment: 'Kali Linux / DVWA / MySQL',
    tools: ['Burp Suite', 'SQLMap', 'MySQL', 'DVWA'],
    objective: 'Understand and demonstrate SQL injection vulnerabilities in web applications and analyze defense mechanisms.',
    investigation:
      'Investigated classic and blind SQL injection techniques against deliberately vulnerable web applications. Analyzed how unsanitized input reaches database queries and explored parameterized queries as mitigations.',
    learning:
      'Gained deep understanding of OWASP A03:2021 injection vulnerabilities, input validation, and parameterized query defenses.',
    difficulty: 'Intermediate',
    color: 'green',
    status: 'completed',
  },
  {
    id: 'xss-investigation',
    title: 'XSS Vulnerability Investigation',
    category: 'Web Application Security',
    environment: 'Kali Linux / DVWA / Browser DevTools',
    tools: ['Burp Suite', 'Browser DevTools', 'DVWA'],
    objective: 'Investigate reflected, stored, and DOM-based XSS vulnerabilities and analyze Content Security Policy defenses.',
    investigation:
      'Explored reflected and stored XSS attack vectors in web applications. Analyzed payload injection, session hijacking risks, and CSP header implementation as a primary defense mechanism.',
    learning:
      'Developed understanding of client-side injection attacks, output encoding, and OWASP Top 10 web security practices.',
    difficulty: 'Intermediate',
    color: 'green',
    status: 'completed',
  },
  {
    id: 'nmap-recon',
    title: 'Network Reconnaissance with Nmap',
    category: 'Network Security',
    environment: 'Kali Linux / Local Lab Network',
    tools: ['Nmap', 'Kali Linux'],
    objective: 'Perform systematic network discovery, port scanning, and service enumeration using Nmap.',
    investigation:
      'Conducted host discovery, TCP/UDP port scanning, OS fingerprinting, and service version detection. Analyzed how reconnaissance is the first phase of the attack lifecycle.',
    learning:
      'Gained hands-on experience with network enumeration techniques aligned with MITRE ATT&CK reconnaissance tactics.',
    difficulty: 'Beginner',
    color: 'cyan',
    status: 'completed',
  },
  {
    id: 'wireshark-traffic',
    title: 'Network Traffic Analysis with Wireshark',
    category: 'Network Security',
    environment: 'Kali Linux / Wireshark',
    tools: ['Wireshark', 'tcpdump', 'Kali Linux'],
    objective: 'Capture and analyze network traffic to identify protocols, anomalies, and suspicious patterns.',
    investigation:
      'Captured live network traffic and analyzed HTTP, DNS, TCP handshakes, and ARP packets. Investigated unencrypted credential transmission and cleartext protocol risks.',
    learning:
      'Built practical network forensics skills including packet filtering, protocol dissection, and identifying suspicious communication patterns.',
    difficulty: 'Intermediate',
    color: 'cyan',
    status: 'completed',
  },
  {
    id: 'kali-security-env',
    title: 'Security Testing Environment Setup',
    category: 'Security Environment',
    environment: 'Kali Linux / VirtualBox',
    tools: ['Kali Linux', 'VirtualBox', 'Metasploitable'],
    objective: 'Build and configure an isolated security testing lab environment for safe vulnerability research.',
    investigation:
      'Set up isolated virtual networks with intentionally vulnerable targets, configured security tools, and established safe testing protocols.',
    learning:
      'Understood the importance of isolated lab environments, safe security research practices, and responsible disclosure principles.',
    difficulty: 'Beginner',
    color: 'amber',
    status: 'completed',
  },
  {
    id: 'endpoint-telemetry',
    title: 'Endpoint Telemetry & Behavioral Analysis',
    category: 'Endpoint Security',
    environment: 'Custom Security Platform (Sentinel-X)',
    tools: ['Python', 'REST APIs', 'Scikit-learn', 'Firebase'],
    objective: 'Design and implement an endpoint telemetry collection and behavioral analysis pipeline.',
    investigation:
      'Built real-time telemetry ingestion, normalized security events, profiled user behavior baselines, and detected anomalies using ML models with SHAP explainability.',
    learning:
      'Developed deep understanding of UEBA (User and Entity Behavior Analytics) concepts and insider threat detection architecture.',
    difficulty: 'Advanced',
    color: 'green',
    status: 'completed',
  },
];
