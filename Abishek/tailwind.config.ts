import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
        serif: ["var(--font-serif)", ...defaultTheme.fontFamily.serif],
      },
      colors: {
        brand: {
          50: "#fdf2f3",
          100: "#fbe6e8",
          200: "#f6d0d4",
          300: "#eeaab1",
          400: "#e47883",
          500: "#d64d5b",
          600: "#be2f40", // Deep Red/Wine
          700: "#9f2231",
          800: "#851f2b",
          900: "#701e28",
          950: "#400d14",
        },
        accent: {
          50: "#fbf8f1",
          100: "#f5eee0",
          200: "#ebdac0",
          300: "#dec097",
          400: "#cea06d",
          500: "#c0854c",
          600: "#a4673d",
          700: "#844f33",
          800: "#6e402e",
          900: "#5a3628",
        },
        earth: {
          50: "#f9f8f6",
          100: "#f2efe9",
          200: "#e6e0d4",
          300: "#d3c8b4",
          400: "#bcab8f",
          500: "#a68f6d",
          600: "#8c7556",
          700: "#705d45",
          800: "#5c4d3b",
          900: "#4d4133",
          950: "#2a221b",
        },
        ink: "#1c1917", // Warm Black
        graphite: "#44403c", // Warm Dark Grey
      },
      boxShadow: {
        soft: "0 15px 40px rgba(15, 23, 42, 0.12)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          lg: "2rem",
          xl: "4rem",
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
