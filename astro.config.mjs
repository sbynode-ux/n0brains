import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { redirects } from "./src/lib/oldlanguages.js";

const OLD = new Set(redirects().map((r) => `https://n0brains.com/${r.from}/`));

export default defineConfig({
  site: "https://n0brains.com",
  // Not in the sitemap: /home (a copy of the root) and the old language addresses, which only forward.
  integrations: [mdx(), sitemap({ filter: (page) => page !== "https://n0brains.com/home/" && !OLD.has(page) })],
  build: {
    format: "directory",
  },
});
