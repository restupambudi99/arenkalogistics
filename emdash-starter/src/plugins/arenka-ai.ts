import { definePlugin } from "emdash";

export const settingsSchema = {
  apiKey: { type: "secret" as const, label: "9Router API key" },
};
export function createPlugin() {
  return definePlugin({
    id: "arenka-ai", version: "1.0.0",
    capabilities: ["network:request"], allowedHosts: ["9routers.vpsarenka.site"],
    admin: { settingsSchema },
    routes: {
      status: { permission: "plugins:manage", handler: async (ctx) => ({
        endpoint: "https://arenkalogistics.com/_emdash/api/mcp",
        provider: "https://9routers.vpsarenka.site/v1", model: "Fallback",
        configured: Boolean(await ctx.settings.get("apiKey")),
      }) },
      generate: { permission: "plugins:manage", handler: async (ctx) => {
        const route = ctx;
        if (route.request.method !== "POST") return { ok: false, error: "POST_REQUIRED" };
        const input = route.input as { prompt?: unknown };
        if (typeof input?.prompt !== "string" || !input.prompt.trim() || input.prompt.length > 12000)
          return { ok: false, error: "PROMPT_REQUIRED_MAX_12000" };
        const apiKey = await ctx.settings.get<string>("apiKey");
        if (!apiKey) return { ok: false, error: "API_KEY_NOT_CONFIGURED" };
        try {
          const response = await ctx.http.fetch("https://9routers.vpsarenka.site/v1/chat/completions", {
            method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
            body: JSON.stringify({ model: "Fallback", max_tokens: 2000, messages: [
              { role: "system", content: "Anda asisten editorial Arenka Logistics. Tulis dalam bahasa Indonesia. Jangan mengarang tarif, testimoni, alamat, kebijakan, atau klaim bisnis. Kembalikan usulan konten untuk ditinjau manusia." },
              { role: "user", content: input.prompt }
            ] }), signal: AbortSignal.timeout(45000), redirect: "error",
          });
          if (!response.ok) return { ok: false, error: "PROVIDER_ERROR", status: response.status };
          const result = await response.json() as { choices?: { message?: { content?: unknown } }[] };
          const text = result.choices?.[0]?.message?.content;
          return typeof text === "string" ? { ok: true, text } : { ok: false, error: "INVALID_PROVIDER_RESPONSE" };
        } catch { return { ok: false, error: "PROVIDER_UNAVAILABLE" }; }
      } },
    },
  });
}
