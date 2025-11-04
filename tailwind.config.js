/** @type {import('tailwindcss').Config} */
export default {
 content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
       sans: ['Poppins', 'ui-sans-serif', 'system-ui'], // 👈 body text
        heading: ["Montserrat", "sans-serif"] // 👈 headings
      },
    },
  },
  plugins: [],
}
