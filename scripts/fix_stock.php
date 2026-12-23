<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=riha_likom;charset=utf8mb4','riha_user','riha_pass_2025',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
// Restore all stock values to seed defaults
$stock = [1=>5, 2=>8, 3=>20, 4=>15, 5=>10, 6=>25, 7=>18, 8=>30, 9=>12, 10=>40, 11=>14, 12=>22];
$s = $pdo->prepare('UPDATE products SET stock=? WHERE id=?');
foreach ($stock as $id => $qty) { $s->execute([$qty, $id]); }
echo "Stock restored.\n";
