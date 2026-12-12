/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: "#f2f6f1",
          100: "#eef3ec",
          200: "#dce8d8",
          300: "#c2d6bd",
          400: "#a3bf9d",
          500: "#6f8f6a",
          600: "#557a52",
          700: "#4c6b47",
          800: "#3e573c",
          900: "#334831",
        },
        cream: "#faf9f6",
        ink: "#1f2937",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
