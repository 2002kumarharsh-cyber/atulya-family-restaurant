import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  "#fdf8ee",
          100: "#f8edcc",
          200: "#f0d999",
          300: "#e8c566",
          400: "#deb04d",
          500: "#C8A45C",
          600: "#9E7B3C",
          700: "#7a5e2e",
          800: "#5c4522",
          900: "#3d2e17",
        },
        teal: {
          50:  "#e8f7f7",
          100: "#c4ebeb",
          200: "#8dd7d7",
          300: "#56c3c3",
          400: "#4AACAC",
          500: "#2D8B8B",
          600: "#1E6B6B",
          700: "#154f4f",
          800: "#0d3333",
          900: "#061a1a",
        },
        charcoal: {
          50:  "#f5f5f6",
          100: "#e0e0e2",
          200: "#b8b8bc",
          300: "#909096",
          400: "#686870",
          500: "#3D3D42",
          600: "#2A2A2E",
          700: "#1A1A1E",
          800: "#111114",
          900: "#08080a",
        },
        rose: {
          400: "#C4707E",
          500: "#b85c6a",
        },
        walnut: {
          400: "#a07820",
          500: "#8B6914",
          600: "#6e5310",
        },
        ivory: {
          50:  "#FFFFFF",
          100: "#FFF8F0",
          200: "#FAF7F2",
          300: "#F2EFEA",
          400: "#E8E3DC",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        dm: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        outfit: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C8A45C 0%, #E8D5A3 50%, #9E7B3C 100%)",
        "gold-shimmer": "linear-gradient(90deg, #9E7B3C 0%, #E8D5A3 50%, #9E7B3C 100%)",
        "dark-gradient": "linear-gradient(180deg, #1A1A1E 0%, #2A2A2E 100%)",
        "hero-overlay": "linear-gradient(180deg, rgba(26,26,30,0.3) 0%, rgba(26,26,30,0.6) 60%, rgba(26,26,30,0.9) 100%)",
        "card-overlay": "linear-gradient(180deg, transparent 40%, rgba(26,26,30,0.9) 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "shimmer": "shimmer 2s infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      boxShadow: {
        "gold": "0 4px 24px rgba(200, 164, 92, 0.3)",
        "gold-lg": "0 8px 40px rgba(200, 164, 92, 0.4)",
        "dark": "0 8px 40px rgba(0, 0, 0, 0.4)",
        "card": "0 2px 20px rgba(0,0,0,0.08)",
        "card-hover": "0 8px 40px rgba(0,0,0,0.15)",
      },
      screens: {
        "xs": "480px",
      },
    },
  },
  plugins: [],
};

export default config;
