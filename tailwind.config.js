/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Menlo', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: '#0a0a0a',
        cream: '#efe6d6',
        signal: '#ff4d6d',
      },
    },
  },
  plugins: [],
}
