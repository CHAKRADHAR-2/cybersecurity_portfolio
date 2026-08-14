// src/data/writeups.ts

export type WriteupStatus = 'published' | 'planned';

export interface Writeup {
  id: string;
  title: string;
  category: string;
  summary: string;
  topics: string[];
  status: WriteupStatus;
  color: 'green' | 'cyan' | 'amber';
  estimatedRead?: string;
}

export const writeups: Writeup[] = [
  {
    id: 'sql-injection-writeup',
    title: 'SQL Injection: From Detection to Defense',
    category: 'Web Application Security',
    summary:
      'A technical analysis of SQL injection attack vectors, payload techniques, and parameterized query defenses based on hands-on lab investigation.',
    topics: ['OWASP A03', 'SQLi', 'Burp Suite', 'Parameterized Queries', 'Input Validation'],
    status: 'planned',
    color: 'green',
    estimatedRead: '8 min read',
  },
  {
    id: 'xss-writeup',
    title: 'Understanding Cross-Site Scripting (XSS)',
    category: 'Web Application Security',
    summary:
      'Investigation of reflected, stored, and DOM-based XSS attack types with analysis of Content Security Policy as a primary defense mechanism.',
    topics: ['XSS', 'CSP', 'DOM Security', 'OWASP Top 10', 'Session Hijacking'],
    status: 'planned',
    color: 'green',
    estimatedRead: '7 min read',
  },
  {
    id: 'nmap-recon-writeup',
    title: 'Network Reconnaissance: Nmap Techniques',
    category: 'Network Security',
    summary:
      'Practical guide to network discovery, port scanning, OS fingerprinting, and service enumeration using Nmap from an analyst perspective.',
    topics: ['Nmap', 'Network Discovery', 'Port Scanning', 'MITRE ATT&CK', 'Reconnaissance'],
    status: 'planned',
    color: 'cyan',
    estimatedRead: '6 min read',
  },
  {
    id: 'endpoint-telemetry-writeup',
    title: 'Building an Endpoint Telemetry Pipeline',
    category: 'Endpoint Security',
    summary:
      'Technical deep-dive into designing a real-time endpoint telemetry ingestion system, behavioral baseline profiling, and anomaly detection using ML.',
    topics: ['Endpoint Security', 'Telemetry', 'UEBA', 'Behavioral Analytics', 'Anomaly Detection'],
    status: 'planned',
    color: 'green',
    estimatedRead: '12 min read',
  },
  {
    id: 'ai-agent-security-writeup',
    title: 'AI Agent Security: Analyzing MCP Tool Capabilities',
    category: 'AI Security',
    summary:
      'Analysis of the MCP (Model Context Protocol) security landscape, dangerous capability combinations, and how CapScope addresses least-privilege violations in AI systems.',
    topics: ['MCP Security', 'AI Agents', 'Least Privilege', 'Capability Analysis', 'Trust Boundaries'],
    status: 'planned',
    color: 'cyan',
    estimatedRead: '10 min read',
  },
  {
    id: 'insider-threat-writeup',
    title: 'Insider Threat Detection with Behavioral Analytics',
    category: 'Threat Detection',
    summary:
      'Technical writeup on how Sentinel-X approaches insider threat detection through behavioral drift analysis, trust scoring, and SHAP-based explainability.',
    topics: ['Insider Threats', 'UEBA', 'SHAP', 'Behavioral Drift', 'Trust Scoring', 'Sentinel-X'],
    status: 'planned',
    color: 'amber',
    estimatedRead: '11 min read',
  },
];
