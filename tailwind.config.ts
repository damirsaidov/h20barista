import type { Config } from "tailwindcss";

const config: Config = {
  // ADD THIS LINE RIGHT HERE:
  darkMode: "class", 
  
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ... your existing theme extensions
    },
  },
  plugins: [],
};

export default config;