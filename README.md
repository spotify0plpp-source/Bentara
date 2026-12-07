# BENTARA — Bela Negara × Teknologi Nusantara

Situs statis (HTML + CSS + JavaScript biasa). Tidak ada build step dan tidak ada dependensi.

## Struktur
- `index.html` — kerangka halaman
- `css/style.css` — seluruh gaya dan animasi
- `js/core.js` — helper, penyimpanan lokal, navigasi
- `js/data.js` — materi, soal kuis, simulasi, misi, basis pengetahuan AI Tutor
- `js/views.js` — tampilan tiap halaman, kuis, simulasi, AI Tutor
- `js/app.js` — router, animasi scroll, loader, pendaftaran service worker
- `sw.js`, `manifest.json`, `icons/` — PWA dan mode offline
- `vercel.json` — header untuk service worker

## Jalankan lokal
```
npx serve .
```
(Service worker butuh http://localhost atau https, tidak jalan jika file dibuka langsung.)

## Deploy ke Vercel
1. Push folder ini ke GitHub, lalu Import di vercel.com. Framework Preset: Other. Build Command dan Output Directory dikosongkan.
2. Atau lewat CLI: `npx vercel --prod` di dalam folder ini.

## Mengedit konten
Tambah soal di `Q`, tanya-jawab di `KB`, materi di `MOD`, di dalam `js/data.js`. Setelah mengubah file, naikkan `V` di `sw.js` (misal `bentara-v2`) agar pengguna menerima versi baru.
Nama sekolah dan tim ada di `CFG` pada `js/core.js`.

## Batasan
- Offline aktif setelah kunjungan pertama saat online. Font Google baru ter-cache jika sempat termuat; bila tidak, font sistem dipakai.
- AI Tutor adalah asisten berbasis basis pengetahuan lokal, bukan model generatif.
- Riwayat, misi, dan percakapan tersimpan di perangkat (localStorage).
- Konten saat ini: 14 soal, 18 jawaban Tutor, 10 materi. Fakta hukum dan sejarah perlu diverifikasi sebelum dipresentasikan.
