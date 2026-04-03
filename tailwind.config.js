/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#00ff41',
          blue: '#0ff',
          yellow: '#fcee0a',
          crimson: '#ff003c',
        },
        background: '#040404',
        card: 'rgba(10, 10, 10, 0.7)'
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['"Inter"', '"Outfit"', 'sans-serif'],
      },
      boxShadow: {
        'neon-green': '0 0 5px theme("colors.neon.green"), 0 0 20px theme("colors.neon.green")',
        'neon-blue': '0 0 5px theme("colors.neon.blue"), 0 0 20px theme("colors.neon.blue")',
        'neon-yellow': '0 0 5px theme("colors.neon.yellow"), 0 0 20px theme("colors.neon.yellow")',
        'neon-crimson': '0 0 5px theme("colors.neon.crimson"), 0 0 20px theme("colors.neon.crimson")',
      }
    },
  },
  plugins: [],
}
