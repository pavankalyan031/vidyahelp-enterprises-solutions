/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#102A43', 900: '#0B1E33', 800: '#102A43', 700: '#1B3A5C' },
        royal: { DEFAULT: '#2563EB', dark: '#1D4ED8', light: '#EFF6FF' },
        accent: { DEFAULT: '#06B6D4', dark: '#0891B2' },
        mist: '#F4F7FB',
        slate2: '#243B53',
      },
      fontFamily: {
        display: ['Gambetta', 'Georgia', 'serif'],
        body: ['Sentient', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(16,42,67,.08)',
        lift: '0 20px 50px rgba(16,42,67,.14)',
        glow: '0 0 0 1px rgba(37,99,235,.12), 0 12px 40px rgba(37,99,235,.18)',
      },
    },
  },
  plugins: [],
};
