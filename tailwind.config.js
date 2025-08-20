/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FFFFFF', // White
        secondary: '#F0F0F0', // Light Gray
        accent: '#007bff', // Blue
        dark: '#333333', // Dark text
        gray: '#666666', // Medium gray text
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Or any preferred modern sans-serif font
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #e0f2fe, #bfdbfe)', // Light blue gradient
      },
    },
  },
  plugins: [],
}