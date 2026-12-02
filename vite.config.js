import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: './' permite desplegar en cualquier repositorio de GitHub Pages sin ajustes extra
export default defineConfig({
  plugins: [react()],
  base: "./",
});
