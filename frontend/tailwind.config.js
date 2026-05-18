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
        'brand-green': '#10B981',
        'brand-yellow': '#FBBF24',
        'brand-dark': '#111827',
      }
    },
  },
  plugins: [],
}
