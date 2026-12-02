/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#1A4332",
        "forest-dark": "#123024",
        cream: "#F7F1E1",
        "xmas-red": "#C82828",
        "xmas-salmon": "#F4B8B0",
        "xmas-mustard": "#E5B85C",
        "xmas-wine": "#7F1D1D",
        "xmas-mint": "#34A08C",
        "xmas-gold": "#EAB308",
      },
      fontFamily: {
        display: ['"Shrikhand"', "Georgia", "serif"],
        condensed: ['"Oswald"', "Impact", "sans-serif"],
        slab: ['"Alfa Slab One"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
