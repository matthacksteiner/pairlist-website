import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import { app } from "./scripts/app.mjs";

export default defineConfig({
  site: process.env.SITE_URL || "https://pairlist.app",
  adapter: cloudflare({
    imageService: "compile",
    prerenderEnvironment: "node",
  }),
  integrations: [app()],
});
