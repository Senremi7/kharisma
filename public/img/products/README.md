# Product Images Folder

Simpan gambar produk di folder ini.

## Format File
- Format: JPG, PNG, atau WebP
- Ukuran disarankan: 800x600px atau lebih besar (akan di-resize otomatis)
- Nama file: Gunakan nama yang sesuai dengan produk (contoh: `banner.jpg`, `kartu-nama.jpg`)

## Cara Menggunakan

1. Upload gambar ke folder ini (misal: `banner.jpg`)
2. Saat menambah/edit produk, isi field "URL Gambar" dengan: `/img/products/banner.jpg`
3. Atau gunakan URL lengkap jika gambar disimpan di tempat lain

## Contoh Product Images

Berdasarkan data produk yang ada:
- `/img/products/banner.jpg` - Untuk Cetak Banner
- `/img/products/kartu-nama.jpg` - Untuk Kartu Nama  
- `/img/products/print-warna-a4.jpg` - Untuk Print Warna A4
- `/img/products/brosur-a4.jpg` - Untuk Brosur A4

## Catatan
Database sudah memiliki kolom `image` (varchar 255) untuk menyimpan path gambar.
Jangan ubah struktur database, cukup simpan path gambar di kolom tersebut.

