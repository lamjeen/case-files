# Cara menjalankan tes

Butuh Node.js versi 20 ke atas. Tidak ada paket yang perlu dipasang.

```bash
npm test
```

Hasil yang benar menampilkan `fail 0`. Tes yang sama berjalan otomatis di tab **Actions** setiap ada commit.

| File | Yang dicek |
| --- | --- |
| `tests/file.test.js` | File yang dipanggil `index.html` ada dan bebas salah tulis |
| `tests/aset.test.js` | Gambar, ikon, dan suara yang dipakai game ada |
| `tests/data-kasus.test.js` | Aksi, lokasi, interview, dan kartu saling menunjuk dengan benar |

`tests/muat-kasus.js` bukan tes. File itu membaca data game di Node supaya tes tidak perlu membuka browser.

## Menambah tes

1. Buat file baru berakhiran `.test.js` di folder `tests/`.
2. Ambil data dengan `const { A } = require('./muat-kasus').muat()`.
3. Jalankan `npm test`.

Tes ini tidak mengecek tampilan. Tampilan tetap harus dilihat langsung di HP dan desktop.
