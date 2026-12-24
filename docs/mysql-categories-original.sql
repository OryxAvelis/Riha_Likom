-- Fresh DB only: starter perfume categories.
SET NAMES utf8mb4;
INSERT IGNORE INTO categories (id, name, slug) VALUES
(1, 'Oud',    'oud'),
(2, 'Ambre',  'amber'),
(3, 'Musc',   'musk'),
(4, 'Floral', 'floral'),
(5, 'Encens', 'bakhoor');
