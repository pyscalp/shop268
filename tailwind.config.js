/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#285430',      // Deep Forest Green
        'secondary': '#5F8D4E',    // Lighter, Natural Green
        'accent': '#A4BE7B',       // Soft Green Accent
        'background': '#F5F5F5',   // Off-white/Light Gray
        'text-dark': '#1A1A1A',    // Very Dark Gray
        'text-light': '#E5E5E5',   // Light Gray for dark backgrounds
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}