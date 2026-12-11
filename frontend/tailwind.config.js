/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["IBM Plex Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"]
      },
      colors: {
        agro: {
          50: "#f2f7f2",
          100: "#dfeadd",
          200: "#bfd4bb",
          300: "#96b88f",
          400: "#6f9b67",
          500: "#4f7f48",
          600: "#3d6439",
          700: "#325030",
          800: "#2a4029",
          900: "#233523"
        }
      }
    }
  },
  plugins: []
};
