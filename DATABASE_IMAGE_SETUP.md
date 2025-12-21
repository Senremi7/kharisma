# Setup Database untuk Image Products

## ⚠️ PENTING: PERLU ALTER TABLE!

Kolom `image` **BELUM ADA** di tabel `products`, jadi **PERLU ALTER TABLE** untuk menambahkannya.

## Query ALTER TABLE

Jalankan query berikut di phpMyAdmin atau MySQL client:

```sql
ALTER TABLE `products` 
ADD COLUMN `image` varchar(255) DEFAULT NULL 
AFTER `status`;
```

File query juga tersedia di: `ALTER_TABLE_IMAGE.sql`

## Cara Kerja Image Upload

Sistem menggunakan metode **best practice**:
- **File gambar** disimpan di folder `public/img/products/`
- **Path file** (seperti `/img/products/banner-1234567890.jpg`) disimpan di kolom `image` di database

Ini lebih efisien daripada menyimpan binary image langsung ke database karena:
1. Database lebih kecil dan cepat
2. File bisa diakses langsung via URL
3. Lebih mudah untuk backup dan management

## Struktur Database Saat Ini

```sql
CREATE TABLE `products` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nama_produk` varchar(100) NOT NULL,
  `deskripsi` text DEFAULT NULL,
  `harga` decimal(10,2) NOT NULL,
  `satuan` varchar(20) DEFAULT 'pcs',
  `status` enum('active','inactive') DEFAULT 'active',
  `image` varchar(255) DEFAULT NULL  -- ✅ Kolom ini SUDAH ADA
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

## Contoh Data di Kolom `image`

```
/img/products/banner-1703123456789.jpg
/img/products/kartu-nama-1703123457890.png
/img/products/brosur-a4-1703123458901.jpg
```

## Alternatif: Jika Ingin Menyimpan Binary Image di Database

**⚠️ TIDAK DISARANKAN**, tapi kalau memang ingin, query ALTER-nya:

```sql
ALTER TABLE `products` 
MODIFY COLUMN `image` LONGBLOB;
```

Kemudian perlu update code untuk:
- Encode image ke base64 saat save
- Decode base64 saat display
- Database akan jadi sangat besar
- Performa akan lebih lambat

**Rekomendasi**: Tetap pakai metode saat ini (simpan file di filesystem, path di database).

## Testing

1. Upload image via form add/edit product
2. File akan tersimpan di `public/img/products/`
3. Path akan tersimpan di database kolom `image`
4. Image bisa diakses via URL seperti `/img/products/nama-file.jpg`

