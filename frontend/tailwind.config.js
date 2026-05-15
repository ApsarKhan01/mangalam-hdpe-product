/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#1a2d4a", deep: "#152438", light: "#1e3a5f" },
        maroon: { logo: "#6b2c2c" },
        page: { DEFAULT: "#f5f6f8", dark: "#0f172a" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      maxWidth: { content: "1120px" },
      boxShadow: {
        card: "0 4px 24px rgba(26, 45, 74, 0.08)",
      },
    },
  },
  plugins: [],
};
