// src/components/About/About.tsx
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Mail, ExternalLink } from 'lucide-react';

const education = [
  {
    institution: 'Sathyabama Institute of Science and Technology',
    degree: 'B.E. Computer Science and Engineering',
    period: '2022 – 2026',
    grade: 'GPA: 8.2 / 10',
    primary: true,
  },
  {
    institution: 'Narayana Junior College',
    degree: 'Class 12 (BIEAP)',
    period: '2020 – 2022',
    grade: '93.7%',
    primary: false,
  },
  {
    institution: 'Sri Chaitanya School',
    degree: 'SSC (Class 10)',
    period: '2019 – 2020',
    grade: '100%',
    primary: false,
  },
];

export function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-label="About Chakradhar">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="section-tag mb-2">Background</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">About Me</h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="card-panel p-6">
            {/* Name header */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-14 h-14 rounded-lg border border-accent-green/30 bg-accent-green/5 flex items-center justify-center shrink-0">
                <span className="font-mono text-accent-green font-bold text-lg">SC</span>
              </div>
              <div>
                <h3 className="font-bold text-text-primary text-lg">Somisetty Chakradhar</h3>
                <p className="text-text-muted text-sm font-mono">Cybersecurity-focused CS Graduate</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse-slow" />
                  <span className="text-accent-green text-xs font-mono">Open to Opportunities</span>
                </div>
              </div>
            </div>

            {/* Bio text */}
            <div className="space-y-3 text-text-secondary text-sm leading-relaxed">
              <p>
                Cybersecurity-focused Computer Science graduate with hands-on experience in security
                monitoring, endpoint telemetry, vulnerability assessment, web application security,
                and AI security.
              </p>
              <p>
                Skilled in security event analysis, threat detection, and implementing controls using
                Kali Linux, Nmap, Wireshark, Burp Suite, SIEM, and OWASP practices.
              </p>
              <p>
                Experienced in building security-focused platforms involving anomaly detection,
                behavioral analytics, threat intelligence, RBAC, IAM, and secure API design. Strong
                foundation in Python, computer networking, REST APIs, and machine learning, with a
                focus on practical cybersecurity and AI security solutions.
              </p>
              <p className="text-text-muted italic">
                Seeking opportunities in cybersecurity, SOC operations, threat detection, or security
                engineering.
              </p>
            </div>

            {/* Contact quick links */}
            <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-3">
              <a
                href="mailto:luckysomisetty17427@gmail.com"
                className="flex items-center gap-1.5 text-xs text-text-muted hover:text-accent-green transition-colors font-mono"
                aria-label="Send email"
              >
                <Mail size={12} />
                luckysomisetty17427@gmail.com
              </a>
              <a
                href="https://chakradhar.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-text-muted hover:text-accent-cyan transition-colors font-mono"
                aria-label="Portfolio website"
              >
                <ExternalLink size={12} />
                chakradhar.vercel.app
              </a>
            </div>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap size={18} className="text-accent-green" />
            <h3 className="font-mono text-xs font-bold tracking-wider text-accent-green uppercase">Education</h3>
          </div>

          <div className="space-y-4">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                className={`card-panel p-5 relative overflow-hidden transition-all duration-300 ${
                  edu.primary ? 'border-accent-green/20' : ''
                }`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ scale: 1.01 }}
              >
                {edu.primary && (
                  <div
                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-green/60 to-accent-green/10 rounded-l"
                    aria-hidden="true"
                  />
                )}

                <div className="flex items-start justify-between gap-4 pl-1">
                  <div>
                    <h4 className={`font-semibold text-sm ${
                      edu.primary ? 'text-text-primary' : 'text-text-secondary'
                    }`}>
                      {edu.institution}
                    </h4>
                    <p className="text-text-muted text-xs mt-0.5">{edu.degree}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-text-dim text-xs font-mono">{edu.period}</div>
                    <div className={`text-xs font-mono font-semibold mt-0.5 ${
                      edu.primary ? 'text-accent-green' : 'text-text-muted'
                    }`}>
                      {edu.grade}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Location */}
          <div className="mt-4 flex items-center gap-2 text-text-dim text-xs font-mono">
            <MapPin size={12} />
            Chennai, India
          </div>
        </motion.div>
      </div>
    </section>
  );
}
