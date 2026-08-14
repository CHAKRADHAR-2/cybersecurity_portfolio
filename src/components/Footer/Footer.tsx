// src/components/Footer/Footer.tsx
import { GitBranch, Mail, Terminal } from 'lucide-react';
import { LinkedInIcon } from '../icons/LinkedInIcon';

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-accent-green" />
            <span className="font-mono text-text-muted text-sm">
              <span className="text-accent-green">SENTINEL&gt;_</span>
              {' '}Somisetty Chakradhar
            </span>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/CHAKRADHAR-2"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-dim hover:text-accent-green transition-colors"
              aria-label="GitHub"
            >
              <GitBranch size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/chakradhar-somisetty-7c6h4a8k7rli"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-dim hover:text-accent-cyan transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={16} />
            </a>
            <a
              href="mailto:luckysomisetty17427@gmail.com"
              className="text-text-dim hover:text-accent-green transition-colors"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>

          {/* Copyright */}
          <p className="font-mono text-text-dim text-xs text-center sm:text-right">
            © 2026 Somisetty Chakradhar
          </p>
        </div>
      </div>
    </footer>
  );
}
