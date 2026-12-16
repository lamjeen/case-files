# Rencana: Case Files

Sumber utama: `docs/PRD.md`. Kalau file ini dan PRD berbeda, ikuti PRD, kecuali yang tercatat di bagian "Perubahan dari PRD".

Status per 16 Desember 2026, versi 1.0.

## Masalah dan tujuan

Kebanyakan konten kriminal di internet menjadikan kasus nyata sebagai hiburan. Case Files membalik itu: pemain belajar bagaimana kasus benar-benar dipecahkan, kenapa sebagian metode forensik dipercaya dan sebagian tidak, dan etika di baliknya.

Tujuan:

1. Game yang bisa dimainkan sampai tamat, 20 sampai 30 menit per kasus.
2. Pemain memahami minimal satu metode forensik nyata dan satu batasnya.
3. Bisa dimainkan sendiri atau berkelompok di satu perangkat.

Pengguna: pelajar dan teman berusia 17 tahun ke atas yang suka game misteri, escape room, atau co-op. Dosen dan teman sekelas adalah pemain pertama.

## Dua kasus

| | Case A: The Charming Stranger | Case B: The Cold File |
| --- | --- | --- |
| Tahun | 1975 | 2024, kejahatan tahun 1978 sampai 1988 |
| Pemain sebagai | Detektif Rosa Lin | Analis Theo Barker |
| Lama | 6 hari, 4 poin aksi per hari | 7 hari, 4 poin aksi per hari |
| Terobosan | Pemeriksaan mobil malam hari dan seorang penyintas | Sampel beku dan sepupu jauh di situs DNA |
| Pelajaran | Saksi mata dan pencocokan pola oleh "ahli" bisa menyesatkan | DNA butuh database, dan genealogi menimbulkan masalah privasi |
| Akhir | Sidang dengan dua dakwaan | Kesepakatan pengakuan bersalah dan pernyataan korban |

## Alur inti

1. Baca briefing pagi.
2. Pakai poin aksi untuk lokasi, interview, arsip, dan lab.
3. Sambungkan bukti di papan sampai menjadi deduksi.
4. Tutup hari, lalu lanjut ke hari berikutnya.
5. Bawa maksimal empat bukti ke sidang. Pembela menyerang yang lemah.

## Prioritas dan status

### Wajib

- [x] Mode solo
- [x] Case A lengkap, dari cold open sampai vonis
- [ ] Case B lengkap. Datanya ada di `case-b.js`, tetapi masih dikunci di menu
- [x] Sidang, keberatan pembela, dan beberapa ending
- [x] Layar kasus nyata di akhir
- [x] Link online: https://detective.lamj.dev

### Sebaiknya ada

- [x] Detective Team: pilih peran, layar Eyes Only, poin aksi bersama, kesaksian

### Tidak dikerjakan di versi ini

Online rooms, pembuat sketsa, stakeout sebagai game waktu, pengisi suara, 3D, akun atau login, dan tersangka buatan AI.

## Jadwal dari PRD

| Tanggal | Target | Status |
| --- | --- | --- |
| 8 sampai 9 Des | Kerangka: judul, pilih kasus, briefing, peta, hosting | Selesai |
| 10 sampai 11 Des | Alur inti Case A | Selesai |
| 12 sampai 13 Des | Mini-game, sidang, vonis Case A | Selesai |
| 14 sampai 15 Des | Case B | Sebagian, masih dikunci |
| 16 Des | Mode tim, perbaikan bug, suara | Mode tim dan suara selesai |
| 17 Des | Uji main di HP, kirim link dan PRD | Belum |

Batas pengumpulan laporan: 19 Desember 2026, 23.59 WIB.

## Perubahan dari PRD

| PRD | Yang dibuat | Alasan |
| --- | --- | --- |
| Isi kasus dalam file JSON | File JavaScript berisi data (`case-a.js`, `case-b.js`) | Sebagian isi butuh aturan kecil, misalnya hasil lineup |
| Portrait lebih dulu, desktop di tengah | HP tetap satu kolom, desktop memakai dua kolom | Lebih nyaman di layar lebar |
| Tarik kartu ke kartu lain di Evidence Board | Pilih dua kartu untuk menyambungkan di Board, dan papan bebas terpisah di Evidence | Lebih mudah di layar HP |
| Case A dan Case B terbuka dari awal | Case B dikunci | Belum siap dimainkan |
| Foto lineup pria botak dan pria lebih tua | Pria berkumis dan pria berambut lurus | Fotonya belum ada |

## Yang dikerjakan berikutnya

Kode game versi ini sudah final. Pekerjaan berikut hanya menambah file baru.

| Anggota | Pekerjaan |
| --- | --- |
| Lam Jeen | Rencana, aturan AI, kode game, dokumen arsitektur dan deploy |
| Xlhynz | PRD, catatan aset, galeri gambar, pemutar suara, halaman kredit |
| Devin | Persiapan tes, tes aset dan data kasus, GitHub Actions |
| Nicholas | Panduan gaya, halaman komponen, cek kontras, ukuran aset |
| Anugrah | Tes lineup, deduksi, dan sidang, alur Case A, daftar masalah |

## Ukuran berhasil

| Ukuran | Target | Hasil |
| --- | --- | --- |
| Kasus bisa tamat tanpa bug | 2 dari 2 | Case A bisa dimainkan, Case B belum dibuka |
| Penguji menyelesaikan satu kasus | 8 dari 10 | Belum diuji |
| Penguji bisa menyebut metode yang memecahkan kasus | 7 dari 10 | Belum diuji |
| Mode tim diuji kelompok sungguhan | 1 sesi, 4 orang atau lebih | Belum diuji |
| Waktu muat di HP | Di bawah 3 detik | Belum diukur |
