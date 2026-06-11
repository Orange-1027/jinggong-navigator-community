import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Microsoft YaHei",
          "PingFang SC",
          "sans-serif"
        ],
        serif: [
          "STSong",
          "SimSun",
          "Songti SC",
          "Georgia",
          "serif"
        ]
      },
      colors: {
        primary: {
          50: "#fff5f3",
          100: "#ffe6e1",
          500: "#b52a2f",
          600: "#981e25",
          700: "#7d1720",
          900: "#3b0d13"
        },
        gold: {
          100: "#fff1ca",
          300: "#eac55d",
          500: "#c99a2e",
          700: "#8b681c"
        },
        ink: {
          700: "#243142",
          800: "#162235",
          900: "#0d1422"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(13, 20, 34, 0.10)",
        card: "0 10px 30px rgba(13, 20, 34, 0.08)"
      },
      backgroundImage: {
        "warm-grid":
          "linear-gradient(rgba(181,42,47,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(181,42,47,0.05) 1px, transparent 1px)",
        "radial-warm":
          "radial-gradient(circle at 20% 20%, rgba(234,197,93,0.28), transparent 26%), radial-gradient(circle at 80% 10%, rgba(181,42,47,0.18), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;
