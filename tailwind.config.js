/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rocoto: { DEFAULT: "#C8201A", oscuro: "#8B1510", claro: "#E8463A" },
        maiz: { DEFAULT: "#F2B33D", oscuro: "#C98A12" },
        crema: { DEFAULT: "#FBF4E6", 2: "#F3E6CC" },
        verde: { DEFAULT: "#2E7A4A", oscuro: "#1F5534" },
        tinta: { DEFAULT: "#1C1210", 2: "#2A1C18", suave: "#5C4A42" },
        oro: "#C9A36A",
      },
      fontFamily: {
        titulo: ['"Fraunces Variable"', "Georgia", "serif"],
        texto: ['"Figtree Variable"', "system-ui", "sans-serif"],
      },
      maxWidth: { sitio: "76rem" },
    },
  },
  plugins: [],
};
