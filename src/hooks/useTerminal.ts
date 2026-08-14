// src/hooks/useTerminal.ts
import { useState, useCallback } from 'react';
import { parseCommand, autocomplete } from '../utils/commandParser';
import type { CommandOutput, TerminalLine } from '../utils/commandParser';

export interface TerminalEntry {
  id: string;
  prompt?: string;
  input?: string;
  output: TerminalLine[];
  isSystem?: boolean;
  action?: CommandOutput['action'];
}

const BOOT_SEQUENCE: TerminalLine[] = [
  { text: 'Initializing secure portfolio...', type: 'dim' },
  { text: '', type: 'normal' },
  { text: '[OK] Identity loaded', type: 'success' },
  { text: '[OK] Projects indexed', type: 'success' },
  { text: '[OK] Security labs indexed', type: 'success' },
  { text: '[OK] Certifications loaded', type: 'success' },
  { text: '[OK] Portfolio database ready', type: 'success' },
  { text: '', type: 'normal' },
  { text: 'Welcome, Analyst.', type: 'accent' },
  { text: '', type: 'normal' },
  { text: "Type 'help' to see available commands.", type: 'dim' },
];

function generateId() {
  return Math.random().toString(36).slice(2);
}

export function useTerminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: generateId(),
      output: BOOT_SEQUENCE,
      isSystem: true,
    },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [currentInput, setCurrentInput] = useState('');
  const [autocompleteHint, setAutocompleteHint] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<CommandOutput['action'] | null>(null);

  const executeCommand = useCallback(
    (input: string) => {
      const trimmed = input.trim();
      if (!trimmed) return;

      if (trimmed.toLowerCase() === 'clear') {
        setEntries([]);
        setCommandHistory((prev) => [...prev, trimmed]);
        setHistoryIndex(-1);
        setCurrentInput('');
        return;
      }

      if (trimmed.toLowerCase() === 'history') {
        const result = parseCommand(trimmed, commandHistory);
        setEntries((prev) => [
          ...prev,
          { id: generateId(), prompt: 'visitor@chakradhar:~$', input: trimmed, output: result.lines },
        ]);
        setCommandHistory((prev) => [...prev, trimmed]);
        setHistoryIndex(-1);
        setCurrentInput('');
        return;
      }

      const result = parseCommand(trimmed, commandHistory);

      setEntries((prev) => [
        ...prev,
        {
          id: generateId(),
          prompt: 'visitor@chakradhar:~$',
          input: trimmed,
          output: result.lines,
          action: result.action,
        },
      ]);

      if (result.action) {
        setPendingAction(result.action);
        // Clear after consumption
        setTimeout(() => setPendingAction(null), 100);
      }

      setCommandHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);
      setCurrentInput('');
      setAutocompleteHint(null);
    },
    [commandHistory]
  );

  const handleInputChange = useCallback((value: string) => {
    setCurrentInput(value);
    const hint = autocomplete(value);
    setAutocompleteHint(hint);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        executeCommand(currentInput);
        return;
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        if (autocompleteHint) {
          setCurrentInput(autocompleteHint);
          setAutocompleteHint(null);
        }
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (commandHistory.length === 0) return;
        const newIndex =
          historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex]);
        setAutocompleteHint(null);
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex === -1) return;
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCurrentInput('');
        } else {
          setHistoryIndex(newIndex);
          setCurrentInput(commandHistory[newIndex]);
        }
        setAutocompleteHint(null);
        return;
      }
    },
    [currentInput, commandHistory, historyIndex, autocompleteHint, executeCommand]
  );

  const clearTerminal = useCallback(() => {
    setEntries([]);
  }, []);

  return {
    entries,
    currentInput,
    autocompleteHint,
    pendingAction,
    executeCommand,
    handleInputChange,
    handleKeyDown,
    clearTerminal,
  };
}
