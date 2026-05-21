/**
 * tailwind.config.js
 * Extension de la palette Tailwind avec les couleurs officielles de Cup Comparator.
 */

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Fonds
        'bg-base':     '#0a0a0a',
        'bg-surface':  '#141414',
        'bg-card':     '#1c1c1c',
        'bg-sidebar':  '#111111',

        // Bordures
        'border-sub':  '#2a2a2a',
        'border-hover':'#333333',

        // Textes
        'text-primary':   '#f0f0f0',
        'text-secondary': '#888888',
        'text-hint':      '#555555',

        // Accent bleu
        'accent':          '#2563eb',
        'accent-hover':    '#3b82f6',
        'accent-subtle':   '#1e3a8a1a',

        // États
        'pareto-text':  '#4ade80',
        'pareto-bg':    '#052e16',
        'best-text':    '#2563eb',
        'best-bg':      '#1e3a8a22',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
