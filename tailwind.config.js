const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "Space Grotesk", ...defaultTheme.fontFamily.sans],
        display: ["Space Grotesk", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        brand: {
          primary: "#4338CA",
          secondary: "#0EA5E9",
          accent: "#F97316",
          success: "#22C55E",
          surface: "#F7F9FB",
          soft: "#EEF2FF",
          ink: "#0F172A",
          muted: "#64748B",
        },
      },
      boxShadow: {
        'brand-soft': "0 25px 60px rgba(15, 23, 42, 0.08)",
      },
      borderRadius: {
        'brand-xl': "28px",
      },
      backgroundImage: {
        'brand-radial': "radial-gradient(circle at top, #ecf0ff, #f8fbff 40%, #fdfdfd)",
      },
    },
  },
  plugins: [],
}
