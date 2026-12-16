# Masalah yang diketahui

Kode game versi ini sudah final. Masalah di bawah dicatat untuk versi berikutnya. Tidak ada yang menghentikan permainan.

| No | Masalah | Cara melihatnya | Tempat di kode |
| --- | --- | --- | --- |
| 1 | Di mode tim, Interviewer ditanya kenapa lineup adil, walaupun lineup tidak adil atau tidak pernah dijalankan | Main mode tim, pilih foto yang salah di lineup, lalu masuk sidang | `trial.testimony.interviewer` di `case-a.js` |
| 2 | Foto lineup yang dipilih tetapi belum dikirim terbawa ke game baru | Pilih foto di lineup, keluar, lalu mulai kasus baru | `UI.mini` di `engine.js` |
| 3 | Judul "Not guilty" tampil dua kali di layar vonis | Kalah di sidang | `screens.verdict` di `engine.js` |
| 4 | Ikon gembok, timbangan, dan juri terlalu gelap di latar gelap | Lihat tombol Go to Court di Day 1 | `.ui-ico` di `style.css` |
| 5 | Ikon situs belum ada, sehingga browser mendapat error 404 | Buka tab Network di DevTools | `index.html` |
| 6 | Foto lineup pria botak dan pria lebih tua belum ada, padahal diminta PRD | Buka lineup di Day 5 | `minis.lineup` di `case-a.js` |

## Temuan uji main

| Nama penguji | Perangkat | Tanggal | Temuan |
| --- | --- | --- | --- |
| | | | |
