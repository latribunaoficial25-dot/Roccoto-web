import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" permite abrir la vista previa desde cualquier carpeta o subruta.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
