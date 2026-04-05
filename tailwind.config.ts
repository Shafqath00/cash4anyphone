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
        primary: {
          DEFAULT: "#00b894",
          dark: "#00a381",
          light: "#e6f9f4",
        },
        secondary: "#2d3436",
        accent: "#fdcb6e",
        muted: "#636e72",
        border: "#dfe6e9",
        card: "#f8f9fa",
      },
    },
  },
  plugins: [],
};

export default config;
