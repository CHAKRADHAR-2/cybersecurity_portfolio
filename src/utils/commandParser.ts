// src/utils/commandParser.ts
// Safe terminal command interpreter — NEVER executes shell commands

import { searchPortfolio } from '../data/searchIndex';
import { skillCategories } from '../data/skills';
import { certifications } from '../data/certifications';
import { labs } from '../data/labs';
import { writeups } from '../data/writeups';
import { projects } from '../data/projects';

export interface CommandOutput {
  lines: TerminalLine[];
  action?: TerminalAction;
}

export interface TerminalLine {
  text: string;
  type: 'normal' | 'success' | 'error' | 'warning' | 'accent' | 'dim' | 'header' | 'separator';
}

export interface TerminalAction {
  type: 'scroll' | 'open-project' | 'navigate';
  target: string;
}

function line(text: string, type: TerminalLine['type'] = 'normal'): TerminalLine {
  return { text, type };
}

const T = {
  normal: (t: string) => line(t, 'normal'),
  success: (t: string) => line(t, 'success'),
  error: (t: string) => line(t, 'error'),
  warning: (t: string) => line(t, 'warning'),
  accent: (t: string) => line(t, 'accent'),
  dim: (t: string) => line(t, 'dim'),
  header: (t: string) => line(t, 'header'),
  sep: () => line('─'.repeat(48), 'dim'),
  blank: () => line('', 'normal'),
};

// ============================================================
// COMMAND HANDLERS
// ============================================================

const handlers: Record<string, (args: string[]) => CommandOutput> = {
  help: () => ({
    lines: [
      T.header('╔════════════════════════════════════════════╗'),
      T.header('║          AVAILABLE COMMANDS                ║'),
      T.header('╚════════════════════════════════════════════╝'),
      T.blank(),
      T.accent('  NAVIGATION'),
      T.normal('  whoami          Who is Chakradhar?'),
      T.normal('  about           Professional background'),
      T.normal('  skills          Technical skill set'),
      T.normal('  projects        Featured project index'),
      T.normal('  labs            Security labs'),
      T.normal('  writeups        Technical write-ups'),
      T.normal('  certs           Certifications'),
      T.normal('  resume          Resume information'),
      T.normal('  contact         Get in touch'),
      T.blank(),
      T.accent('  SYSTEM'),
      T.normal('  ls              List portfolio contents'),
      T.normal('  pwd             Current directory'),
      T.normal('  cat <file>      Read a file'),
      T.normal('  neofetch        System information'),
      T.normal('  status          Portfolio status'),
      T.normal('  history         Command history'),
      T.normal('  clear           Clear terminal'),
      T.blank(),
      T.accent('  SEARCH'),
      T.normal('  grep "<term>"   Search portfolio index'),
      T.blank(),
      T.accent('  OPEN'),
      T.normal('  open sentinel-x      Open Sentinel-X case study'),
      T.normal('  open capscope        Open CapScope case study'),
      T.normal('  open cancer-ai       Open AI Cancer project'),
      T.normal('  github               Open GitHub profile'),
      T.normal('  linkedin             Open LinkedIn profile'),
      T.blank(),
      T.accent('  ALIASES'),
      T.normal('  ?                    → help'),
      T.normal('  cd <section>         → navigate to section'),
      T.normal('  view <project>       → open project'),
      T.blank(),
      T.dim('  Tip: Use ↑/↓ to navigate history'),
      T.dim('  Tip: Press Tab to autocomplete'),
      T.dim('  Tip: Ctrl+K for command palette'),
    ],
  }),

  whoami: () => ({
    lines: [
      T.blank(),
      T.header('╔════════════════════════════════════════════╗'),
      T.header('║          IDENTITY PROFILE                  ║'),
      T.header('╚════════════════════════════════════════════╝'),
      T.blank(),
      T.accent('  Name:    Somisetty Chakradhar'),
      T.normal('  Role:    Cybersecurity-focused Computer Science Graduate'),
      T.blank(),
      T.accent('  Focus Areas:'),
      T.normal('    ▸  Security Monitoring & Threat Detection'),
      T.normal('    ▸  Endpoint Telemetry & Behavioral Analytics'),
      T.normal('    ▸  Web Application Security (OWASP)'),
      T.normal('    ▸  AI Agent Security (MCP / LangChain)'),
      T.normal('    ▸  IAM / RBAC / JWT Security'),
      T.normal('    ▸  Vulnerability Assessment'),
      T.normal('    ▸  Security Engineering'),
      T.blank(),
      T.accent('  Education:'),
      T.normal('    B.E. Computer Science — Sathyabama Institute'),
      T.normal('    GPA: 8.2 / 10  |  2022–2026'),
      T.blank(),
      T.success('  Status:  Open to cybersecurity opportunities'),
      T.blank(),
    ],
  }),

  about: () => ({
    lines: [
      T.blank(),
      T.header('╔════════════════════════════════════════════╗'),
      T.header('║            ABOUT CHAKRADHAR               ║'),
      T.header('╚════════════════════════════════════════════╝'),
      T.blank(),
      T.normal('  Cybersecurity-focused Computer Science graduate with'),
      T.normal('  hands-on experience in security monitoring, endpoint'),
      T.normal('  telemetry, vulnerability assessment, and web application'),
      T.normal('  security.'),
      T.blank(),
      T.normal('  Skilled in security event analysis, threat detection,'),
      T.normal('  and implementing controls using Kali Linux, Nmap,'),
      T.normal('  Wireshark, Burp Suite, SIEM, and OWASP practices.'),
      T.blank(),
      T.normal('  Experienced in building security-focused platforms'),
      T.normal('  involving anomaly detection, behavioral analytics,'),
      T.normal('  threat intelligence, RBAC, IAM, and secure API design.'),
      T.blank(),
      T.success('  Building secure systems. Hunting threats.'),
      T.success('  Turning telemetry into intelligence.'),
      T.blank(),
    ],
    action: { type: 'scroll', target: 'about' },
  }),

  skills: () => ({
    lines: [
      T.blank(),
      T.header('╔════════════════════════════════════════════╗'),
      T.header('║           TECHNICAL SKILL SET              ║'),
      T.header('╚════════════════════════════════════════════╝'),
      T.blank(),
      ...skillCategories.flatMap((cat) => [
        T.accent(`  [${cat.label.toUpperCase()}]`),
        T.normal('  ' + cat.skills.join('  ·  ')),
        T.blank(),
      ]),
    ],
    action: { type: 'scroll', target: 'skills' },
  }),

  projects: () => ({
    lines: [
      T.blank(),
      T.header('╔════════════════════════════════════════════╗'),
      T.header('║           FEATURED PROJECTS                ║'),
      T.header('╚════════════════════════════════════════════╝'),
      T.blank(),
      T.accent('  01  SENTINEL-X'),
      T.normal('      Endpoint Monitoring · Insider Threat Detection'),
      T.normal('      Threat Intelligence · RBAC · IAM · ML/AI'),
      T.normal('      Period: Mar 2026 – Jul 2026'),
      T.blank(),
      T.accent('  02  CAPSCOPE'),
      T.normal('      MCP Security · AI Agent Tool Discovery'),
      T.normal('      Capability Classification · Threat Modeling'),
      T.normal('      Least-Privilege Analysis · SARIF Reporting'),
      T.blank(),
      T.dim('  ── OTHER TECHNICAL PROJECTS ──────────────'),
      T.blank(),
      T.normal('  03  AI CANCER PREDICTION SYSTEM'),
      T.normal('      React Native · Python Flask · XGBoost · Firebase'),
      T.normal('      Grad-CAM · REST API · Healthcare ML'),
      T.blank(),
      T.dim('  Use: open sentinel-x   → Sentinel-X case study'),
      T.dim('  Use: open capscope     → CapScope case study'),
      T.dim('  Use: open cancer-ai    → AI Cancer project'),
      T.blank(),
    ],
    action: { type: 'scroll', target: 'projects' },
  }),

  labs: () => ({
    lines: [
      T.blank(),
      T.header('╔════════════════════════════════════════════╗'),
      T.header('║           SECURITY LABS                    ║'),
      T.header('╚════════════════════════════════════════════╝'),
      T.blank(),
      T.accent('  Web Application Security'),
      ...labs
        .filter((l) => l.category === 'Web Application Security')
        .map((l) => T.normal(`    ▸  ${l.title}`)),
      T.blank(),
      T.accent('  Network Security'),
      ...labs
        .filter((l) => l.category === 'Network Security')
        .map((l) => T.normal(`    ▸  ${l.title}`)),
      T.blank(),
      T.accent('  Endpoint Security'),
      ...labs
        .filter((l) => l.category === 'Endpoint Security')
        .map((l) => T.normal(`    ▸  ${l.title}`)),
      T.blank(),
      T.accent('  Security Environment'),
      ...labs
        .filter((l) => l.category === 'Security Environment')
        .map((l) => T.normal(`    ▸  ${l.title}`)),
      T.blank(),
    ],
    action: { type: 'scroll', target: 'labs' },
  }),

  writeups: () => ({
    lines: [
      T.blank(),
      T.header('╔════════════════════════════════════════════╗'),
      T.header('║         SECURITY WRITE-UPS                 ║'),
      T.header('╚════════════════════════════════════════════╝'),
      T.blank(),
      ...writeups.map((w, i) => {
        const badge = w.status === 'published' ? '[PUBLISHED]' : '[PLANNED]';
        return T.normal(`  ${String(i + 1).padStart(2, '0')}  ${w.title}  ${badge}`);
      }),
      T.blank(),
      T.dim('  Note: Planned write-ups are in preparation.'),
      T.blank(),
    ],
    action: { type: 'scroll', target: 'writeups' },
  }),

  certs: () => ({
    lines: [
      T.blank(),
      T.header('╔════════════════════════════════════════════╗'),
      T.header('║           CERTIFICATIONS                   ║'),
      T.header('╚════════════════════════════════════════════╝'),
      T.blank(),
      ...certifications.map((c, i) =>
        T.normal(`  ${String(i + 1).padStart(2, '0')}  ${c.title.padEnd(36)} — ${c.issuer}`)
      ),
      T.blank(),
    ],
    action: { type: 'scroll', target: 'certifications' },
  }),

  resume: () => ({
    lines: [
      T.blank(),
      T.accent('  RESUME'),
      T.sep(),
      T.normal('  Somisetty Chakradhar'),
      T.normal('  B.E. Computer Science — Sathyabama Institute, 2022–2026'),
      T.normal('  GPA: 8.2 / 10'),
      T.blank(),
      T.normal('  Email:    luckysomisetty17427@gmail.com'),
      T.normal('  GitHub:   github.com/CHAKRADHAR-2'),
      T.normal('  LinkedIn: linkedin.com/in/chakradhar-somisetty'),
      T.blank(),
      T.success('  [DOWNLOAD] Click "Download Resume" in the navigation'),
      T.dim('  or visit the Contact section below.'),
      T.blank(),
    ],
    action: { type: 'scroll', target: 'contact' },
  }),

  contact: () => ({
    lines: [
      T.blank(),
      T.header('╔════════════════════════════════════════════╗'),
      T.header('║           CONTACT INFORMATION              ║'),
      T.header('╚════════════════════════════════════════════╝'),
      T.blank(),
      T.accent('  Email:    luckysomisetty17427@gmail.com'),
      T.normal('  Phone:    +91-9392734699'),
      T.accent('  GitHub:   github.com/CHAKRADHAR-2'),
      T.accent('  LinkedIn: linkedin.com/in/chakradhar-somisetty'),
      T.normal('  Web:      chakradhar.vercel.app'),
      T.blank(),
      T.success('  Status:   Open to cybersecurity opportunities'),
      T.blank(),
    ],
    action: { type: 'scroll', target: 'contact' },
  }),

  github: () => ({
    lines: [
      T.accent('  Opening GitHub profile...'),
      T.normal('  github.com/CHAKRADHAR-2'),
      T.blank(),
    ],
    action: { type: 'navigate', target: 'https://github.com/CHAKRADHAR-2' },
  }),

  linkedin: () => ({
    lines: [
      T.accent('  Opening LinkedIn profile...'),
      T.normal('  linkedin.com/in/chakradhar-somisetty'),
      T.blank(),
    ],
    action: { type: 'navigate', target: 'https://linkedin.com/in/chakradhar-somisetty' },
  }),

  ls: () => ({
    lines: [
      T.blank(),
      T.dim('  total 8'),
      T.accent('  drwxr-xr-x  projects/'),
      T.accent('  drwxr-xr-x  security-labs/'),
      T.accent('  drwxr-xr-x  writeups/'),
      T.accent('  drwxr-xr-x  certifications/'),
      T.normal('  -rw-r--r--  about.txt'),
      T.normal('  -rw-r--r--  skills.txt'),
      T.normal('  -rw-r--r--  resume.pdf'),
      T.normal('  -rw-r--r--  sentinel-x.txt'),
      T.normal('  -rw-r--r--  capscope.txt'),
      T.normal('  -rw-r--r--  cancer-ai.txt'),
      T.blank(),
    ],
  }),

  pwd: () => ({
    lines: [T.accent('  /home/visitor/chakradhar-portfolio'), T.blank()],
  }),

  status: () => ({
    lines: [
      T.blank(),
      T.header('╔════════════════════════════════════════════╗'),
      T.header('║           SYSTEM STATUS                    ║'),
      T.header('╚════════════════════════════════════════════╝'),
      T.blank(),
      T.success('  Portfolio        [ONLINE]'),
      T.success('  Projects         [INDEXED]'),
      T.success('  Security Labs    [AVAILABLE]'),
      T.success('  Write-ups        [AVAILABLE]'),
      T.success('  Resume           [READY]'),
      T.success('  Contact          [OPEN]'),
      T.success('  GitHub           [ACCESSIBLE]'),
      T.success('  LinkedIn         [ACCESSIBLE]'),
      T.blank(),
      T.dim('  Note: This is a portfolio interface, not a live SOC.'),
      T.blank(),
    ],
  }),

  neofetch: () => ({
    lines: [
      T.blank(),
      T.accent('        ╔══════════════════════════════╗'),
      T.accent('        ║    CHAKRADHAR PORTFOLIO OS   ║'),
      T.accent('        ╚══════════════════════════════╝'),
      T.blank(),
      T.header('  ██████╗ ██████╗ ███████╗ '),
      T.header('  ██╔════╝██╔══██╗██╔════╝ '),
      T.header('  ██║     ██████╔╝███████╗ '),
      T.header('  ██║     ██╔══██╗╚════██║ '),
      T.header('  ╚██████╗██║  ██║███████║ '),
      T.header('   ╚═════╝╚═╝  ╚═╝╚══════╝ '),
      T.blank(),
      T.accent('  OS:         CyberSec Portfolio OS v1.0'),
      T.normal('  Kernel:     Security Engineering'),
      T.normal('  Shell:      portfolio-terminal'),
      T.normal('  Host:       Somisetty Chakradhar'),
      T.normal('  Education:  B.E. CSE — Sathyabama Institute'),
      T.normal('  GPA:        8.2 / 10'),
      T.blank(),
      T.accent('  Focus:      Threat Detection / Endpoint Security'),
      T.accent('  Projects:   03 Featured'),
      T.accent('  Labs:       Security Research & Investigation'),
      T.blank(),
      T.success('  Status:     ONLINE — Open to Opportunities'),
      T.blank(),
    ],
  }),

  clear: () => ({ lines: [] }),
  history: () => ({ lines: [] }), // handled by hook

  // Easter eggs
  hack: () => ({
    lines: [
      T.blank(),
      T.warning('  Nice try, Analyst.'),
      T.blank(),
      T.normal('  This terminal is sandboxed.'),
      T.normal('  No remote shell. No system access. No exec().'),
      T.blank(),
      T.dim("  Try 'help' instead."),
      T.blank(),
    ],
  }),

  exit: () => ({
    lines: [
      T.blank(),
      T.accent('  There is no exit.'),
      T.dim('  You are already inside the portfolio.'),
      T.blank(),
    ],
  }),

  matrix: () => ({
    lines: [
      T.blank(),
      T.dim('  We know what you were expecting.'),
      T.blank(),
      T.normal('  This portfolio is about real security engineering.'),
      T.normal("  Not green rain. Try 'projects' instead."),
      T.blank(),
    ],
  }),

  date: () => ({
    lines: [T.accent(`  ${new Date().toUTCString()}`), T.blank()],
  }),

  echo: (args: string[]) => ({
    lines: [T.normal(`  ${args.join(' ')}`), T.blank()],
  }),

  ping: () => ({
    lines: [
      T.blank(),
      T.success('  PING chakradhar.vercel.app: 56 data bytes'),
      T.success('  64 bytes: time=0.001ms  — Portfolio is ONLINE'),
      T.blank(),
    ],
  }),
};

// sudo commands
const sudoHandlers: Record<string, () => CommandOutput> = {
  'hire chakradhar': () => ({
    lines: [
      T.blank(),
      T.warning('  [sudo] Permission evaluation required.'),
      T.blank(),
      T.normal('  Reason: You need to review the projects first.'),
      T.dim("  Try: 'open sentinel-x' or 'open capscope'"),
      T.blank(),
      T.success('  Hint: The contact section is always open. 😄'),
      T.blank(),
    ],
  }),
  'rm -rf /': () => ({
    lines: [
      T.blank(),
      T.error('  ╔══════════════════════════════════════╗'),
      T.error('  ║   DANGEROUS COMMAND DETECTED         ║'),
      T.error('  ╚══════════════════════════════════════╝'),
      T.blank(),
      T.warning('  Operation: BLOCKED'),
      T.normal('  Portfolio filesystem remains intact.'),
      T.dim('  (This terminal cannot execute system commands.)'),
      T.blank(),
    ],
  }),
};

// cat file contents
const catFiles: Record<string, () => TerminalLine[]> = {
  'about.txt': () => [
    T.blank(),
    T.accent('  about.txt'),
    T.sep(),
    T.normal('  Cybersecurity-focused Computer Science graduate with'),
    T.normal('  hands-on experience in security monitoring, endpoint'),
    T.normal('  telemetry, vulnerability assessment, web application'),
    T.normal('  security, and AI security.'),
    T.blank(),
    T.normal('  Strong foundation in Python, computer networking,'),
    T.normal('  REST APIs, and machine learning, with a focus on'),
    T.normal('  practical cybersecurity and AI security solutions.'),
    T.blank(),
    T.normal('  Seeking opportunities in cybersecurity, SOC operations,'),
    T.normal('  threat detection, or security engineering.'),
    T.blank(),
  ],
  'skills.txt': () => [
    T.blank(),
    T.accent('  skills.txt'),
    T.sep(),
    ...skillCategories.flatMap((cat) => [
      T.accent(`  [${cat.label.toUpperCase()}]`),
      T.normal('  ' + cat.skills.join(', ')),
      T.blank(),
    ]),
  ],
  'sentinel-x.txt': () => [
    T.blank(),
    T.accent('  sentinel-x.txt'),
    T.sep(),
    T.normal('  Title:   Sentinel-X'),
    T.normal('  Period:  Mar 2026 – Jul 2026'),
    T.blank(),
    T.accent('  Summary:'),
    T.normal('  AI-powered insider threat detection platform using'),
    T.normal('  real-time endpoint telemetry, behavioral analytics,'),
    T.normal('  anomaly detection, trust scoring, and security event'),
    T.normal('  monitoring.'),
    T.blank(),
    T.accent('  Security Controls:'),
    T.normal('  Firebase Auth · JWT · CORS · Rate Limiting · Audit Logs'),
    T.normal('  RBAC · IAM · Secure Telemetry Ingestion'),
    T.blank(),
    T.dim('  Use: open sentinel-x  → View full case study'),
    T.blank(),
  ],
  'capscope.txt': () => [
    T.blank(),
    T.accent('  capscope.txt'),
    T.sep(),
    T.normal('  Title:   CapScope'),
    T.blank(),
    T.accent('  Summary:'),
    T.normal('  Open-source, framework-agnostic security scanner'),
    T.normal('  that statically discovers AI-agent tools and classifies'),
    T.normal('  their capabilities for security analysis.'),
    T.blank(),
    T.accent('  Outputs:'),
    T.normal('  SARIF / HTML / JSON security reports'),
    T.blank(),
    T.dim('  Use: open capscope  → View full case study'),
    T.blank(),
  ],
  'cancer-ai.txt': () => [
    T.blank(),
    T.accent('  cancer-ai.txt'),
    T.sep(),
    T.normal('  Title:   AI Cancer Prediction System'),
    T.normal('  Period:  Jun 2025 – Feb 2026'),
    T.blank(),
    T.normal('  Cross-platform React Native mobile app connected to'),
    T.normal('  a Python Flask API backend. Ensemble ML models'),
    T.normal('  (XGBoost + Random Forest) for cancer risk classification.'),
    T.normal('  Grad-CAM for interpretable prediction heatmaps.'),
    T.blank(),
  ],
  'resume.pdf': () => [
    T.blank(),
    T.warning('  resume.pdf is a binary file.'),
    T.dim('  Use: Download Resume button in the navigation'),
    T.dim('  or visit the Contact section.'),
    T.blank(),
  ],
};

// ============================================================
// MAIN PARSER
// ============================================================

export function parseCommand(input: string, commandHistory: string[]): CommandOutput {
  const raw = input.trim();
  if (!raw) return { lines: [] };

  const lower = raw.toLowerCase();

  // Aliases
  if (lower === '?') return handlers.help([]);
  if (lower === 'view sentinel-x' || lower === 'open sentinel-x' || lower === 'cd sentinel-x') {
    return {
      lines: [
        T.blank(),
        T.success('  [+] Loading Sentinel-X case study...'),
        T.blank(),
      ],
      action: { type: 'open-project', target: 'sentinel-x' },
    };
  }
  if (lower === 'view capscope' || lower === 'open capscope' || lower === 'cd capscope') {
    return {
      lines: [
        T.blank(),
        T.success('  [+] Loading CapScope case study...'),
        T.blank(),
      ],
      action: { type: 'open-project', target: 'capscope' },
    };
  }
  if (lower === 'open cancer-ai' || lower === 'view cancer-ai' || lower === 'cd cancer-ai') {
    return {
      lines: [
        T.blank(),
        T.success('  [+] Loading AI Cancer Prediction System...'),
        T.blank(),
      ],
      action: { type: 'open-project', target: 'cancer-ai' },
    };
  }

  // cd <section> aliases
  const cdMatch = lower.match(/^cd\s+(.+)$/);
  if (cdMatch) {
    const section = cdMatch[1];
    const sectionMap: Record<string, string> = {
      projects: 'projects',
      labs: 'labs',
      'security-labs': 'labs',
      skills: 'skills',
      certs: 'certifications',
      certifications: 'certifications',
      about: 'about',
      contact: 'contact',
      writeups: 'writeups',
      home: 'hero',
      '~': 'hero',
    };
    const target = sectionMap[section];
    if (target) {
      return {
        lines: [T.accent(`  Navigating to ${section}...`), T.blank()],
        action: { type: 'scroll', target },
      };
    }
  }

  // sudo commands
  if (lower.startsWith('sudo ')) {
    const rest = lower.slice(5).trim();
    const handler = sudoHandlers[rest];
    if (handler) return handler();
    return {
      lines: [
        T.error('  sudo: This is a sandboxed portfolio terminal.'),
        T.dim("  Try: 'sudo hire chakradhar'"),
        T.blank(),
      ],
    };
  }

  // grep
  const grepMatch = raw.match(/^grep\s+"?([^"]+)"?$/i);
  if (grepMatch) {
    const query = grepMatch[1];
    const results = searchPortfolio(query);
    if (results.length === 0) {
      return {
        lines: [
          T.blank(),
          T.warning(`  Searching portfolio index for "${query}"...`),
          T.blank(),
          T.dim(`  No matches found for "${query}".`),
          T.dim('  Try: grep "python" | grep "sentinel" | grep "mcp"'),
          T.blank(),
        ],
      };
    }
    const lines: TerminalLine[] = [
      T.blank(),
      T.accent(`  Searching portfolio index for "${query}"...`),
      T.blank(),
    ];
    results.slice(0, 8).forEach((r, i) => {
      lines.push(T.success(`  [${i + 1}] ${r.entry.title}`));
      lines.push(T.normal(`      ${r.entry.description.slice(0, 60)}${r.entry.description.length > 60 ? '...' : ''}`));
      lines.push(T.dim(`      Category: ${r.entry.category}`));
      lines.push(T.blank());
    });
    lines.push(T.dim(`  ${results.length} match${results.length !== 1 ? 'es' : ''} found.`));
    if (results[0]?.entry.action === 'open-project') {
      lines.push(T.dim(`  Use: open ${results[0].entry.actionTarget}`));
    } else if (results[0]?.entry.sectionId) {
      lines.push(T.dim(`  Use: cd ${results[0].entry.sectionId}`));
    }
    lines.push(T.blank());
    return { lines };
  }

  // cat
  const catMatch = raw.match(/^cat\s+(.+)$/i);
  if (catMatch) {
    const filename = catMatch[1].trim().toLowerCase();
    const handler = catFiles[filename];
    if (handler) return { lines: handler() };
    return {
      lines: [
        T.error(`  cat: ${catMatch[1]}: No such file`),
        T.dim("  Try: cat about.txt | cat skills.txt | cat sentinel-x.txt"),
        T.blank(),
      ],
    };
  }

  // history (special — needs external state)
  if (lower === 'history') {
    if (commandHistory.length === 0) {
      return { lines: [T.dim('  No command history.'), T.blank()] };
    }
    return {
      lines: [
        T.blank(),
        ...commandHistory.map((cmd, i) =>
          T.normal(`  ${String(i + 1).padStart(3)}  ${cmd}`)
        ),
        T.blank(),
      ],
    };
  }

  // Named commands
  const [cmd, ...args] = raw.split(/\s+/);
  const handler = handlers[cmd.toLowerCase()];
  if (handler) return handler(args);

  // Unknown command
  return {
    lines: [
      T.error(`  command not found: ${cmd}`),
      T.dim("  Type 'help' to see available commands."),
      T.blank(),
    ],
  };
}

// Autocomplete
export const allCommands = [
  'help', 'whoami', 'about', 'skills', 'projects', 'labs', 'writeups', 'certs',
  'resume', 'contact', 'github', 'linkedin', 'ls', 'pwd', 'cat', 'neofetch',
  'status', 'history', 'clear', 'grep', 'open', 'cd', 'sudo', 'ping', 'date', 'echo',
  'open sentinel-x', 'open capscope', 'open cancer-ai',
  'cat about.txt', 'cat skills.txt', 'cat sentinel-x.txt', 'cat capscope.txt',
  'cat cancer-ai.txt', 'cat resume.pdf',
  'sudo hire chakradhar',
];

export function autocomplete(partial: string): string | null {
  if (!partial.trim()) return null;
  const lower = partial.toLowerCase();
  const match = allCommands.find((cmd) => cmd.toLowerCase().startsWith(lower) && cmd.toLowerCase() !== lower);
  return match || null;
}
