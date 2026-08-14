// src/components/CommandPalette/CommandPalette.tsx
import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, Folder, Cpu, BookOpen, Award, Mail, ExternalLink, Code } from 'lucide-react';
import { useCommandPalette } from '../../hooks/useCommandPalette';
import type { PaletteItem } from '../../hooks/useCommandPalette';

interface CommandPaletteProps {
  isOpen: boolean;
  query: string;
  items: PaletteItem[];
  selectedIndex: number;
  onClose: () => void;
  onQueryChange: (q: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  onSelect: (item: PaletteItem) => void;
  onSelectedIndexChange: (i: number) => void;
}

const categoryIcon = (cat: string) => {
  if (cat === 'Project') return <Cpu size={13} className="text-accent-green" />;
  if (cat === 'Security Lab') return <Code size={13} className="text-accent-cyan" />;
  if (cat === 'Certification') return <Award size={13} className="text-status-warning" />;
  if (cat === 'Link') return <ExternalLink size={13} className="text-text-muted" />;
  if (cat === 'Contact') return <Mail size={13} className="text-text-muted" />;
  if (cat === 'Skills' || cat === 'Skill') return <BookOpen size={13} className="text-accent-cyan" />;
  return <Folder size={13} className="text-text-muted" />;
};

export function CommandPalette({
  isOpen,
  query,
  items,
  selectedIndex,
  onClose,
  onQueryChange,
  onKeyDown,
  onSelect,
  onSelectedIndexChange,
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && items[selectedIndex]) {
      onSelect(items[selectedIndex]);
    }
    onKeyDown(e);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[90] command-palette-backdrop bg-bg-primary/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Palette */}
          <motion.div
            className="fixed top-1/4 left-1/2 -translate-x-1/2 z-[91] w-full max-w-lg px-4"
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <div className="bg-bg-secondary border border-border rounded-xl overflow-hidden shadow-panel">
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
                <Search size={16} className="text-text-muted shrink-0" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-sm text-text-primary outline-none placeholder-text-dim"
                  placeholder="Search portfolio..."
                  aria-label="Search portfolio"
                  aria-autocomplete="list"
                  aria-controls="palette-results"
                  aria-activedescendant={`palette-item-${selectedIndex}`}
                />
                <kbd className="px-1.5 py-0.5 bg-bg-tertiary border border-border rounded text-xs text-text-dim font-mono">
                  Esc
                </kbd>
              </div>

              {/* Results */}
              <div
                id="palette-results"
                className="max-h-80 overflow-y-auto"
                role="listbox"
                aria-label="Search results"
              >
                {items.length === 0 && (
                  <div className="px-4 py-8 text-center text-text-dim text-sm">
                    No results for "{query}"
                  </div>
                )}

                {items.map((item, i) => (
                  <button
                    key={item.id}
                    id={`palette-item-${i}`}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                      i === selectedIndex
                        ? 'bg-accent-green/8 text-text-primary'
                        : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
                    }`}
                    onClick={() => onSelect(item)}
                    onMouseEnter={() => onSelectedIndexChange(i)}
                    role="option"
                    aria-selected={i === selectedIndex}
                  >
                    <span className="shrink-0">{categoryIcon(item.category)}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{item.title}</div>
                      <div className="text-xs text-text-dim truncate mt-0.5">{item.description}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-text-dim font-mono px-1.5 py-0.5 rounded border border-border/50 bg-bg-panel">
                        {item.category}
                      </span>
                      {i === selectedIndex && (
                        <ArrowRight size={13} className="text-accent-green" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Footer */}
              <div className="px-4 py-2.5 border-t border-border flex gap-4 text-xs text-text-dim">
                <span><kbd className="font-mono">↑↓</kbd> navigate</span>
                <span><kbd className="font-mono">↵</kbd> select</span>
                <span><kbd className="font-mono">Esc</kbd> close</span>
                <span className="ml-auto font-mono text-accent-green/60">Ctrl+K</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
