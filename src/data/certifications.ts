// src/data/certifications.ts

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issuerLogo?: string;
  category: string;
  color: 'green' | 'cyan' | 'amber' | 'purple';
  description: string;
  credentialUrl?: string;
}

export const certifications: Certification[] = [
  {
    id: 'tryhackme-presecurity',
    title: 'Pre Security',
    issuer: 'TryHackMe',
    category: 'Cybersecurity',
    color: 'green',
    description:
      'Foundational cybersecurity learning path covering networking, web fundamentals, and introductory security concepts.',
    credentialUrl: 'https://drive.google.com/file/d/1k-jouL4SdYDeZ9paZbPdxfWwAdwakFUs/view?usp=drivesdk',
  },
  {
    id: 'cisco-intro-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    category: 'Cybersecurity',
    color: 'cyan',
    description:
      'Comprehensive introduction to cybersecurity threats, vulnerabilities, and defense strategies from Cisco Networking Academy.',
    credentialUrl: 'https://drive.google.com/file/d/1KkFOCA9Qrim4H-ucv4fhMnOBt-zVZ0rc/view?usp=drivesdk',
  },
  {
    id: 'forage-cybersecurity-analyst',
    title: 'Cybersecurity Analyst Job Simulation',
    issuer: 'Forage',
    category: 'Security Analysis',
    color: 'amber',
    description:
      'Hands-on job simulation covering real-world cybersecurity analyst tasks including threat analysis and incident response.',
    credentialUrl: 'https://drive.google.com/file/d/1zXlENBsBHXvJ9J5li3tZKVNUCKNg_L_G/view?usp=drivesdk',
  },
  {
    id: 'nptel-ml',
    title: 'Introduction to Machine Learning',
    issuer: 'NPTEL',
    category: 'Machine Learning',
    color: 'green',
    description:
      'NPTEL-certified course covering core machine learning algorithms, model evaluation, and practical applications.',
    credentialUrl: 'https://drive.google.com/file/d/1rgCB-qOI3FgB1vxDSDWZiR5G7zeX4CUd/view?usp=drivesdk',
  },
];
