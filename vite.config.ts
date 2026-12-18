import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

/**
 * Base path: GitHub Pages serves a project site from `/<repo>/`. The deploy
 * workflow passes it as PAGES_BASE_PATH; locally it is `/`.
 */
function basePath() {
  const raw = (process.env.PAGES_BASE_PATH ?? "").trim().replace(/^\/+|\/+$/g, "");
  return raw ? `/${raw}/` : "/";
}

export default defineConfig({
  base: basePath(),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  server: { host: "0.0.0.0", port: 8080 },
});
