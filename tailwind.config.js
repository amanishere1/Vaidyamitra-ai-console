/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkbg: "#050a08",
        cardbg: "#0c1411",
        cardborder: "rgba(255,255,255,0.08)",
        emeraldaccent: "#34d399",
        amberwarn: "#fbbf24",
        redalert: "#fb7185",
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "'Inter'", "system-ui", "sans-serif"],
        sanskrit: ["'Tiro Devanagari Sanskrit'", "'Noto Sans Devanagari'", "serif"],
        clinical: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};
