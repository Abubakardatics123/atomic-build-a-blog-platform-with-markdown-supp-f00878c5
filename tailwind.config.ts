import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Georgia", "Cambria", '"Times New Roman"', "Times", "serif"],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      colors: {
        brand: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
      },
      typography: (theme: (path: string) => string) => ({
        DEFAULT: {
          css: {
            fontFamily: theme("fontFamily.sans"),
            h1: { fontFamily: theme("fontFamily.serif"), fontWeight: "700" },
            h2: { fontFamily: theme("fontFamily.serif"), fontWeight: "700" },
            h3: { fontFamily: theme("fontFamily.serif"), fontWeight: "600" },
            h4: { fontFamily: theme("fontFamily.serif"), fontWeight: "600" },
            "code::before": { content: '""' },
            "code::after": { content: '""' },
            code: {
              backgroundColor: theme("colors.gray.100"),
              borderRadius: "0.25rem",
              paddingLeft: "0.375rem",
              paddingRight: "0.375rem",
              paddingTop: "0.125rem",
              paddingBottom: "0.125rem",
              fontWeight: "400",
            },
          },
        },
        invert: {
          css: {
            code: {
              backgroundColor: theme("colors.gray.800"),
            },
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
