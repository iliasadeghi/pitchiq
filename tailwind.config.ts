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
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        volt: '0 0 0 1px rgb(var(--volt) / 0.4), 0 12px 40px -12px rgb(var(--volt) / 0.55)',
        blaze: '0 0 0 1px rgb(var(--blaze) / 0.4), 0 12px 40px -12px rgb(var(--blaze) / 0.55)',
        card: 'var(--card-shadow)',
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        pulseDot: {
          '0%': { boxShadow: '0 0 0 0 rgb(var(--blaze) / 0.7)' },
          '100%': { boxShadow: '0 0 0 10px rgb(var(--blaze) / 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        sweep: { to: { strokeDashoffset: '0' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'pulse-dot': 'pulseDot 1.4s ease-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
