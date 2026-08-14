// src/components/Skills/Skills.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '../../data/skills';

const colorMap = {
  green: { border: 'border-accent-green/30', text: 'text-accent-green', bg: 'bg-accent-green/5', tag: 'hover:border-accent-green/50 hover:text-accent-green hover:bg-accent-green/8' },
  cyan: { border: 'border-accent-cyan/30', text: 'text-accent-cyan', bg: 'bg-accent-cyan/5', tag: 'hover:border-accent-cyan/50 hover:text-accent-cyan hover:bg-accent-cyan/8' },
  amber: { border: 'border-status-warning/30', text: 'text-status-warning', bg: 'bg-status-warning/5', tag: 'hover:border-status-warning/50 hover:text-status-warning hover:bg-status-warning/8' },
  purple: { border: 'border-purple-400/30', text: 'text-purple-400', bg: 'bg-purple-400/5', tag: 'hover:border-purple-400/50 hover:text-purple-400 hover:bg-purple-400/8' },
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-label="Technical skills">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="section-tag mb-2">Technical Expertise</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
          Skills &amp; Tools
        </h2>
        <p className="text-text-muted text-sm max-w-xl">
          Sourced directly from hands-on project experience and learning. Hover a category to highlight.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillCategories.map((cat, i) => {
          const colors = colorMap[cat.color];
          const isActive = activeCategory === cat.id || activeCategory === null;
          return (
            <motion.div
              key={cat.id}
              className={`card-panel p-5 cursor-pointer transition-all duration-300 ${
                isActive ? '' : 'opacity-40'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              onMouseEnter={() => setActiveCategory(cat.id)}
              onMouseLeave={() => setActiveCategory(null)}
              whileHover={{ scale: 1.01 }}
            >
              {/* Category header */}
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-1.5 h-5 rounded-full ${colors.bg} border ${colors.border}`} />
                <h3 className={`font-mono text-xs font-bold tracking-wider uppercase ${colors.text}`}>
                  [{cat.label.toUpperCase()}]
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`skill-tag ${colors.tag} transition-all duration-200`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
