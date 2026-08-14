// src/data/searchIndex.ts
// Client-side portfolio search index for grep command and command palette

export interface SearchEntry {
  id: string;
  title: string;
  description: string;
  category: string;
  sectionId: string; // maps to DOM section or project id
  action?: 'scroll' | 'open-project' | 'open-modal';
  actionTarget?: string;
  keywords: string[];
}

export const searchIndex: SearchEntry[] = [
  // Projects
  {
    id: 'sentinel-x-main',
    title: 'Sentinel-X',
    description: 'AI-powered insider threat detection platform with real-time endpoint telemetry',
    category: 'Project',
    sectionId: 'projects',
    action: 'open-project',
    actionTarget: 'sentinel-x',
    keywords: [
      'sentinel', 'sentinel-x', 'insider threat', 'endpoint monitoring', 'telemetry', 'rbac', 'iam',
      'behavioral analytics', 'anomaly detection', 'trust scoring', 'risk scoring', 'shap', 'explainability',
      'attack chain', 'threat classification', 'firebase', 'jwt', 'cors', 'rate limiting', 'audit logging',
      'behavioral drift', 'automated investigation', 'security monitoring', 'threat intelligence',
      'ueba', 'entity behavior', 'user behavior',
    ],
  },
  {
    id: 'capscope-main',
    title: 'CapScope',
    description: 'Framework-agnostic AI agent security scanner for MCP tool capability analysis',
    category: 'Project',
    sectionId: 'projects',
    action: 'open-project',
    actionTarget: 'capscope',
    keywords: [
      'capscope', 'mcp', 'mcp security', 'ai agent', 'ai security', 'agent security', 'capability classification',
      'threat modeling', 'least privilege', 'excessive agency', 'trust boundary', 'attack path',
      'sarif', 'langchain', 'langgraph', 'openai', 'rule-based', 'vulnerability', 'risk detection',
      'dangerous capability', 'database access', 'code execution', 'filesystem', 'secret access',
      'destructive actions', 'financial actions', 'external communication',
    ],
  },
  {
    id: 'cancer-ai-main',
    title: 'AI Cancer Prediction System',
    description: 'Cross-platform mobile app for cancer risk pre-screening using ML models',
    category: 'Project',
    sectionId: 'projects',
    action: 'open-project',
    actionTarget: 'cancer-ai',
    keywords: [
      'cancer', 'ai cancer', 'cancer prediction', 'react native', 'mobile', 'flask', 'xgboost',
      'random forest', 'grad-cam', 'firebase', 'healthcare', 'medical', 'prediction', 'ml', 'machine learning',
      'ensemble', 'binary classification', 'hospital', 'geolocation',
    ],
  },
  // Skills
  {
    id: 'skill-python',
    title: 'Python',
    description: 'Primary programming language for security tooling and ML',
    category: 'Skill',
    sectionId: 'skills',
    action: 'scroll',
    actionTarget: 'skills',
    keywords: ['python', 'programming', 'scripting', 'backend'],
  },
  {
    id: 'skill-security',
    title: 'Cybersecurity Skills',
    description: 'SIEM, Log Analysis, Threat Detection, Vulnerability Assessment, OWASP, IAM, RBAC, JWT',
    category: 'Skills',
    sectionId: 'skills',
    action: 'scroll',
    actionTarget: 'skills',
    keywords: [
      'security', 'cybersecurity', 'siem', 'log analysis', 'threat detection', 'vulnerability assessment',
      'owasp', 'iam', 'rbac', 'jwt', 'incident response', 'mitre attck', 'mitre', 'attck',
      'kali linux', 'kali', 'networking', 'computer networking',
    ],
  },
  {
    id: 'skill-tools',
    title: 'Security Tools',
    description: 'Nmap, Wireshark, Burp Suite, Splunk',
    category: 'Skills',
    sectionId: 'skills',
    action: 'scroll',
    actionTarget: 'skills',
    keywords: ['nmap', 'wireshark', 'burp suite', 'burp', 'splunk', 'git', 'postman', 'kali'],
  },
  {
    id: 'skill-ml',
    title: 'Machine Learning',
    description: 'Scikit-learn, XGBoost, Random Forest, Grad-CAM, SHAP',
    category: 'Skills',
    sectionId: 'skills',
    action: 'scroll',
    actionTarget: 'skills',
    keywords: ['machine learning', 'ml', 'scikit-learn', 'xgboost', 'random forest', 'grad-cam', 'shap', 'model'],
  },
  // Labs
  {
    id: 'lab-sql',
    title: 'SQL Injection Analysis',
    description: 'Web application security lab investigating SQL injection vulnerabilities',
    category: 'Security Lab',
    sectionId: 'labs',
    action: 'scroll',
    actionTarget: 'labs',
    keywords: ['sql', 'sql injection', 'sqli', 'web security', 'owasp', 'burp suite', 'dvwa'],
  },
  {
    id: 'lab-xss',
    title: 'XSS Vulnerability Investigation',
    description: 'Cross-site scripting analysis with CSP defense exploration',
    category: 'Security Lab',
    sectionId: 'labs',
    action: 'scroll',
    actionTarget: 'labs',
    keywords: ['xss', 'cross-site scripting', 'csp', 'web security', 'dom', 'reflected', 'stored'],
  },
  {
    id: 'lab-nmap',
    title: 'Network Reconnaissance with Nmap',
    description: 'Network discovery, port scanning, and service enumeration',
    category: 'Security Lab',
    sectionId: 'labs',
    action: 'scroll',
    actionTarget: 'labs',
    keywords: ['nmap', 'reconnaissance', 'network', 'port scanning', 'enumeration', 'mitre attck'],
  },
  {
    id: 'lab-wireshark',
    title: 'Network Traffic Analysis',
    description: 'Packet capture and analysis with Wireshark',
    category: 'Security Lab',
    sectionId: 'labs',
    action: 'scroll',
    actionTarget: 'labs',
    keywords: ['wireshark', 'network traffic', 'packet', 'pcap', 'protocol', 'forensics', 'tcpdump'],
  },
  // Certifications
  {
    id: 'cert-tryhackme',
    title: 'Pre Security — TryHackMe',
    description: 'Foundational cybersecurity certification from TryHackMe',
    category: 'Certification',
    sectionId: 'certifications',
    action: 'scroll',
    actionTarget: 'certifications',
    keywords: ['tryhackme', 'pre security', 'certification', 'cert'],
  },
  {
    id: 'cert-cisco',
    title: 'Introduction to Cybersecurity — Cisco',
    description: 'Cisco Networking Academy cybersecurity certification',
    category: 'Certification',
    sectionId: 'certifications',
    action: 'scroll',
    actionTarget: 'certifications',
    keywords: ['cisco', 'cybersecurity', 'certification', 'networking academy'],
  },
  {
    id: 'cert-forage',
    title: 'Cybersecurity Analyst Simulation — Forage',
    description: 'Job simulation for cybersecurity analyst role',
    category: 'Certification',
    sectionId: 'certifications',
    action: 'scroll',
    actionTarget: 'certifications',
    keywords: ['forage', 'analyst', 'job simulation', 'cybersecurity analyst'],
  },
  {
    id: 'cert-nptel',
    title: 'Introduction to Machine Learning — NPTEL',
    description: 'NPTEL certified machine learning course',
    category: 'Certification',
    sectionId: 'certifications',
    action: 'scroll',
    actionTarget: 'certifications',
    keywords: ['nptel', 'machine learning', 'ml', 'certification'],
  },
  // About / General
  {
    id: 'about-chakradhar',
    title: 'About Chakradhar',
    description: 'Cybersecurity-focused Computer Science graduate — security monitoring, threat detection, web security, AI security',
    category: 'About',
    sectionId: 'about',
    action: 'scroll',
    actionTarget: 'about',
    keywords: [
      'chakradhar', 'somisetty', 'about', 'cybersecurity graduate', 'computer science', 'fresher',
      'sathyabama', 'security monitoring', 'threat detection', 'web security', 'ai security',
      'endpoint security', 'security engineering', 'soc', 'security analyst',
    ],
  },
  {
    id: 'contact-info',
    title: 'Contact',
    description: 'Get in touch — email, GitHub, LinkedIn',
    category: 'Contact',
    sectionId: 'contact',
    action: 'scroll',
    actionTarget: 'contact',
    keywords: ['contact', 'email', 'github', 'linkedin', 'reach out', 'hire', 'connect'],
  },
  {
    id: 'education-info',
    title: 'Education',
    description: 'Sathyabama Institute of Science and Technology — B.E. CSE — GPA 8.2/10',
    category: 'Education',
    sectionId: 'about',
    action: 'scroll',
    actionTarget: 'about',
    keywords: ['sathyabama', 'education', 'computer science', 'engineering', 'gpa', 'btech', 'be'],
  },
];

// Search function
export interface SearchResult {
  entry: SearchEntry;
  score: number;
}

export function searchPortfolio(query: string): SearchResult[] {
  if (!query.trim()) return [];

  const q = query.toLowerCase().trim();

  const results = searchIndex
    .map((entry) => {
      let score = 0;

      // Check title
      if (entry.title.toLowerCase().includes(q)) score += 10;
      // Check description
      if (entry.description.toLowerCase().includes(q)) score += 5;
      // Check keywords
      for (const kw of entry.keywords) {
        if (kw.includes(q)) score += 3;
        if (kw === q) score += 5;
      }
      // Check category
      if (entry.category.toLowerCase().includes(q)) score += 2;

      return { entry, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);

  return results;
}
