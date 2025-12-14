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
          50: "#fafaf9", // Stone 50
          100: "#f5f5f4", // Stone 100
          200: "#e7e5e4", // Stone 200
          300: "#d6d3d1", // Stone 300
          400: "#a8a29e", // Stone 400
          500: "#78716c", // Stone 500
          600: "#57534e", // Stone 600
          700: "#44403c", // Stone 700
          800: "#292524", // Stone 800
          900: "#1c1917", // Stone 900
        },
        accent: {
          400: "#fb923c", // Orange 400 (Terracotta)
          500: "#f97316", // Orange 500
          600: "#ea580c", // Orange 600
        },
        ink: "#1c1917", // Warm Black
        graphite: "#44403c", // Warm Dark Gray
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
