<?php if (!defined('RIHA')) { http_response_code(403); exit; }
$pageTitle = 'Boutique';
$pdo = db();

$slug   = $_GET['cat'] ?? '';
$search = trim($_GET['q'] ?? '');

$sql = 'SELECT p.*, c.name AS cat_name, c.slug AS cat_slug
        FROM products p JOIN categories c ON c.id = p.category_id WHERE 1=1';
$params = [];
if ($slug !== '' && preg_match('/^[a-z0-9-]+$/', $slug)) {
    $sql .= ' AND c.slug = ?';
    $params[] = $slug;
}
if ($search !== '') {
    $sql .= ' AND p.name LIKE ?';
    $params[] = '%' . $search . '%';
}
$sql .= ' ORDER BY p.id DESC';
$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$products = $stmt->fetchAll();

$categories = $pdo->query('SELECT slug, name FROM categories ORDER BY id')->fetchAll();

require ROOT_DIR . '/includes/header.php';
?>

<section class="section">
    <div class="container">

        <div class="section-title">
            <h2>Notre boutique</h2>
            <div class="divider"><span>✦</span></div>
        </div>

        <div class="shop-filters">
            <form method="get" action="index.php" style="display:flex;gap:8px;flex:1;min-width:200px">
                <input type="hidden" name="page" value="shop">
                <input type="search" name="q" value="<?= e($search) ?>" placeholder="Rechercher un parfum...">
                <button class="btn btn-sm" type="submit" style="white-space:nowrap">Chercher</button>
            </form>
            <a href="<?= e(url('shop')) ?>" class="<?= $slug === '' ? 'active' : '' ?>">Tous</a>
            <?php foreach ($categories as $cat): ?>
                <a href="<?= e(url('shop', ['cat' => $cat['slug']])) ?>"
                   class="<?= $slug === $cat['slug'] ? 'active' : '' ?>"><?= e($cat['name']) ?></a>
            <?php endforeach; ?>
        </div>

        <?php if (!$products): ?>
            <p style="text-align:center;color:var(--muted);padding:40px 0">Aucun produit trouvé.</p>
        <?php endif; ?>

        <div class="products-grid">
            <?php foreach ($products as $p): ?>
                <?php $image = product_image($p['image']); ?>
                <article class="product-card<?= $image === '' ? ' product-card-no-image' : '' ?>">
                    <?php if ($image !== ''): ?>
                        <div class="product-card-img">
                            <img src="<?= e($image) ?>" alt="<?= e($p['name']) ?>" loading="lazy">
                        </div>
                    <?php endif; ?>
                    <div class="product-card-body">
                        <span class="product-card-cat"><?= e($p['cat_name']) ?></span>
                        <span class="product-card-name"><?= e($p['name']) ?></span>
                        <div class="product-card-price">
                            <span class="price-current"><?= money($p['price']) ?></span>
                        </div>
                        <div class="product-card-actions">
                            <a class="btn btn-sm block" href="<?= e(url('product', ['id' => $p['id']])) ?>"
                               style="background:var(--gold);color:#fff!important;border-radius:6px;text-align:center">Voir le produit</a>
                        </div>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>

    </div>
</section>

<?php require ROOT_DIR . '/includes/footer.php'; ?>
