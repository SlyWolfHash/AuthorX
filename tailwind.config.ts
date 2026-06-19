import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#070707",
        graphite: "#2b2b2b",
        field: "#f7f7f4",
        line: "#d8d8d0",
        muted: "#72726c",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Arial",
          "sans-serif",
        ],
        display: [
          "ui-serif",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif",
        ],
      },
      boxShadow: {
        hairline: "0 0 0 1px rgba(7, 7, 7, 0.08)",
        "soft-depth": "0 24px 80px rgba(7, 7, 7, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
