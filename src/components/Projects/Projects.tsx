// src/components/Projects/Projects.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Cpu,
  FlaskConical,
  ExternalLink,
  X,
  ChevronRight,
  CheckCircle,
  Lock,
  Eye,
  Activity,
  AlertTriangle,
  Network,
  FileSearch,
  GitBranch,
} from 'lucide-react';
import { projects } from '../../data/projects';
import type { Project } from '../../data/projects';

interface ProjectsProps {
  openProjectId?: string | null;
  onOpenProject?: (id: string | null) => void;
}

export function Projects({ openProjectId, onOpenProject }: ProjectsProps) {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(openProjectId ?? null);

  const featured = projects.filter((p) => p.category === 'featured');
  const other = projects.filter((p) => p.category === 'other');

  const openProject = (id: string) => {
    setActiveProjectId(id);
    onOpenProject?.(id);
  };

  const closeProject = () => {
    setActiveProjectId(null);
    onOpenProject?.(null);
  };

  return (
    <>
      <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-label="Projects">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="section-tag mb-2">Portfolio</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Featured Projects</h2>
          <p className="text-text-muted text-sm max-w-xl">
            Security-focused engineering projects demonstrating threat detection, AI security analysis, and secure system design.
          </p>
        </motion.div>

        {/* Featured grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {featured.map((project, i) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={() => openProject(project.id)}
            />
          ))}
        </div>

        {/* Other projects */}
        {other.length > 0 && (
          <div>
            <div className="section-tag mb-4 mt-8">Other Technical Projects</div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {other.map((project, i) => (
                <SecondaryProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onOpen={() => openProject(project.id)}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Case study modal */}
      <AnimatePresence>
        {activeProjectId && (
          <CaseStudyModal
            projectId={activeProjectId}
            onClose={closeProject}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ============================================================
// FEATURED PROJECT CARD
// ============================================================
function FeaturedProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const isGreen = project.color === 'green';

  return (
    <motion.div
      className={`project-card card-panel p-6 group cursor-pointer relative overflow-hidden ${
        isGreen ? 'hover:border-accent-green/40' : 'hover:border-accent-cyan/40'
      }`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      aria-label={`Open ${project.title} case study`}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: isGreen
            ? 'radial-gradient(ellipse at top left, rgba(0,255,136,0.06) 0%, transparent 60%)'
            : 'radial-gradient(ellipse at top left, rgba(0,212,255,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
              isGreen
                ? 'border-accent-green/30 bg-accent-green/10 text-accent-green'
                : 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan'
            }`}
          >
            {isGreen ? <Shield size={18} /> : <Cpu size={18} />}
          </div>
          <div>
            <h3 className="font-bold text-text-primary text-lg leading-tight">{project.title}</h3>
            <p className="text-text-dim text-xs font-mono">{project.period}</p>
          </div>
        </div>
        <div
          className={`px-2.5 py-1 rounded border text-xs font-mono ${
            isGreen
              ? 'border-accent-green/30 text-accent-green bg-accent-green/5'
              : 'border-accent-cyan/30 text-accent-cyan bg-accent-cyan/5'
          }`}
        >
          FEATURED
        </div>
      </div>

      {/* Summary */}
      <p className="text-text-secondary text-sm leading-relaxed mb-4">{project.summary}</p>

      {/* Security features preview */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.slice(0, 5).map((tag) => (
          <span
            key={tag}
            className={`text-xs px-2 py-0.5 rounded border font-mono ${
              isGreen
                ? 'border-accent-green/20 text-accent-green/80 bg-accent-green/5'
                : 'border-accent-cyan/20 text-accent-cyan/80 bg-accent-cyan/5'
            }`}
          >
            {tag}
          </span>
        ))}
        {project.tags.length > 5 && (
          <span className="text-xs text-text-dim px-1.5 py-0.5">+{project.tags.length - 5} more</span>
        )}
      </div>

      {/* CTA */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((t) => (
            <span key={t} className="skill-tag">{t}</span>
          ))}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-mono transition-all duration-200 ${
                isGreen
                  ? 'border-accent-green/30 text-accent-green bg-accent-green/5 hover:bg-accent-green/15 hover:border-accent-green/60'
                  : 'border-accent-cyan/30 text-accent-cyan bg-accent-cyan/5 hover:bg-accent-cyan/15 hover:border-accent-cyan/60'
              }`}
              aria-label={`View ${project.title} on GitHub`}
            >
              <GitBranch size={12} />
              Repo
            </a>
          )}
          <div
            className={`flex items-center gap-1 text-xs font-mono opacity-0 group-hover:opacity-100 transition-all duration-200 ${
              isGreen ? 'text-accent-green' : 'text-accent-cyan'
            }`}
          >
            {isGreen ? '[ANALYZE]' : '[INSPECT]'}
            <ChevronRight size={13} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================
// SECONDARY PROJECT CARD
// ============================================================
function SecondaryProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.div
      className="project-card card-panel p-5 group cursor-pointer hover:border-status-warning/30 transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      aria-label={`Open ${project.title} details`}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-8 h-8 rounded-lg border border-status-warning/20 bg-status-warning/5 flex items-center justify-center shrink-0">
          <FlaskConical size={14} className="text-status-warning" />
        </div>
        <div>
          <h3 className="font-semibold text-text-primary text-sm leading-tight">{project.title}</h3>
          <p className="text-text-dim text-xs font-mono">{project.period}</p>
        </div>
      </div>

      <p className="text-text-secondary text-xs leading-relaxed mb-3">{project.summary}</p>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {project.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="skill-tag">{tag}</span>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="text-xs text-text-dim font-mono">{project.techStack.slice(0, 3).join(' · ')}</div>
        <div className="flex items-center gap-2 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-mono border-status-warning/30 text-status-warning bg-status-warning/5 hover:bg-status-warning/15 hover:border-status-warning/60 transition-all duration-200"
              aria-label={`View ${project.title} on GitHub`}
            >
              <GitBranch size={12} />
              Repo
            </a>
          )}
          <ChevronRight
            size={14}
            className="text-text-dim group-hover:text-text-secondary transition-colors"
          />
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================
// CASE STUDY MODAL
// ============================================================
function CaseStudyModal({
  projectId,
  onClose,
}: {
  projectId: string;
  onClose: () => void;
}) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 bg-bg-primary/90 backdrop-blur-md"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal */}
      <motion.div
        className="relative z-10 w-full max-w-4xl mx-4 my-8"
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <div className="card-panel overflow-hidden shadow-panel">
          {/* Modal header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
                  project.color === 'green'
                    ? 'border-accent-green/30 bg-accent-green/10 text-accent-green'
                    : project.color === 'cyan'
                    ? 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan'
                    : 'border-status-warning/30 bg-status-warning/10 text-status-warning'
                }`}
              >
                {project.color === 'green' ? (
                  <Shield size={18} />
                ) : project.color === 'cyan' ? (
                  <Cpu size={18} />
                ) : (
                  <FlaskConical size={18} />
                )}
              </div>
              <div>
              <h2 className="font-bold text-text-primary text-xl">{project.title}</h2>
              <p className="text-text-dim text-xs font-mono">{project.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-3 py-1.5 rounded border text-xs font-mono transition-all duration-200 ${
                  project.color === 'green'
                    ? 'border-accent-green/30 text-accent-green bg-accent-green/5 hover:bg-accent-green/15'
                    : project.color === 'cyan'
                    ? 'border-accent-cyan/30 text-accent-cyan bg-accent-cyan/5 hover:bg-accent-cyan/15'
                    : 'border-status-warning/30 text-status-warning bg-status-warning/5 hover:bg-status-warning/15'
                }`}
                aria-label={`View ${project.title} on GitHub`}
              >
                <GitBranch size={13} />
                View on GitHub
              </a>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-text-dim hover:text-text-primary hover:bg-bg-tertiary transition-colors"
              aria-label="Close case study"
            >
              <X size={20} />
            </button>
          </div>
          </div>

          {/* Modal content */}
          <div className="p-6 overflow-y-auto max-h-[80vh]">
            {project.id === 'sentinel-x' && <SentinelXCaseStudy project={project} />}
            {project.id === 'capscope' && <CapscopeCaseStudy project={project} />}
            {project.id === 'cancer-ai' && <GenericCaseStudy project={project} />}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ============================================================
// SENTINEL-X CASE STUDY
// ============================================================
function SentinelXCaseStudy({ project }: { project: Project }) {
  const [activePipelineStep, setActivePipelineStep] = useState(0);

  // Auto-advance pipeline
  // (animation driven by CSS)

  return (
    <div className="space-y-8">
      {/* Summary */}
      <div>
        <h3 className="font-mono text-xs text-accent-green uppercase tracking-widest mb-3">Overview</h3>
        <p className="text-text-secondary text-sm leading-relaxed">{project.summary}</p>
      </div>

      {/* Security Pipeline */}
      <div>
        <h3 className="font-mono text-xs text-accent-green uppercase tracking-widest mb-4">Security Pipeline</h3>
        <div className="grid sm:grid-cols-4 gap-2">
          {project.pipeline?.map((step, i) => (
            <motion.div
              key={i}
              className={`pipeline-node cursor-pointer ${i === activePipelineStep ? 'active' : ''}`}
              onClick={() => setActivePipelineStep(i)}
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="text-center">
                <div className="font-mono text-[11px] font-bold">{step.label}</div>
                {i < (project.pipeline?.length || 0) - 1 && (
                  <div className="text-text-dim text-xs mt-1">↓</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        {project.pipeline?.[activePipelineStep] && (
          <motion.div
            key={activePipelineStep}
            className="mt-3 p-3 rounded-lg border border-accent-green/20 bg-accent-green/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="font-mono text-xs text-accent-green font-bold mb-1">
              [{project.pipeline[activePipelineStep].label}]
            </div>
            <p className="text-text-secondary text-xs">{project.pipeline[activePipelineStep].description}</p>
          </motion.div>
        )}
      </div>

      {/* Highlights */}
      <div>
        <h3 className="font-mono text-xs text-accent-green uppercase tracking-widest mb-4">Technical Highlights</h3>
        <div className="space-y-3">
          {project.highlights.map((h, i) => (
            <motion.div
              key={i}
              className="flex gap-3 p-3 rounded-lg bg-bg-tertiary border border-border/50"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <CheckCircle size={14} className="text-accent-green shrink-0 mt-0.5" />
              <p className="text-text-secondary text-xs leading-relaxed">{h}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Security Controls */}
      <div>
        <h3 className="font-mono text-xs text-accent-green uppercase tracking-widest mb-4">Security Controls Implemented</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {project.securityFeatures?.map((feat) => (
            <div
              key={feat}
              className="flex items-center gap-1.5 p-2 rounded border border-accent-green/15 bg-accent-green/3 text-xs text-text-secondary font-mono"
            >
              <Lock size={10} className="text-accent-green shrink-0" />
              {feat}
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div>
        <h3 className="font-mono text-xs text-accent-green uppercase tracking-widest mb-3">Tech Stack</h3>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((t) => (
            <span key={t} className="skill-tag">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// CAPSCOPE CASE STUDY
// ============================================================
function CapscopeCaseStudy({ project }: { project: Project }) {
  const [activePipelineStep, setActivePipelineStep] = useState(0);

  const capabilityCategories = [
    { label: 'Database Access', icon: Activity, color: 'text-status-danger' },
    { label: 'Code Execution', icon: AlertTriangle, color: 'text-status-danger' },
    { label: 'Secret Access', icon: Lock, color: 'text-status-warning' },
    { label: 'Filesystem Ops', icon: FileSearch, color: 'text-status-warning' },
    { label: 'External Comms', icon: Network, color: 'text-accent-cyan' },
    { label: 'Destructive Actions', icon: AlertTriangle, color: 'text-status-danger' },
  ];

  return (
    <div className="space-y-8">
      {/* Summary */}
      <div>
        <h3 className="font-mono text-xs text-accent-cyan uppercase tracking-widest mb-3">Overview</h3>
        <p className="text-text-secondary text-sm leading-relaxed">{project.summary}</p>
      </div>

      {/* Attack Surface Pipeline */}
      <div>
        <h3 className="font-mono text-xs text-accent-cyan uppercase tracking-widest mb-4">Analysis Pipeline</h3>
        <div className="grid sm:grid-cols-4 gap-2">
          {project.pipeline?.map((step, i) => (
            <motion.div
              key={i}
              className={`pipeline-node cursor-pointer ${i === activePipelineStep ? 'active' : ''}`}
              style={i === activePipelineStep ? {
                borderColor: 'rgba(0,212,255,0.6)',
                color: '#00d4ff',
                backgroundColor: 'rgba(0,212,255,0.05)',
                boxShadow: '0 0 12px rgba(0,212,255,0.15)',
              } : {}}
              onClick={() => setActivePipelineStep(i)}
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="text-center">
                <div className="font-mono text-[11px] font-bold">{step.label}</div>
                {i < (project.pipeline?.length || 0) - 1 && (
                  <div className="text-text-dim text-xs mt-1">↓</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        {project.pipeline?.[activePipelineStep] && (
          <motion.div
            key={activePipelineStep}
            className="mt-3 p-3 rounded-lg border border-accent-cyan/20 bg-accent-cyan/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="font-mono text-xs text-accent-cyan font-bold mb-1">
              [{project.pipeline[activePipelineStep].label}]
            </div>
            <p className="text-text-secondary text-xs">{project.pipeline[activePipelineStep].description}</p>
          </motion.div>
        )}
      </div>

      {/* Capability Classification */}
      <div>
        <h3 className="font-mono text-xs text-accent-cyan uppercase tracking-widest mb-4">
          Capability Classification Categories
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {capabilityCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={i}
                className="p-3 rounded-lg border border-border bg-bg-tertiary flex items-center gap-2"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ borderColor: 'rgba(0,212,255,0.3)' }}
              >
                <Icon size={14} className={cat.color} />
                <span className="text-xs text-text-secondary font-mono">{cat.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Highlights */}
      <div>
        <h3 className="font-mono text-xs text-accent-cyan uppercase tracking-widest mb-4">Technical Highlights</h3>
        <div className="space-y-3">
          {project.highlights.map((h, i) => (
            <motion.div
              key={i}
              className="flex gap-3 p-3 rounded-lg bg-bg-tertiary border border-border/50"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Eye size={14} className="text-accent-cyan shrink-0 mt-0.5" />
              <p className="text-text-secondary text-xs leading-relaxed">{h}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Report Formats */}
      <div>
        <h3 className="font-mono text-xs text-accent-cyan uppercase tracking-widest mb-3">Security Report Formats</h3>
        <div className="flex flex-wrap gap-3">
          {['SARIF', 'HTML', 'JSON'].map((fmt) => (
            <div
              key={fmt}
              className="px-4 py-2 rounded border border-accent-cyan/20 bg-accent-cyan/5 text-accent-cyan font-mono text-sm"
            >
              {fmt}
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div>
        <h3 className="font-mono text-xs text-accent-cyan uppercase tracking-widest mb-3">Tech Stack</h3>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((t) => (
            <span key={t} className="skill-tag">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// GENERIC CASE STUDY (AI Cancer)
// ============================================================
function GenericCaseStudy({ project }: { project: Project }) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-mono text-xs text-status-warning uppercase tracking-widest mb-3">Overview</h3>
        <p className="text-text-secondary text-sm leading-relaxed">{project.summary}</p>
      </div>

      <div>
        <h3 className="font-mono text-xs text-status-warning uppercase tracking-widest mb-4">Technical Highlights</h3>
        <div className="space-y-3">
          {project.highlights.map((h, i) => (
            <motion.div
              key={i}
              className="flex gap-3 p-3 rounded-lg bg-bg-tertiary border border-border/50"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <CheckCircle size={14} className="text-status-warning shrink-0 mt-0.5" />
              <p className="text-text-secondary text-xs leading-relaxed">{h}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-mono text-xs text-status-warning uppercase tracking-widest mb-3">Tech Stack</h3>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((t) => (
            <span key={t} className="skill-tag">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
