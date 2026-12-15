import { useEffect, useState } from "react";
const root = "/_emdash/api/plugins/arenka-ai/";
async function request(route: string, body?: object) {
  const response = await fetch(root + route, { method: body ? "POST" : "GET", credentials: "same-origin", headers: { "X-EmDash-Request": "1", ...(body ? { "Content-Type": "application/json" } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
  if (!response.ok) throw new Error("Permintaan gagal (" + response.status + "). Periksa sesi dan izin admin.");
  const envelope = await response.json();
  if (envelope.success === false) throw new Error("Akses plugin ditolak atau konfigurasi belum siap.");
  return envelope.data;
}
function AiPage() {
  const [configured, setConfigured] = useState(false), [prompt, setPrompt] = useState(""), [output, setOutput] = useState(""), [busy, setBusy] = useState(false), [error, setError] = useState("");
  useEffect(() => { let active = true; request("status").then(data => { if (active) setConfigured(Boolean(data.configured)); }).catch(e => { if (active) setError(e.message); }); return () => { active = false; }; }, []);
  async function generate() {
    setBusy(true); setError("");
    try { const data = await request("generate", { prompt }); if (!data.ok) throw new Error(data.error === "API_KEY_NOT_CONFIGURED" ? "Masukkan API key pada pengaturan plugin terlebih dahulu." : "9Router belum menghasilkan konten. " + (data.status ? "HTTP " + data.status : data.error)); setOutput(data.text); }
    catch (e) { setError(e instanceof Error ? e.message : "Permintaan gagal."); } finally { setBusy(false); }
  }
  return <main style={{ maxWidth: 860, padding: 24, overflowWrap: "anywhere" }}>
    <h1>Arenka AI &amp; MCP</h1>
    <p>9Router · Fallback · {configured ? "API key tersimpan" : "API key belum disiapkan"}</p>
    <p>Atur API key rahasia pada pengaturan plugin Arenka AI di menu Plugins. Isi prompt akan dikirim ke 9Router saat Anda menekan Buat usulan.</p>
    <label htmlFor="ai-prompt">Instruksi konten</label>
    <textarea id="ai-prompt" maxLength={12000} value={prompt} onChange={e => setPrompt(e.target.value)} rows={8} style={{ display: "block", width: "100%", color: "#17294a", background: "#fff", padding: 12, borderRadius: 8, marginBlock: 12 }} />
    <button type="button" disabled={busy || !configured || !prompt.trim()} onClick={generate}>{busy ? "Membuat usulan…" : "Buat usulan"}</button>
    <p role="alert">{error}</p>
    {output && <section><h2>Usulan untuk ditinjau</h2><pre style={{ whiteSpace: "pre-wrap", font: "inherit" }}>{output}</pre><p>Tinjau fakta dan salin ke editor artikel jika sudah sesuai. Konten tidak disimpan atau diterbitkan otomatis.</p></section>}
    <h2>Koneksi MCP desktop</h2>
    <p><a href="https://github.com/restupambudi99/arenkalogistics/blob/main/ARENKA-MCP.md" target="_blank" rel="noopener noreferrer">Panduan lengkap Codex Desktop, Claude Desktop, OpenCode, dan Muse</a></p>
    <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>codex mcp add arenka-cms --url https://arenkalogistics.com/_emdash/api/mcp{"\n"}codex mcp login arenka-cms</pre>
    <p>Claude Desktop: tambahkan custom connector remote bila tersedia pada akun Anda. OpenCode: gunakan server MCP bertipe remote. Selesaikan login EmDash dan tinjau izin pada aplikasi masing-masing. Untuk Muse, kompatibilitas bergantung pada aplikasi dan versinya.</p>
    <p>Endpoint: <code>https://arenkalogistics.com/_emdash/api/mcp</code></p>
    <p>Gunakan koneksi remote MCP yang mendukung autentikasi EmDash. Otorisasi akun dan izin pada aplikasi masing-masing. API key 9Router hanya untuk model, bukan token akses CMS.</p>
  </main>;
}
export const pages = { "/assistant": AiPage };
