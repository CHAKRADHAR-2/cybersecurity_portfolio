// src/App.tsx
import { useState, useRef, useCallback } from 'react';
import { LoadingScreen } from './components/Loading/LoadingScreen';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { Terminal } from './components/Terminal/Terminal';
import { Dashboard } from './components/Dashboard/Dashboard';
import { Projects } from './components/Projects/Projects';
import { Labs } from './components/Labs/Labs';
import { Skills } from './components/Skills/Skills';
import { Certifications } from './components/Certifications/Certifications';
import { Writeups } from './components/Writeups/Writeups';
import { About } from './components/About/About';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { CommandPalette } from './components/CommandPalette/CommandPalette';
import { useCommandPalette } from './hooks/useCommandPalette';

function App() {
  const [loaded, setLoaded] = useState(false);
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);
  const terminalInputRef = useRef<HTMLInputElement>(null);
  const palette = useCommandPalette();

  // Handle terminal actions (scroll / open-project / navigate)
  const handleTerminalAction = useCallback(
    (action: { type: string; target: string }) => {
      if (action.type === 'scroll') {
        setTimeout(() => {
          const el = document.getElementById(action.target);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
      } else if (action.type === 'open-project') {
        setOpenProjectId(action.target);
        setTimeout(() => {
          const el = document.getElementById('projects');
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
      } else if (action.type === 'navigate') {
        window.open(action.target, '_blank', 'noopener,noreferrer');
      }
    },
    []
  );

  // Handle command palette selection
  const handlePaletteSelect = useCallback(
    (item: { action: string; target: string }) => {
      palette.close();
      setTimeout(() => {
        if (item.action === 'scroll') {
          const el = document.getElementById(item.target);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (item.action === 'open-project') {
          setOpenProjectId(item.target);
          setTimeout(() => {
            const el = document.getElementById('projects');
            el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        } else if (item.action === 'navigate') {
          window.open(item.target, '_blank', 'noopener,noreferrer');
        }
      }, 150);
    },
    [palette]
  );

  // Focus terminal
  const focusTerminal = useCallback(() => {
    const el = document.getElementById('terminal');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => terminalInputRef.current?.focus(), 500);
  }, []);


  if (!loaded) {
    return <LoadingScreen onComplete={() => setLoaded(true)} />;
  }

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Global background */}
      <div className="fixed inset-0 bg-security-grid opacity-20 pointer-events-none z-0" aria-hidden="true" />
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 50% at 50% -20%, rgba(0,255,136,0.03) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Navbar */}
      <Navbar onOpenPalette={palette.open} onFocusTerminal={focusTerminal} />

      {/* Command Palette */}
      <CommandPalette
        isOpen={palette.isOpen}
        query={palette.query}
        items={palette.items}
        selectedIndex={palette.selectedIndex}
        onClose={palette.close}
        onQueryChange={palette.handleQueryChange}
        onKeyDown={palette.handleKeyDown}
        onSelect={handlePaletteSelect}
        onSelectedIndexChange={palette.setSelectedIndex}
      />

      {/* Main content */}
      <main id="main-content" className="relative z-10">
        <Hero
          onScrollToProjects={() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onScrollToLabs={() => {
            document.getElementById('labs')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <Terminal
          onAction={handleTerminalAction}
          inputRef={terminalInputRef}
        />

        <Dashboard />

        <Projects
          openProjectId={openProjectId}
          onOpenProject={(id) => setOpenProjectId(id)}
        />

        <Labs />

        <Skills />

        <Writeups />

        <Certifications />

        <About />

        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
