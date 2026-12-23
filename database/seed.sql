-- Riha Likom - données initiales en français (exécuter après install.sql)
SET NAMES utf8mb4;

-- Compte admin de développement uniquement : identifiant "admin", mot de passe "admin123".
-- CHANGEZ CE COMPTE immédiatement avant toute mise en production.
INSERT INTO admins (username, password_hash) VALUES
('admin', '$2y$10$mO.mLO4NoLhQGvylFLlBBemMUgbedjUcTwhO6mT4JT9U02aJUyZNq');

INSERT INTO categories (id, name, slug) VALUES
(1, 'Oud',    'oud'),
(2, 'Ambre',  'amber'),
(3, 'Musc',   'musk'),
(4, 'Floral', 'floral'),
(5, 'Encens', 'bakhoor');

INSERT INTO products (category_id, name, description, price, image, stock, featured) VALUES
(1, 'Oud Cambodgien Prestige',
    'Un oud cambodgien authentique et vieilli, à la senteur chaude et enveloppante qui dure toute la journée.',
    890.00, 'seed-1.svg',  5, 1),
(1, 'Oud Indien Pur',
    'Oud indien 100 % naturel, parfait pour les grandes occasions et les célébrations.',
    650.00, 'seed-2.svg',  8, 1),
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
