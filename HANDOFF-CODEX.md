# ArenkaLogistics — Handoff untuk Agent AI

Terakhir diperbarui: 6 Desember 2026 (Asia/Bangkok)

## Tujuan proyek

Mengembangkan dan memelihara website Arenka Logistics untuk bisnis impor China–Indonesia. Pemilik ingin progres mudah dibaca manusia di Notion dan konteks teknis yang cukup agar agent AI dapat melanjutkan tanpa mengulang pekerjaan.

## Sumber kebenaran dan aturan kerja

- Halaman proyek Notion: [ArenkaLogistics](https://app.notion.com/p/42ec7bd0c5cb81a3aa9feedea1a2d9a0?pvs=204).
- Repo: [restupambudi99/arenkalogistics](https://github.com/restupambudi99/arenkalogistics).
- File ini adalah ringkasan handoff terkini. `HANDOFF.md` tetap berisi sejarah migrasi dan konfigurasi awal; jika ada perbedaan, gunakan konfigurasi repo dan progres terbaru.
- Permintaan pemilik: setiap perubahan harus dicatat di Notion atau GitHub. Perubahan kode, konten, konfigurasi, dan aset sebaiknya di-commit dan di-push; keputusan, audit, atau progres tanpa perubahan repo dicatat pada Progress Log di Notion. Catat keduanya bila perubahan merupakan milestone besar.
- Jangan menganggap Notion dan GitHub tersinkron otomatis. Perbarui secara eksplisit.
- Jangan commit `.env`, secret, credential, atau log sementara. Di working tree ada log Wrangler/deploy lokal yang harus tetap tidak di-stage: `emdash-starter/.wrangler-logs/`, `emdash-starter/deploy-cbm-fix.log`, `emdash-starter/deploy-favicon.log`, `emdash-starter/deploy-step3.log`.

## Status terakhir yang terverifikasi

- Situs produksi: [arenkalogistics.com](https://arenkalogistics.com), menggunakan Astro 7.4.8, EmDash 1.4.0, dan Cloudflare Workers.
- Repo tersambung ke Cloudflare Workers Builds. Branch produksi `main`; root build `emdash-starter`; build `pnpm run build`; deploy `npx wrangler deploy`. Push ke `main` memicu deploy produksi.
- Commit terakhir yang tercatat: `1d3b8e286742a7b0cfcace6cdb7b25cb15e4dbfc` — optimasi gambar artikel. Build lokal berhasil dan Cloudflare Workers Build melaporkan sukses.
- Artikel terbit yang diaudit: 7 URL. Ketujuhnya HTTP 200, memakai canonical sendiri, satu H1, BlogPosting dan BreadcrumbList yang JSON-nya valid. `robots.txt` mengizinkan Googlebot. Enam artikel CMS ada di `sitemap-posts.xml`; artikel supplier statis ada di `sitemap-static.xml`.
- Empat sampul PNG CMS sekitar 1,9–2,3 MB diganti WebP 93–145 KB. Total keenam gambar artikel turun dari sekitar 8,83 MB ke 0,60 MB. Aset lokal menggunakan cache 1 hari dengan stale-while-revalidate 7 hari.
- Waktu respons HTML terukur pada sesi audit: permintaan hangat sekitar 73–176 ms, beberapa permintaan pertama/cold sekitar 1,0–1,2 detik. Ini pengukuran satu sesi, bukan metrik lapangan/Core Web Vitals.

## URL artikel

1. `/posts/cara-mencari-supplier-tangan-pertama-1688` — route statis; panduan supplier 1688.
2. `/posts/jasa-import-barang-1688-pencarian-supplier-china`
3. `/posts/cara-menghitung-modal-impor-dari-china`
4. `/posts/jasa-import-china-ke-indonesia`
5. `/posts/cara-menghitung-ongkir-cbm-impor-china`
6. `/posts/lcl-vs-fcl-pengiriman-laut-impor-china`
7. `/posts/customs-101-apa-itu-hs-code`

## Catatan audit dan batas verifikasi

- Source-level responsive review: layout artikel memakai kontainer terbatas; gambar mengisi lebar konten dan memiliki dimensi. Artikel CMS tidak memiliki tabel atau iframe yang mendorong overflow horizontal. Kartu daftar memakai thumbnail lazy-load.
- Mobile visual test pada perangkat/browser tidak selesai. PageSpeed Insights API membalas HTTP 429, jadi tidak ada skor Lighthouse/CrUX LCP, INP, atau CLS yang dapat dilaporkan.
- Status terindeks aktual tiap artikel belum diperiksa lewat Google Search Console URL Inspection. HTTP 200, canonical, robots, dan sitemap menunjukkan kesiapan teknis crawl/discovery, bukan jaminan indeks atau ranking.
- Rich Results Test belum dijalankan. JSON-LD sudah diparse dari HTML, tetapi parse yang valid tidak membuktikan kelayakan rich result.
- Artikel CBM (sekitar 572 kata), LCL vs FCL (582), dan HS Code (687) relatif ringkas. Tambahkan detail hanya jika ada sumber, contoh, atau informasi operasional Arenka yang dapat diverifikasi; jangan menambah teks demi target jumlah kata.

## Struktur proyek dan perintah

- Beranda: `emdash-starter/src/home.html`.
- Halaman artikel CMS: `emdash-starter/src/pages/posts/[slug].astro`.
- Daftar artikel: `emdash-starter/src/pages/posts/index.astro`.
- Artikel statis supplier: `emdash-starter/src/pages/posts/cara-mencari-supplier-tangan-pertama-1688.astro`.
- Pemetaan sampul WebP: `emdash-starter/src/utils/article-images.ts`.
- robots/sitemap statis: `emdash-starter/src/pages/robots.txt.ts`, `emdash-starter/src/pages/sitemap-static.xml.ts`.
- Build dan deploy: dari `emdash-starter/`, `pnpm run build` dan `pnpm run deploy`.
- Lihat `AGENTS.md` untuk preferensi pemilik, batas konten, dan kebijakan pencatatan progres.

## Hal yang perlu dilanjutkan

- Jika akses tersedia, periksa status indeks tujuh URL di Search Console dan catat URL Inspection masing-masing di Notion.
- Ambil pengukuran mobile dengan PageSpeed/Lighthouse atau Chrome DevTools saat kuota dan browser tersedia; jangan mengarang skor.
- Periksa pengalaman mobile secara visual untuk artikel/listing dan lakukan perubahan terarah bila ada overflow atau elemen tidak terbaca.
- Saat menambah artikel, pakai aset sampul unik, ukur dan optimalkan ke WebP, isi alt yang menjelaskan gambar, tambahkan tautan internal relevan, dan catat sumber/fakta yang mudah berubah.

## Progress Log terakhir

- **24 Nov 2026 — Audit artikel dan optimasi gambar:** audit teknis 7 artikel; gambar CMS dikonversi dan dipetakan ke template artikel serta listing; perubahan dipush di commit `1d3b8e2` dan build produksi sukses.
- **6 Des 2026 — Penyiapan handoff:** halaman proyek Notion dan dokumen handoff ini dibuat; kebijakan pencatatan progres ditambahkan ke `AGENTS.md`.

## 14 Desember 2026 — Arenka AI
Plugin arenka-ai sudah live dan aktif. API key dimasukkan pemilik melalui pengaturan secret, tanpa disalin ke repo. Uji model hermes menghasilkan HTTP 404; nama itu adalah label API key. Pemilik memilih combo Fallback (kapitalisasi sesuai dashboard). Perubahan model sedang dibuild/deploy. Halaman admin: /_emdash/admin/plugins/arenka-ai/assistant. Desktop MCP belum diuji. Branch kerja feat/arenka-ai-connector; push main memicu production.

Verifikasi produksi 14 Des 2026: commit 73b7707 sudah live, halaman admin menunjukkan Fallback dan API key tersimpan. Uji prompt singkat melalui tombol Buat usulan menghasilkan 'Koneksi Arenka AI berhasil.' Tidak ada artikel dibuat/diterbitkan; MCP desktop belum dikonfigurasi atau diuji.

## SEO 14 Desember 2026
Branch fix/seo-audit-dec14 berisi perbaikan audit PDF. Rincian dan blocker pada SEO-REMEDIATION-2026-12-14.md. Build sukses, belum browser-tested/deploy. Automatic approval review untuk dev server gagal karena usage limit, jangan bypass. OpenSEO tidak lagi tersedia di tool sesi saat pelaporan.

## Produksi SEO 15 Desember 2026
Perbaikan SEO branch fix/seo-audit-dec14 telah dipush ke main (5dd8976) dengan izin eksplisit pemilik. Build exit 0 dan route/title/redirect/sitemap produksi sudah diverifikasi melalui HTTP. Detail SEO-REMEDIATION-2026-12-14.md. Peringkat/index Google bukan jaminan; pengujian visual/CTA lengkap serta laporan OpenSEO baru masih belum selesai.
