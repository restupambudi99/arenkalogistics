import handler, { createScheduledHandler, PluginBridge } from "@emdash-cms/cloudflare/worker";

export { PluginBridge };

export default {
	...handler,
	async fetch(request: Request, env: Env, ctx: ExecutionContext) {
		const url = new URL(request.url);
		if (url.hostname === "www.arenkalogistics.com") {
			url.hostname = "arenkalogistics.com";
			return Response.redirect(url.toString(), 301);
		}
        const legacyImages: Record<string, string> = {
            "/_emdash/api/media/file/01M7KXVP69GWRW116VBCGW54Q4": "/assets/img/artikel-hs-code-impor.webp",
            "/_emdash/api/media/file/01M7M1F3TXG8P5JCDBK206NJEG": "/assets/img/artikel-ongkir-cbm-china.webp",
        };
        if ((request.method === "GET" || request.method === "HEAD") && legacyImages[url.pathname]) {
            return Response.redirect(new URL(legacyImages[url.pathname], url).href, 301);
        }
		return handler.fetch(request, env, ctx);
	},
	scheduled: createScheduledHandler(),
} satisfies ExportedHandler;
