import { defineConfig } from "vite";

export default defineConfig({
  // Relative asset paths allow the same build to work on a custom
  // domain and under a GitHub Pages repository path.
  base: "./",
  build: {
    target: "es2022",
    sourcemap: false,
    assetsInlineLimit: 4096,
  },
  server: {
    host: "0.0.0.0",
  },
});
