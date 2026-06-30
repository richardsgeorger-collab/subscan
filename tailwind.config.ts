import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      colors: {
        bg: "#0f0f0f",
        surface: "#1a1a1a",
        "surface-2": "#202023",
        line: "rgba(255,255,255,0.08)",
        text: "#ededed",
        muted: "#9a9aa3",
        dim: "#6b6b73",
        accent: {
          1: "#4f7bff",
          2: "#7c5cff",
          3: "#b14fff",
        },
      },
    },
  },
  plugins: [],
};

export default config;
