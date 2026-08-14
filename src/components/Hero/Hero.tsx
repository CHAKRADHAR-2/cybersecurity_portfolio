// src/components/Hero/Hero.tsx
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Mail, ChevronDown, Shield, Download, FlaskConical } from 'lucide-react';
import { LinkedInIcon } from '../icons/LinkedInIcon';

const HEADLINE_WORDS = ['Security Monitoring', 'Threat Detection', 'Endpoint Telemetry', 'AI Security', 'Security Engineering'];

interface HeroProps {
  onScrollToProjects: () => void;
  onScrollToLabs: () => void;
}

export function Hero({ onScrollToProjects, onScrollToLabs }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Typewriter effect
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayed(HEADLINE_WORDS[0]);
      return;
    }

    const currentWord = HEADLINE_WORDS[wordIndex];

    if (!deleting && displayed.length < currentWord.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(currentWord.slice(0, displayed.length + 1));
      }, 60);
    } else if (!deleting && displayed.length === currentWord.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(displayed.slice(0, -1));
      }, 30);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIndex((prev) => (prev + 1) % HEADLINE_WORDS.length);
    }

    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, deleting, wordIndex]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-14 overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-security-grid pointer-events-none" />

      {/* Radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0, 255, 136, 0.04) 0%, transparent 70%)',
        }}
      />

      {/* Subtle scan line */}
      <div className="scan-line-overlay" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column — text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            {/* Status indicator */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6">
              <span className="status-dot bg-accent-green animate-pulse-slow" aria-hidden="true" />
              <span className="font-mono text-xs text-text-muted tracking-widest uppercase">
                Analyst Online
              </span>
              <span className="ml-2 px-2 py-0.5 rounded border border-accent-green/20 text-accent-green text-xs font-mono">
                AVAILABLE
              </span>
            </motion.div>

            {/* Name */}
            <motion.div variants={itemVariants}>
              <p className="font-mono text-text-muted text-sm mb-2 tracking-wider">Hello, I'm</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-2">
                <span className="text-text-primary">SOMISETTY </span>
                <span className="gradient-text-green">CHAKRADHAR</span>
                <span className="text-accent-green animate-cursor-blink">_</span>
              </h1>
            </motion.div>

            {/* Title */}
            <motion.div variants={itemVariants} className="mb-4">
              <p className="font-mono text-base sm:text-lg text-text-secondary tracking-wide uppercase">
                Cybersecurity Engineer &amp; Security Enthusiast
              </p>
            </motion.div>

            {/* Typewriter focus area */}
            <motion.div variants={itemVariants} className="mb-4 h-7">
              <span className="font-mono text-sm text-text-muted">Focus: </span>
              <span className="font-mono text-sm text-accent-cyan">
                {displayed}
                <span className="terminal-cursor" aria-hidden="true" />
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
            >
              Building secure systems. Hunting threats.{' '}
              <span className="text-text-primary">Turning telemetry into intelligence.</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-8">
              <button onClick={onScrollToProjects} className="btn-primary">
                <Shield size={15} />
                Explore Projects
              </button>
              <button onClick={onScrollToLabs} className="btn-secondary">
                <FlaskConical size={15} />
                Security Labs
              </button>
              <a
                href="https://github.com/CHAKRADHAR-2"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                aria-label="GitHub profile"
              >
                <GitBranch size={15} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/chakradhar-somisetty-7c6h4a8k7rli"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon size={15} />
                LinkedIn
              </a>
              <a
                href="/resume.pdf"
                download
                className="btn-ghost"
                aria-label="Download resume"
              >
                <Download size={15} />
                Resume
              </a>
            </motion.div>

            {/* Terminal hint */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 p-3 rounded-lg border border-border/50 bg-bg-secondary/50 w-fit"
            >
              <span className="font-mono text-text-dim text-xs">Try:</span>
              {['whoami', 'projects', 'grep "MCP"'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => {
                    const el = document.getElementById('terminal');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="font-mono text-xs text-accent-green hover:text-glow-green transition-all px-2 py-1 rounded bg-accent-green/5 border border-accent-green/20 hover:border-accent-green/40"
                  aria-label={`Try terminal command: ${cmd}`}
                >
                  {cmd}
                </button>
              ))}
            </motion.div>
          </motion.div>

          {/* Right column — visual */}
          <motion.div
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <SecurityVisual />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-text-dim"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          aria-hidden="true"
        >
          <span className="font-mono text-xs tracking-widest">SCROLL</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Security shield visual
function SecurityVisual() {
  return (
    <div className="relative w-72 h-72 sm:w-80 sm:h-80">
      {/* Outer ring */}
      <motion.div
        className="absolute inset-0 rounded-full border border-accent-green/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute inset-4 rounded-full border border-accent-cyan/8"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />

      {/* Center shield */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {/* Glow */}
          <div
            className="absolute inset-0 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(0,255,136,0.12) 0%, transparent 70%)' }}
          />

          {/* Shield SVG */}
          <motion.svg
            width="140"
            height="140"
            viewBox="0 0 140 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            animate={{ filter: ['drop-shadow(0 0 8px rgba(0,255,136,0.3))', 'drop-shadow(0 0 20px rgba(0,255,136,0.5))', 'drop-shadow(0 0 8px rgba(0,255,136,0.3))'] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <path
              d="M70 12L20 32V72C20 98 42 118 70 128C98 118 120 98 120 72V32L70 12Z"
              stroke="#00ff88"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="rgba(0,255,136,0.04)"
            />
            <path
              d="M70 28L32 44V72C32 92 48 108 70 118C92 108 108 92 108 72V44L70 28Z"
              stroke="#00ff88"
              strokeWidth="0.8"
              strokeOpacity="0.3"
              fill="rgba(0,255,136,0.02)"
            />
            {/* Checkmark */}
            <motion.path
              d="M48 72L62 86L94 58"
              stroke="#00ff88"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </motion.svg>
        </div>
      </div>

      {/* Orbiting dots */}
      {['ENDPOINT', 'DETECT', 'ANALYZE', 'RESPOND'].map((label, i) => {
        const angle = (i * 90 * Math.PI) / 180;
        const radius = 120;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <motion.div
            key={label}
            className="absolute"
            style={{
              left: `calc(50% + ${x}px - 32px)`,
              top: `calc(50% + ${y}px - 12px)`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 + i * 0.2 }}
          >
            <div className="flex items-center gap-1 px-2 py-0.5 rounded border border-accent-green/20 bg-bg-primary/80">
              <span className="w-1 h-1 rounded-full bg-accent-green animate-pulse-slow" />
              <span className="font-mono text-accent-green text-[10px]">{label}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
