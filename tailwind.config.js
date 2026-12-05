/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        noche: { 950: "#0A0807", 900: "#110D0B", 800: "#191310", 700: "#241C18", 600: "#34291F" },
        crema: { DEFAULT: "#F4ECDF", suave: "#C9BEAE", tenue: "#8E8273" },
        rocoto: { DEFAULT: "#D7261E", oscuro: "#8B1510", claro: "#FF5A47" },
        maiz: { DEFAULT: "#F2B33D", claro: "#F8CB6E", oscuro: "#C98A12" },
        oro: "#C9A36A",
        verde: "#3FA66B",
      },
      fontFamily: {
        titulo: ['"Instrument Serif"', "Georgia", "serif"],
        texto: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      maxWidth: { sitio: "78rem" },
      keyframes: {
        entrar: {
          "0%": { opacity: "0", transform: "translateY(18px)", filter: "blur(8px)" },
          "100%": { opacity: "1", transform: "none", filter: "blur(0)" },
        },
        fantasma: {
          "0%": { opacity: "0", transform: "translateX(6%) scale(.96)" },
          "100%": { opacity: "1", transform: "none" },
        },
        resalte: {
          "0%, 40%": { boxShadow: "0 0 0 2px #F2B33D, 0 0 40px -6px rgba(242,179,61,.6)" },
          "100%": { boxShadow: "0 0 0 1px rgba(255,255,255,.08)" },
        },
      },
      animation: {
        entrar: "entrar .7s cubic-bezier(.2,.7,.2,1) both",
        fantasma: "fantasma 1s cubic-bezier(.2,.7,.2,1) both",
        resalte: "resalte 2.6s ease-out",
      },
    },
  },
  plugins: [],
};
