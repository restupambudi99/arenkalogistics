# Arenka CMS MCP untuk agent AI

Server: https://arenkalogistics.com/_emdash/api/mcp

Admin: https://arenkalogistics.com/_emdash/admin

EmDash menyediakan server MCP bawaan. Plugin Arenka AI menampilkan panduan koneksi ini; tidak membuat endpoint kedua atau membuka CMS tanpa autentikasi. API key 9Router hanya digunakan untuk pembuatan usulan teks.

## Codex Desktop / CLI

Jalankan di terminal yang memiliki Codex CLI:

```sh
codex mcp add arenka-cms --url https://arenkalogistics.com/_emdash/api/mcp
codex mcp login arenka-cms
```

Selesaikan login dan persetujuan izin sendiri di browser. Jika Desktop memiliki pengaturan MCP sendiri, tambahkan server remote dengan URL yang sama. Konfigurasi CLI dan Desktop perlu dicek pada versi klien yang digunakan; jangan menganggap keduanya tersinkron otomatis.

## Claude Desktop

Pada pengaturan Connectors, tambahkan custom connector remote dengan URL server di atas jika fitur tersedia pada akun/versi Anda. Ikuti login EmDash dan pilih izin sesuai kebutuhan. Perintah Claude Code bukan konfigurasi Claude Desktop.

## OpenCode

Gabungkan bagian berikut ke opencode.json, jangan menimpa konfigurasi yang sudah ada:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "arenka-cms": {
      "type": "remote",
      "url": "https://arenkalogistics.com/_emdash/api/mcp",
      "enabled": true
    }
  }
}
```

Selesaikan autentikasi MCP melalui alur yang disediakan versi OpenCode Anda.

## Muse dan klien lain

Nama Muse belum mengidentifikasi aplikasi/vendor/versi tertentu. Jika aplikasi mendukung remote MCP dengan OAuth, gunakan URL server yang sama dan selesaikan otorisasi EmDash. Dukungan Muse belum diverifikasi; jangan memakai konfigurasi stdio atau menaruh token di URL tanpa dokumentasi klien yang jelas.

## Uji pertama dan aturan editorial

1. Minta agent menampilkan daftar tools tersedia, lalu membaca daftar artikel. Jangan mulai dengan publikasi.
2. Pastikan situs yang diakses arenkalogistics.com, bukan arenka.biz.id.
3. Gunakan izin baca untuk audit; berikan izin penulisan hanya jika diperlukan. Tinjau permintaan izin pada layar otorisasi.
4. Untuk penulisan, buat draft lebih dulu. Periksa judul, canonical, gambar, sumber, dan tautan sebelum publikasi.
5. Jangan mengarang tarif, testimoni, alamat, atau kebijakan. Jangan mencatat token di GitHub/Notion.
6. Route Astro statis tidak tersimpan sebagai artikel CMS. MCP konten tidak otomatis mengedit file repo atau men-deploy Worker.

## Troubleshooting

- HTTP 401 tanpa login adalah hasil yang diharapkan. Membuka URL MCP di tab biasa bukan tes tools/list yang lengkap.
- Izin ditolak: periksa akun dan scope pada otorisasi, bukan mematikan autentikasi.
- 9Router berhasil tidak membuktikan koneksi MCP desktop berhasil.
- Pencabutan akses dilakukan melalui pengelolaan koneksi/token yang tersedia pada CMS/klien. Jangan membagikan sesi admin.

## Sumber dan status

- https://docs.emdashcms.com/guides/ai-tools/
- https://docs.emdashcms.com/reference/mcp-server/
- https://opencode.ai/docs/mcp-servers/

Panduan disiapkan 15 Desember 2026. Konfigurasi setiap aplikasi desktop dan Muse belum diuji end-to-end; pemilik menyelesaikan login serta izin di masing-masing aplikasi.
