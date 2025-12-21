-- Query untuk menambahkan kolom image ke tabel products
-- Jalankan query ini di phpMyAdmin atau MySQL client

ALTER TABLE `products` 
ADD COLUMN `image` varchar(255) DEFAULT NULL 
AFTER `status`;

-- Catatan:
-- - Kolom image akan menyimpan path file gambar (contoh: /img/products/banner-1234567890.jpg)
-- - NULL jika produk tidak punya gambar
-- - Path relatif dari folder public (contoh: /img/products/nama-file.jpg)

