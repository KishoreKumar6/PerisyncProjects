import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://mailpit.perisync.work/',
        changeOrigin: true,
        secure: false, // only keep if your cert is self-signed
        // rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
});
