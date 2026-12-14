import { fileURLToPath } from "node:url";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
			plugins: [{ id: "arenka-ai", version: "1.0.0", entrypoint: fileURLToPath(new URL("./src/plugins/arenka-ai.ts", import.meta.url)).replaceAll("\\", "/"), adminEntry: fileURLToPath(new URL("./src/plugins/arenka-ai-admin.tsx", import.meta.url)).replaceAll("\\", "/"), adminPages: [{ path: "/assistant", label: "Arenka AI & MCP" }], settingsSchema: { apiKey: { type: "secret", label: "9Router API key" } } }],
		}),
	],
	devToolbar: { enabled: false },
});
