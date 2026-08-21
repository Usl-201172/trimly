/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        "primary-container": "#D4AF37",
        "on-primary": "#ffffff",
        "gold-muted": "#B8972F",
        "gold-pressed": "#B8962E",
        "brand-gold": "#D4AF37",
        "surface": "#fbf9f9",
        "background": "#fbf9f9",
        "on-surface": "#1a1c1c",
        "on-surface-variant": "#4c4546",
        "surface-variant": "#e3e2e2",
        "outline-variant": "#cfc4c5",
        "surface-container": "#eeeeee",
        "surface-container-high": "#e8e8e8",
        "surface-container-low": "#f3f3f4",
        "surface-container-lowest": "#ffffff",
        "secondary": "#5e5e5e",
        "secondary-container": "#e2e2e2",
        "error": "#ba1a1a",
      },
      fontFamily: {
        montserrat: ["Montserrat"],
        inter: ["Inter"],
      },
      borderRadius: {
        xl: "1.5rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
}
