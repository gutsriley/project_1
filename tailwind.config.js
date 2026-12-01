/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Extended rich slate tones to support ultra-clean dark theme
        slate: {
          750: '#24334a', // Rich navy-slate for hovers and subtle elevation
          850: '#141e2e', // Deep rich indigo-slate for sub-containers and headers
        },
        // Modern sapphire & electric sky blue palette
        sapphire: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        // Midnight luxury dark surfaces
        midnight: {
          700: '#334155',
          750: '#24334a',
          800: '#1e293b',
          850: '#162235',
          900: '#0f172a',
          950: '#0b1120',
        },
        // Semantic aliases
        dark: {
          bg: '#0f172a',      // Rich slate navy base (lighter & colorful)
          canvas: '#0f172a',  // Canvas
          card: '#1e293b',    // Slate 800 card
          cardHover: '#24334a',
          border: 'rgba(148, 163, 184, 0.15)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace']
      },
      boxShadow: {
        'glow-sky': '0 0 25px -5px rgba(56, 189, 248, 0.25)',
        'glow-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.25)',
        'glow-rose': '0 0 25px -5px rgba(244, 63, 94, 0.25)',
        'glow-purple': '0 0 25px -5px rgba(168, 85, 247, 0.25)',
      }
    },
  },
  plugins: [],
}
