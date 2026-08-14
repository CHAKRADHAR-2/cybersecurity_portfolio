// src/data/skills.ts

export interface SkillCategory {
  id: string;
  label: string;
  color: 'green' | 'cyan' | 'amber' | 'purple';
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    color: 'green',
    skills: [
      'Kali Linux',
      'SQL Injection',
      'Computer Networking',
      'SIEM',
      'Log Analysis',
      'Incident Response',
      'Threat Detection',
      'Vulnerability Assessment',
      'Web Security',
      'OWASP Top 10',
      'IAM',
      'RBAC',
      'JWT',
      'Security Monitoring',
      'MITRE ATT&CK',
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    color: 'cyan',
    skills: [
      'Nmap',
      'Wireshark',
      'Burp Suite',
      'Splunk',
      'Git',
      'GitHub',
      'VS Code',
      'Postman',
      'Vercel',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    color: 'amber',
    skills: [
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Firebase Realtime Database',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    color: 'purple',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React Native',
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    color: 'green',
    skills: [
      'Python',
      'Node.js',
      'Express.js',
      'REST APIs',
    ],
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    color: 'cyan',
    skills: [
      'Scikit-learn',
      'XGBoost',
      'Random Forest',
      'Grad-CAM',
      'Model Integration',
      'SHAP',
    ],
  },
];

export const allSkills = skillCategories.flatMap((cat) =>
  cat.skills.map((skill) => ({ skill, category: cat.label, categoryId: cat.id }))
);
