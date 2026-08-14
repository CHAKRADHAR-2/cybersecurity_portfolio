/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        bg: {
          primary: '#080c10',
          secondary: '#0d1117',
          tertiary: '#111820',
          panel: '#0a0f16',
        },
        border: {
          DEFAULT: '#1e2d3d',
          light: '#2d3f52',
          glow: '#00ff8820',
        },
        accent: {
          green: '#00ff88',
          cyan: '#00d4ff',
          'green-dim': '#00ff8840',
          'cyan-dim': '#00d4ff30',
        },
        text: {
          primary: '#e6edf3',
          secondary: '#b0bec5',
          muted: '#7d8590',
          dim: '#3d444d',
        },
        status: {
          warning: '#f7c948',
          danger: '#ff4757',
          success: '#00ff88',
          info: '#00d4ff',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'cursor-blink': 'blink 1s step-end infinite',
        'scan-line': 'scanline 8s linear infinite',
        'grid-move': 'gridmove 20s linear infinite',
        'glow-pulse': 'glowpulse 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'typing': 'typing 0.5s steps(20) forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200vh)' },
        },
        gridmove: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
        glowpulse: {
          '0%, 100%': { boxShadow: '0 0 5px #00ff8830, 0 0 10px #00ff8820' },
          '50%': { boxShadow: '0 0 15px #00ff8850, 0 0 30px #00ff8830' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(0, 255, 136, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 136, 0.03) 1px, transparent 1px)',
        'grid-pattern-subtle': 'linear-gradient(rgba(30, 45, 61, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 45, 61, 0.5) 1px, transparent 1px)',
        'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(0, 255, 136, 0.3)',
        'glow-green-sm': '0 0 10px rgba(0, 255, 136, 0.2)',
        'glow-cyan': '0 0 20px rgba(0, 212, 255, 0.3)',
        'glow-cyan-sm': '0 0 10px rgba(0, 212, 255, 0.2)',
        'panel': '0 4px 24px rgba(0, 0, 0, 0.6)',
        'card': '0 2px 12px rgba(0, 0, 0, 0.5)',
      },
      dropShadow: {
        'glow-green': '0 0 8px rgba(0, 255, 136, 0.6)',
        'glow-cyan': '0 0 8px rgba(0, 212, 255, 0.6)',
      },
    },
  },
  plugins: [],
}
