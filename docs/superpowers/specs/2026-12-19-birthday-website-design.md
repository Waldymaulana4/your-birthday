# Snoopy-Inspired Birthday Scrapbook Website — Design

Tanggal: 2026-12-19
Status: menunggu persetujuan

## Intent

Hadiah digital untuk kekasih pengguna pada ulang tahun 19 Desember 2026. Bukan halaman ucapan generik: pengalaman membuka hadiah berisi surat, foto kenangan, dan kejutan kue. Dibuat agar terasa personal, romantis, dan bisa dikirim/dibuka lewat browser mobile maupun desktop tanpa build step.

## Goals

- Tujuh section berurutan: Opening, Greeting, Love Letter, 10 Things, Memories, Cake Surprise, Final Message.
- Navigasi antar-section + smooth scroll + transisi halus.
- Interaksi fungsional: amplop terbuka, typing text, reveal on scroll, lightbox galeri, kue & lilin, confetti, musik play/pause manual, floating hearts/stars, replay.
- Responsif di smartphone, tablet, desktop; teks tetap terbaca.
- Satu file `config.js` untuk semua konten personal: nama, nickname, foto, ucapan, isi surat, 10 alasan, caption kenangan, musik, pesan penutup.
- Placeholder jelas untuk data yang belum tersedia.
- Bisa dibuka langsung lewat `index.html` (file://) atau server statis sederhana.

## Non-goals

- Tidak ada framework, bundler, npm, atau build step.
- Tidak ada backend, penyimpanan data, atau autentikasi.
- Tidak mengunduh/menghosting aset Snoopy resmi; ilustrasi dibuat sebagai SVG orisinal bergaya `Snoopy-inspired` (karakter beagle putih + small yellow bird) agar tidak melanggar hak cipta.
- Tidak memutar musik otomatis.

## Anti-goals

- Tampilan template generik, layout padat, animasi berlebih/berat, teks kontras rendah, foto pecah di mobile.

## Constraints

- Folder kerja `E:\web interaktif` kosong; tidak ada gambar referensi yang bisa dibaca, hanya deskripsi tertulis dari pengguna.
- Palet wajib: `#D8EFFB`, `#B8D5E8`, `#FFF9F0`, `#FFFFFF`, `#34465A`, `#F5DCE2`.
- Campuran font handwritten + playful rounded sans; fallback系统 font bila font eksternal gagal dimuat.
- Semua interaksi keyboard-accessible & tombol punya label jelas.

## Approaches

1. **Vanilla HTML/CSS/JS + config.js (dipilih)** — dibuka langsung, tanpa dependency, komponen per-section, config terpusat. Trade-off: animasi kompleks ditulis manual, tapi cukup untuk 7 section.
2. React + Tailwind + Framer Motion — lebih rapi secara komponen, tapi butuh Node/npm & build; berat untuk hadiah statis dan lebih sulit diedit pengguna awam.
3. Single-file HTML — paling portable, tapi mengorbankan modularitas & config terpisah yang diminta.

## Decisions (yang sudah ditetapkan)

- Struktur file:
  - `index.html` — shell, nav, mount point per section.
  - `css/style.css` — design token, layout, komponen, animasi.
  - `js/config.js` — satu-satunya tempat edit konten (window.BIRTHDAY_CONFIG).
  - `js/main.js` — init, router/nav, reveal, nav state.
  - `js/animations.js` — floating decor, typing, confetti.
  - `js/gallery.js` — lightbox.
  - `js/cake.js` — candle & wish.
  - `js/music.js` — play/pause audio.
  - `js/sections.js` — renderer string template untuk tiap section (reusable card, polaroid, decoration helpers).
  - `assets/` — ilustrasi SVG orisinal + placeholder foto.
  - `README.md` — cara pakai & cara ganti konten.
- Ilustrasi Snoopy/Woodstock dibuat inline SVG di `assets/illustrations.svg` (sprite) atau file SVG per elemen; gaya imut, garis hitam lembut, tanpa logo Peanuts.
- Foto placeholder: SVG/IMG dengan caption "Foto diganti di config.js", pengguna tinggal ganti path.
- Transisi section: fade + slight translate via class CSS, bukan library.
- Reveal on scroll: IntersectionObserver.
- Confetti: kanvas atau partikel DOM ringan, durasi terbatas.
- Musik: `<audio>` sumber dari config, tombol play/pause dengan ikon & teks, autoplay dilarang.
- Lightbox: dialog native `<dialog>` atau overlay div dengan focus management & Escape to close.

## Left to builder

- Menentukan detail micro-copy placeholder yang tidak disebut user (tetap romantis, tidak formal).
- Menentukan 10 alasan default & caption kenangan sebagai contoh yang mudah diganti.
- Menentukan path placeholder foto & file audio default (boleh kosong; UI tetap rapi).
- Memilih font Google Fonts dengan fallback lokal; tetap bisa tampil tanpa internet.
- Semua keputusan di atas bersifat implementasi, tidak mengubah intent.

## Acceptance

- `index.html` dibuka di browser → 7 section tampil & bisa dinavigasi.
- Semua tombol/interaksi di spec berfungsi tanpa error console.
- Ganti nilai di `config.js` → nama, teks, foto, musik berubah tanpa menyentuh file lain.
- Layout tidak overflow di viewport 360px, 768px, 1440px.
