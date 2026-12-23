<?php
/** Dev helper: removes test orders and restores seeded stock. Usage: php scripts/reset_orders.php */
$pdo = new PDO('mysql:host=127.0.0.1;dbname=riha_likom;charset=utf8mb4', 'riha_user', 'riha_pass_2025', [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
$pdo->exec('DELETE FROM order_items');
$pdo->exec('DELETE FROM orders');
$pdo->exec('UPDATE products SET stock = 5 WHERE id = 1');
echo 'CLEAN';
