/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#08081a',
          50: '#1a1a35',
          100: '#12122a',
          200: '#0e0e22',
        },
        gold: {
          DEFAULT: '#d4a96a',
          light: '#e8c99a',
          dark: '#a87840',
          shine: '#f0d5a0',
        },
        blush: {
          DEFAULT: '#f2d5c0',
          light: '#faeee6',
          dark: '#e0b89a',
        },
        celestial: {
          blue: '#1a2060',
          purple: '#2d1b69',
          teal: '#0d4a5a',
        }
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        body: ['"Raleway"', 'sans-serif'],
        accent: ['"Playfair Display"', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'pulse-gold': 'pulse-gold 2s ease-in-out infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite alternate',
        'scroll-down': 'scroll-down 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 169, 106, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 169, 106, 0.7)' },
        },
        twinkle: {
          '0%': { opacity: '0.3', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1.2)' },
        },
        'scroll-down': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(10px)', opacity: '0.5' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
