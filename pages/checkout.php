<?php if (!defined('RIHA')) { http_response_code(403); exit; }
$pdo = db();

$pageTitle = 'Commander';
$rows = cart_rows($pdo);
if (!$rows) {
    flash_set('err', 'Votre panier est vide. Ajoutez des produits d\'abord.');
    redirect('shop');
}
$subtotal = cart_subtotal($rows);
$fee = delivery_fee($subtotal);

$errors = [];
$old = ['customer_name' => '', 'phone' => '', 'city' => '', 'address' => '', 'notes' => ''];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    foreach ($old as $key => $_) {
        $old[$key] = trim((string)($_POST[$key] ?? ''));
    }
    if (mb_strlen($old['customer_name']) < 3 || mb_strlen($old['customer_name']) > 120) {
        $errors[] = 'Le nom complet est requis (3 caractères minimum).';
    }
    if (!preg_match('/^[0-9+\s-]{9,20}$/', $old['phone'])) {
        $errors[] = 'Numéro de téléphone invalide.';
    }
    if ($old['city'] === '' || mb_strlen($old['city']) > 80) {
        $errors[] = 'La ville est requise.';
    }
    if (mb_strlen($old['address']) < 5) {
        $errors[] = 'L\'adresse est requise pour la livraison.';
    }

    if (!$errors) {
        try {
            $pdo->beginTransaction();

            foreach ($rows as $row) {
                $lock = $pdo->prepare('SELECT stock FROM products WHERE id = ? FOR UPDATE');
                $lock->execute([$row['id']]);
                $stock = (int)($lock->fetchColumn() ?: 0);
                if ($stock < $row['qty']) {
                    throw new RuntimeException('Stock insuffisant pour ' . $row['name'] . '.');
                }
            }

            $stmt = $pdo->prepare('INSERT INTO orders (customer_name, phone, city, address, notes, subtotal, delivery_fee, total, status)
                VALUES (?,?,?,?,?,?,?,?, "new")');
            $stmt->execute([$old['customer_name'], $old['phone'], $old['city'], $old['address'], $old['notes'] ?: null, $subtotal, $fee, $subtotal + $fee]);
            $orderId = (int)$pdo->lastInsertId();

            $item      = $pdo->prepare('INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity) VALUES (?,?,?,?,?)');
            $decrement = $pdo->prepare('UPDATE products SET stock = GREATEST(stock - ?, 0) WHERE id = ?');
            foreach ($rows as $row) {
                $item->execute([$orderId, $row['id'], $row['name'], $row['price'], $row['qty']]);
                $decrement->execute([$row['qty'], $row['id']]);
            }
            $pdo->commit();
        } catch (Throwable $t) {
            $pdo->rollBack();
            $errors[] = $t instanceof RuntimeException
                ? $t->getMessage()
                : 'Impossible d\'enregistrer la commande. Veuillez réessayer.';
        }

        if (!$errors) {
            cart_clear();
            $_SESSION['last_order_id'] = $orderId;
            redirect('order');
        }
    }
}

require ROOT_DIR . '/includes/header.php';
?>

<section class="section">
    <div class="container">
        <div class="section-title">
            <h2>Finaliser la commande</h2>
            <div class="divider"><span>✦</span></div>
        </div>
        <p style="text-align:center;color:var(--muted);margin-bottom:28px">
            Paiement à la livraison (COD) — livraison partout au Maroc.
        </p>

        <?php foreach ($errors as $error): ?>
            <div class="flash err"><?= e($error) ?></div>
        <?php endforeach; ?>

        <div class="checkout-wrap">

            <form method="post">
                <?= csrf_field() ?>
                <label for="customer_name">Nom complet *</label>
                <input id="customer_name" name="customer_name" value="<?= e($old['customer_name']) ?>" required>

                <label for="phone">Téléphone *</label>
                <input id="phone" name="phone" value="<?= e($old['phone']) ?>" required placeholder="ex : 06 12 34 56 78">

                <label for="city">Ville *</label>
                <input id="city" name="city" value="<?= e($old['city']) ?>" required>

                <label for="address">Adresse complète *</label>
                <textarea id="address" name="address" required><?= e($old['address']) ?></textarea>

                <label for="notes">Remarques (optionnel)</label>
                <textarea id="notes" name="notes"><?= e($old['notes']) ?></textarea>

                <div style="margin-top:20px">
                    <button class="btn btn-gold block" type="submit">Confirmer la commande</button>
                </div>
            </form>

            <aside class="checkout-summary">
                <h2>Votre commande</h2>
                <table>
                    <?php foreach ($rows as $row): ?>
                        <tr>
                            <td><?= e($row['name']) ?> × <?= (int)$row['qty'] ?></td>
                            <td><?= money($row['subtotal']) ?></td>
                        </tr>
                    <?php endforeach; ?>
                    <tr><td>Sous-total</td><td><?= money(cart_subtotal($rows)) ?></td></tr>
                    <tr><td>Livraison</td><td><?= $fee === 0.0 ? t('Offerte', 'مجانية') : money($fee) ?></td></tr>
                    <tr>
                        <td><strong>Total</strong></td>
                        <td><strong><?= money(cart_total($rows)) ?></strong></td>
                    </tr>
                </table>
                <div style="margin-top:16px">
                    <a class="btn block" href="<?= e(whatsapp_link('Bonjour, je voudrais commander ces parfums 👇')) ?>"
                       style="background:var(--dark-mid);color:#fff!important;text-align:center">Commander par WhatsApp</a>
                </div>
            </aside>

        </div>
    </div>
</section>

<?php require ROOT_DIR . '/includes/footer.php'; ?>
