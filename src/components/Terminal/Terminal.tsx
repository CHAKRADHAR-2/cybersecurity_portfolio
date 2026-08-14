// src/components/Terminal/Terminal.tsx
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, ChevronRight, Minimize2, Maximize2, X } from 'lucide-react';
import { useTerminal } from '../../hooks/useTerminal';
import type { TerminalLine as TLine } from '../../utils/commandParser';

interface TerminalProps {
  onAction?: (action: { type: string; target: string }) => void;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

const lineClass: Record<TLine['type'], string> = {
  normal: 'text-text-secondary',
  success: 'text-accent-green',
  error: 'text-status-danger',
  warning: 'text-status-warning',
  accent: 'text-accent-cyan',
  dim: 'text-text-dim',
  header: 'text-accent-green font-bold',
  separator: 'text-border',
};

export function Terminal({ onAction, inputRef: externalRef }: TerminalProps) {
  const {
    entries,
    currentInput,
    autocompleteHint,
    pendingAction,
    executeCommand,
    handleInputChange,
    handleKeyDown,
  } = useTerminal();

  const outputRef = useRef<HTMLDivElement>(null);
  const internalInputRef = useRef<HTMLInputElement>(null);
  const inputRef = externalRef || internalInputRef;
  const [minimized, setMinimized] = useState(false);

  // Auto-scroll to bottom
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries]);

  // Dispatch actions
  useEffect(() => {
    if (pendingAction && onAction) {
      onAction(pendingAction);
    }
  }, [pendingAction, onAction]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <section
      id="terminal"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      aria-label="Interactive terminal"
    >
      {/* Section header */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="section-tag mb-2">Interactive Terminal</div>
        <h2 className="text-2xl font-bold text-text-primary">
          Explore the portfolio through commands
        </h2>
        <p className="text-text-muted text-sm mt-1">
          Type commands below. Try{' '}
          <code className="font-mono text-accent-green text-xs px-1.5 py-0.5 bg-accent-green/5 rounded border border-accent-green/20">
            help
          </code>
          {' '}to get started.
        </p>
      </motion.div>

      {/* Terminal window */}
      <motion.div
        className="card-panel overflow-hidden shadow-panel"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{ boxShadow: '0 0 40px rgba(0,255,136,0.04), 0 4px 24px rgba(0,0,0,0.6)' }}
      >
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-bg-panel">
          <div className="flex items-center gap-3">
            {/* Traffic lights */}
            <div className="flex gap-1.5" aria-hidden="true">
              <button
                className="w-3 h-3 rounded-full bg-status-danger/70 hover:bg-status-danger transition-colors"
                onClick={() => setMinimized(true)}
                aria-label="Minimize terminal"
              />
              <div className="w-3 h-3 rounded-full bg-status-warning/70" />
              <div className="w-3 h-3 rounded-full bg-status-success/70" />
            </div>
            <div className="flex items-center gap-2 text-text-dim">
              <TerminalIcon size={13} />
              <span className="font-mono text-xs">visitor@chakradhar:~</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMinimized(!minimized)}
              className="text-text-dim hover:text-text-muted transition-colors p-1"
              aria-label={minimized ? 'Maximize terminal' : 'Minimize terminal'}
            >
              {minimized ? <Maximize2 size={13} /> : <Minimize2 size={13} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {!minimized && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Output area */}
              <div
                ref={outputRef}
                className="terminal-output overflow-y-auto p-4 space-y-0.5 cursor-text"
                style={{ height: '340px', maxHeight: '340px' }}
                onClick={focusInput}
                role="log"
                aria-live="polite"
                aria-label="Terminal output"
              >
                {entries.map((entry) => (
                  <div key={entry.id}>
                    {/* Command line */}
                    {entry.input !== undefined && (
                      <div className="flex items-start gap-2 mt-2">
                        <span className="font-mono text-xs text-accent-green shrink-0 select-none">
                          {entry.prompt}
                        </span>
                        <span className="font-mono text-xs text-text-primary">{entry.input}</span>
                      </div>
                    )}

                    {/* Output lines */}
                    {entry.output.map((line, j) => (
                      <div
                        key={j}
                        className={`font-mono text-xs leading-5 whitespace-pre ${lineClass[line.type]}`}
                      >
                        {line.text || '\u00A0'}
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Input area */}
              <div
                className="flex items-center gap-2 px-4 py-3 border-t border-border bg-bg-panel"
                onClick={focusInput}
              >
                <span className="font-mono text-xs text-accent-green shrink-0 select-none" aria-hidden="true">
                  visitor@chakradhar:~$
                </span>
                <div className="flex-1 relative">
                  {/* Autocomplete ghost text */}
                  {autocompleteHint && autocompleteHint.startsWith(currentInput) && (
                    <span
                      className="absolute inset-0 font-mono text-xs text-text-dim pointer-events-none flex items-center"
                      aria-hidden="true"
                    >
                      <span className="text-transparent">{currentInput}</span>
                      <span>{autocompleteHint.slice(currentInput.length)}</span>
                    </span>
                  )}
                  <input
                    ref={inputRef}
                    type="text"
                    value={currentInput}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="w-full bg-transparent font-mono text-xs text-text-primary outline-none caret-accent-green"
                    placeholder=""
                    autoCapitalize="off"
                    autoCorrect="off"
                    autoComplete="off"
                    spellCheck={false}
                    aria-label="Terminal input"
                    aria-describedby="terminal-hint"
                  />
                </div>
                <span className="terminal-cursor shrink-0" aria-hidden="true" />
              </div>

              {/* Keyboard shortcuts hint */}
              <div
                id="terminal-hint"
                className="px-4 py-2 border-t border-border/50 flex flex-wrap gap-x-4 gap-y-1"
              >
                {[
                  ['↑↓', 'history'],
                  ['Tab', 'autocomplete'],
                  ['Ctrl+K', 'command palette'],
                  ['Enter', 'execute'],
                ].map(([key, desc]) => (
                  <span key={key} className="font-mono text-xs text-text-dim">
                    <kbd className="px-1 py-0.5 bg-bg-tertiary rounded border border-border/50 text-[10px] mr-1">
                      {key}
                    </kbd>
                    {desc}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Quick command chips */}
      <div className="mt-4 flex flex-wrap gap-2 items-center">
        <span className="text-text-dim text-xs font-mono">Try:</span>
        {[
          'help',
          'whoami',
          'projects',
          'grep "sentinel"',
          'grep "MCP"',
          'neofetch',
          'sudo hire chakradhar',
        ].map((cmd) => (
          <button
            key={cmd}
            onClick={() => {
              executeCommand(cmd);
              if (!minimized) inputRef.current?.focus();
            }}
            className="font-mono text-xs text-accent-green px-2.5 py-1 rounded border border-accent-green/20 bg-accent-green/5 hover:border-accent-green/50 hover:bg-accent-green/10 transition-all"
            aria-label={`Execute command: ${cmd}`}
          >
            {cmd}
          </button>
        ))}
      </div>
    </section>
  );
}
