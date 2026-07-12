import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171615",
        paper: "#f7f2e8",
        chalk: "#fffaf1",
        clay: "#a63f32",
        moss: "#526b52",
        cobalt: "#263f66",
        gold: "#b28a48"
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 48px rgba(23, 22, 21, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
