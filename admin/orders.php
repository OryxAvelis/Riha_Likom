<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';

$pdo = db();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $id     = (int)($_POST['id'] ?? 0);
    $status = (string)($_POST['status'] ?? '');
    if (in_array($status, ['new','confirmed','delivered','cancelled'], true)) {
        $pdo->prepare('UPDATE orders SET status = ? WHERE id = ?')->execute([$status, $id]);
        flash_set('ok', 'Statut de la commande #' . $id . ' mis à jour.');
    }
    header('Location: orders.php');
    exit;
}

$statusLabels = ['new'=>'Nouvelle','confirmed'=>'Confirmée','delivered'=>'Livrée','cancelled'=>'Annulée'];
$statusClass  = ['new'=>'a-badge-new','confirmed'=>'a-badge-confirmed','delivered'=>'a-badge-delivered','cancelled'=>'a-badge-cancelled'];

$filter = $_GET['status'] ?? '';
if (!isset($statusLabels[$filter])) $filter = '';

$sql  = 'SELECT * FROM orders' . ($filter ? ' WHERE status = ?' : '') . ' ORDER BY id DESC';
$stmt = $pdo->prepare($sql);
$stmt->execute($filter ? [$filter] : []);
$orders = $stmt->fetchAll();

$itemsStmt = $pdo->prepare('SELECT product_name, quantity, unit_price FROM order_items WHERE order_id = ?');

admin_header('Commandes');
?>

<!-- Page heading -->
<div class="a-page-head">
    <div>
        <h1>Commandes <span style="font-size:1rem;font-weight:400;color:var(--a-muted)">(<?= count($orders) ?>)</span></h1>
        <p>Gérez et mettez à jour le statut des commandes.</p>
    </div>
</div>

<!-- Filter tabs -->
<div class="a-tabs">
    <a class="a-tab <?= $filter === '' ? 'active' : '' ?>" href="orders.php">Toutes</a>
    <?php foreach ($statusLabels as $key => $label): ?>
        <a class="a-tab <?= $filter === $key ? 'active' : '' ?>" href="orders.php?status=<?= e($key) ?>"><?= e($label) ?></a>
    <?php endforeach; ?>
</div>

<div class="a-card">
    <div class="a-table-wrap">
        <table class="a-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Client</th>
                    <th>Ville</th>
                    <th>Produits</th>
                    <th>Total</th>
                    <th>Statut</th>
                    <th>Date</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <?php if (!$orders): ?>
                    <tr><td colspan="8" style="text-align:center;color:var(--a-muted);padding:36px">Aucune commande<?= $filter ? ' pour ce filtre' : '' ?>.</td></tr>
                <?php endif; ?>
                <?php foreach ($orders as $o):
                    $itemsStmt->execute([$o['id']]);
                    $items = $itemsStmt->fetchAll();
                ?>
                    <!-- Main row -->
                    <tr class="a-order-row" onclick="toggleOrder(<?= (int)$o['id'] ?>)" title="Voir les détails">
                        <td><strong>#<?= (int)$o['id'] ?></strong></td>
                        <td>
                            <div style="font-weight:500"><?= e($o['customer_name']) ?></div>
                            <div style="color:var(--a-muted);font-size:.78rem"><?= e($o['phone']) ?></div>
                        </td>
                        <td><?= e($o['city']) ?></td>
                        <td style="color:var(--a-muted);font-size:.82rem"><?= count($items) ?> article<?= count($items) > 1 ? 's' : '' ?></td>
                        <td><strong><?= money($o['total']) ?></strong></td>
                        <td><span class="a-badge <?= e($statusClass[$o['status']] ?? '') ?>"><?= e($statusLabels[$o['status']] ?? $o['status']) ?></span></td>
                        <td style="color:var(--a-muted);font-size:.82rem"><?= e(substr($o['created_at'], 0, 16)) ?></td>
                        <td onclick="event.stopPropagation()">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--a-muted)"><polyline points="6 9 12 15 18 9"/></svg>
                        </td>
                    </tr>
                    <!-- Detail row (collapsed) -->
                    <tr id="order-detail-<?= (int)$o['id'] ?>" class="a-order-detail" style="display:none">
                        <td colspan="8">
                            <div style="display:grid;grid-template-columns:1fr 280px;gap:24px;flex-wrap:wrap">
                                <!-- Items table -->
                                <div>
                                    <p style="font-size:.78rem;font-weight:600;color:var(--a-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">Articles commandés</p>
                                    <table class="a-table" style="border:1px solid var(--a-border)">
                                        <thead><tr><th>Produit</th><th>Qté</th><th>Prix unitaire</th><th>Sous-total</th></tr></thead>
                                        <tbody>
                                            <?php foreach ($items as $item): ?>
                                                <tr>
                                                    <td><?= e($item['product_name']) ?></td>
                                                    <td><?= (int)$item['quantity'] ?></td>
                                                    <td><?= money($item['unit_price']) ?></td>
                                                    <td><?= money($item['unit_price'] * $item['quantity']) ?></td>
                                                </tr>
                                            <?php endforeach; ?>
                                        </tbody>
                                    </table>
                                    <p style="margin-top:8px;font-size:.82rem;color:var(--a-muted)">
                                        Adresse : <?= e($o['address']) ?>, <?= e($o['city']) ?>
                                        <?php if ($o['notes']): ?> — <?= e($o['notes']) ?><?php endif; ?>
                                    </p>
                                </div>
                                <!-- Status form -->
                                <div>
                                    <p style="font-size:.78rem;font-weight:600;color:var(--a-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">Mettre à jour le statut</p>
                                    <form method="post">
                                        <?= csrf_field() ?>
                                        <input type="hidden" name="id" value="<?= (int)$o['id'] ?>">
                                        <select name="status" class="a-select" style="margin-bottom:10px">
                                            <?php foreach ($statusLabels as $key => $label): ?>
                                                <option value="<?= e($key) ?>" <?= $o['status'] === $key ? 'selected' : '' ?>><?= e($label) ?></option>
                                            <?php endforeach; ?>
                                        </select>
                                        <button class="a-btn a-btn-primary" style="width:100%" type="submit">Enregistrer</button>
                                    </form>
                                </div>
                            </div>
                        </td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<script>
function toggleOrder(id){
    var row = document.getElementById('order-detail-'+id);
    if(row) row.style.display = row.style.display === 'none' ? 'table-row' : 'none';
}
</script>

<?php admin_footer(); ?>
