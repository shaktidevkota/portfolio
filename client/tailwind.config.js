/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0D1220',
        slate2: '#141A2C',
        panel: '#1A2138',
        fog: '#ECE9F5',
        mute: '#A3A9C2',
        lav: '#B8A9F2',
        sky: '#86A8FF',
        rose: '#E9AAC4',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
