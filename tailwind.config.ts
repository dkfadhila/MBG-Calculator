import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 20px 60px -25px rgba(56, 189, 248, 0.45)",
        soft: "0 16px 50px -24px rgba(15, 23, 42, 0.2)"
      },
      keyframes: {
        pulseParticle: {
          "0%": { transform: "scale(0.8)", opacity: "0.8" },
          "100%": { transform: "scale(1.25)", opacity: "0" }
        }
      },
      animation: {
        "pulse-particle": "pulseParticle 1s ease-out forwards"
      }
    }
  },
  plugins: []
};

export default config;
