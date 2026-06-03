import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import node from "@astrojs/node";

export default defineConfig({
  site: "https://octopos.uz",
  output: "static",
  adapter: node({ mode: "standalone" }),
  integrations: [tailwind(), sitemap()],
  redirects: {
    '/features': '/en/features',
    '/pricing': '/en/pricing',
    '/faq': '/en/faq',
    '/privacy': '/en/privacy',
    '/terms': '/en/terms',
  },
});
