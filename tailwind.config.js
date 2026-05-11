/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#579CA9',
        'primary-dark': '#469595',
        secondary: '#DBD3C7',
        accent: '#EDBB7E',
      },
    },
  },
  plugins: [],
}