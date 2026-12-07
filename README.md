# Matematik Cilik Set 1

4 game matematik untuk kanak-kanak umur 8 hingga 10, dalam satu app. Boleh dimainkan di fon, tablet dan PC.

**Main sekarang:** https://firdauspeace.github.io/Matematik-Cilik-Set-1/

| Game | Isi |
|---|---|
| 🏝️ Pulau Nombor | Belajar sifir 1 hingga 12, ujian tambah, tolak, darab, bahagi dan Lumba Kilat 60 saat |
| 🚀 Roket Angka | Jawab betul, roket naik dari Bumi sampai ke Neptun. 3 tahap umur |
| 🕹️ Arked Pintar | 5 game arked, 10 level setiap satu. Markah disimpan ikut nama pemain |
| 🦉 Cara Kira Laju | Teknik kira pantas bersama Cikgu Kiko: 5 game, 50 level |

## Pasang sebagai app

Ini ialah Progressive Web App (PWA). Selepas dipasang, ia keluar sebagai ikon di skrin utama, dibuka skrin penuh dan boleh dimainkan tanpa internet.

- **Android / Chrome / Edge (PC):** tekan butang **📲 Pasang App** di menu utama, atau menu browser → *Install app* / *Add to Home screen*.
- **iPhone / iPad:** buka dalam Safari, tekan **Kongsi** → **Add to Home Screen**.

Pemasangan hanya berfungsi bila dibuka melalui HTTPS (contohnya GitHub Pages) atau `localhost`.

Setiap game ada butang 🏠 untuk kembali ke menu utama.

## Jalankan di komputer

```
python -m http.server 5180 --directory app
```

Kemudian buka http://localhost:5180.

## Fail

- `app/index.html`: menu utama (pilih game)
- `app/pulau-nombor.html`, `roket-angka.html`, `arked-pintar.html`, `cara-kira-laju.html`: 4 game
- `app/app.js`: daftar service worker dan butang Pasang App
- `app/sw.js`: service worker yang menyimpan semua fail untuk main offline
- `app/manifest.webmanifest`: nama, warna dan ikon app
- `app/icons/`: ikon app (192, 512, maskable, Apple, favicon)
- `.github/workflows/pages.yml`: terbit folder `app` ke GitHub Pages setiap kali push ke `main`

Bila mana-mana fail game diubah, naikkan `VERSION` dalam `app/sw.js` (contoh `v1` → `v2`) supaya app yang sudah dipasang memuat fail baru.

Pulau Nombor dan Cara Kira Laju memuat three.js dari CDN, dan fon dari Google Fonts. Kali pertama app dibuka perlu internet; selepas itu fail ini disimpan untuk main offline.

## Lesen

three.js dilesenkan di bawah MIT, © three.js authors. Game © 2026 Firdauspeace.
