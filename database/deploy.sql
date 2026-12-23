-- ============================================================
--  Riha Likom — Base de données complète
--  À importer via phpMyAdmin sur InfinityFree
--  1. Créez la base dans le panneau InfinityFree
--  2. Ouvrez phpMyAdmin → sélectionnez la base → Importer → ce fichier
-- ============================================================
SET NAMES utf8mb4;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;

-- ── Tables ──────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS `categories` (
  `id`   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_category_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `products` (
  `id`          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_id` INT UNSIGNED NOT NULL,
  `name`        VARCHAR(200) NOT NULL,
  `description` TEXT NULL,
  `price`       DECIMAL(10,2) NOT NULL,
  `image`       VARCHAR(255) NULL,
  `stock`       INT NOT NULL DEFAULT 0,
  `featured`    TINYINT(1) NOT NULL DEFAULT 0,
  `created_at`  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_products_category` (`category_id`),
  CONSTRAINT `fk_products_category`
    FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `admins` (
  `id`            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username`      VARCHAR(60) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at`    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admin_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `orders` (
  `id`            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `customer_name` VARCHAR(120) NOT NULL,
  `phone`         VARCHAR(30) NOT NULL,
  `city`          VARCHAR(80) NOT NULL,
  `address`       VARCHAR(255) NOT NULL,
  `notes`         VARCHAR(500) NULL,
  `subtotal`      DECIMAL(10,2) NOT NULL,
  `delivery_fee`  DECIMAL(10,2) NOT NULL DEFAULT 0,
  `total`         DECIMAL(10,2) NOT NULL,
  `status`        ENUM('new','confirmed','delivered','cancelled') NOT NULL DEFAULT 'new',
  `created_at`    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_orders_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `order_items` (
  `id`           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `order_id`     INT UNSIGNED NOT NULL,
  `product_id`   INT UNSIGNED NULL,
  `product_name` VARCHAR(200) NOT NULL,
  `unit_price`   DECIMAL(10,2) NOT NULL,
  `quantity`     INT NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_items_order` (`order_id`),
  CONSTRAINT `fk_items_order`
    FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Data ────────────────────────────────────────────────────

INSERT INTO `categories` (`id`, `name`, `slug`) VALUES
(1, 'Oud',    'oud'),
(2, 'Ambre',  'amber'),
(3, 'Musc',   'musk'),
(4, 'Floral', 'floral'),
(5, 'Encens', 'bakhoor');

INSERT INTO `products`
  (`category_id`, `name`, `description`, `price`, `image`, `stock`, `featured`)
VALUES
(1, 'Oud Cambodgien Prestige',
 'Un oud cambodgien authentique et vieilli, à la senteur chaude et enveloppante qui dure toute la journée.',
 890.00, 'seed-1.svg', 5, 1),
(1, 'Oud Indien Pur',
 'Oud indien 100 % naturel, parfait pour les grandes occasions et les célébrations.',
 650.00, 'seed-2.svg', 8, 1),
(1, 'Oud Royal Intense',
 'Mélange royal d''oud avec des nuances de santal et d''ambre pour une présence affirmée.',
 320.00, 'seed-3.svg', 20, 0),
(2, 'Ambre Marocain Authentique',
 'Ambre traditionnel des souks de Fès, chaleureux et raffiné avec un caractère unique.',
 240.00, 'seed-4.svg', 15, 1),
(2, 'Huile d''Ambre Dorée',
 'Huile d''ambre concentrée en flacon de verre de 12 ml, longue tenue garantie.',
 410.00, 'seed-5.svg', 10, 0),
(3, 'Musc Blanc',
 'Musc blanc délicat, idéal pour un usage quotidien — frais, propre et enveloppant.',
 190.00, 'seed-6.svg', 25, 1),
(3, 'Musc de Pureté',
 'Musc de gazelle authentique à la senteur pure et apaisante, intemporelle.',
 150.00, 'seed-7.svg', 18, 0),
(4, 'Eau de Fleur d''Oranger',
 'Eau de fleur d''oranger artisanale distillée, fraîche et naturelle.',
 120.00, 'seed-8.svg', 30, 1),
(4, 'Jasmin de Damas',
 'Concentration élevée de jasmin de Damas cueilli de nuit pour une intensité florale maximale.',
 210.00, 'seed-9.svg', 12, 0),
(4, 'Eau de Rose de Kelaat M''Gouna',
 'Eau de rose naturelle de Kelaat M''Gouna, tonifiante et douce pour la peau.',
 90.00, 'seed-10.svg', 40, 0),
(5, 'Encens Ambre Royal',
 'Copeaux d''encens parfumés à l''ambre — embaume votre intérieur en quelques minutes.',
 260.00, 'seed-11.svg', 14, 1),
(5, 'Encens Musc Noir',
 'Encens marocain au musc noir, boîte de 100 g — une fragrance profonde et envoûtante.',
 180.00, 'seed-12.svg', 22, 0);

-- Admin : identifiant "admin", mot de passe "admin123" — CHANGEZ-LE après connexion !
INSERT INTO `admins` (`username`, `password_hash`) VALUES
('admin', '$2y$10$mO.mLO4NoLhQGvylFLlBBemMUgbedjUcTwhO6mT4JT9U02aJUyZNq');

SET foreign_key_checks = 1;
