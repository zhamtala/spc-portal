/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spcRed: "#8B0000",
        spcGold: "#D4AF37",
        spcLight: "#f5f5f5",
      },
    },
  },
  plugins: [],
};