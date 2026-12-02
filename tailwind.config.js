/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        nexqa: {
          bg: '#0B1120',
          surface: '#111827',
          cyan: '#22d3ee',
          blue: '#3b82f6',
        }
      },
      boxShadow: {
        'cyan-glow': '0 0 25px -5px rgba(34, 211, 238, 0.45)',
        'cyan-glow-lg': '0 0 40px -5px rgba(34, 211, 238, 0.6)',
      }
    },
  },
  plugins: [],
}
