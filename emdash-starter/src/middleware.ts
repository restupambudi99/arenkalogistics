import { defineMiddleware } from "astro:middleware";
import { env } from "cloudflare:workers";

export const onRequest = defineMiddleware(async (context, next) => {
	if ((context.request.method === "GET" || context.request.method === "HEAD") && /^\/posts\/[^/]+\/$/.test(context.url.pathname)) {
        const target = new URL(context.url);
        target.pathname = target.pathname.slice(0, -1);
        return context.redirect(target.href, 301);
    }
    const response = await next();
	if (env.INDEXING_ENABLED === "true") return response;

	const headers = new Headers(response.headers);
	headers.set("X-Robots-Tag", "noindex");
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
});
