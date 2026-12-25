# OdinCook's — Restaurant Page

Proyek **Restaurant Page** dari kurikulum JavaScript [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page). Seluruh konten halaman di dalam `#content` dibuat dan dirender secara dinamis menggunakan **JavaScript DOM Manipulation**, disusun dalam modul ES terpisah, dan dibundel menggunakan **Webpack**.

---

## Fitur

- **Dynamic DOM Rendering:** Struktur `<header>` dan `<div id="content">` kosong disiapkan di `src/index.html`, sedangkan seluruh konten halaman di-generate lewat JavaScript.
- **Tabbed Browsing (`src/index.js`):** Perpindahan antar-tab dilakukan tanpa *reload* halaman dengan mengosongkan `#content` lalu memanggil modul tab yang dipilih:
  - **Home (`src/home.js`):** Bagian hero, tombol ajakan (*CTA*), dan kartu keunggulan restoran.
  - **Menu (`src/menu.js`):** Daftar menu masakan Nusantara (*Rendang*, *Nasi Goreng*, *Bubur Ayam*) lengkap dengan harga dan gambar `.avif` yang dibundel oleh Webpack.
  - **About (`src/about.js`):** Cerita singkat restoran dan filosofi dapur.
  - **Contact (`src/contact.js`):** Alamat lokasi, jam buka, serta informasi kontak & reservasi.

---

## Teknologi yang Digunakan

- **HTML5 & CSS3**
- **JavaScript (ES Modules)**
- **Webpack 5** (`webpack`, `webpack-cli`, `webpack-dev-server`)
- **Webpack Loaders & Plugins:** `html-webpack-plugin`, `html-loader`, `style-loader`, `css-loader`, serta `asset/resource` untuk aset gambar `.avif`

---

## Struktur Proyek

```text
Odin_Restaurant_Page/
├── .gitignore
├── package.json
├── README.md
├── webpack.config.js
└── src/
    ├── index.html
    ├── index.js
    ├── home.js
    ├── menu.js
    ├── about.js
    ├── contact.js
    ├── styles.css
    ├── Bubur Ayam.avif
    ├── Nasi Goreng.avif
    └── Rendang.avif
```

---

## Menjalankan Proyek Secara Lokal

1. Clone repositori ini lalu masuk ke folder proyek.
2. Install semua *dependencies*:
   ```bash
   npm install
   ```
3. Jalankan *development server* Webpack:
   ```bash
   npx webpack serve
   ```
4. Buka browser dan akses `http://localhost:8080`.

Untuk membuat hasil *build* ke folder `dist/`:
```bash
npx webpack
```
