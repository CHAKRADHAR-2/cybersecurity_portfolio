// src/components/Writeups/Writeups.tsx
import { motion } from 'framer-motion';
import { FileText, Clock, Tag, BookOpen } from 'lucide-react';
import { writeups } from '../../data/writeups';

const colorMap = {
  green: 'border-accent-green/20 hover:border-accent-green/40',
  cyan: 'border-accent-cyan/20 hover:border-accent-cyan/40',
  amber: 'border-status-warning/20 hover:border-status-warning/40',
};

export function Writeups() {
  return (
    <section id="writeups" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-label="Security write-ups">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="section-tag mb-2">Knowledge Base</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Security Write-ups</h2>
        <p className="text-text-muted text-sm max-w-xl">
          Technical analysis, lab findings, and security research documentation.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {writeups.map((wu, i) => (
          <motion.article
            key={wu.id}
            className={`card-panel p-5 border ${colorMap[wu.color]} transition-all duration-300 group`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            whileHover={{ scale: 1.01 }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2 mb-3">
              <FileText size={16} className="text-text-dim shrink-0 mt-0.5" />
              <span
                className={`text-xs font-mono px-2 py-0.5 rounded border ${
                  wu.status === 'published'
                    ? 'text-accent-green border-accent-green/30 bg-accent-green/5'
                    : 'text-text-dim border-border bg-bg-tertiary'
                }`}
              >
                {wu.status === 'published' ? 'PUBLISHED' : 'PLANNED'}
              </span>
            </div>

            {/* Category */}
            <div className="text-xs text-text-dim font-mono mb-2">{wu.category}</div>

            {/* Title */}
            <h3 className="font-semibold text-sm text-text-primary leading-snug mb-2 group-hover:text-text-primary transition-colors">
              {wu.title}
            </h3>

            {/* Summary */}
            <p className="text-text-dim text-xs leading-relaxed mb-3">{wu.summary}</p>

            {/* Topics */}
            <div className="flex flex-wrap gap-1 mb-3">
              {wu.topics.slice(0, 3).map((t) => (
                <span key={t} className="flex items-center gap-0.5 text-xs text-text-dim px-1.5 py-0.5 rounded border border-border/50 font-mono">
                  <Tag size={9} />
                  {t}
                </span>
              ))}
              {wu.topics.length > 3 && (
                <span className="text-xs text-text-dim px-1.5 py-0.5">+{wu.topics.length - 3}</span>
              )}
            </div>

            {/* Read time */}
            {wu.estimatedRead && (
              <div className="flex items-center gap-1 text-xs text-text-dim">
                <Clock size={11} />
                {wu.estimatedRead}
              </div>
            )}
          </motion.article>
        ))}
      </div>

      {/* Note */}
      <motion.p
        className="mt-6 text-text-dim text-xs font-mono text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Planned write-ups are in preparation. Published write-ups will be linked when available.
      </motion.p>
    </section>
  );
}
