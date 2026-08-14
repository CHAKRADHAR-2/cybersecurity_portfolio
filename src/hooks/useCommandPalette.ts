// src/hooks/useCommandPalette.ts
import { useState, useCallback, useEffect } from 'react';
import { searchPortfolio } from '../data/searchIndex';
import type { SearchEntry } from '../data/searchIndex';

export interface PaletteItem {
  id: string;
  title: string;
  description: string;
  category: string;
  action: 'scroll' | 'open-project' | 'navigate';
  target: string;
}

const DEFAULT_ITEMS: PaletteItem[] = [
  { id: 'p-projects', title: 'Projects', description: 'View featured projects', category: 'Navigation', action: 'scroll', target: 'projects' },
  { id: 'p-sentinel', title: 'Sentinel-X', description: 'AI-powered insider threat detection platform', category: 'Project', action: 'open-project', target: 'sentinel-x' },
  { id: 'p-capscope', title: 'CapScope', description: 'AI agent security scanner — MCP / LangChain', category: 'Project', action: 'open-project', target: 'capscope' },
  { id: 'p-cancer', title: 'AI Cancer Prediction', description: 'React Native + XGBoost + Grad-CAM', category: 'Project', action: 'open-project', target: 'cancer-ai' },
  { id: 'p-labs', title: 'Security Labs', description: 'SQL Injection, XSS, Nmap, Wireshark investigations', category: 'Navigation', action: 'scroll', target: 'labs' },
  { id: 'p-skills', title: 'Skills', description: 'Technical cybersecurity and engineering skills', category: 'Navigation', action: 'scroll', target: 'skills' },
  { id: 'p-certs', title: 'Certifications', description: 'TryHackMe, Cisco, Forage, NPTEL', category: 'Navigation', action: 'scroll', target: 'certifications' },
  { id: 'p-writeups', title: 'Write-ups', description: 'Security technical write-ups', category: 'Navigation', action: 'scroll', target: 'writeups' },
  { id: 'p-about', title: 'About', description: 'Background and education', category: 'Navigation', action: 'scroll', target: 'about' },
  { id: 'p-contact', title: 'Contact', description: 'Email, GitHub, LinkedIn', category: 'Navigation', action: 'scroll', target: 'contact' },
  { id: 'p-resume', title: 'Resume', description: 'Download Chakradhar\'s resume', category: 'Action', action: 'scroll', target: 'contact' },
  { id: 'p-github', title: 'GitHub', description: 'github.com/CHAKRADHAR-2', category: 'Link', action: 'navigate', target: 'https://github.com/CHAKRADHAR-2' },
  { id: 'p-linkedin', title: 'LinkedIn', description: 'linkedin.com/in/chakradhar-somisetty', category: 'Link', action: 'navigate', target: 'https://linkedin.com/in/chakradhar-somisetty' },
];

function searchEntryToPaletteItem(entry: SearchEntry): PaletteItem {
  return {
    id: entry.id,
    title: entry.title,
    description: entry.description,
    category: entry.category,
    action: entry.action === 'open-project' ? 'open-project' : entry.action === 'scroll' ? 'scroll' : 'scroll',
    target: entry.actionTarget || entry.sectionId,
  };
}

export function useCommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [items, setItems] = useState<PaletteItem[]>(DEFAULT_ITEMS);

  // Open/close with Ctrl+K or Cmd+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setQuery('');
        setSelectedIndex(0);
        setItems(DEFAULT_ITEMS);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
        setQuery('');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const handleQueryChange = useCallback((q: string) => {
    setQuery(q);
    setSelectedIndex(0);
    if (!q.trim()) {
      setItems(DEFAULT_ITEMS);
      return;
    }
    const results = searchPortfolio(q);
    if (results.length > 0) {
      setItems(results.slice(0, 10).map((r) => searchEntryToPaletteItem(r.entry)));
    } else {
      setItems([]);
    }
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, items.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    },
    [items.length]
  );

  const open = useCallback(() => {
    setIsOpen(true);
    setQuery('');
    setSelectedIndex(0);
    setItems(DEFAULT_ITEMS);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
  }, []);

  return {
    isOpen,
    query,
    items,
    selectedIndex,
    setSelectedIndex,
    handleQueryChange,
    handleKeyDown,
    open,
    close,
  };
}
