import { defineConfig } from "vite";

export default defineConfig({
  base: "/team-project-art-shop/",

  server: {
    open: true,
    host: "127.0.0.1",
    port: 3000,
  },
  build: {
    outDir: "dist",
  },
});
