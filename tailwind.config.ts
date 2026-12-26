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
        brand: {
          50: "#eefbf3",
          100: "#d6f5e3",
          500: "#108a56",
          600: "#0b6e44",
          700: "#095737",
          900: "#063b26",
        },
        crimson: {
          500: "#d63b47",
          600: "#b82834",
        },
      },
    },
  },
  plugins: [],
};
export default config;
