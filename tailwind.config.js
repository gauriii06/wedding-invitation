/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        body: ['"Jost"', 'system-ui', 'sans-serif'],
        concert: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        royal: ['"Cinzel"', 'Georgia', 'serif'],
      },
      colors: {
        blush: { 50: '#fff6f8', 100: '#ffe8ee', 200: '#fbd0dc', 300: '#f5b3c7', 400: '#ec8fab' },
        powder: { 50: '#f3f9fd', 100: '#e1f0fa', 200: '#c4e1f3', 300: '#9fcbe8', 400: '#74afd6' },
        ivory: { DEFAULT: '#fffaf0', deep: '#f6ecd6' },
        gold: { light: '#f1d9a0', DEFAULT: '#c9a24b', deep: '#9b7424', antique: '#b8913a' },
        maroon: { 900: '#2a0508', 800: '#3d0a10', 700: '#5a0f18', 600: '#7a1420' },
        royal: { red: '#a3162a' },
        neon: { purple: '#a855f7', blue: '#38bdf8', magenta: '#ec4899', night: '#0a0618' },
      },
      keyframes: {
        eq: {
          '0%, 100%': { transform: 'scaleY(0.25)' },
          '50%': { transform: 'scaleY(1)' },
        },
        flicker: {
          '0%, 100%': { transform: 'scale(1) rotate(-1deg)', opacity: '0.95' },
          '50%': { transform: 'scale(1.08, 1.15) rotate(1.5deg)', opacity: '1' },
        },
        sweep: {
          '0%, 100%': { transform: 'rotate(-18deg)' },
          '50%': { transform: 'rotate(18deg)' },
        },
      },
      animation: {
        eq: 'eq 1.1s ease-in-out infinite',
        flicker: 'flicker 1.6s ease-in-out infinite',
        sweep: 'sweep 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
