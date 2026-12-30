/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        kanit: ['Kanit', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#0C0C0C',
        surface: '#131416',
        'surface-elevated': '#181A1E',
        ink: '#D7E2EA',
        'ink-muted': '#8F9EAA',
        accent: '#7DD3FC',
      },
    },
  },
  plugins: [],
};
