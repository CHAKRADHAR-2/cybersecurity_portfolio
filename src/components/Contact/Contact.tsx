// src/components/Contact/Contact.tsx
import { motion } from 'framer-motion';
import { Mail, GitBranch, Download, Phone, ArrowRight } from 'lucide-react';
import { LinkedInIcon } from '../icons/LinkedInIcon';

interface ContactLink {
  label: string;
  value: string;
  href: string;
  color: 'green' | 'cyan';
  action: string;
  external?: boolean;
  renderIcon: (size: number) => React.ReactNode;
}

const contactLinks: ContactLink[] = [
  {
    renderIcon: (s) => <Mail size={s} />,
    label: 'Email',
    value: 'luckysomisetty17427@gmail.com',
    href: 'mailto:luckysomisetty17427@gmail.com',
    color: 'green',
    action: 'Send Email',
  },
  {
    renderIcon: (s) => <GitBranch size={s} />,
    label: 'GitHub',
    value: 'github.com/CHAKRADHAR-2',
    href: 'https://github.com/CHAKRADHAR-2',
    color: 'cyan',
    action: 'View Profile',
    external: true,
  },
  {
    renderIcon: (s) => <LinkedInIcon size={s} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/chakradhar-somisetty',
    href: 'https://www.linkedin.com/in/chakradhar-somisetty-7c6h4a8k7rli',
    color: 'cyan',
    action: 'Connect',
    external: true,
  },
  {
    renderIcon: (s) => <Phone size={s} />,
    label: 'Phone',
    value: '+91-9392734699',
    href: 'tel:+919392734699',
    color: 'green',
    action: 'Call',
  },
];

export function Contact() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-label="Contact information">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="section-tag mb-2">Let's Connect</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Contact</h2>
        <p className="text-text-muted text-sm max-w-xl">
          Open to cybersecurity opportunities, SOC roles, security engineering positions, and Master's program collaborations.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Contact cards */}
        <motion.div
          className="lg:col-span-3 grid sm:grid-cols-2 gap-4"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {contactLinks.map((link, i) => {
            const isGreen = link.color === 'green';
            return (
              <motion.a
                key={i}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className={`card-panel p-4 group flex items-center gap-4 transition-all duration-300 hover:scale-[1.01] ${
                  isGreen ? 'hover:border-accent-green/40' : 'hover:border-accent-cyan/40'
                }`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                aria-label={`${link.action} — ${link.label}`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-300 ${
                    isGreen
                      ? 'border-accent-green/20 bg-accent-green/5 text-accent-green group-hover:bg-accent-green/10'
                      : 'border-accent-cyan/20 bg-accent-cyan/5 text-accent-cyan group-hover:bg-accent-cyan/10'
                  }`}
                >
                  {link.renderIcon(18)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-text-dim font-mono mb-0.5">{link.label}</div>
                  <div className="text-xs text-text-secondary truncate font-mono">{link.value}</div>
                </div>
                <ArrowRight
                  size={14}
                  className="text-text-dim group-hover:text-text-secondary transition-colors shrink-0"
                />
              </motion.a>
            );
          })}
        </motion.div>

        {/* Resume download */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="card-panel p-6 border-accent-green/20">
            <div className="w-12 h-12 rounded-xl border border-accent-green/30 bg-accent-green/5 flex items-center justify-center mb-4">
              <Download size={22} className="text-accent-green" />
            </div>
            <h3 className="font-bold text-text-primary text-lg mb-2">Download Resume</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Cybersecurity-focused resume with projects, skills, and certifications.
            </p>
            <a
              href="https://drive.google.com/file/d/1E31aNUu-WRLEomfdAUbcGo5OYK8SPG-y/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center"
              aria-label="View Chakradhar's resume"
            >
              <Download size={15} />
              View Resume
            </a>

            <div className="mt-4 pt-4 border-t border-border">
              <div className="text-xs text-text-dim font-mono space-y-1">
                <div className="flex justify-between">
                  <span>Status</span>
                  <span className="text-accent-green">Open to Opportunities</span>
                </div>
                <div className="flex justify-between">
                  <span>Focus</span>
                  <span className="text-text-muted">Cybersecurity / SOC</span>
                </div>
                <div className="flex justify-between">
                  <span>Location</span>
                  <span className="text-text-muted">Chennai, India</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
