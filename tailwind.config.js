/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#2563EB' ,
          bg: '#0B1220' ,
          neutral: '#F9FAFB' ,
        }
      }
    },
  },
  darkMode : 'class' , //or media
  plugins: [],
}

