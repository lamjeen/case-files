# Deploy

Game online di https://detective.lamj.dev, memakai Vercel.

## Kondisi sekarang

- Repository ini belum tersambung ke Vercel. Commit baru tidak mengubah website.
- Kode game di repository sama dengan yang online per 15 Desember 2026.
- Subdomain `detective.lamj.dev` diarahkan ke Vercel lewat CNAME.

## Deploy manual

Butuh akses ke project Vercel milik tim.

```bash
npx vercel login
npx vercel link
npx vercel deploy
```

Perintah terakhir membuat link preview. Setelah dicek, terbitkan:

```bash
npx vercel deploy --prod
```

Tidak ada build command. Output directory adalah folder utama repository.

## Cek sebelum menerbitkan

1. Buka link preview, main Case A dari Day 1, dan pastikan tidak ada error di console.
2. Cek di ukuran HP dan desktop.
3. Pastikan save lama masih bisa dilanjutkan lewat tombol Continue.

## Kalau versi baru bermasalah

Buka project di Vercel, pilih tab Deployments, cari versi sebelumnya yang berjalan baik, lalu pilih Instant Rollback.

## Keamanan

Game tidak memakai API key, password, atau database. File `.env` dan folder `.vercel` ada di `.gitignore` supaya tidak ikut ter-commit.
