# Cactus Store — Project Brief

> Dokumen ringkasan terstruktur untuk kebutuhan detail page portfolio. Disusun agar mudah dipahami dan diolah oleh AI pembuat konten web.

## 1. Ringkasan Eksekutif

- **Nama Proyek:** Cactus Store
- **Jenis:** Website toko online (e-commerce) kaktus hias
- **Konteks:** Tugas **HSI Sandbox - NextJS** (proyek *on-going*/berkelanjutan)
- **Status:** Prototipe fungsional tahap awal — fondasi storefront, katalog, dan konten dinamis sudah berjalan; alur transaksi/akun masih dalam tahap pengembangan (placeholder/dummy)
- **Inti Proyek:** Membangun pengalaman belanja tanaman kaktus berbasis Next.js App Router, mulai dari etalase produk, halaman detail informatif, hingga konten blog dinamis, dengan pendekatan komponen yang dapat digunakan ulang.

## 2. Tujuan & Tuntutan Proyek

### Tujuan Produk
Menghadirkan toko kaktus hias yang tidak hanya menampilkan produk, tetapi juga membantu pengunjung mengenal karakter dan kebutuhan perawatan tiap kaktus sebelum membeli.

### Tuntutan/Fokus Pembelajaran (HSI Sandbox - NextJS)
Sebagai tugas on-going, proyek ini diarahkan untuk mengeksplorasi dan mengimplementasikan fondasi pengembangan web modern dengan Next.js, antara lain:

- **Routing & Struktur Aplikasi:** Penerapan App Router, *file-based routing*, *route groups*, serta segmentasi layout untuk area storefront, checkout, dan akun.
- **Halaman Dinamis:** Implementasi *dynamic routes* berbasis parameter (slug) untuk detail produk dan detail artikel.
- **Pengelolaan Data:** Penggunaan sumber data lokal (JSON) untuk katalog produk dan sumber data eksternal (API) untuk konten blog.
- **Komponen & UI:** Pembangunan komponen UI yang reusable, pemisahan *server/client components* sesuai kebutuhan interaktivitas.
- **Styling & Desain Antarmuka:** Integrasi Tailwind CSS, SCSS, dan pustaka komponen (shadcn/ui) untuk membangun antarmuka yang konsisten.
- **Pengalaman Navigasi:** Penyediaan navigasi, indikator halaman aktif, dan breadcrumb dinamis.
- **Kualitas Dasar:** Penanganan halaman tidak ditemukan (404) untuk data/slug tidak valid, format harga lokal (IDR), serta konfigurasi aset/gambar.

## 3. Tech Stack & Tooling

| Kategori | Teknologi |
| --- | --- |
| Framework | Next.js 16.3.8 (App Router), React 19.2.8 |
| Bahasa | TypeScript |
| Styling | Tailwind CSS v4, SCSS (Sass), `tw-animate-css` |
| UI & Ikon | shadcn/ui (`base-nova`, Base UI), Lucide React |
| Font | Geist Sans & Geist Mono (`next/font`) |
| Utilitas | `class-variance-authority`, helper `cn` |
| Kualitas Kode | ESLint 9, Prettier |
| Package Manager | pnpm |

**Konfigurasi penting:**
- Dukungan gambar remote dari `picsum.photos` (untuk visual artikel blog).
- Alias path `@/*` untuk impor modul yang rapi.

## 4. Arsitektur, Data, & Struktur Aplikasi

### Struktur Routing (App Router)
- **`(store)/(main)`** — Layout utama toko (Header, Breadcrumb dinamis, konten, Footer)
  - `/` — Beranda
  - `/products` — Katalog produk
  - `/products/[slug]` — Detail produk dinamis
  - `/cart` — Keranjang (dummy)
  - `/about` — Tentang toko
  - `/blog` — Daftar artikel blog
  - `/blog/[slug]` — Detail artikel dinamis
- **`(store)/(checkout)`** — Layout area checkout
  - `/checkout` — Halaman checkout (placeholder)
- **`(account)`** — Layout area akun
  - `/login` — Halaman login (placeholder)

### Sumber Data
- **Katalog Produk (lokal):** `src/data/products.json` berisi 10 produk kaktus dengan atribut lengkap: `id`, `slug`, `title`, `image`, `price`, `stock`, `description`, `dimension`, `weight`, `light` (kebutuhan cahaya), dan `siram` (panduan penyiraman).
- **Helper Produk:** `src/lib/product-db-helper.ts` menyediakan `getAllProducts()` dan `getProductsBySlug(slug)` untuk akses data terstruktur.
- **Blog (eksternal):** `src/lib/blog-db-helper.ts` mengambil data dari `https://dummyjson.com/posts`, menghasilkan slug dari judul, dan menerapkan revalidasi berkala (`revalidate: 60`) untuk pembaruan data.

### Komponen Utama
- **Navigasi & Kerangka:** `Header`, `NavBar` (client, penanda tautan aktif), `Footer`, `AppBreadcrumb` (client, breadcrumb dinamis dari path URL).
- **Katalog/Produk:** `ProductCard` (komponen kartu reusable; menampilkan gambar, judul, harga IDR, stok, dan deskripsi opsional dengan efek hover).
- **Interaksi:** `QtyStepper` (client, pengatur jumlah lokal) serta UI primitif breadcrumb berbasis shadcn/Base UI.

## 5. Tur Halaman & Pengalaman Pengguna (Apa yang Terjadi di Website)

### Beranda (`/`) — Pintu Masuk ke Dunia Kaktus
Pengunjung disambut hero visual bertema kaktus yang mengajak eksplorasi ke katalog. Di bawahnya, toko menyorot **produk pilihan (kurasi)** sebagai etalase awal — memberi kesan hangat dan langsung mengarahkan minat belanja tanpa membanjiri pengguna dengan seluruh koleksi sekaligus.

### Katalog Produk (`/products`) — Galeri Koleksi
Seluruh koleksi kaktus ditampilkan dalam grid kartu produk. Setiap kartu memadukan visual, nama, deskripsi singkat, harga (format Rupiah), dan informasi stok. Kartu bersifat interaktif (efek hover) dan mengarahkan pengguna ke cerita lengkap tiap tanaman.

### Detail Produk (`/products/[slug]`) — Cerita & Spesifikasi Tiap Kaktus
Halaman ini berfungsi sebagai "lembar kenalan" produk: foto besar, nama, harga, narasi deskripsi, serta spesifikasi perawatan yang praktis (dimensi & pot, berat kirim, kebutuhan cahaya, panduan siram). Tersedia pengatur jumlah (qty stepper) dan tombol **"Add to Cart"** sebagai antarmuka belanja — fondasi UI sudah siap, integrasi logika keranjang menjadi bagian pengembangan berikutnya. Jika slug tidak ditemukan, pengguna diarahkan ke halaman 404.

### Keranjang (`/cart`) — Draf Pengalaman Belanja
Menampilkan rancangan awal (dummy) tampilan keranjang: item contoh, harga, dan kontrol jumlah. Halaman ini merepresentasikan arah alur belanja yang sedang dibangun.

### Tentang (`/about`) — Narasi Merek
Menyampaikan cerita Cactus Store secara personal: dari ketertarikan sederhana pada kaktus hingga komitmen menghadirkan tanaman sehat, pot layak, dan panduan perawatan yang mudah dipahami.

### Blog (`/blog` & `/blog/[slug]`) — Jurnal yang Hidup
Daftar artikel diambil secara dinamis dari API eksternal dan disajikan sebagai grid kartu berjuluk "Jurnal & Berita Kaktus". Setiap artikel memiliki halaman detail dengan gambar, metadata, isi, dan tag. Penggunaan slug dan revalidasi berkala menunjukkan konten yang terstruktur dan segar tanpa pengelolaan manual satu per satu.

### Checkout (`/checkout`) & Login (`/login`) — Kerangka Alur Lanjutan
Halaman placeholder yang menyiapkan struktur rute dan layout untuk proses transaksi serta autentikasi pengguna di tahap pengembangan selanjutnya.

## 6. Fitur & Implementasi yang Telah Dilakukan

- **Struktur multi-layout** menggunakan route groups untuk memisahkan konteks area utama, checkout, dan akun.
- **Navigasi responsif terhadap konteks:** menu utama dengan penanda halaman aktif dan **breadcrumb dinamis** yang terbentuk dari struktur URL.
- **Katalog produk end-to-end (data lokal):** pemodelan data produk kaya (termasuk spesifikasi perawatan), helper akses data, grid katalog, kartu produk reusable, dan halaman detail dinamis berbasis slug.
- **Konten blog dinamis (data eksternal):** fetch API, pembentukan slug, halaman indeks & detail artikel, serta revalidasi data berkala.
- **Komponen interaktif sisi klien:** pengatur kuantitas (state lokal) dan elemen navigasi/breadcrumb yang bergantung pada path aktif.
- **Presentasi & UX dasar:** format harga Rupiah (`id-ID`), efek interaksi kartu, tata letak konsisten (max-width terkontrol), tipografi Geist, dan palet/tema berbasis token.
- **Keandalan dasar:** penanganan data/slug tidak valid dengan `notFound()` pada halaman dinamis.

## 7. Status Saat Ini & Arah Pengembangan

**Sudah berjalan:** eksplorasi toko, katalog, detail produk informatif, halaman brand (About), dan konsumsi konten blog dinamis.

**Dalam tahap pengembangan (on-going):**
- Fungsionalitas keranjang belanja nyata (state/manajemen cart, aksi "Add to Cart").
- Alur checkout dan autentikasi/login.
- Penyempurnaan pengalaman transaksi end-to-end.

> Catatan: Proyek ini merupakan tugas HSI Sandbox - NextJS yang masih berkembang; brief ini merefleksikan kondisi implementasi saat ini.

## 8. Sorotan Nilai (Kelebihan yang Dapat Ditonjolkan)

- **Berorientasi pada informasi produk:** detail kaktus tidak hanya menjual visual, tetapi juga edukasi perawatan (cahaya, siram, dimensi, berat) — relevan untuk produk tanaman.
- **Perpaduan sumber data:** demonstrasi pengelolaan data lokal (produk) dan data eksternal (blog) dalam satu aplikasi.
- **Pengalaman navigasi yang jelas:** breadcrumb dinamis dan navigasi aktif membantu orientasi pengguna di dalam struktur situs.
- **Fondasi komponen reusable:** kartu produk dan elemen UI dirancang untuk dipakai ulang, memudahkan pengembangan fitur lanjutan.
- **Arah produk yang nyata:** meski sebagian alur masih dummy, struktur halaman (katalog → detail → cart → checkout) sudah memetakan perjalanan belanja yang utuh.