import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "pairlist-website",
		compatibilityDate: "2026-12-10",
		domains: ["pairlist.app"],
	},
});
