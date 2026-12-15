# CLAUDE.md

Aturan untuk AI yang mengerjakan Case Files, game detektif berbasis web. Baca `plan.md` untuk prioritas dan `docs/PRD.md` untuk isi lengkapnya.

## Aturan isi (tidak boleh dilanggar)

1. Semua nama, tempat, dan karakter fiktif. Kasus nyata hanya disebut di layar akhir sebagai inspirasi.
2. Tanpa darah, tanpa penggambaran kekerasan, dan tanpa gambar korban. Kejahatan hanya ditulis sebagai "missing", "attacked", atau "killed".
3. Korban tampil sebagai folder kasus bernama, tidak pernah digambar.
4. Tidak ada korban nyata yang menjadi karakter.
5. Jangan mengarang fakta kasus nyata. Pakai yang ada di PRD beserta sumbernya.

## Teknologi

- HTML, CSS, dan JavaScript biasa. Tanpa framework, backend, atau proses build.
- `engine.js` berisi aturan main dan layar. `case-a.js` dan `case-b.js` berisi cerita. Jangan menaruh cerita di `engine.js`.
- Gambar dan suara didaftarkan di `assets.js`.
- Progres disimpan di localStorage dengan key `casefiles-save-v1`. Save lama harus tetap bisa dibuka.

Menjalankan di komputer sendiri:

```bash
python3 -m http.server 8742
```

## Aturan main

- 4 poin aksi per hari. Kebanyakan aksi 1 poin, tes lab 1 atau 2 poin.
- Mode tim 2 sampai 5 pemain. Poin aksi per hari adalah jumlah pemain + 1, minimal 4.
- Setiap bukti punya tingkat kepercayaan High, Medium, atau Low. Nilainya baru dibuka setelah sidang.
- Salah menyambungkan bukti tidak memotong poin aksi, tetapi dihitung di nilai akhir.
- Sidang memakai satu tersangka dan maksimal empat bukti. Bukti lemah diserang pembela.
- Menang dengan sains yang lemah menurunkan Scientific Integrity.
- Pilihan pemain harus berpengaruh. Kalau mengubah mini-game, cek keberatan dan kesaksian yang memakai hasilnya.
- Tombol terkunci harus menjelaskan alasannya, tanpa menyebut kartu yang dibutuhkan.

## Teks di dalam game

Bahasa Inggris sederhana, kalimat pendek, tanpa detail kekerasan.

## Tampilan

Meja detektif gelap dengan kertas dan berkas.

| Bagian | Nilai |
| --- | --- |
| Latar | `#1E1F24` |
| Kertas | `#F3EBDD` |
| Teks di kertas | `#2B2B2B` |
| Merah, untuk cap dan aksi utama | `#B23A3A` |
| Kuning, untuk penanda | `#E3B341` |
| High, Medium, Low | `#4C8C5A`, `#C98A2B`, `#B23A3A` |
| Judul | Special Elite |
| Teks | Inter |

- Rancang untuk HP selebar 375px lebih dulu, lalu desktop.
- Teks bacaan minimal 16px dan area sentuh minimal 44px.
- Warna tidak boleh menjadi satu-satunya penanda. Sertakan teksnya.
- Animasi harus mengikuti `prefers-reduced-motion`.

## Menambah atau mengubah kasus

Tulis kebenarannya lebih dulu, petunjuknya terakhir. Pastikan:

- Setiap deduksi bisa dibuktikan dengan kartu yang bisa ditemukan sebelum dibutuhkan.
- Setiap tersangka yang tidak bersalah punya alibi, dan pelakunya tidak.
- Pemain solo bisa menang dengan 4 poin aksi per hari tanpa melakukan semua aksi.

## Sebelum selesai

1. Mainkan Case A dari Day 1 dan pastikan tidak ada error di console.
2. Cek di ukuran HP dan desktop.
3. Laporkan yang tidak dites. Jangan menulis sudah dites kalau belum.

Kode game versi 15 Desember 2026 sudah final. Jangan mengubah `engine.js`, `case-a.js`, `case-b.js`, `assets.js`, `art.js`, `style.css`, atau `index.html` tanpa permintaan langsung dari tim.
