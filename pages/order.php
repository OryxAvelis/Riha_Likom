<?php if (!defined('RIHA')) { http_response_code(403); exit; }
$pdo = db();

$pageTitle = 'Commande confirmée';
$orderId = (int)($_SESSION['last_order_id'] ?? 0);

if (!$orderId && ($_GET['order_id'] ?? '') !== '' && ($_GET['phone'] ?? '') !== '') {
    $lookup = $pdo->prepare('SELECT id FROM orders WHERE id = ? AND phone = ?');
    $lookup->execute([(int)$_GET['order_id'], trim((string)$_GET['phone'])]);
    $orderId = (int)($lookup->fetchColumn() ?: 0);
}

if (!$orderId) {
    require ROOT_DIR . '/includes/header.php';
    ?>
    <section class="section">
        <div class="container" style="max-width:600px">
            <div class="section-title">
                <h2>Suivre ma commande</h2>
                <div class="divider"><span>✦</span></div>
            </div>
            <form method="get" action="index.php">
                <input type="hidden" name="page" value="order">
                <label for="order_id">Numéro de commande</label>
                <input id="order_id" name="order_id" type="number" min="1" required>
                <label for="phone" style="margin-top:14px">Téléphone utilisé lors de la commande</label>
                <input id="phone" name="phone" type="tel" required>
                <button class="btn btn-gold block" type="submit" style="margin-top:18px">Afficher la commande</button>
            </form>
        </div>
    </section>
    <?php
    require ROOT_DIR . '/includes/footer.php';
    exit;
}

$stmt = $pdo->prepare('SELECT * FROM orders WHERE id = ?');
$stmt->execute([$orderId]);
$order = $stmt->fetch();

$items = $pdo->prepare('SELECT * FROM order_items WHERE order_id = ?');
$items->execute([$orderId]);
$itemRows = $items->fetchAll();

$statusLabels = ['new' => 'Nouvelle', 'confirmed' => 'Confirmée', 'delivered' => 'Livrée', 'cancelled' => 'Annulée'];
$waText = 'Bonjour, nouvelle commande #' . $orderId . ' - ' . SITE_NAME;

require ROOT_DIR . '/includes/header.php';
?>

<section class="section">
    <div class="container" style="max-width:680px">
        <div style="text-align:center;margin-bottom:28px">
            <span style="font-size:3rem">✔</span>
            <h1 style="margin:12px 0 6px">Merci pour votre commande&nbsp;!</h1>
            <p style="color:var(--muted)">Nous vous contacterons bientôt pour confirmer la livraison.</p>
        </div>

        <div class="flash ok">
            Commande n°&nbsp;<strong>#<?= (int)$orderId ?></strong> enregistrée avec succès &mdash;
            statut&nbsp;: <?= e($statusLabels[$order['status']] ?? $order['status']) ?> &mdash;
            total&nbsp;: <?= money($order['total']) ?>
        </div>

        <table style="margin-top:20px">
            <thead>
                <tr><th>Produit</th><th>Quantité</th><th>Prix unitaire</th></tr>
            </thead>
            <tbody>
                <?php foreach ($itemRows as $item): ?>
                    <tr>
                        <td><?= e($item['product_name']) ?></td>
                        <td><?= (int)$item['quantity'] ?></td>
                        <td><?= money($item['unit_price']) ?></td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>

        <div style="margin-top:24px;display:flex;gap:12px;flex-wrap:wrap;justify-content:center">
            <a class="btn btn-gold" href="<?= e(url('shop')) ?>">Continuer vos achats</a>
            <a class="btn" href="<?= e(whatsapp_link($waText)) ?>"
               style="background:var(--dark-mid);color:#fff!important">Confirmer par WhatsApp</a>
        </div>
    </div>
</section>

<?php require ROOT_DIR . '/includes/footer.php'; ?>
