/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkbg: "#0a0f0d",
        cardbg: "#111f17",
        cardborder: "#1c382b",
        emeraldaccent: "#4ade80",
        amberwarn: "#fbbf24",
        redalert: "#f87171",
      },
      fontFamily: {
        sanskrit: ["'Tiro Devanagari Sanskrit'", "'Noto Sans Devanagari'", "serif"],
        clinical: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
}
