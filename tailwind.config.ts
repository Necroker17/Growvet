import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#15324A",
        paper: "#F4F7F5",
        sage: "#5E8B7E",
        sageDeep: "#47695D",
        terracota: "#E08A4B",
        terracotaDeep: "#9C4F1F",
      },
      fontFamily: {
        sora: ["var(--font-sora)", "sans-serif"],
        jakarta: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      maxWidth: {
        content: "1080px",
        prose: "680px",
      },
    },
  },
  plugins: [],
};

export default config;
