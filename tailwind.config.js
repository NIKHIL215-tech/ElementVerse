/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'cat-alkali':       '#ef4444',
        'cat-alkaline':     '#f97316',
        'cat-transition':   '#eab308',
        'cat-post':         '#84cc16',
        'cat-metalloid':    '#10b981',
        'cat-nonmetal':     '#06b6d4',
        'cat-halogen':      '#3b82f6',
        'cat-noble':        '#8b5cf6',
        'cat-lanthanide':   '#ec4899',
        'cat-actinide':     '#f43f5e',
        'cat-unknown':      '#6b7280',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      gridTemplateColumns: {
        '15': 'repeat(15, minmax(0, 1fr))',
      },
    },
  },
  plugins: [],
}
