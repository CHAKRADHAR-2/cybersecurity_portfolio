// src/components/Certifications/Certifications.tsx
import { motion } from 'framer-motion';
import { Award, CheckCircle, ExternalLink } from 'lucide-react';
import { certifications } from '../../data/certifications';

const colorMap = {
  green: { border: 'border-accent-green/20', hoverBorder: 'hover:border-accent-green/50', text: 'text-accent-green', bg: 'bg-accent-green/5', badge: 'bg-accent-green/10 text-accent-green border-accent-green/20' },
  cyan: { border: 'border-accent-cyan/20', hoverBorder: 'hover:border-accent-cyan/50', text: 'text-accent-cyan', bg: 'bg-accent-cyan/5', badge: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20' },
  amber: { border: 'border-status-warning/20', hoverBorder: 'hover:border-status-warning/50', text: 'text-status-warning', bg: 'bg-status-warning/5', badge: 'bg-status-warning/10 text-status-warning border-status-warning/20' },
  purple: { border: 'border-purple-400/20', hoverBorder: 'hover:border-purple-400/50', text: 'text-purple-400', bg: 'bg-purple-400/5', badge: 'bg-purple-400/10 text-purple-400 border-purple-400/20' },
};

export function Certifications() {
  return (
    <section id="certifications" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-label="Certifications">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="section-tag mb-2">Credentials</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Certifications</h2>
        <p className="text-text-muted text-sm">
          Verified credentials from recognized cybersecurity and technology programs. Click any card to view the certificate.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-4">
        {certifications.map((cert, i) => {
          const colors = colorMap[cert.color];
          const CardWrapper = cert.credentialUrl ? motion.a : motion.div;
          const wrapperProps = cert.credentialUrl
            ? {
                href: cert.credentialUrl,
                target: '_blank' as const,
                rel: 'noopener noreferrer',
                'aria-label': `View ${cert.title} certificate`,
              }
            : {};

          return (
            <CardWrapper
              key={cert.id}
              {...wrapperProps}
              className={`cert-card group border ${colors.border} ${colors.hoverBorder} transition-all duration-300 ${
                cert.credentialUrl ? 'cursor-pointer block' : ''
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${colors.border} ${colors.bg} shrink-0`}>
                  <Award size={18} className={colors.text} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-sm text-text-primary leading-snug group-hover:text-text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <CheckCircle size={14} className="text-status-success" aria-label="Verified" />
                      {cert.credentialUrl && (
                        <ExternalLink size={13} className={`${colors.text} opacity-60 group-hover:opacity-100 transition-opacity`} aria-hidden="true" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-mono font-semibold ${colors.text}`}>{cert.issuer}</span>
                    <span className={`px-1.5 py-0.5 rounded border text-xs font-mono ${colors.badge}`}>
                      {cert.category}
                    </span>
                  </div>
                  <p className="text-text-dim text-xs leading-relaxed">{cert.description}</p>
                  {cert.credentialUrl && (
                    <p className={`text-xs font-mono mt-2 ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity`}>
                      Click to view certificate →
                    </p>
                  )}
                </div>
              </div>
            </CardWrapper>
          );
        })}
      </div>
    </section>
  );
}
