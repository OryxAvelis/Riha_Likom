<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=riha_likom;charset=utf8mb4','riha_user','riha_pass_2025');
echo "CATEGORIES:\n";
foreach ($pdo->query('SELECT id,name,slug FROM categories')->fetchAll(PDO::FETCH_ASSOC) as $r) {
    echo "  [{$r['id']}] {$r['name']} ({$r['slug']})\n";
}
echo "\nPRODUCTS:\n";
foreach ($pdo->query('SELECT id,name,description FROM products')->fetchAll(PDO::FETCH_ASSOC) as $r) {
    echo "  [{$r['id']}] {$r['name']} | {$r['description']}\n";
}
