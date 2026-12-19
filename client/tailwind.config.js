/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0E12',
        emeraldGlow: '#00E676',
        winzoraGold: '#D4AF37',
      },
    },
  },
  plugins: [],
};
