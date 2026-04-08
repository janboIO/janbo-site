import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#050A18",
        cyan: {
          DEFAULT: "#00F5D4",
          dim: "#00C4AA",
        },
        gold: {
          DEFAULT: "#F5A623",
          dim: "#C4841C",
        },
        slate: {
          900: "#0D1526",
          800: "#111D33",
          700: "#162040",
        },
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        dm: ["var(--font-dm-sans)", "sans-serif"],
      },
      backgroundImage: {
        "grain": "url('/grain.svg')",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0,245,212,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(0,245,212,0.6)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
