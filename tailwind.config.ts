import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // These follow the light or dark theme (values in src/styles/globals.css)
        paper: "var(--paper)",
        ink: "var(--ink)",
        soft: "var(--soft)",
        line: "var(--line)",
        muted: "var(--muted)",
        brand: "var(--brand)",
        // Fixed brand colour for buttons and full colour sections
        nevara: "#5A1FE0",
        lightBg: "var(--paper)",
        darkBg: "var(--paper)",
        lightText: "var(--ink)",
        darkText: "var(--ink)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
      animation: {
        marquee: "marquee var(--duration) linear infinite",
        "marquee-vertical": "marquee-vertical var(--duration) linear infinite",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--gap)))" },
        },
        "marquee-vertical": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(calc(-100% - var(--gap)))" },
        },
      },
    },
  },
  darkMode: "class", // Enables dark mode using the "class" strategy
};

export default config;
