/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Aileron alternative (Google font)
        aileron: ['Montserrat', 'sans-serif'],

        // Manrope
        manrope: ['Manrope', 'sans-serif'],

        // Hello Valentica alternative
        hello: ['Playfair Display', 'serif'],

        // Associate Sans alternative
        'associate-sans': ['Montserrat', 'sans-serif'],

        // already existing
        script: ['"Dancing Script"', 'cursive'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        iimt: {
          dark: '#0f172a',
          red: '#dc2626',
          blue: '#1e40af',
        },
      },
    },
  },
  plugins: [],
}
