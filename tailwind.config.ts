import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7f4",
          100: "#d5ece4",
          500: "#2f8f74",
          600: "#23745e",
          700: "#1c5c4b",
          900: "#0f2f27",
        },
      },
    },
  },
  plugins: [],
};
export default config;
