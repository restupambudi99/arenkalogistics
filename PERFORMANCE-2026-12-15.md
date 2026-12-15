# Pengukuran 15 Desember 2026

OpenSEO audit a994fa82-9de6-4d20-b51e-6a9f28f5682b: 24 URL, 11 hasil Lighthouse berhasil, 9 gagal karena kredit tidak mencukupi. Tidak mengulang panggilan berbayar.

| Halaman | Performance desktop | Performance mobile | LCP mobile |
|---|---:|---:|---:|
| Beranda | 98 | 79 | 2,94 detik |
| Jasa import China | 100 | 99 | 1,37 detik |
| Kalkulator | 93 | 86 | 2,89 detik |
| Titip Beli | 99 | 97 | 1,74 detik |
| Titip Kirim | Tidak tersedia | 99 | 1,27 detik |
| Ketentuan | 87 | 91 | 2,81 detik |

Semua hasil Lighthouse berhasil memiliki skor SEO 100. Ini pengujian lab sekali jalan, bukan bukti indeks/ranking atau metrik lapangan. INP tidak tersedia. Detail HTTP ada di HTTP-SPEED-2026-12-15.json: 21 permintaan, semua 200, header respons 31–174 ms selain permintaan pertama beranda 1044 ms. Koneksi dipakai ulang sehingga bukan simulasi pengunjung baru/mobile.

Prioritas investigasi: LCP mobile beranda dan kalkulator. Belum ada perubahan kode performa berdasarkan hasil ini.

Audit visual/klik CTA belum dijalankan: CUA melaporkan Local browser access is unavailable for this chat. Tidak memakai jalur otomasi alternatif. Perlu akses browser dipulihkan untuk melanjutkan verifikasi visual, overlay, dan klik semua CTA.
