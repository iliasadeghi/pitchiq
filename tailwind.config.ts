import type { Config } from 'tailwindcss';

// Colors reference CSS variables (see src/styles/index.css) so the palette is defined once.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        raised: token('raised'),
        ink: token('ink'),
        muted: token('muted'),
        line: token('line'),
        volt: token('volt'),
        'volt-ink': token('volt-ink'),
        blaze: token('blaze'),
        gold: token('gold'),
        sky: token('sky'),
        pitch: token('pitch'),
        'pitch-light': token('pitch-light'),
      },
      fontFamily: {
        display: ['"Outfit Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Outfit Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        // Rounded panel radius from the quiz-hub system (2rem panels, 1.2rem tiles).
        panel: '2rem',
        tile: '1.2rem',
      },
      boxShadow: {
        ring: 'var(--ring)',
        card: 'var(--lift)',
        volt: '0 0 0 2px rgb(var(--volt) / 0.6)',
        blaze: '0 0 0 2px rgb(var(--blaze) / 0.6)',
      },
      keyframes: {
        pulseDot: {
          '0%': { boxShadow: '0 0 0 0 rgb(var(--blaze) / 0.7)' },
          '100%': { boxShadow: '0 0 0 10px rgb(var(--blaze) / 0)' },
        },
      },
      animation: {
        'pulse-dot': 'pulseDot 1.4s ease-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
