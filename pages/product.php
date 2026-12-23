<?php if (!defined('RIHA')) { http_response_code(403); exit; }
$pdo = db();

$id = (int)($_GET['id'] ?? 0);
$stmt = $pdo->prepare('SELECT p.*, c.name AS cat_name, c.slug AS cat_slug
    FROM products p JOIN categories c ON c.id = p.category_id WHERE p.id = ?');
$stmt->execute([$id]);
$p = $stmt->fetch();
if (!$p) {
    http_response_code(404);
    flash_set('err', 'Produit introuvable.');
    redirect('shop');
}

$pageTitle = $p['name'];
require ROOT_DIR . '/includes/header.php';
$image = product_image($p['image']);
?>

<section class="section">
    <div class="container">
        <div class="product-detail-wrap<?= $image === '' ? ' no-product-image' : '' ?>">

            <?php if ($image !== ''): ?>
                <div class="product-detail-img">
                    <img src="<?= e($image) ?>" alt="<?= e($p['name']) ?>">
                </div>
            <?php endif; ?>

            <div class="product-detail-info">
                <span class="product-card-cat">
                    <a href="<?= e(url('shop', ['cat' => $p['cat_slug']])) ?>"><?= e($p['cat_name']) ?></a>
                </span>
                <h1><?= e($p['name']) ?></h1>
                <div class="product-card-price">
                    <span class="price-current"><?= money($p['price']) ?></span>
                </div>
                <p style="color:<?= (int)$p['stock'] > 0 ? 'green' : 'var(--muted)' ?>;font-weight:600">
                    <?= (int)$p['stock'] > 0 ? '✔ En stock' : '✖ Rupture de stock' ?>
                </p>
                <?php if ($p['description']): ?>
                    <div style="color:var(--muted);line-height:1.8"><?= nl2br(e($p['description'])) ?></div>
                <?php endif; ?>

                <?php if ((int)$p['stock'] > 0): ?>
                <form method="post" action="<?= e(url('cart')) ?>">
                    <?= csrf_field() ?>
                    <input type="hidden" name="product_id" value="<?= (int)$p['id'] ?>">
                    <input type="hidden" name="action" value="add">
                    <label for="qty">Quantité</label>
                    <input id="qty" class="qty" type="number" name="qty" value="1" min="1" max="<?= (int)$p['stock'] ?>">
                    <div style="margin-top:16px;display:flex;gap:12px;flex-wrap:wrap">
                        <button class="btn btn-gold" type="submit">Ajouter au panier</button>
                    </div>
                </form>
                <?php endif; ?>

                <a class="btn" href="<?= e(whatsapp_link('Bonjour, je souhaite me renseigner sur : ' . $p['name'])) ?>"
                   style="background:var(--dark-mid);color:#fff!important;margin-top:8px">
                    Demander par WhatsApp
                </a>
            </div>

        </div>
    </div>
</section>

<?php require ROOT_DIR . '/includes/footer.php'; ?>
