/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        offrecord: {
          bg: '#F5F7EC',       // Authentic Off Record cream background
          surface: '#EAEED7',  // Off Record soft cream container
          dark: '#0C1126',     // Off Record deep navy / near-black text & dark cards
          card: '#FFFFFF',     // Clean white cards
          border: 'rgba(12, 17, 38, 0.1)',
          muted: '#4E5161',    // Editorial secondary text
          lime: '#D3DE5C',     // Signature Off Record vibrant lime
          limeHover: '#C2CE4B',
          lilac: '#E7CCEF',    // Off Record lilac accent
          mint: '#7BE8BE',     // Off Record mint accent
          amber: '#FFCB66',    // Off Record warm accent
          red: '#FF2244',      // Off Record live broadcast red
          violet: '#7C3AED',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Libre Caslon Text"', 'Georgia', 'serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        hindi: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        'offrecord': '0 4px 24px -2px rgba(12, 17, 38, 0.06)',
        'offrecord-card': '0 8px 30px -4px rgba(12, 17, 38, 0.08)',
        'glow-lime': '0 0 25px -4px rgba(211, 222, 92, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
