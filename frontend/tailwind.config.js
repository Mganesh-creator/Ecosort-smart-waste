/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1C2620",
        paper: "#F2EFE4",
        surface: "#FAF8F1",
        mist: "#DAD4C2",
        moss: { DEFAULT: "#3B5D45", deep: "#25402E", light: "#E7EDE5" },
        clay: { DEFAULT: "#B5552A", light: "#F3E2D6" },
        stream: { DEFAULT: "#2F6E8C", light: "#DCEAF0" },
        gold: { DEFAULT: "#C99A3D", light: "#F4E8CC" },
        category: {
          plastic: "#2F6E8C",
          paper: "#C99A3D",
          glass: "#4F8F7B",
          metal: "#6B7280",
          organic: "#6E4A2E",
          ewaste: "#B5552A",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      borderRadius: {
        card: "10px",
      },
    },
  },
  plugins: [],
};
