import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2d2d2d",
        "on-primary": "#ffffff",
        secondary: "#5d5e5b",
        background: "#ffffff",
        surface: "#fdf8f8",
        "surface-1": "#f7f3f2",
        "surface-2": "#f3f0f0",
        "surface-3": "#ebe7e6",
        "surface-lowest": "#ffffff",
        "on-surface": "#2d2d2d",
        "on-surface-variant": "#5d5e5b",
        outline: "#8e9192",
        "outline-variant": "#e1e3e3",
        error: "#ba1a1a",
        "error-container": "#ffdad6",
        gold: "#8a6d1a",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(0,0,0,0.05)",
        soft: "0 1px 2px rgba(0,0,0,0.03)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pop: {
          "0%": { transform: "scale(.6)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        fadeUp: "fadeUp .5s cubic-bezier(.2,.7,.2,1)",
        pop: "pop .4s cubic-bezier(.2,.9,.3,1.4)",
      },
    },
  },
  plugins: [],
};

export default config;
