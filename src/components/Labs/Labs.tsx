// src/components/Labs/Labs.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, ChevronDown, ChevronUp, Target, Wrench, BookOpen, CheckCircle } from 'lucide-react';
import { labs } from '../../data/labs';
import type { Lab } from '../../data/labs';

const difficultyColor = {
  Beginner: 'text-status-success border-status-success/30 bg-status-success/5',
  Intermediate: 'text-status-warning border-status-warning/30 bg-status-warning/5',
  Advanced: 'text-status-danger border-status-danger/30 bg-status-danger/5',
};

const colorBorder = {
  green: 'border-accent-green/20 hover:border-accent-green/40',
  cyan: 'border-accent-cyan/20 hover:border-accent-cyan/40',
  amber: 'border-status-warning/20 hover:border-status-warning/40',
};

const colorText = {
  green: 'text-accent-green',
  cyan: 'text-accent-cyan',
  amber: 'text-status-warning',
};

function LabCard({ lab }: { lab: Lab }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      className={`lab-card border ${colorBorder[lab.color]} transition-all duration-300`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      layout
    >
      {/* Header */}
      <button
        className="w-full text-left"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-controls={`lab-${lab.id}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <FlaskConical size={14} className={colorText[lab.color]} />
              <span className="font-mono text-xs text-text-dim">{lab.category}</span>
            </div>
            <h3 className="font-semibold text-sm text-text-primary mb-2">{lab.title}</h3>
            <div className="flex flex-wrap gap-2">
              <span className={`text-xs font-mono px-2 py-0.5 rounded border ${difficultyColor[lab.difficulty]}`}>
                {lab.difficulty}
              </span>
              {lab.status === 'completed' && (
                <span className="flex items-center gap-1 text-xs text-accent-green font-mono">
                  <CheckCircle size={11} />
                  Completed
                </span>
              )}
            </div>
          </div>
          <div className="text-text-dim shrink-0 mt-1">
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </div>

        {/* Tools preview */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {lab.tools.map((tool) => (
            <span key={tool} className="skill-tag text-xs">{tool}</span>
          ))}
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            id={`lab-${lab.id}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-4 mt-4 border-t border-border space-y-3">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-text-muted font-mono mb-1">
                  <Target size={11} />
                  OBJECTIVE
                </div>
                <p className="text-text-secondary text-xs leading-relaxed">{lab.objective}</p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-text-muted font-mono mb-1">
                  <Wrench size={11} />
                  ENVIRONMENT
                </div>
                <p className="text-text-secondary text-xs leading-relaxed font-mono">{lab.environment}</p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-text-muted font-mono mb-1">
                  <BookOpen size={11} />
                  WHAT I INVESTIGATED
                </div>
                <p className="text-text-secondary text-xs leading-relaxed">{lab.investigation}</p>
              </div>

              <div className={`p-3 rounded-lg border ${colorBorder[lab.color]} bg-bg-panel`}>
                <div className="text-xs text-text-muted font-mono mb-1">KEY LEARNING</div>
                <p className="text-text-secondary text-xs leading-relaxed">{lab.learning}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Labs() {
  const categories = [...new Set(labs.map((l) => l.category))];
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = activeCategory === 'All' ? labs : labs.filter((l) => l.category === activeCategory);

  return (
    <section id="labs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-label="Security labs">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="section-tag mb-2">Investigation Labs</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Security Labs</h2>
        <p className="text-text-muted text-sm max-w-xl">
          Hands-on security investigations covering web application security, network analysis, and endpoint security.
        </p>
      </motion.div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['All', ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded text-xs font-mono transition-all duration-200 ${
              activeCategory === cat
                ? 'text-accent-green bg-accent-green/10 border border-accent-green/30'
                : 'text-text-muted border border-border hover:border-accent-green/20 hover:text-text-secondary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((lab) => (
          <LabCard key={lab.id} lab={lab} />
        ))}
      </div>
    </section>
  );
}
