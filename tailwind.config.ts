import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FFFFFF",
        surface: "#F6F5F2",
        surface2: "#EFEDE8",
        ink: "#14161B",
        "ink-soft": "#5B5F6B",
        "ink-faint": "#8B8F99",
        line: "#E7E5E1",
        signal: "#FF4D2E",
        "signal-soft": "#FFE8E1",
        "signal-dark": "#D93E22",
        accent2: "#1F6F5C",
        "accent2-soft": "#E1EFE9",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        widest2: "0.18em",
      },
      borderRadius: {
        sm2: "2px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,22,27,0.04), 0 8px 24px -12px rgba(20,22,27,0.10)",
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [],
};

export default config;
