import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import image from "@astrojs/image";
import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://octopos.uz",
  adapter: node({
    mode: "standalone",
  }),
  integrations: [tailwind(), image(), sitemap()],
});
