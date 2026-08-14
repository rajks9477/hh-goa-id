/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hh-orange': '#FF4500',
        'hh-dark': '#0B0B0B'
      }
    },
  },
  plugins: [],
}