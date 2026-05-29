
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: "#2E7D32",
        secondary: "#D4A54A",
        accent: "#8D6E63",
        cream: "#F8F6F1",
        charcoal: "#2D2D2D",
        darkGreen: "#1B5E20",
        lightCream: "#FBFAF6",
        borderCream: "#EAE6D9",
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
        accent: ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(0,0,0,0.05)',
        'glow': '0 0 20px rgba(46, 125, 50, 0.15)',
      }
    },
  },
  plugins: [],
}
