import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  // GitHub Pages expects assets to be served from the repo path
  // (use the GitHub repo name, e.g. https://<user>.github.io/<repo>/)
  base: "/portfolio/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Use `docs/` so GitHub Pages can serve the built output from main/docs
    outDir: "docs",
  },
}));
