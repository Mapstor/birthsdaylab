import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Inter",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Inter",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        ink: {
          950: "#0b0f1a",
          900: "#101522",
          800: "#1a2030",
          700: "#2a3142",
          500: "#4a5366",
          400: "#6b7383",
          300: "#9aa1ae",
          200: "#c4c9d2",
          100: "#e6e8ec",
          50: "#f5f6f8",
        },
        accent: {
          DEFAULT: "#ff5a3c",
          600: "#e94a2c",
          500: "#ff5a3c",
          300: "#ff8870",
          100: "#ffe2d9",
        },
        sea: {
          700: "#0e6b78",
          500: "#13a3b3",
          300: "#7ecbd2",
          100: "#d9f0f2",
        },
      },
      maxWidth: {
        prose: "68ch",
        page: "76rem",
        tool: "44rem",
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(16,21,34,0.04), 0 8px 24px -8px rgba(16,21,34,0.10)",
        toolPanel:
          "0 1px 0 0 rgba(16,21,34,0.04), 0 20px 40px -16px rgba(16,21,34,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
