
const flowbite = require("flowbite-react/tailwind");
const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  important: true,
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}', // Ensure these paths are correct
    'node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}',
    flowbite.content(),
    // Add Flowbite's components path
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      // Brand palette — taken from the academy's posters (navy, gold, emerald, cream)
      colors: {
        navy: {
          DEFAULT: "#0f1f45",
          950: "#0a1530",
          900: "#0f1f45",
          800: "#172c5e",
          700: "#213b7a",
          100: "#e6eaf4",
          50: "#f2f4fa",
        },
        gold: {
          DEFAULT: "#c9a54c",
          light: "#e8cf8a",
          dark: "#a8852f",
          50: "#fbf6e9",
        },
        emerald: {
          brand: "#0b7a4b",
        },
        cream: {
          DEFAULT: "#f7f3ea",
          dark: "#efe8d8",
        },
        // Existing components use blue-950 everywhere — point it at the brand navy
        blue: {
          950: "#0f1f45",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
        display: ['"Fraunces"', "Georgia", "serif"],
        urdu: ['"Noto Nastaliq Urdu"', '"Amiri"', "serif"],
        arabic: ['"Amiri"', "serif"],
        quran: ['"Amiri Quran"', '"Amiri"', "serif"],
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "marquee-rev": { from: { transform: "translateX(-50%)" }, to: { transform: "translateX(0)" } },
        bob: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        shine: { from: { transform: "translateX(-120%) skewX(-20deg)" }, to: { transform: "translateX(320%) skewX(-20deg)" } },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-rev": "marquee-rev 44s linear infinite",
        bob: "bob 5s ease-in-out infinite",
        "spin-slow": "spin 40s linear infinite",
        "spin-slower": "spin 80s linear infinite reverse",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(15, 31, 69, 0.18)",
        card: "0 1px 2px rgba(15, 31, 69, 0.06), 0 8px 24px -8px rgba(15, 31, 69, 0.12)",
      },
    },
  },
  plugins: [
    require('flowbite/plugin'),
    flowbite.plugin(),
    // Ensure Flowbite is required correctly here
  ],
};
