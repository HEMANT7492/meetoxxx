-- phpMyAdmin SQL Dump
-- version 5.0.4
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Feb 08, 2023 at 01:16 PM
-- Server version: 10.4.17-MariaDB
-- PHP Version: 8.0.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `meetoxx`
--

-- --------------------------------------------------------

--
-- Table structure for table `allmatches`
--

CREATE TABLE `allmatches` (
  `id` int(11) NOT NULL,
  `userId` int(11) DEFAULT NULL,
  `matcherId` int(11) DEFAULT NULL,
  `like` tinyint(1) DEFAULT 0,
  `visit` tinyint(1) DEFAULT 0,
  `superLike` tinyint(1) DEFAULT 0,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `isMatched` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `allmatches`
--

INSERT INTO `allmatches` (`id`, `userId`, `matcherId`, `like`, `visit`, `superLike`, `createdAt`, `updatedAt`, `isMatched`) VALUES
(14, 31, 1, 1, 1, 1, '2023-01-28 14:00:03', '2023-01-30 11:18:51', 0),
(15, 31, 27, 1, 1, 1, '2023-01-28 14:00:13', '2023-02-08 14:07:04', 1),
(16, 31, 5, 1, 1, 0, '2023-01-28 14:00:19', '2023-01-30 10:23:26', 1),
(17, 31, 30, 1, 1, 0, '2023-01-28 14:00:23', '2023-01-28 14:00:23', 1),
(18, 31, 6, 1, 1, 1, '2023-01-28 14:00:27', '2023-01-28 14:01:02', 1),
(20, 3, 31, 1, 1, 1, '2023-01-30 11:20:44', '2023-01-30 11:30:36', 1),
(21, 31, 2, 0, 1, 0, '2023-01-30 11:23:01', '2023-01-30 11:23:01', 0),
(24, 27, 31, 1, 1, 0, '2023-01-31 12:07:40', '2023-02-08 14:09:28', 1),
(25, 27, 6, 0, 1, 0, '2023-02-08 12:44:30', '2023-02-08 12:44:30', 0),
(26, 27, 30, 0, 1, 0, '2023-02-08 12:44:33', '2023-02-08 12:44:33', 0),
(27, 27, 1, 0, 1, 1, '2023-02-08 12:44:35', '2023-02-08 13:05:27', 0),
(28, 27, 5, 0, 1, 0, '2023-02-08 12:44:37', '2023-02-08 12:44:37', 0),
(29, 27, 3, 1, 1, 0, '2023-02-08 14:04:33', '2023-02-08 14:04:33', 0);

-- --------------------------------------------------------

--
-- Table structure for table `authorizations`
--

CREATE TABLE `authorizations` (
  `id` int(11) NOT NULL,
  `userId` int(11) DEFAULT NULL,
  `isLogin` tinyint(1) DEFAULT 1,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `authorizations`
--

INSERT INTO `authorizations` (`id`, `userId`, `isLogin`, `createdAt`, `updatedAt`, `deletedAt`) VALUES
(1, 1, 1, '2023-01-26 08:40:20', '2023-01-26 08:40:20', NULL),
(2, 2, 1, '2023-01-26 08:40:54', '2023-01-26 08:40:54', NULL),
(3, 3, 1, '2023-01-26 08:41:08', '2023-01-26 08:41:08', NULL),
(4, 5, 1, '2023-01-26 08:41:28', '2023-01-26 08:41:28', NULL),
(5, 6, 1, '2023-01-26 09:36:20', '2023-01-26 09:36:20', NULL),
(21, 27, 1, '2023-01-27 17:54:57', '2023-01-27 17:54:57', NULL),
(24, 30, 1, '2023-01-28 13:01:55', '2023-01-28 13:01:55', NULL),
(25, 31, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `imageandvideos`
--

CREATE TABLE `imageandvideos` (
  `id` int(11) NOT NULL,
  `userId` int(11) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `video` varchar(255) DEFAULT NULL,
  `isImage` tinyint(1) DEFAULT 0,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `imageandvideos`
--

INSERT INTO `imageandvideos` (`id`, `userId`, `image`, `video`, `isImage`, `createdAt`, `updatedAt`, `deletedAt`) VALUES
(1, 1, 'https://checkplots.com/super-admin/img/offer_banner_8344933922115.png', '', 1, '2023-01-26 08:40:20', '2023-01-26 08:40:20', NULL),
(2, 2, 'https://checkplots.com/super-admin/img/offer_banner_6040838793528.png', '', 1, '2023-01-26 08:40:54', '2023-01-26 08:40:54', NULL),
(3, 3, 'https://checkplots.com/super-admin/img/offer_banner_2960450249963.png', '', 1, '2023-01-26 08:41:08', '2023-01-26 08:41:08', NULL),
(4, 5, 'https://checkplots.com/super-admin/img/offer_banner_6419931143700.png', '', 1, '2023-01-26 08:41:28', '2023-01-26 08:41:28', NULL),
(5, 6, 'https://checkplots.com/super-admin/img/offer_banner_8344933922115.png', '', 1, '2023-01-26 09:36:20', '2023-01-26 09:36:20', NULL),
(21, 27, 'https://checkplots.com/super-admin/img/offer_banner_8344933922115.png', NULL, 1, '2023-01-27 17:54:57', '2023-01-27 17:54:57', NULL),
(22, 27, 'http://192.168.43.132:3000/uploads/Img1675839717482.jpg', NULL, 1, '2023-01-27 17:54:57', '2023-02-08 12:31:57', NULL),
(23, 27, 'http://192.168.43.132:3000/uploads/Img1675839784117.jpg', NULL, 1, '2023-01-27 17:54:57', '2023-02-08 12:33:04', NULL),
(24, 27, 'http://192.168.43.132:3000/uploads/Img1675839503698.jpg', NULL, 1, '2023-01-27 17:54:57', '2023-02-08 12:28:23', NULL),
(25, 27, 'http://192.168.43.132:3000/uploads/Img1675839539505.jpg', NULL, 1, '2023-01-27 17:54:57', '2023-02-08 12:28:59', NULL),
(26, 27, 'http://192.168.43.132:3000/uploads/Img1675839806164.jpg', NULL, 1, '2023-01-27 17:54:57', '2023-02-08 12:33:26', NULL),
(27, 27, 'http://192.168.43.132:3000/uploads/Img1675839850615.jpg', NULL, 1, '2023-01-27 17:54:57', '2023-02-08 12:34:10', NULL),
(28, 27, 'http://192.168.43.132:3000/uploads/Img1675840115970.jpg', NULL, 1, '2023-01-27 17:54:57', '2023-02-08 12:38:36', NULL),
(29, 27, '', NULL, 1, '2023-01-27 17:54:57', '2023-01-27 17:54:57', NULL),
(32, 30, 'https://checkplots.com/super-admin/img/offer_banner_8344933922115.png', '', 1, '2023-01-28 13:01:55', '2023-01-28 13:01:55', NULL),
(33, 31, 'https://checkplots.com/super-admin/img/offer_banner_8344933922115.png', NULL, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL),
(34, 31, '', NULL, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL),
(35, 31, '', NULL, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL),
(36, 31, '', NULL, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL),
(37, 31, '', NULL, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL),
(38, 31, '', NULL, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL),
(39, 31, '', NULL, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL),
(40, 31, '', NULL, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL),
(41, 31, '', NULL, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `interests`
--

CREATE TABLE `interests` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `interest` text DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `interests`
--

INSERT INTO `interests` (`id`, `userId`, `interest`, `createdAt`, `updatedAt`, `deletedAt`) VALUES
(48, 27, 'Kya ', '2023-02-08 13:04:26', '2023-02-08 13:04:26', NULL),
(49, 27, 'Hua ', '2023-02-08 13:04:26', '2023-02-08 13:04:26', NULL),
(50, 27, 'Kya hua is a ', '2023-02-08 13:04:26', '2023-02-08 13:04:26', NULL),
(51, 27, 'Kya kr rahi ho ', '2023-02-08 13:04:26', '2023-02-08 13:04:26', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `locations`
--

CREATE TABLE `locations` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `lat` double NOT NULL,
  `lng` double NOT NULL,
  `address` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `locations`
--

INSERT INTO `locations` (`id`, `userId`, `lat`, `lng`, `address`, `createdAt`, `updatedAt`, `deletedAt`) VALUES
(1, 1, 59.615911, 16.544232, 'Jalapur', '2023-01-26 08:40:20', '2023-01-10 08:40:20', NULL),
(2, 5, 59.345635, 18.059707, 'Siwan', '2023-01-03 08:40:20', '2023-01-09 08:40:20', NULL),
(7, 27, 26.0602943, 84.4768173, '3F6F+CV4, Chhapra - Gopalganj Rd, Korari Kala, Bihar 841404, India', '2023-01-27 17:54:57', '2023-02-08 09:54:27', NULL),
(9, 30, 22, 33, 'aa', '2023-01-28 13:01:55', '2023-01-28 13:01:55', NULL),
(10, 31, 26.0671396, 84.4728819, '3F8F+JG8, Korari Kala, Bihar 841404, India', '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `sexualorientations`
--

CREATE TABLE `sexualorientations` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `orientation` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `sexualorientations`
--

INSERT INTO `sexualorientations` (`id`, `userId`, `orientation`, `createdAt`, `updatedAt`, `deletedAt`) VALUES
(1, 1, 'Gay', '2023-01-26 08:40:20', '2023-01-26 08:40:20', NULL),
(2, 1, 'BiSexual', '2023-01-26 08:40:20', '2023-01-26 08:40:20', NULL),
(3, 2, 'Gay', '2023-01-26 08:40:54', '2023-01-26 08:40:54', NULL),
(4, 2, 'BiSexual', '2023-01-26 08:40:54', '2023-01-26 08:40:54', NULL),
(5, 3, 'Gay', '2023-01-26 08:41:08', '2023-01-26 08:41:08', NULL),
(6, 3, 'BiSexual', '2023-01-26 08:41:08', '2023-01-26 08:41:08', NULL),
(7, 5, 'Gay', '2023-01-26 08:41:28', '2023-01-26 08:41:28', NULL),
(8, 5, 'BiSexual', '2023-01-26 08:41:28', '2023-01-26 08:41:28', NULL),
(9, 6, 'Gay', '2023-01-26 09:36:20', '2023-01-26 09:36:20', NULL),
(10, 6, 'BiSexual', '2023-01-26 09:36:20', '2023-01-26 09:36:20', NULL),
(46, 30, 'Gay', '2023-01-28 13:01:55', '2023-01-28 13:01:55', NULL),
(47, 30, 'BiSexual', '2023-01-28 13:01:55', '2023-01-28 13:01:55', NULL),
(48, 31, 'Straight', '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL),
(58, 27, 'Gay', '2023-02-08 10:13:13', '2023-02-08 10:13:13', NULL),
(59, 27, 'Lesbian', '2023-02-08 10:13:13', '2023-02-08 10:13:13', NULL),
(60, 27, 'Straight', '2023-02-08 10:13:13', '2023-02-08 10:13:13', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `showusertypes`
--

CREATE TABLE `showusertypes` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `type` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `showusertypes`
--

INSERT INTO `showusertypes` (`id`, `userId`, `type`, `createdAt`, `updatedAt`, `deletedAt`) VALUES
(1, 1, 'Male', '2023-01-26 08:40:20', '2023-01-26 08:40:20', NULL),
(2, 2, 'Male', '2023-01-26 08:40:54', '2023-01-26 08:40:54', NULL),
(3, 3, 'Male', '2023-01-26 08:41:08', '2023-01-26 08:41:08', NULL),
(4, 5, 'Male', '2023-01-26 08:41:28', '2023-01-26 08:41:28', NULL),
(5, 6, 'Male', '2023-01-26 09:36:20', '2023-01-26 09:36:20', NULL),
(21, 27, 'Female', '2023-01-27 17:54:57', '2023-02-08 13:23:24', NULL),
(24, 30, 'Male', '2023-01-28 13:01:55', '2023-01-28 13:01:55', NULL),
(25, 31, 'Male', '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `userfcmtokens`
--

CREATE TABLE `userfcmtokens` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `fcmToken` text DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `userfcmtopics`
--

CREATE TABLE `userfcmtopics` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `fcmTopic` text DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `gender` varchar(255) DEFAULT NULL,
  `level` int(11) DEFAULT 1,
  `dob` date DEFAULT NULL,
  `description` text DEFAULT NULL,
  `height` double DEFAULT NULL,
  `weight` double DEFAULT NULL,
  `relation` varchar(255) DEFAULT NULL,
  `lookingFor` text DEFAULT NULL,
  `isActive` tinyint(1) DEFAULT 1,
  `showGender` tinyint(1) DEFAULT 1,
  `showSexualOrientation` tinyint(1) DEFAULT 1,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `gender`, `level`, `dob`, `description`, `height`, `weight`, `relation`, `lookingFor`, `isActive`, `showGender`, `showSexualOrientation`, `createdAt`, `updatedAt`, `deletedAt`) VALUES
(1, 'Aman Yadav', 'aman@gmail.com', 'Male', 1, '1997-10-12', '', 0, 0, '', '', 1, 1, 1, '2023-01-26 08:40:20', '2023-01-26 08:40:20', NULL),
(2, 'Rohan Yadav', 'rohan@gmail.com', 'Transgender', 1, '2002-06-19', '', 0, 0, '', '', 1, 1, 1, '2023-01-26 08:40:54', '2023-01-26 08:40:54', NULL),
(3, 'Rina Yadav', 'rina@gmail.com', 'Female', 1, '2000-03-22', '', 0, 0, '', '', 1, 1, 1, '2023-01-26 08:41:08', '2023-01-26 08:41:08', NULL),
(5, 'Ram Yadav', 'ram@gmail.com', 'Male', 1, '2002-07-16', '', 0, 0, '', '', 1, 1, 1, '2023-01-26 08:41:27', '2023-01-26 08:41:27', NULL),
(6, 'Shyam Yadav', 'Shyam@gmail.com', 'Male', 1, '2006-10-12', '', 0, 0, '', '', 1, 1, 1, '2023-01-26 09:36:20', '2023-01-26 09:36:20', NULL),
(27, 'Test Aman', 'testingamanofficial@gmail.com', 'Transgender', 1, '1996-12-15', 'N/A', 180, 62, 'Casual', 'Friends,Soulmates', 1, 1, 1, '2023-01-27 17:54:57', '2023-02-08 12:35:21', NULL),
(30, 'Ghan Yadav', 'Ghasnssss@gmail.com', 'Male', 1, '1999-10-12', '', 0, 0, '', '', 1, 1, 1, '2023-01-28 13:01:55', '2023-01-28 13:01:55', NULL),
(31, 'Aman kumar Yadav', 'amanky524@gmail.com', 'Female', 1, '1996-12-15', NULL, NULL, NULL, NULL, 'Guitar,Music,Fishing,Swimming,Book,Dancing', 1, 1, 1, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `verifiedaccounts`
--

CREATE TABLE `verifiedaccounts` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `isVerified` tinyint(1) DEFAULT 0,
  `verificationType` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `vips`
--

CREATE TABLE `vips` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `isVip` tinyint(1) DEFAULT 0,
  `packagePrice` int(11) DEFAULT NULL,
  `vipPackageType` varchar(255) DEFAULT NULL,
  `startingDate` bigint(20) DEFAULT NULL,
  `endingDate` bigint(20) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `deletedAt` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `vips`
--

INSERT INTO `vips` (`id`, `userId`, `isVip`, `packagePrice`, `vipPackageType`, `startingDate`, `endingDate`, `createdAt`, `updatedAt`, `deletedAt`) VALUES
(1, 1, 0, NULL, NULL, NULL, NULL, '2023-01-26 08:40:20', '2023-01-26 08:40:20', NULL),
(2, 2, 0, NULL, NULL, NULL, NULL, '2023-01-26 08:40:54', '2023-01-26 08:40:54', NULL),
(3, 3, 0, NULL, NULL, NULL, NULL, '2023-01-26 08:41:08', '2023-01-26 08:41:08', NULL),
(4, 5, 0, NULL, NULL, NULL, NULL, '2023-01-26 08:41:28', '2023-01-26 08:41:28', NULL),
(5, 6, 0, NULL, NULL, NULL, NULL, '2023-01-26 09:36:20', '2023-01-26 09:36:20', NULL),
(21, 27, 0, NULL, NULL, NULL, NULL, '2023-01-27 17:54:57', '2023-01-27 17:54:57', NULL),
(24, 30, 0, NULL, NULL, NULL, NULL, '2023-01-28 13:01:55', '2023-01-28 13:01:55', NULL),
(25, 31, 0, NULL, NULL, NULL, NULL, '2023-01-28 13:24:23', '2023-01-28 13:24:23', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `allmatches`
--
ALTER TABLE `allmatches`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `authorizations`
--
ALTER TABLE `authorizations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `imageandvideos`
--
ALTER TABLE `imageandvideos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `interests`
--
ALTER TABLE `interests`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `locations`
--
ALTER TABLE `locations`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `locations_userId_unique` (`userId`);

--
-- Indexes for table `sexualorientations`
--
ALTER TABLE `sexualorientations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `showusertypes`
--
ALTER TABLE `showusertypes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `userfcmtokens`
--
ALTER TABLE `userfcmtokens`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `userfcmtopics`
--
ALTER TABLE `userfcmtopics`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- Indexes for table `verifiedaccounts`
--
ALTER TABLE `verifiedaccounts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `vips`
--
ALTER TABLE `vips`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `allmatches`
--
ALTER TABLE `allmatches`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT for table `authorizations`
--
ALTER TABLE `authorizations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `imageandvideos`
--
ALTER TABLE `imageandvideos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `interests`
--
ALTER TABLE `interests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;

--
-- AUTO_INCREMENT for table `locations`
--
ALTER TABLE `locations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `sexualorientations`
--
ALTER TABLE `sexualorientations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=61;

--
-- AUTO_INCREMENT for table `showusertypes`
--
ALTER TABLE `showusertypes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `userfcmtokens`
--
ALTER TABLE `userfcmtokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `userfcmtopics`
--
ALTER TABLE `userfcmtopics`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `verifiedaccounts`
--
ALTER TABLE `verifiedaccounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `vips`
--
ALTER TABLE `vips`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `allmatches`
--
ALTER TABLE `allmatches`
  ADD CONSTRAINT `allmatches_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `authorizations`
--
ALTER TABLE `authorizations`
  ADD CONSTRAINT `authorizations_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `imageandvideos`
--
ALTER TABLE `imageandvideos`
  ADD CONSTRAINT `imageandvideos_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `interests`
--
ALTER TABLE `interests`
  ADD CONSTRAINT `interests_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `locations`
--
ALTER TABLE `locations`
  ADD CONSTRAINT `locations_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `sexualorientations`
--
ALTER TABLE `sexualorientations`
  ADD CONSTRAINT `sexualorientations_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `showusertypes`
--
ALTER TABLE `showusertypes`
  ADD CONSTRAINT `showusertypes_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `userfcmtokens`
--
ALTER TABLE `userfcmtokens`
  ADD CONSTRAINT `userfcmtokens_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `userfcmtopics`
--
ALTER TABLE `userfcmtopics`
  ADD CONSTRAINT `userfcmtopics_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `verifiedaccounts`
--
ALTER TABLE `verifiedaccounts`
  ADD CONSTRAINT `verifiedaccounts_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `vips`
--
ALTER TABLE `vips`
  ADD CONSTRAINT `vips_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
