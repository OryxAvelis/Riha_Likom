-- OPTIONAL demo catalogue for an EMPTY test DB only. Import categories.sql first.
-- All supplied listings are non-orderable previews; never overwrite your real inventory.
SET NAMES utf8mb4;
INSERT INTO products (category_id, name, description, price, image, stock, featured, is_demo) VALUES
(1, 'Oud Cambodgien Prestige',
    'Un oud cambodgien authentique et vieilli, à la senteur chaude et enveloppante qui dure toute la journée.',
    890.00, 'seed-1.svg', 0, 1, 1),
(1, 'Oud Indien Pur',
    'Oud indien 100 % naturel, parfait pour les grandes occasions et les célébrations.',
    650.00, 'seed-2.svg', 0, 1, 1),
(1, 'Oud Royal Intense',
    'Mélange royal d''oud avec des nuances de santal et d''ambre pour une présence affirmée.',
    320.00, 'seed-3.svg', 0, 0, 1),
(2, 'Ambre Marocain Authentique',
    'Ambre traditionnel des souks de Fès, chaleureux et raffiné avec un caractère unique.',
    240.00, 'seed-4.svg', 0, 1, 1),
(2, 'Huile d''Ambre Dorée',
    'Huile d''ambre concentrée en flacon de verre de 12 ml, longue tenue garantie.',
    410.00, 'seed-5.svg', 0, 0, 1),
(3, 'Musc Blanc',
    'Musc blanc délicat, idéal pour un usage quotidien — frais, propre et enveloppant.',
    190.00, 'seed-6.svg', 0, 1, 1),
(3, 'Musc de Pureté',
    'Musc de gazelle authentique à la senteur pure et apaisante, intemporelle.',
    150.00, 'seed-7.svg', 0, 0, 1),
(4, 'Eau de Fleur d''Oranger',
    'Eau de fleur d''oranger artisanale distillée, fraîche et naturelle.',
    120.00, 'seed-8.svg', 0, 1, 1),
(4, 'Jasmin de Damas',
    'Concentration élevée de jasmin de Damas cueilli de nuit pour une intensité florale maximale.',
    210.00, 'seed-9.svg', 0, 0, 1),
(4, 'Eau de Rose de Kelaat M''Gouna',
    'Eau de rose naturelle de Kelaat M''Gouna, tonifiante et douce pour la peau.',
    90.00, 'seed-10.svg', 0, 0, 1),
(5, 'Encens Ambre Royal',
    'Copeaux d''encens parfumés à l''ambre — embaume votre intérieur en quelques minutes.',
    260.00, 'seed-11.svg', 0, 1, 1),
(5, 'Encens Musc Noir',
    'Encens marocain au musc noir, boîte de 100 g — une fragrance profonde et envoûtante.',
    180.00, 'seed-12.svg', 0, 0, 1);

-- Aperçus de produits utilisant les 3 photos déjà incluses dans le projet.
-- Uniquement pour la maquette : stock 0, commande désactivée dans la boutique.
INSERT INTO products (category_id, name, description, price, image, stock, featured, is_demo) VALUES
(1,'Exemple — Makhsouse Oud','Aperçu uniquement. Flacon Makhsouse Oud présenté dans le visuel du site. Prix indicatif, produit non disponible à la commande.',890.00,'demo-makhsouse-oud.webp', 0, 1, 1),
(4,'Exemple — Qasas Only One','Aperçu uniquement. Parfum Qasas Only One, visuel rouge présent sur le site. Prix indicatif, produit non disponible à la commande.',750.00,'demo-qasas-only-one.webp', 0, 1, 1),
(2,'Exemple — Qasas Hudson','Aperçu uniquement. Parfum Qasas Hudson, flacon doré présent sur le site. Prix indicatif, produit non disponible à la commande.',820.00,'demo-qasas-hudson.webp', 0, 1, 1);
