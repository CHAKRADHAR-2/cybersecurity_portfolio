// src/components/Loading/LoadingScreen.tsx
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const STEPS = [
  { text: 'Loading identity', delay: 0 },
  { text: 'Loading projects', delay: 250 },
  { text: 'Loading security labs', delay: 500 },
  { text: 'Loading certifications', delay: 750 },
];

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showReady, setShowReady] = useState(false);
  const [visible, setVisible] = useState(true);

  // Respect reduced motion — skip immediately
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    // Schedule step completions
    STEPS.forEach((step, i) => {
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, i]);
      }, step.delay + 150);
    });

    // Show SYSTEM READY
    setTimeout(() => setShowReady(true), 950);

    // Begin exit
    setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 400);
    }, 1300);
  }, [onComplete]);

  const skip = () => {
    setVisible(false);
    setTimeout(onComplete, 200);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg-primary"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={skip}
          role="status"
          aria-label="Loading portfolio"
        >
          {/* Grid bg */}
          <div className="absolute inset-0 bg-security-grid opacity-30 pointer-events-none" />

          <div className="relative z-10 w-full max-w-sm px-8 font-mono">
            {/* Logo / Name */}
            <motion.div
              className="mb-8 text-center"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-accent-green text-sm tracking-[0.3em] uppercase mb-1">
                SENTINEL&gt;_
              </div>
              <div className="text-text-dim text-xs tracking-widest">PORTFOLIO TERMINAL</div>
            </motion.div>

            {/* Boot text */}
            <motion.div
              className="text-text-muted text-xs mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              BOOTING SECURITY PORTFOLIO...
            </motion.div>

            {/* Steps */}
            <div className="space-y-2">
              {STEPS.map((step, i) => (
                <motion.div
                  key={i}
                  className="flex items-center justify-between text-xs"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: completedSteps.includes(i) ? 1 : 0.3, x: 0 }}
                  transition={{ delay: step.delay / 1000 }}
                >
                  <span className="text-text-muted">
                    {step.text.padEnd(24, ' ')}
                    <span className="text-text-dim">{'........'.slice(0, 8)}</span>
                  </span>
                  <span
                    className={
                      completedSteps.includes(i) ? 'text-accent-green' : 'text-text-dim'
                    }
                  >
                    {completedSteps.includes(i) ? '[OK]' : '[  ]'}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* SYSTEM READY */}
            <AnimatePresence>
              {showReady && (
                <motion.div
                  className="mt-6 text-accent-green text-sm font-semibold tracking-widest text-glow-green"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  SYSTEM READY
                </motion.div>
              )}
            </AnimatePresence>

            {/* Progress bar */}
            <div className="mt-6 h-px bg-border overflow-hidden rounded">
              <motion.div
                className="loading-bar h-full"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.1, ease: 'easeInOut' }}
              />
            </div>

            {/* Skip hint */}
            <div className="mt-4 text-center text-text-dim text-xs opacity-60">
              Click anywhere to skip
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
