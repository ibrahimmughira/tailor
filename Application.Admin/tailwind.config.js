/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,ts}'],
  darkMode: 'class',
  important: true,
  theme: {
    extend: {
      colors: {
        atelier: {
          input: 'rgb(var(--atelier-input) / <alpha-value>)',
          card: 'rgb(var(--atelier-card) / <alpha-value>)',
          gold: 'rgb(var(--atelier-gold) / <alpha-value>)',
          'gold-soft': 'rgb(var(--atelier-gold-soft) / <alpha-value>)',
          white: 'rgb(var(--atelier-white) / <alpha-value>)',
          'slate-bright': 'rgb(var(--atelier-slate-bright) / <alpha-value>)',
          'slate-muted': 'rgb(var(--atelier-slate-muted) / <alpha-value>)',
          'slate-bg': 'rgb(var(--atelier-bg) / <alpha-value>)',
        },
      },
      boxShadow: {
        atelier:
          '0 4px 6px -1px rgb(var(--atelier-slate-muted) / 0.15), 0 2px 4px -2px rgb(var(--atelier-slate-muted) / 0.1)',
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
