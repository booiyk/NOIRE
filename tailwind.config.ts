import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        obsidian: "#050505",
        paper: "#FFFFFF",
        bone: "#F5F5F3",
        ash: "#888888",
        rule: "#D9D9D9",
      },
      fontFamily: {
        display: ["var(--font-display)", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.24em",
        ultra: "0.38em",
      },
      fontSize: {
        "display-xl": ["clamp(3.2rem, 11vw, 10.5rem)", { lineHeight: "0.86", letterSpacing: "-0.03em" }],
        "display-l": ["clamp(2.4rem, 6.4vw, 6rem)", { lineHeight: "0.92", letterSpacing: "-0.02em" }],
        "display-m": ["clamp(1.9rem, 3.6vw, 3.2rem)", { lineHeight: "1.02", letterSpacing: "-0.01em" }],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
};

export default config;
