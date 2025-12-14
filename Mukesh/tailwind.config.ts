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
          50: "#f0f9f4",
          100: "#dcf3e4",
          200: "#bae6cd",
          300: "#86d4a8",
          400: "#4aba7f",
          500: "#2d9d5f",
          600: "#1f7d4b",
          700: "#1a643d",
          800: "#175032",
          900: "#14422a",
        },
        accent: {
          400: "#f59e0b",
          500: "#d97706",
          600: "#b45309",
        },
        earth: {
          50: "#faf8f3",
          100: "#f5f1e8",
          200: "#e8dfc8",
          300: "#d4c5a0",
          400: "#b8a176",
          500: "#9d8558",
          600: "#7d6a45",
          700: "#5f5136",
          800: "#4a3f2b",
          900: "#3d3424",
        },
        ink: "#1a1f16",
        graphite: "#2d3328",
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
