# Reizzy7 Portfolio - Muhamad Raihan Firdaus

Website portofolio pribadi **Reizzy7** (`Reizzy - Student`) untuk **Muhamad Raihan Firdaus**.

## Struktur Folder (Siap untuk VS Code & Vercel)
- `index.html` — Struktur halaman utama + SEO meta tag, Open Graph, dan JSON-LD Schema.org
- `css/style.css` — Styling responsif dengan font **Poppins**, **Dark Mode (Galaxy + Glowing Icons)**, dan **Light Mode (Warm Alabaster, Deep Jade & Terracotta)**
- `js/main.js` — Animasi ketik-hapus nama, starfield galaxy, animasi transisi navigasi, hamburger menu, theme toggle, dan Message Box
- `assets/profile.jpg` — Foto profil
- `robots.txt`, `sitemap.xml`, `vercel.json` — Konfigurasi SEO dan deployment Vercel

## Cara Membuka di VS Code
1. Buka folder `reizzy7-portfolio` di **Visual Studio Code**.
2. Install ekstensi **Live Server** lalu klik **Go Live** di kanan bawah, atau buka `index.html` di browser.

## Aktivasi Message Box (Pertama Kali)
Message Box menggunakan layanan **FormSubmit** yang mengirim pesan langsung ke `raihanfirdaus627@gmail.com`.
- Setelah website dideploy di Vercel, coba kirim 1 pesan percobaan dari website.
- Cek inbox Gmail `raihanfirdaus627@gmail.com` lalu klik tombol **Activate Form** dari FormSubmit. Setelah itu semua pesan berikutnya akan langsung masuk ke email Anda.

## Agar Cepat Dikenali Google Setelah Deploy ke Vercel
1. Deploy proyek ini ke **Vercel** (misalnya dengan domain `https://reizzy7.vercel.app`).
2. Jika domain Vercel Anda berbeda dari `reizzy7.vercel.app`, ganti URL `https://reizzy7.vercel.app` di:
   - `index.html` (tag `canonical`, `og:url`, `og:image`, `twitter:url`, `twitter:image`, dan `JSON-LD`)
   - `robots.txt`
   - `sitemap.xml`
3. Daftarkan URL website ke **Google Search Console** (`https://search.google.com/search-console`), ambil kode verifikasi HTML tag (`google-site-verification`), pasang di `index.html`, lalu submit `sitemap.xml`.
4. Perbarui link GitHub dan Instagram Anda pada bagian Footer dan `JSON-LD` di `index.html`.
