import { defineConfig } from 'astro/config';
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://ILMPI.github.io",
  base: "/spa_d_j",
  integrations: [sitemap()],
  //trailingSlash: "always",
  i18n: {
locales: [
  "es",
  "en",
  {
    path: "eus",
    codes: ["eu"],
  },
],
defaultLocale: "es",
routing: {
    prefixDefaultLocale: false
  }
},

  
});