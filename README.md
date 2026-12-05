# Website Resmi Padukuhan Dongkelan — Frontend

Antarmuka web (React + Vite + Tailwind CSS) untuk Website Resmi Padukuhan Dongkelan, Kalurahan Sidorejo, Kapanewon Godean, Kabupaten Sleman, DIY — dirancang *mobile-first* untuk akses QR Code pada Papan Peta Padukuhan Dongkelan sekaligus responsif di desktop.

## Fitur Utama
- **Beranda:** Hero *Sugeng Rawuh di Padukuhan Dongkelan*, profil singkat, peta digital padukuhan, preview berita terbaru, dan kontak sekretariat.
- **Profil Padukuhan & Organisasi:** Sejarah, Bangunan & Fasilitas, Potensi & Keunggulan, LPM, dan Karang Taruna.
- **Berita & Kegiatan:** Daftar berita dinamis dari Backend API lengkap dengan pencarian (`Search`) dan pagination, serta halaman detail berita.
- **Login Admin & Dashboard CMS:** Form login `username` + `password` + `captcha` SVG dan dashboard CMS untuk tambah, edit, publikasikan/draft, hapus berita, serta upload foto thumbnail.

## Menjalankan Secara Lokal

Pastikan backend (`website-dongkelan-backend`) sudah berjalan di `http://localhost:5000`.

```bash
npm install
npm run dev
```

Buka di browser: `http://localhost:5173`

## Build Produksi
```bash
npm run build
```
Set environment variable `VITE_API_URL` ke URL backend produksi saat deploy (misalnya di Vercel atau Cloudflare Pages).
