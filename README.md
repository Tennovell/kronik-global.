# Kronik Global — Secure Intelligence News Portal

[![Platform](https://img.shields.io/badge/Environment-Termux%20%28Android%29-eceff1?style=flat-square&logo=android)](https://termux.dev)
[![Framework](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%208-61dafb?style=flat-square&logo=react)](https://react.dev)
[![Styling](https://img.shields.io/badge/Styling-Tailwind%20CSS-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Hosting](https://img.shields.io/badge/Hosting-Surge.sh-ff5252?style=flat-square&logo=surge)](https://surge.sh)

**Kronik Global** adalah aplikasi web portal berita satu halaman (*Single Page Application*) responsif dengan konsol manajemen redaksi terenkripsi internal. Keunikan utama dari proyek ini adalah seluruh siklus pengembangan (*development lifecycle*), mulai dari inisialisasi kode, manajemen dependensi, hingga deployment produksi, diselesaikan sepenuhnya dalam lingkungan **CLI (Command Line Interface) Termux di perangkat Android**.

**Live Demo:** [tennovell.surge.sh](https://tennovell.surge.sh)

---

## Tech Stack & Arsitektur
* **Inti:** React.js dengan pendekatan functional component dan React Hooks (`useState`, `useEffect`).
* **Penyusun & Bundler:** Vite v8.1.3 (Konfigurasi modular super cepat).
* **Desain & UI:** Tailwind CSS untuk antarmuka yang sangat responsif, modern, dan minimalis.
* **Media Penyiaran:** Surge Static Web Hosting melalui protokol aman HTTPS TLS/SSL.
* **Sistem Penyimpanan:** Web Storage API (`localStorage`) untuk retensi data persisten berbasis klien.

---

## Fitur Utama

1. **Secure Console Panel (E2EE Model)**
   Ruang kerja redaksi rahasia yang dilindungi oleh autentikasi enkripsi satu arah berbasis Base64. Menjamin panel input artikel tidak dapat diakses oleh pihak luar tanpa kredensial otentik.

2. **Client-Side File Reader Image Uploader**
   Integrasi penuh dengan JavaScript `FileReader` API yang memproses berkas visual dari galeri penyimpanan lokal ponsel secara real-time untuk ditransformasikan langsung menjadi aset visual web tanpa dependensi database eksternal.

3. **Algoritma Validasi Sumber Intelijen**
   Sistem penapisan ketat yang memblokir domain media lokal/tidak terverifikasi dan mewajibkan otorisasi link berita dari organisasi internasional resmi (seperti FIFA, WHO, BBC, NASA, UN).

4. **Real-Time Intelligence Search Engine**
   Mesin pencari berbasis ekspresi reguler fungsional yang menyaring kata kunci berita dari judul dan konten secara instan bersandingan dengan tab filter kategori.
