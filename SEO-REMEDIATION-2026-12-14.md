# Perbaikan audit SEO, 14 Desember 2026

Sumber: seluruh 5 halaman PDF pemilik; audit OpenSEO baru 979f6480-a329-42dc-8f84-679103b6f946 (21 URL, 16 instance temuan). Audit sebelumnya 15 instance; variasi jumlah berasal dari pengukuran respons, bukan bukti penurunan SEO.

## Implementasi di branch fix/seo-audit-dec14

- Tiga halaman layanan publik: /jasa-import-china, /layanan/titip-beli, /layanan/titip-kirim. Berisi pemilihan layanan, lima langkah, data permintaan estimasi, batas tarif pelabuhan, dan pemeriksaan kelayakan barang. Tidak menerbitkan alamat gudang atau mengarang komponen tarif.
- Tautan layanan dari footer beranda dan artikel CMS; ketiga URL ditambahkan ke sitemap statis.
- Redirect permanen varian artikel dengan trailing slash ke tanpa slash, mempertahankan query dan hanya untuk GET/HEAD. Canonical artikel CMS mengikuti URL tanpa slash.
- Kategori General dialihkan 301 ke /posts; bukan diisi teks pengganjal.
- Judul pencarian supplier 1688, CBM, LCL/FCL diperpendek; deskripsi supplier dan jasa impor dipadatkan. H1 editorial dipertahankan.
- Kalkulator mendapat contoh karton campuran, angka desimal, dan volumetrik; input berat per karton kini tersedia juga di mobile untuk melengkapi perhitungan berat.

## Bukti dan batas

- pnpm run build berhasil pada 14 Desember, sebelum normalisasi line ending (tanpa perubahan semantik).
- Pemeriksaan diff whitespace berhasil setelah normalisasi.
- Pencarian live Google Indonesia bahasa Indonesia desktop 14 Desember: jasa import china dan kalkulator cbm, masing-masing 20 hasil organik, domain tidak ditemukan. Volume audit lama (13 Desember) 1.000 dan 170 estimasi pencarian/bulan, bukan kunjungan atau jaminan ranking.
- Search Console dan GA tidak tersambung ke proyek OpenSEO. Status indeks aktual, klik, lead, dan Core Web Vitals belum dibuktikan.
- Login noindex dipertahankan, sesuai fungsi halaman.
- Tidak menambah cache HTML bersama tanpa pembuktian isolasi sesi admin. Penyebab waktu respons belum terdiagnosis; jangan menyebut performa server sudah diperbaiki.
- Browser lokal belum diuji: Miniflare gagal menulis registry profil; permintaan menjalankan dev server dengan izin tambahan gagal pada automatic approval review karena usage limit. Bukan keputusan bahwa tindakan berbahaya. Jangan bypass pemeriksaan.
- Belum diuji viewport 360/768/886/1280 atau CTA browser. Belum deploy produksi.
- Koneksi OpenSEO menghilang dari tool tersedia saat sesi berlangsung; laporan baru belum disimpan di OpenSEO. Laporan lama tidak ditimpa.

## Lanjutkan

Jalankan pnpm run dev --host 127.0.0.1 setelah review tersedia, validasi halaman dan CTA di browser, uji redirect tanpa loop serta query, dan kalkulator campuran 0,54 CBM / 15 karton / volumetrik 90 kg. Cek canonical dan sitemap output runtime, lalu push branch untuk review. Jangan menganggap build sama dengan pengujian browser.

## Verifikasi lanjutan
Server lokal kini berjalan setelah izin tambahan berhasil. Browser Chrome: halaman layanan utama dan kalkulator tidak overflow horizontal pada 360, 768, 886, 1280 px. Uji kalkulator melalui input browser: dua jenis karton menghasilkan 0.540 CBM, 15 karton, volumetrik 90.0 kg. HTTP lokal kedua halaman Titip Beli/Kirim 200; General 301 ke /posts; trailing slash artikel 301 dan query dipertahankan; sitemap 200 memuat layanan. Branch sudah dipush ke GitHub. Belum deploy production, belum semua CTA/halaman artikel CMS diuji dengan data produksi.

## 15 Desember 2026
Fetch origin/main: tidak ada commit produksi yang belum tercakup branch. HTTP lokal beranda, posts, masuk, privasi, ketentuan, kedua layanan dan artikel supplier statis 200. Artikel CBM CMS lokal 404 karena data lokal tidak tersedia; validasi metadata CMS baru tetap membutuhkan lingkungan dengan data CMS. Production belum diubah. Uji semua CTA secara browser dan screenshot kedua layanan masih belum lengkap.

## Deploy produksi 15 Desember 2026
Diotorisasi pemilik: lanjutkan sampai deploy. Build terakhir exit 0. Push main 73b7707 ke 5dd8976 memicu deploy. Verifikasi HTTPS produksi: tiga halaman layanan 200 dengan title baru; kategori General 301 /posts; artikel trailing slash 301 mempertahankan query; artikel CBM 200 dengan title baru; sitemap 200 memuat layanan. Belum ada pengukuran Core Web Vitals atau bukti perubahan ranking. Pemeriksaan visual browser kedua layanan dan seluruh CTA masih terbatas; jangan klaim semua pengujian selesai.

## GSC media remediation
Screenshots identify media URLs blocked by robots. Added Allow /_emdash/api/media/file/ to every crawler group, preserving admin disallow. Two known stale media IDs redirect to existing optimized HS Code/CBM covers. Third supplier media has no verified replacement mapping and is not redirected. CBM public URL HTTP200 without X-Robots-Tag noindex; /masuk intentionally noindex. Build exit0; Google recrawl/request indexing remains owner action.
