// src/data/projects.ts
// Source of truth: Somisetty Chakradhar's resume

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  tags: string[];
  summary: string;
  highlights: string[];
  securityFeatures?: string[];
  techStack: string[];
  category: 'featured' | 'other';
  githubUrl?: string;
  caseStudyAvailable: boolean;
  pipeline?: PipelineStep[];
  color: 'green' | 'cyan' | 'amber';
}

export interface PipelineStep {
  label: string;
  description: string;
  icon?: string;
}

export const projects: Project[] = [
  {
    id: 'sentinel-x',
    title: 'Sentinel-X',
    subtitle: 'Endpoint Monitoring · Insider Threat Detection · Threat Intelligence · RBAC · IAM',
    period: 'Mar 2026 – Jul 2026',
    tags: [
      'Endpoint Monitoring',
      'Insider Threat Detection',
      'Threat Intelligence',
      'RBAC',
      'IAM',
      'Behavioral Analytics',
      'Anomaly Detection',
      'SHAP Explainability',
      'JWT',
      'Firebase Auth',
    ],
    summary:
      'An AI-powered insider threat detection platform using real-time endpoint telemetry, behavioral analytics, anomaly detection, trust scoring, and security event monitoring to identify suspicious user activity.',
    highlights: [
      'Built an AI-powered insider threat detection platform using real-time endpoint telemetry, behavioral analytics, anomaly detection, trust scoring, and security event monitoring to identify suspicious user activity.',
      'Implemented security intelligence capabilities including attack-chain prediction, risk scoring, SHAP-based explainability, behavioral drift analysis, threat classification, and automated investigation workflows.',
      'Applied enterprise security controls including Firebase Authentication, RBAC/role-based authorization, JWT verification, CORS protection, security headers, API rate limiting, audit logging, and secure telemetry ingestion.',
    ],
    securityFeatures: [
      'Firebase Authentication',
      'JWT Verification',
      'CORS Protection',
      'Security Headers',
      'API Rate Limiting',
      'Audit Logging',
      'Secure Telemetry Ingestion',
      'RBAC / Role-Based Authorization',
      'IAM',
      'Trust Scoring',
      'Attack-Chain Prediction',
      'Behavioral Drift Analysis',
      'SHAP Explainability',
      'Risk Scoring',
      'Threat Classification',
      'Anomaly Detection',
      'Automated Investigation',
    ],
    techStack: ['Python', 'Node.js', 'Firebase', 'Scikit-learn', 'XGBoost', 'SHAP', 'REST APIs', 'JWT', 'Kali Linux'],
    category: 'featured',
    caseStudyAvailable: true,
    color: 'green',
    githubUrl: 'https://github.com/CHAKRADHAR-2/Sentinel-X',
    pipeline: [
      { label: 'ENDPOINT', description: 'Real-time telemetry collection from monitored endpoints' },
      { label: 'TELEMETRY', description: 'Secure ingestion and normalization of endpoint data streams' },
      { label: 'EVENT PROCESSING', description: 'Security event parsing, filtering, and enrichment' },
      { label: 'BEHAVIOR ANALYSIS', description: 'Behavioral profiling and drift detection per user/entity' },
      { label: 'ANOMALY DETECTION', description: 'ML-based anomaly detection using ensemble models' },
      { label: 'RISK SCORING', description: 'Trust scoring and risk quantification with SHAP explainability' },
      { label: 'THREAT CLASSIFICATION', description: 'Attack-chain prediction and threat category classification' },
      { label: 'INVESTIGATION', description: 'Automated investigation workflows and audit logging' },
    ],
  },
  {
    id: 'capscope',
    title: 'CapScope',
    subtitle: 'Vulnerability/Risk Detection · MCP Security · Threat Modeling · Least-Privilege Analysis',
    period: '2026',
    tags: [
      'MCP Security',
      'AI Agent Security',
      'Threat Modeling',
      'Least-Privilege Analysis',
      'SARIF',
      'Capability Classification',
      'Attack Path Analysis',
      'Trust Boundary',
    ],
    summary:
      'An open-source, framework-agnostic security scanner that statically discovers AI-agent tools and classifies their capabilities, including database access, code execution, filesystem operations, secret access, destructive actions, financial actions, and external communication.',
    highlights: [
      'Built an open-source, framework-agnostic security scanner that statically discovers AI-agent tools and classifies their capabilities, including database access, code execution, filesystem operations, secret access, destructive actions, financial actions, and external communication.',
      'Implemented security analysis for dangerous capability combinations, attack paths, excessive agency, least privilege, and trust-boundary crossings, with rule-based risk detection, SARIF/HTML/JSON reporting, and validation against real-world OpenAI Agents SDK, LangChain/LangGraph, and MCP projects.',
    ],
    securityFeatures: [
      'AI-Agent Tool Discovery',
      'Capability Classification',
      'Database Access Detection',
      'Code Execution Analysis',
      'Filesystem Operations',
      'Secret Access Detection',
      'Destructive Action Detection',
      'Financial Action Detection',
      'External Communication',
      'Dangerous Capability Combinations',
      'Attack Path Analysis',
      'Excessive Agency Detection',
      'Least Privilege Analysis',
      'Trust-Boundary Crossings',
      'Rule-Based Risk Detection',
      'SARIF Reporting',
      'HTML Reporting',
      'JSON Reporting',
    ],
    techStack: ['Python', 'AST Analysis', 'SARIF', 'LangChain', 'OpenAI Agents SDK', 'MCP', 'Rule Engine'],
    category: 'featured',
    caseStudyAvailable: true,
    color: 'cyan',
    githubUrl: 'https://github.com/CHAKRADHAR-2/capscope',
    pipeline: [
      { label: 'AI AGENT', description: 'Target AI agent system under analysis (LangChain, OpenAI SDK, MCP)' },
      { label: 'TOOL DISCOVERY', description: 'Static analysis to enumerate all agent tools and capabilities' },
      { label: 'CAPABILITY CLASSIFICATION', description: 'Classify each tool: DB access, code exec, secrets, filesystem, etc.' },
      { label: 'TRUST BOUNDARIES', description: 'Map trust-boundary crossings and privilege escalation paths' },
      { label: 'RISK ANALYSIS', description: 'Rule-based risk detection for dangerous capability combinations' },
      { label: 'ATTACK PATH', description: 'Identify attack paths, excessive agency, and least-privilege violations' },
      { label: 'SECURITY REPORT', description: 'Generate SARIF, HTML, and JSON security reports' },
    ],
  },
  {
    id: 'cancer-ai',
    title: 'AI Cancer Prediction System',
    subtitle: 'AI/ML · Python Flask · Firebase · XGBoost · Random Forest',
    period: 'Jun 2025 – Feb 2026',
    tags: [
      'React Native',
      'Python Flask',
      'Firebase',
      'XGBoost',
      'Random Forest',
      'Grad-CAM',
      'REST API',
      'Mobile',
      'Healthcare',
    ],
    summary:
      'A cross-platform mobile application for real-time cancer risk pre-screening using structured patient health inputs, ensemble ML models, and Grad-CAM visualization.',
    highlights: [
      'Architected a cross-platform mobile application in React Native connected to a Python Flask REST API backend, enabling real-time cancer risk pre-screening based on structured patient health inputs.',
      'Trained and integrated ensemble ML models (Random Forest and XGBoost) for binary risk classification; applied Grad-CAM visualization on medical images to produce human-interpretable prediction heatmaps.',
      'Designed and implemented Firebase-based user authentication, secure health data storage, geolocation-based hospital discovery, and doctor appointment booking — delivering a complete healthcare application workflow.',
    ],
    securityFeatures: [
      'Firebase Authentication',
      'Secure Health Data Storage',
      'REST API with Authentication',
      'Geolocation-based hospital discovery',
    ],
    techStack: ['React Native', 'Python Flask', 'Firebase', 'XGBoost', 'Random Forest', 'Grad-CAM', 'REST APIs', 'Scikit-learn'],
    category: 'other',
    caseStudyAvailable: true,
    color: 'amber',
    githubUrl: 'https://github.com/CHAKRADHAR-2/AI-Cancer-Prediction-System-Final',
    pipeline: [],
  },
];

export const getProjectById = (id: string): Project | undefined =>
  projects.find((p) => p.id === id);
