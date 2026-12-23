<?php
/**
 * Translates all database content to French.
 * Run once: php scripts/french_db.php
 */
$pdo = new PDO(
    'mysql:host=127.0.0.1;dbname=riha_likom;charset=utf8mb4',
    'riha_user', 'riha_pass_2025',
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
);

// ── Categories ───────────────────────────────────────
$categories = [
    'oud'     => 'Oud',
    'amber'   => 'Ambre',
    'musk'    => 'Musc',
    'floral'  => 'Floral',
    'bakhoor' => 'Encens',
];
$upCat = $pdo->prepare('UPDATE categories SET name = ? WHERE slug = ?');
foreach ($categories as $slug => $name) {
    $upCat->execute([$name, $slug]);
    echo "Category updated: $slug → $name\n";
}

// ── Products ─────────────────────────────────────────
// [id, french name, french description, category slug]
$products = [
    [1,  'Oud Cambodgien Prestige',
         'Un oud cambodgien authentique et vieilli, à la senteur chaude et enveloppante qui dure toute la journée.',
         'oud'],
    [2,  'Oud Indien Pur',
         "Oud indien 100 % naturel, parfait pour les grandes occasions et les célébrations.",
         'oud'],
    [3,  'Oud Royal Intense',
         "Mélange royal d'oud avec des nuances de santal et d'ambre pour une présence affirmée.",
         'oud'],
    [4,  'Ambre Marocain Authentique',
         "Ambre traditionnel des souks de Fès, chaleureux et raffiné avec un caractère unique.",
         'amber'],
    [5,  'Huile d\'Ambre Dorée',
         "Huile d'ambre concentrée en flacon de verre de 12 ml, longue tenue garantie.",
         'amber'],
    [6,  'Musc Blanc',
         "Musc blanc délicat, idéal pour un usage quotidien — frais, propre et enveloppant.",
         'musk'],
    [7,  'Musc de Pureté',
         "Musc de gazelle authentique à la senteur pure et apaisante, intemporelle.",
         'musk'],
    [8,  'Eau de Fleur d\'Oranger',
         "Eau de fleur d'oranger artisanale distillée, fraîche et naturelle.",
         'floral'],
    [9,  'Jasmin de Damas',
         "Concentration élevée de jasmin de Damas cueilli de nuit pour une intensité florale maximale.",
         'floral'],
    [10, 'Eau de Rose de Kelaat M\'Gouna',
         "Eau de rose naturelle de Kelaat M'Gouna, tonifiante et douce pour la peau.",
         'floral'],
    [11, 'Encens Ambre Royal',
         "Copeaux d'encens parfumés à l'ambre — embaume votre intérieur en quelques minutes.",
         'bakhoor'],
    [12, 'Encens Musc Noir',
         "Encens marocain au musc noir, boîte de 100 g — une fragrance profonde et envoûtante.",
         'bakhoor'],
];

$upProd = $pdo->prepare('UPDATE products SET name = ?, description = ? WHERE id = ?');
foreach ($products as [$id, $name, $desc]) {
    $upProd->execute([$name, $desc, $id]);
    echo "Product [$id] → $name\n";
}

// ── Delete any test products (id > 12) ───────────────
$deleted = $pdo->exec('DELETE FROM products WHERE id > 12');
if ($deleted) echo "Deleted $deleted test product(s) with id > 12.\n";

echo "\nDone — all content is now in French.\n";
