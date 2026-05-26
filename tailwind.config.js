/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        criminal: {
          DEFAULT: '#e11d48', // Elegant red
          dark: '#be123c',
          light: '#fb7185',
        },
        polri: {
          gold: '#d4af37', // Metallic gold
          yellow: '#fbbf24',
        },
        tactical: {
          bg: '#f8f9fa', // Crisp white/gray bg
          panel: '#ffffff', // Pure white panels
          border: '#e5e7eb', // Light gray border
          text: '#111827', // Rich black text
          muted: '#6b7280', // Elegant muted
          dark: '#1a1a1a', // Exclusive black
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 10px 25px -5px rgba(212, 175, 55, 0.4)',
        'glow-black': '0 10px 25px -5px rgba(0, 0, 0, 0.2)',
        '3d': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'inner-3d': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
}
