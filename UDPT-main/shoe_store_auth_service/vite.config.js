// frontend/vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: "./postcss.config.js",
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
  // server: {
  //   proxy: {
  //     // Auth service (port 3000)
  //     // "/api/auth": {
  //     //   target: "http://localhost:3000",
  //     //   changeOrigin: true,
  //     // },
  //     "/api/user": {
  //       target: "http://localhost:3000",
  //       changeOrigin: true,
  //     },
  //     // Order service (port 3001)
  //     "/api/order": {
  //       target: "http://localhost:3001",
  //       changeOrigin: true,
  //     },
  //     "/api/cart": {
  //       target: "http://localhost:3001",
  //       changeOrigin: true,
  //     },
  //   },
  // },

  server: {
    proxy: {
      // Auth service qua gateway (Nginx)
      "/api/user": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
      // Order service cũng qua gateway
      "/api/order": {
        target: "http://localhost:8081",
        changeOrigin: true,
      },
      "/api/cart": {
        target: "http://localhost:8081",
        changeOrigin: true,
      },
    },
  },
});
