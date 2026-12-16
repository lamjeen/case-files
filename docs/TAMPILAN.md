# Catatan tampilan

Gaya visualnya meja detektif: latar gelap, kertas krem, cap merah, dan benang merah.

- Judul dan cap memakai Special Elite, teks memakai Inter, dan catatan Rosa memakai Caveat.
- Warna ada di bagian `:root` di `style.css`. Contohnya di `alat/gaya.html`.
- Contoh tombol dan kartu ada di `alat/komponen.html`.

## Ukuran layar

| Layar | Tampilan |
| --- | --- |
| HP tegak | Satu kolom, peta digeser ke samping |
| HP miring | Dua kolom dengan bar atas lebih pendek |
| Desktop, lebar 900px ke atas | Dua kolom |

## Kontras warna

Hasil `node alat/kontras.js`:

```text
Teks di kertas               11.96 lolos
Teks tambahan di kertas       6.04 lolos
Cap merah di kertas           4.98 lolos
Cap merah di latar gelap      2.79 kurang
Tautan di kertas              4.45 hanya untuk teks besar
Kertas di latar gelap        13.89 lolos
Kertas di tombol gelap       12.24 lolos
Kertas di tombol merah        4.98 lolos
```

Cap merah di latar gelap dan tautan di kertas masih di bawah 4,5. Cap berukuran besar, tetapi tetap perlu dicek ulang di HP dengan layar redup.

## Ukuran aset

Hasil `node alat/ukuran-aset.js`:

```text
Per folder
  bg      11 file    383 KB
  icon    12 file      9 KB
  misc     3 file      2 KB
  por     34 file    464 KB
  snd     20 file   1817 KB
  total   80 file   2675 KB

Lima file terbesar
     245 KB snd/amb-car.mp3
     245 KB snd/amb-courtroom-murmur.mp3
     245 KB snd/amb-library.mp3
     245 KB snd/amb-night.mp3
     245 KB snd/amb-rain-clock.mp3
```

File terbesar adalah suara latar. Game hanya mengunduhnya saat lokasinya dibuka.
