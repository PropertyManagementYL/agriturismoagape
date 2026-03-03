/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        corteccia: '#1A2B1C',
        panna: '#F3F5F0',
        salvia: '#DDE4D6',
        oliva: '#2D5A3D',
        argilla: '#7A9E7C',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'serif'],
      },
      screens: {
        'xs': '480px',
      },
    },
  },
  plugins: [],
}
