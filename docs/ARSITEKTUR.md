# Arsitektur

Game berjalan penuh di browser. Tidak ada server, database, atau proses build.

## Alur

1. `index.html` memuat `assets.js`, `art.js`, `case-a.js`, `case-b.js`, lalu `engine.js`.
2. File kasus mendaftarkan isinya ke `window.CASES`.
3. `engine.js` menyimpan keadaan permainan di objek `S` dan data kasus yang aktif di `C`.
4. Setiap perubahan menyimpan `S`, lalu `render()` menggambar ulang layar.

## Layar

Setiap layar adalah fungsi di `screens` yang mengembalikan HTML.

| Bagian | Layar |
| --- | --- |
| Awal | `title`, `mode`, `team`, `cases`, `intro` |
| Harian | `brief`, `map`, `place`, `iv`, `mini`, `dayend` |
| Bukti | `evidence`, `board`, `notebook`, `eyes` |
| Akhir | `court`, `plea`, `verdict`, `real` |

`eyes` hanya dipakai di mode tim. `plea` hanya dipakai di Case B.

## Aturan dan isi kasus dipisah

Aturan main ada di `engine.js`, isi cerita ada di file kasus. Kalau isi kasus butuh aturan khusus, fungsinya menerima `api`, misalnya:

- `api.has('A34')`: pemain punya kartu A34
- `api.proven('D2')`: deduksi D2 sudah terbukti
- `api.setFlag('warrant')` dan `api.flag('warrant')`: menyimpan dan membaca keputusan pemain
- `api.addCard('A28')`: memberi kartu

## Penyimpanan

Semua ada di localStorage browser pemain.

| Key | Isi |
| --- | --- |
| `casefiles-save-v1` | Permainan yang sedang berjalan, termasuk salinan setiap pagi untuk mengulang hari |
| `casefiles-best-v1` | Rank terbaik per kasus |
| `casefiles-settings-v1` | Volume dan ukuran teks |

Membersihkan data browser akan menghapus semuanya.

## Menambah kasus

1. Buat `case-c.js` dengan bentuk yang sama seperti `case-a.js`.
2. Muat file itu di `index.html` sebelum `engine.js`.
3. Daftarkan gambar baru di `assets.js`.
4. Selama belum selesai, isi `comingSoon: true` supaya kasusnya tampil terkunci.
