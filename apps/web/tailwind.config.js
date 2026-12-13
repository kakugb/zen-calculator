/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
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
          950: "#22301f",
        },
        cream: "#faf9f6",
        mist: "#f4f7f3",
        ink: "#1f2937",
        // Dark theme: deep forest-green surfaces (never pure black) with a
        // warm parchment foreground, keeping the sage identity at night.
        night: {
          950: "#0e1611",
          900: "#141e17",
          800: "#1c2921",
          700: "#26362c",
          600: "#31463a",
        },
        parchment: "#eaf1e7",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(51,72,49,0.06), 0 10px 30px -14px rgba(51,72,49,0.25)",
        lift: "0 2px 4px rgba(51,72,49,0.08), 0 18px 40px -16px rgba(51,72,49,0.35)",
        glow: "0 0 0 4px rgba(111,143,106,0.15)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
