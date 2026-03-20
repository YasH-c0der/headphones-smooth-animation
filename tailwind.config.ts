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
        background: "#050505",
        secondary: "#0A0A0C",
        sonyBlue: "#0050FF",
        electricCyan: "#00D6FF",
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(circle, #050815 0%, #050505 100%)",
        "primary-gradient": "linear-gradient(to right, #0050FF, #00D6FF)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
