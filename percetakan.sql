-- phpMyAdmin SQL Dump
-- version 5.1.1deb5ubuntu1
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 03, 2025 at 09:22 AM
-- Server version: 10.6.16-MariaDB-0ubuntu0.22.04.1
-- PHP Version: 8.1.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `s4_percetakan`
--

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `order_number` varchar(20) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `biaya_tambahan` decimal(10,2) DEFAULT 0.00,
  `diskon` decimal(10,2) DEFAULT 0.00,
  `total_harga` decimal(10,2) NOT NULL,
  `status` enum('pending','diproses','pengiriman','selesai','menunggu pembayaran') NOT NULL,
  `tanggal_pesan` date NOT NULL,
  `tanggal_selesai` date DEFAULT NULL,
  `catatan` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `order_number`, `customer_id`, `subtotal`, `biaya_tambahan`, `diskon`, `total_harga`, `status`, `tanggal_pesan`, `tanggal_selesai`, `catatan`, `created_at`) VALUES
(1, 'ORDER-001', 3, '350000.00', '15000.00', '0.00', '365000.00', 'diproses', '2024-01-14', NULL, NULL, '2025-10-13 17:15:20'),
(2, 'ORDER-002', 3, '100000.00', '0.00', '5000.00', '95000.00', 'menunggu pembayaran', '2024-01-15', NULL, NULL, '2025-10-13 17:15:20'),
(6, 'ORDER-464624', 3, '560000.00', '0.00', '0.00', '560000.00', 'diproses', '2025-10-21', NULL, NULL, '2025-10-20 22:14:25'),
(7, 'ORDER-739990', 3, '200000.00', '0.00', '0.00', '200000.00', 'diproses', '2025-10-21', NULL, NULL, '2025-10-20 22:19:00'),
(8, 'ORDER-124868', 3, '890000.00', '0.00', '0.00', '890000.00', 'diproses', '2025-10-20', NULL, NULL, '2025-10-20 22:25:25'),
(9, 'ORDER-485146', 6, '278000.00', '0.00', '0.00', '278000.00', 'pending', '2025-10-21', NULL, NULL, '2025-10-20 23:04:45'),
(10, 'ORDER-413977', 7, '100000.00', '0.00', '0.00', '100000.00', 'pending', '2025-10-21', NULL, NULL, '2025-10-21 01:16:53');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `jumlah` int(11) NOT NULL,
  `harga_satuan` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `jumlah`, `harga_satuan`, `created_at`) VALUES
(1, 1, 1, 2, '150000.00', '2025-10-13 17:15:26'),
(2, 1, 3, 25, '2000.00', '2025-10-13 17:15:26'),
(3, 2, 2, 2, '50000.00', '2025-10-13 17:15:26'),
(5, 8, 4, 5, '30000.00', '2025-10-20 22:25:25'),
(6, 8, 3, 20, '2000.00', '2025-10-20 22:25:25'),
(7, 8, 2, 2, '50000.00', '2025-10-20 22:25:25'),
(8, 8, 1, 4, '150000.00', '2025-10-20 22:25:25'),
(9, 9, 3, 50, '2000.00', '2025-10-20 23:04:45'),
(10, 9, 11, 1, '25000.00', '2025-10-20 23:04:45'),
(11, 9, 2, 3, '50000.00', '2025-10-20 23:04:45'),
(12, 9, 5, 1, '3000.00', '2025-10-20 23:04:45'),
(13, 10, 11, 4, '25000.00', '2025-10-21 01:16:53');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `nama_produk` varchar(100) NOT NULL,
  `deskripsi` text DEFAULT NULL,
  `harga` decimal(10,2) NOT NULL,
  `satuan` varchar(20) DEFAULT 'pcs',
  `status` enum('active','inactive') DEFAULT 'active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `nama_produk`, `deskripsi`, `harga`, `satuan`, `status`) VALUES
(1, 'Cetak Banner2', 'Banner vinyl 3x2 meter2', '150002.00', 'lembar2', 'active'),
(2, 'Kartu Nama', 'Kartu nama glossy 260gsm', '50000.00', 'box', 'active'),
(3, 'Print Warna A4', 'Print warna kertas A4', '2000.00', 'lembar', 'active'),
(4, 'Brosur A4', 'Brosur full color 150gsm', '30000.00', 'rim', 'active'),
(5, 'Stiker A3', 'Stiker HVS', '3000.00', 'pcs', 'active'),
(8, 'Nota / Invoice / Kwitansi', 'Cetak nota karbon 2–3 rangkap (custom nama usaha, 50 lembar per buku)', '150000.00', 'buku', 'active'),
(9, 'Kop Surat & Amplop', 'Cetak logo perusahaan di kertas A4 & amplop warna putih / coklat', '200000.00', 'rim/pack', 'active'),
(10, 'Map Kartu / Map Folder', 'Map custom logo instansi (bahan ivory / art carton)', '15000.00', 'pcs', 'active'),
(11, 'ID Card + Lanyard', 'Kartu pegawai, panitia, atau event dengan tali sablon', '25000.00', 'pcs', 'active');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','staff','customer') NOT NULL,
  `nama` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `no_hp` varchar(15) DEFAULT NULL,
  `alamat` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `role`, `nama`, `email`, `no_hp`, `alamat`, `created_at`) VALUES
(1, 'admin', 'admin123', 'admin', 'Budi Admin', 'admin@percetakan.com', '0811111111', NULL, '2025-10-13 17:15:06'),
(2, 'staff', 'staff123', 'staff', 'Sari Staff', 'staff@percetakan.com', '0822222222', NULL, '2025-10-13 17:15:06'),
(3, 'customer1', 'customer123', 'customer', 'Andi Customer', 'andi@email.com', '0833333333', NULL, '2025-10-13 17:15:06'),
(4, 'customer12', '$2a$10$MaHhJ0JotJvAFukfXkUlVeKXP9qmquJNut8HvwNmenRF0GMPFXZLa', 'customer', 'Sen', 'www@gmail.com', '123', 'aa', '2025-10-13 20:28:34'),
(5, 'sen', '$2a$10$ltQRKyKmRT4d4Ch/U72fwed9KVgo7nPm3FfbsSA9SaimV7chAM.22', 'admin', 'sen', NULL, NULL, NULL, '2025-10-20 22:26:09'),
(6, 'URTS', '$2a$10$JkUk0hCvLI7rXS7vtDjkce7xQ0CGeidGb8LK05a6VNX.UAF0miEKO', 'customer', 'Indra Rizky Raharja', 'sabar@gmail.com', NULL, NULL, '2025-10-20 22:50:39'),
(7, 'lolipa', '$2a$10$CoOyjppLOUsD3so4aBxyN.Fb0TLCTz5QGWClW.526YDdH/.BcA0QW', 'customer', 'lolipaapa', 'lolipa@gmail.com', '-', '-', '2025-10-21 01:15:57');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `order_number` (`order_number`),
  ADD KEY `idx_orders_customer` (`customer_id`),
  ADD KEY `idx_orders_status` (`status`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `idx_order_items_order` (`order_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
