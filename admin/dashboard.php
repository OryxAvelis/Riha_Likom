<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';

$pdo         = db();
$products    = (int)$pdo->query('SELECT COUNT(*) FROM products')->fetchColumn();
$ordersNew   = (int)$pdo->query("SELECT COUNT(*) FROM orders WHERE status='new'")->fetchColumn();
$ordersTotal = (int)$pdo->query('SELECT COUNT(*) FROM orders')->fetchColumn();
$revenue     = (float)$pdo->query("SELECT COALESCE(SUM(total),0) FROM orders WHERE status IN ('confirmed','delivered')")->fetchColumn();
$recentOrders = $pdo->query('SELECT * FROM orders ORDER BY id DESC LIMIT 8')->fetchAll();
$statusLabels = ['new'=>'Nouvelle','confirmed'=>'Confirmée','delivered'=>'Livrée','cancelled'=>'Annulée'];
$statusClass  = ['new'=>'a-badge-new','confirmed'=>'a-badge-confirmed','delivered'=>'a-badge-delivered','cancelled'=>'a-badge-cancelled'];

admin_header("Vue d'ensemble");
?>

<!-- Stats -->
<div class="a-stats">
    <div class="a-stat">
        <div class="a-stat-icon orange" style="float:right">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
        </div>
        <div class="a-stat-label">Produits</div>
        <div class="a-stat-value"><?= $products ?></div>
        <div class="a-stat-sub"><a href="products.php">Gérer →</a></div>
    </div>
    <div class="a-stat">
        <div class="a-stat-icon blue" style="float:right">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
        </div>
        <div class="a-stat-label">Nouvelles commandes</div>
        <div class="a-stat-value"><?= $ordersNew ?></div>
        <div class="a-stat-sub"><a href="orders.php">Voir →</a></div>
    </div>
    <div class="a-stat">
        <div class="a-stat-icon green" style="float:right">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <div class="a-stat-label">Total commandes</div>
        <div class="a-stat-value"><?= $ordersTotal ?></div>
        <div class="a-stat-sub">Toutes statuts</div>
    </div>
    <div class="a-stat">
        <div class="a-stat-icon red" style="float:right">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
        </div>
        <div class="a-stat-label">Chiffre d'affaires</div>
        <div class="a-stat-value" style="font-size:1.3rem"><?= money($revenue) ?></div>
        <div class="a-stat-sub">Confirmé + Livré</div>
    </div>
</div>

<!-- Quick actions -->
<div style="display:flex;gap:10px;margin-bottom:24px;flex-wrap:wrap">
    <a href="products.php?new=1" class="a-btn a-btn-primary">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Ajouter un produit
    </a>
    <a href="orders.php" class="a-btn a-btn-secondary">Voir toutes les commandes</a>
</div>

<!-- Recent orders -->
<div class="a-card">
    <div class="a-card-head">
        <div>
            <h2>Commandes récentes</h2>
        </div>
        <a href="orders.php" class="a-btn a-btn-ghost a-btn-sm">Voir tout →</a>
    </div>
    <div class="a-table-wrap">
        <table class="a-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Client</th>
                    <th>Ville</th>
                    <th>Total</th>
                    <th>Statut</th>
                    <th>Date</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                <?php if (!$recentOrders): ?>
                    <tr><td colspan="7" style="text-align:center;color:var(--a-muted);padding:28px">Aucune commande pour le moment.</td></tr>
                <?php endif; ?>
                <?php foreach ($recentOrders as $o): ?>
                    <tr>
                        <td><strong>#<?= (int)$o['id'] ?></strong></td>
                        <td><?= e($o['customer_name']) ?><br><span style="color:var(--a-muted);font-size:.78rem"><?= e($o['phone']) ?></span></td>
                        <td><?= e($o['city']) ?></td>
                        <td><strong><?= money($o['total']) ?></strong></td>
                        <td><span class="a-badge <?= e($statusClass[$o['status']] ?? '') ?>"><?= e($statusLabels[$o['status']] ?? $o['status']) ?></span></td>
                        <td style="color:var(--a-muted);font-size:.82rem"><?= e(substr($o['created_at'], 0, 16)) ?></td>
                        <td><a href="orders.php" class="a-btn a-btn-ghost a-btn-sm">Détails</a></td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<?php admin_footer(); ?>
