/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gym: {
          black: "#0a0a0a",
          dark: "#111111",
          gray: "#1a1a1a",
          "gray-light": "#2a2a2a",
          red: "#DC2626",
          "red-dark": "#B91C1C",
          "red-light": "#EF4444",
          white: "#F5F5F5",
        },
      },
      fontFamily: {
        heading: ["var(--font-geist-sans)", "sans-serif"],
        body: ["var(--font-geist-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
