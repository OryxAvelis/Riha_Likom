<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=riha_likom;charset=utf8mb4','riha_user','riha_pass_2025',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);

echo "=== CATEGORIES ===\n";
foreach ($pdo->query('SELECT id, name, slug FROM categories ORDER BY id')->fetchAll(PDO::FETCH_ASSOC) as $r)
    printf("  [%d] %-10s (%s)\n", $r['id'], $r['name'], $r['slug']);

echo "\n=== PRODUCTS ===\n";
foreach ($pdo->query('SELECT p.id, p.name, p.price, p.stock, p.featured, c.name AS cat FROM products p JOIN categories c ON c.id=p.category_id ORDER BY p.id')->fetchAll(PDO::FETCH_ASSOC) as $r)
    printf("  [%d] %-35s %8s MAD  stock:%-3d  featured:%d  cat:%s\n", $r['id'], $r['name'], number_format($r['price'],2,',',''), $r['stock'], $r['featured'], $r['cat']);

echo "\n=== ORDERS ===\n";
$orders = $pdo->query('SELECT id, customer_name, city, total, status, created_at FROM orders ORDER BY id DESC LIMIT 10')->fetchAll(PDO::FETCH_ASSOC);
if (!$orders) echo "  (aucune commande)\n";
foreach ($orders as $r)
    printf("  [#%d] %-20s %-15s %8s MAD  %s  %s\n", $r['id'], $r['customer_name'], $r['city'], number_format($r['total'],2,',',''), $r['status'], $r['created_at']);

echo "\n=== ADMINS ===\n";
foreach ($pdo->query('SELECT id, username, created_at FROM admins')->fetchAll(PDO::FETCH_ASSOC) as $r)
    printf("  [%d] %s (créé le %s)\n", $r['id'], $r['username'], $r['created_at']);

echo "\n=== TABLES & ROW COUNTS ===\n";
foreach (['categories','products','orders','order_items','admins'] as $t)
    printf("  %-15s %d lignes\n", $t, $pdo->query("SELECT COUNT(*) FROM $t")->fetchColumn());
