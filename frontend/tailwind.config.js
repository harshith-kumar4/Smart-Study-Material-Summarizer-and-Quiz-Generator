/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2F80ED",
        secondary: "#56CCF2",
        accent: "#BB6BD9",
        background: "#F9FAFB",
        surface: "#FFFFFF",
      },
    },
  },
  plugins: [],
}
