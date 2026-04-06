# Website UMKM Lokal

Platform digital sederhana untuk membantu UMKM lokal mempromosikan produk dan menghitung Harga Pokok Produksi (HPP).

## Fitur Utama

### 🏠 Halaman Beranda
- Banner modern dengan tagline "Dukung UMKM Lokal"
- Section produk rekomendasi
- Animasi ringan dan responsive

### 📦 Halaman Daftar Produk
- Tampilan produk dalam bentuk card
- **Fitur pencarian** - cari produk berdasarkan nama atau deskripsi
- **Filter kategori** - makanan, minuman, fashion, kerajinan, dll
- **Sorting harga** - termurah/termahal dan urutan nama
- Responsive grid layout

### 📋 Halaman Detail Produk
- Gambar produk besar
- Informasi lengkap (nama, harga, deskripsi, kategori)
- Tombol **Hubungi Penjual** yang terhubung ke WhatsApp
- Tombol wishlist untuk menyimpan produk favorit

### ➕ Halaman Tambah Produk
Form input untuk menambah produk baru:
- Nama produk
- Harga
- Kategori
- Deskripsi lengkap
- URL gambar (opsional)
- Nomor WhatsApp
- Data disimpan di localStorage

### 🧮 Kalkulator HPP (Fitur Utama)
Halaman khusus untuk menghitung Harga Pokok Produksi:

**Input:**
- Nama produk
- Biaya bahan baku (Rp)
- Biaya tenaga kerja (Rp)
- Biaya operasional (Rp)
- Jumlah produksi
- Margin keuntungan (%)

**Perhitungan Otomatis:**
- Total biaya = bahan baku + tenaga kerja + operasional
- HPP per produk = total biaya / jumlah produksi
- Harga jual = HPP + (HPP × margin)

**Output:**
- Total biaya produksi
- HPP per produk
- Rekomendasi harga jual
- Tampilan dalam box/card yang jelas

**Fitur Tambahan:**
- Tombol reset form
- Validasi input (tidak boleh kosong atau nol)
- Format otomatis ke Rupiah
- Penjelasan singkat tentang HPP

### ℹ️ Halaman About
- Penjelasan tujuan website
- Statistik platform
- Informasi fitur-fitur yang tersedia

## Fitur Tambahan

### ❤️ Wishlist
- Simpan produk favorit
- Akses dari header navigation
- Counter jumlah wishlist
- Modal view untuk melihat semua wishlist

### 🌙 Dark Mode
- Toggle dark/light mode
- Preferensi tersimpan di localStorage
- Transisi smooth antar mode

### 🔔 Notifikasi
- Feedback visual saat menambah produk
- Konfirmasi saat menambah/hapus wishlist
- Animasi slide-in yang smooth

## Teknologi

- **HTML5** - Struktur semantic
- **CSS3** - Flexbox, Grid, CSS Variables
- **JavaScript Vanilla** - ES6+, localStorage, DOM manipulation
- **Font Awesome** - Icons
- **Responsive Design** - Mobile & Desktop friendly

## Struktur File

```
projextpkkjapran/
├── index.html          # Halaman utama (Single Page Application)
├── style.css           # Stylesheet lengkap dengan CSS Variables
├── script.js           # JavaScript functionality
└── README.md           # Dokumentasi
```

## Cara Menggunakan

1. **Buka website** - Buka `index.html` di browser
2. **Navigasi** - Gunakan menu navigation untuk berpindah halaman
3. **Lihat produk** - Browse produk di halaman "Produk"
4. **Tambah produk** - Isi form di halaman "Tambah Produk"
5. **Hitung HPP** - Gunakan kalkulator HPP untuk menentukan harga jual
6. **Simpan favorit** - Klik icon hati untuk menambah ke wishlist

## Data Storage

- **Products** - Disimpan di localStorage
- **Wishlist** - Disimpan di localStorage
- **Dark Mode Preference** - Disimpan di localStorage
- **Sample Data** - 6 produk sample otomatis dimuat saat pertama kali

## Responsive Design

Website ini fully responsive:
- **Desktop** (>768px) - Grid layout 3-4 kolom
- **Tablet** (768px-480px) - Grid layout 2 kolom
- **Mobile** (<480px) - Single column layout

## Browser Compatibility

- Chrome/Chromium 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Catatan Penting

- Website menggunakan **localStorage** untuk menyimpan data
- Data akan hilang jika browser cache dibersihkan
- Nomor WhatsApp menggunakan format internasional (62xxx)
- Gambar produk menggunakan placeholder dari Picsum
- Tidak memerlukan server/backend - pure frontend

## Pengembangan

Kode dibuat dengan:
- Struktur yang rapi dan mudah dipahami
- Komentar untuk penjelasan fungsi penting
- CSS Variables untuk tema yang konsisten
- JavaScript modular dengan fungsi-fungsi terpisah
- Best practices untuk accessibility

---

**Dibuat dengan ❤️ untuk mendukung UMKM Indonesia**
