// src/components/Navbar/Navbar.tsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Terminal } from 'lucide-react';

interface NavbarProps {
  onOpenPalette: () => void;
  onFocusTerminal: () => void;
}

const NAV_LINKS = [
  { label: 'Terminal', href: '#terminal', icon: true },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Labs', href: '#labs' },
  { label: 'Write-ups', href: '#writeups' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenPalette, onFocusTerminal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = (href: string, isTerminal?: boolean) => {
    setMobileOpen(false);
    if (isTerminal) {
      onFocusTerminal();
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bg-primary/90 backdrop-blur-md border-b border-border shadow-panel'
            : 'bg-transparent'
        }`}
        role="banner"
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group focus-visible:ring-2 focus-visible:ring-accent-green rounded"
            aria-label="Scroll to top"
          >
            <span className="font-mono text-accent-green font-bold text-sm tracking-wider group-hover:text-glow-green transition-all">
              SENTINEL&gt;_
            </span>
            <span className="hidden sm:block text-text-dim text-xs font-mono tracking-widest">
              PORTFOLIO TERMINAL
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href, link.icon)}
                  className={`px-3 py-1.5 rounded text-xs font-mono tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'text-accent-green bg-accent-green/5'
                      : 'text-text-muted hover:text-text-primary hover:bg-bg-secondary'
                  } ${link.icon ? 'flex items-center gap-1' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.icon && <Terminal size={11} />}
                  {link.label.toUpperCase()}
                  {isActive && (
                    <span className="ml-1 inline-block w-1 h-1 bg-accent-green rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Ctrl+K button */}
            <button
              onClick={onOpenPalette}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded border border-border text-text-dim text-xs font-mono hover:border-accent-green/30 hover:text-text-muted transition-all"
              aria-label="Open command palette"
            >
              <span>Search</span>
              <kbd className="px-1 py-0.5 bg-bg-tertiary rounded text-xs border border-border/50">⌘K</kbd>
            </button>

            {/* Download Resume */}
            <a
              href="/resume.pdf"
              download
              className="hidden sm:flex btn-primary text-xs py-1.5 px-3"
              aria-label="Download resume PDF"
            >
              <Download size={13} />
              Resume
            </a>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-text-muted hover:text-text-primary transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-bg-primary/95 backdrop-blur-md"
              onClick={() => setMobileOpen(false)}
            />

            {/* Menu panel */}
            <motion.div
              className="absolute top-14 left-0 right-0 bg-bg-secondary border-b border-border p-4"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.href, link.icon)}
                    className="flex items-center gap-2 px-4 py-3 rounded text-sm font-mono text-text-muted hover:text-accent-green hover:bg-accent-green/5 transition-all text-left"
                  >
                    {link.icon && <Terminal size={14} />}
                    {link.label.toUpperCase()}
                  </button>
                ))}
              </nav>

              <div className="mt-4 pt-4 border-t border-border flex gap-2">
                <button
                  onClick={() => { onOpenPalette(); setMobileOpen(false); }}
                  className="flex-1 btn-secondary text-xs py-2 text-center justify-center"
                >
                  Search Portfolio
                </button>
                <a
                  href="/resume.pdf"
                  download
                  className="flex-1 btn-primary text-xs py-2 text-center justify-center"
                  onClick={() => setMobileOpen(false)}
                >
                  <Download size={13} />
                  Resume
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
