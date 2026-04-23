import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#6C5CE7",
          dark: "#5245c9",
          light: "#EEECFF",
        },
        accent: "#FF7A59",
        bg: "#F7F7FB",
        ink: "#101828",
        muted: "#667085",
      },
      boxShadow: {
        soft: "0 8px 24px -12px rgba(16, 24, 40, 0.18)",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Noto Sans Devanagari", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
