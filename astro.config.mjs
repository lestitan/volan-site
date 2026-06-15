// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Static site (default output). Hosted at volan.arkheon.tech.
export default defineConfig({
  site: "https://volan.arkheon.tech",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [sitemap()],
});
