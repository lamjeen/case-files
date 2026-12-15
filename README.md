# Case Files

Game detektif berbasis web. Pemain mencari lokasi, menanyai tersangka, menyambungkan bukti, lalu membawa kasusnya ke sidang. Bisa dimainkan sendiri atau tim 2 sampai 5 orang di satu HP.

Main di sini: https://detective.lamj.dev

Video pitch: https://youtu.be/UW706x5XhnI

## Status

- Case A, *The Charming Stranger* (1975): bisa dimainkan sampai tamat.
- Case B, *The Cold File* (2024): masih dikembangkan dan dikunci di menu.

Semua nama, tempat, dan karakter fiktif. Kasusnya terinspirasi investigasi nyata, tanpa konten grafis.

## Menjalankan di komputer sendiri

Tidak ada proses build. Jalankan server statis dari folder ini:

```bash
python3 -m http.server 8742
```

Lalu buka http://localhost:8742

## Struktur

| File | Isi |
| --- | --- |
| `engine.js` | State, aturan main, semua layar, suara |
| `case-a.js`, `case-b.js` | Isi kasus: kartu, lokasi, interview, mini-game, sidang |
| `assets.js` | Daftar gambar, ikon, dan suara |
| `art.js` | Gambar SVG yang dibuat dari kode |
| `style.css` | Tampilan dan animasi |
| `assets/` | Gambar dan suara |
| `docs/` | PRD dan catatan aset |

## Tim (5TIMA)

| Nama | NPM |
| --- | --- |
| Lam Jeen Sin Anthony | 2432070 |
| Devin Ng | 2432012 |
| Nicholas Syahputra | 2432050 |
| Xlhynz | 2432059 |
| Muhammad Anugrah Wahyu Saputra | 2432003 |

Proyek ini dikerjakan dengan bantuan Claude Code. Aturan untuk AI ada di `CLAUDE.md`, rencananya di `plan.md`.
