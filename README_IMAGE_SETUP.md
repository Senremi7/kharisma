# Setup Image Upload - Panduan Lengkap

## ✅ Langkah 1: Install Dependencies

Dependencies sudah ditambahkan ke `package.json`. Jalankan:

```bash
npm install
```

Atau jika sudah terinstall sebelumnya:
```bash
npm install multer
```

## ✅ Langkah 2: ALTER TABLE Database

**PENTING**: Kolom `image` belum ada di tabel `products`, jadi perlu menambahkannya.

Jalankan query berikut di phpMyAdmin atau MySQL client:

```sql
ALTER TABLE `products` 
ADD COLUMN `image` varchar(255) DEFAULT NULL 
AFTER `status`;
```

**File query tersedia di**: `ALTER_TABLE_IMAGE.sql`

## ✅ Langkah 3: Pastikan Folder Upload Ada

Folder `public/img/products/` akan dibuat otomatis saat upload pertama kali.

Atau buat manual:
```bash
mkdir -p public/img/products
```

## ✅ Langkah 4: Test Server

Jalankan server:
```bash
npm run dev
```

Server harus berjalan tanpa error.

## 🎯 Cara Menggunakan

### Add Product dengan Image:
1. Buka `/products/add`
2. Isi semua field
3. Pilih file gambar di field "Gambar Produk"
4. Klik Simpan
5. File akan tersimpan di `public/img/products/`
6. Path akan tersimpan di database kolom `image`

### Edit Product dengan Image:
1. Buka `/products/edit?id=X`
2. Gambar saat ini akan ditampilkan (jika ada)
3. Pilih file baru untuk mengganti gambar
4. Klik Simpan
5. File lama akan otomatis terhapus
6. File baru akan tersimpan

## 📋 Troubleshooting

### Error: Cannot find module 'multer'
**Solusi**: Jalankan `npm install`

### Error saat upload: "image column doesn't exist"
**Solusi**: Jalankan query ALTER TABLE (lihat Langkah 2)

### Image tidak muncul setelah upload
**Solusi**: 
- Cek apakah file ada di folder `public/img/products/`
- Cek path di database kolom `image` (harus dimulai dengan `/img/products/`)
- Pastikan folder `public` di-set sebagai static di Express

### File upload gagal
**Solusi**:
- Cek ukuran file (max 5MB)
- Cek format file (hanya: jpg, jpeg, png, gif, webp)
- Cek permission folder `public/img/products/`

## 📝 Catatan

- File akan di-rename dengan format: `nama-file-timestamp-random.ext`
- Path yang disimpan di database: `/img/products/nama-file-timestamp-random.ext`
- File lama akan otomatis terhapus saat update dengan gambar baru
- Jika upload gagal/error, file akan otomatis dihapus

