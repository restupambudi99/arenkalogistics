# Arenka AI & MCP

Status: plugin aktif di production. Secret tersimpan dan status plugin terverifikasi melalui browser admin. Uji hermes mendapat HTTP 404; pemilik memilih combo Fallback. Pengujian ulang menunggu deploy perubahan model.

## Setelah rilis disetujui
1. Admin masuk CMS dan buka Plugins, aktifkan arenka-ai bila belum aktif.
2. Isi 9Router API key pada pengaturan rahasia plugin. EmDash mengenkripsi setting secret dengan EMDASH_ENCRYPTION_KEY; jangan menaruh key di GitHub/Notion.
3. Buka /_emdash/admin/plugins/arenka-ai/assistant.
4. Buat instruksi singkat dan tekan Buat usulan. Tinjau fakta sebelum menyalin ke editor. Plugin tidak menyimpan/menerbitkan artikel otomatis.

Provider tetap: https://9routers.vpsarenka.site/v1, model Fallback. Plugin mengirim prompt hanya setelah tombol generate diklik. Endpoint bersifat private dengan permission plugins:manage dan pemeriksaan CSRF host. Error provider tidak menyertakan respons mentah atau key.

## MCP desktop
Server MCP bawaan: https://arenkalogistics.com/_emdash/api/mcp
Gunakan remote MCP pada klien yang mendukung autentikasi EmDash. Codex/Claude/Antigravity harus diotorisasi masing-masing oleh pemilik. Dukungan klien spesifik belum diuji. 9Router API key bukan token CMS.

## Batas verifikasi
Build bukan bukti bahwa konfigurasi secret, response 9Router, atau semua desktop client berfungsi. Lakukan uji runtime dan permission dengan akun admin sebelum rilis. Panggilan model memakai kuota provider. Tidak ada API key atau akses desktop baru yang dibuat otomatis.

## Verifikasi produksi 14 Desember 2026
Build sukses. Model Fallback sudah live (73b7707); pengujian browser admin berhasil menghasilkan respons 'Koneksi Arenka AI berhasil.' Secret tidak dibaca/disalin ke repo. Koneksi desktop MCP tetap belum diuji.
