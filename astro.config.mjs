import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://jsec.online",
  integrations: [sitemap({ filter: (page) => !page.includes("/projects/") && !page.includes("/work/") })],
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  redirects: { "/work": "/#work", "/projects": "/#projects" },
});
