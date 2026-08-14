// src/components/Dashboard/Dashboard.tsx
import { motion } from 'framer-motion';
import { Shield, Brain, Globe, Cpu, FolderOpen } from 'lucide-react';

const cards = [
  {
    icon: Shield,
    label: 'THREAT DETECTION',
    sub: 'Primary Focus',
    color: 'green',
    desc: 'Security Monitoring · SIEM · Log Analysis · Incident Response',
  },
  {
    icon: Brain,
    label: 'AI SECURITY',
    sub: 'Specialization',
    color: 'cyan',
    desc: 'MCP Security · AI Agent Analysis · Behavioral Analytics',
  },
  {
    icon: Globe,
    label: 'WEB SECURITY',
    sub: 'Practical Focus',
    color: 'green',
    desc: 'OWASP Top 10 · SQL Injection · XSS · Burp Suite',
  },
  {
    icon: Cpu,
    label: 'SECURITY ENGINEERING',
    sub: 'Career Direction',
    color: 'cyan',
    desc: 'RBAC · IAM · JWT · API Security · Endpoint Telemetry',
  },
  {
    icon: FolderOpen,
    label: '03',
    sub: 'Featured Projects',
    color: 'green',
    desc: 'Sentinel-X · CapScope · AI Cancer Prediction System',
    isNumber: true,
  },
];

export function Dashboard() {
  return (
    <section
      id="dashboard"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      aria-label="Security focus dashboard"
    >
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {cards.map((card, i) => {
          const Icon = card.icon;
          const isGreen = card.color === 'green';
          return (
            <motion.div
              key={i}
              className={`card-panel p-5 relative overflow-hidden group transition-all duration-300 ${
                i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              whileHover={{ scale: 1.01 }}
            >
              {/* Hover glow */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                style={{
                  background: isGreen
                    ? 'radial-gradient(ellipse at top, rgba(0,255,136,0.04) 0%, transparent 70%)'
                    : 'radial-gradient(ellipse at top, rgba(0,212,255,0.04) 0%, transparent 70%)',
                }}
              />
              {/* Border glow on hover */}
              <div
                className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border ${
                  isGreen ? 'border-accent-green/20' : 'border-accent-cyan/20'
                }`}
              />

              <div className="relative z-10">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center mb-4 border ${
                    isGreen
                      ? 'border-accent-green/20 bg-accent-green/5 text-accent-green'
                      : 'border-accent-cyan/20 bg-accent-cyan/5 text-accent-cyan'
                  }`}
                >
                  {card.isNumber ? (
                    <span className="font-mono font-bold text-sm">{card.label}</span>
                  ) : (
                    <Icon size={18} />
                  )}
                </div>

                <div
                  className={`font-mono font-bold text-sm mb-1 ${
                    isGreen ? 'text-accent-green' : 'text-accent-cyan'
                  }`}
                >
                  {card.isNumber ? '' : card.label}
                  {card.isNumber && (
                    <span className="text-3xl font-bold">{card.label}</span>
                  )}
                </div>
                <div className="text-text-muted text-xs font-medium mb-2">{card.sub}</div>
                <p className="text-text-dim text-xs leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
