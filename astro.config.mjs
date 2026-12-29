import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.sospackaging.com",
  trailingSlash: "never",
  build: {
    // Inline the single site stylesheet: eliminates the render-blocking CSS request.
    inlineStylesheets: "always",
  },
  integrations: [react(), sitemap({
    serialize(item) {
      if (item.url.length > 1 && item.url.endsWith("/")) item.url = item.url.slice(0, -1);
      return item;
    },
  })],
  vite: {
    plugins: [tailwindcss()],
  },
});
