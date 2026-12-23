<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';

$pdo = db();

/* ── Write actions ──────────────────────────────── */
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $action = $_POST['action'] ?? '';
    try {
        if ($action === 'save') {
            $id             = (int)($_POST['id'] ?? 0);
            $name           = trim((string)($_POST['name'] ?? ''));
            $categoryId     = (int)($_POST['category_id'] ?? 0);
            $price          = (float)($_POST['price'] ?? 0);
            $stock          = (int)($_POST['stock'] ?? 0);
            $featured       = isset($_POST['featured']) ? 1 : 0;
            $description    = trim((string)($_POST['description'] ?? ''));
            $publishStatus  = ($_POST['publish_status'] ?? 'draft') === 'published' ? 1 : 0;
            // map publish to featured for now (1=published/featured, 0=draft)
            $featured = $publishStatus;

            if (mb_strlen($name) < 2) throw new RuntimeException('Le nom du produit est requis.');
            if ($price <= 0)          throw new RuntimeException('Le prix doit être supérieur à zéro.');
            $catOk = $pdo->prepare('SELECT 1 FROM categories WHERE id = ?');
            $catOk->execute([$categoryId]);
            if (!$catOk->fetchColumn()) throw new RuntimeException('Catégorie invalide.');

            $image = null;
            if ($id) {
                $s = $pdo->prepare('SELECT image FROM products WHERE id = ?');
                $s->execute([$id]);
                $image = $s->fetchColumn() ?: null;
            }
            if (($_FILES['image']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
                $newImg = admin_store_upload($_FILES['image']);
                if ($newImg) { admin_delete_image($image); $image = $newImg; }
            }
            if (isset($_POST['remove_image'])) { admin_delete_image($image); $image = null; }

            if ($id) {
                $s = $pdo->prepare('UPDATE products SET category_id=?,name=?,description=?,price=?,image=?,stock=?,featured=? WHERE id=?');
                $s->execute([$categoryId, $name, $description ?: null, $price, $image, $stock, $featured, $id]);
                flash_set('ok', 'Produit mis à jour avec succès.');
            } else {
                $s = $pdo->prepare('INSERT INTO products (category_id,name,description,price,image,stock,featured) VALUES (?,?,?,?,?,?,?)');
                $s->execute([$categoryId, $name, $description ?: null, $price, $image, $stock, $featured]);
                flash_set('ok', 'Produit ajouté avec succès.');
            }
        } elseif ($action === 'delete') {
            $id = (int)($_POST['id'] ?? 0);
            $s  = $pdo->prepare('SELECT image FROM products WHERE id = ?');
            $s->execute([$id]);
            if ($row = $s->fetch()) {
                admin_delete_image($row['image']);
                $pdo->prepare('DELETE FROM products WHERE id = ?')->execute([$id]);
                flash_set('ok', 'Produit supprimé.');
            }
        }
    } catch (Throwable $t) {
        flash_set('err', $t instanceof RuntimeException ? $t->getMessage() : 'Une erreur inattendue s\'est produite.');
    }
    header('Location: products.php');
    exit;
}

/* ── Read ───────────────────────────────────────── */
$categories = $pdo->query('SELECT id, name FROM categories ORDER BY id')->fetchAll();
$editing    = null;
$showForm   = isset($_GET['new']) || isset($_GET['edit']);

if (isset($_GET['edit'])) {
    $s = $pdo->prepare('SELECT * FROM products WHERE id = ?');
    $s->execute([(int)$_GET['edit']]);
    $editing = $s->fetch();
    if (!$editing) { header('Location: products.php'); exit; }
}

$products = $pdo->query('SELECT p.*, c.name AS cat_name FROM products p
    JOIN categories c ON c.id = p.category_id ORDER BY p.id DESC')->fetchAll();

/* ── Render ─────────────────────────────────────── */
admin_header('Produits', $showForm);

if ($showForm):
    $isEdit = (bool)$editing;
    $pubStatus = $editing && $editing['featured'] ? 'published' : 'draft';
?>
<!-- Breadcrumb -->
<div class="a-breadcrumb">
    <a href="dashboard.php">Catalogue</a>
    <span class="sep">›</span>
    <a href="products.php">Produits</a>
    <span class="sep">›</span>
    <span class="current"><?= $isEdit ? 'Modifier le produit' : 'Ajouter un produit' ?></span>
</div>

<!-- Page heading -->
<div class="a-page-head">
    <div>
        <h1><?= $isEdit ? 'Modifier le produit' : 'Ajouter un produit' ?></h1>
        <p>Renseignez les détails de votre parfum, ses photos et ses variantes.</p>
    </div>
    <a href="products.php" class="a-btn a-btn-secondary">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Retour aux produits
    </a>
</div>

<form method="post" enctype="multipart/form-data" id="product-form">
    <?= csrf_field() ?>
    <input type="hidden" name="action" value="save">
    <input type="hidden" name="id" value="<?= (int)($editing['id'] ?? 0) ?>">

    <div class="a-form-layout">

        <!-- ── Left column ───────────────────── -->
        <div class="a-form-col">

            <!-- Product info card -->
            <div class="a-card">
                <div class="a-card-head">
                    <div>
                        <h2>Informations du produit</h2>
                        <p>Les champs marqués d'un astérisque (*) sont obligatoires.</p>
                    </div>
                </div>
                <div class="a-card-body">
                    <div class="a-two-col">
                        <div class="a-field">
                            <label for="name">Nom du produit <span class="req">*</span></label>
                            <input id="name" name="name" class="a-input"
                                   placeholder="Ex: Oud Royal Intense"
                                   value="<?= e($editing['name'] ?? '') ?>" required>
                        </div>
                        <div class="a-field">
                            <label for="category_id">Catégorie <span class="req">*</span></label>
                            <select id="category_id" name="category_id" class="a-select" required>
                                <option value="">Sélectionner une catégorie</option>
                                <?php foreach ($categories as $cat): ?>
                                    <option value="<?= (int)$cat['id'] ?>"
                                        <?= (int)($editing['category_id'] ?? 0) === (int)$cat['id'] ? 'selected' : '' ?>>
                                        <?= e($cat['name']) ?>
                                    </option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                    </div>

                    <div class="a-field" style="margin-top:14px">
                        <label for="description">
                            Description <span class="optional">(optionnel)</span>
                            <span style="float:right;font-weight:400;color:var(--a-muted)" id="desc-count">0 / 600</span>
                        </label>
                        <textarea id="description" name="description" class="a-textarea" maxlength="600"
                                  placeholder="Décrivez les notes olfactives (tête, cœur, fond), la tenue et l'occasion idéale pour porter ce parfum..."><?= e($editing['description'] ?? '') ?></textarea>
                    </div>

                    <div class="a-two-col" style="margin-top:14px">
                        <div class="a-field">
                            <label for="price">Prix (<?= e(CURRENCY) ?>) <span class="req">*</span></label>
                            <input id="price" name="price" class="a-input" type="number"
                                   step="0.01" min="0.01" placeholder="0,00"
                                   value="<?= e((string)($editing['price'] ?? '')) ?>" required>
                        </div>
                        <div class="a-field">
                            <label for="stock">Stock disponible</label>
                            <input id="stock" name="stock" class="a-input" type="number"
                                   min="0" value="<?= (int)($editing['stock'] ?? 0) ?>">
                        </div>
                    </div>
                </div>
            </div>

            <!-- Images card -->
            <div class="a-card">
                <div class="a-card-head">
                    <div>
                        <h2>Images du produit</h2>
                        <p>La première image est utilisée comme photo principale dans la boutique.</p>
                    </div>
                </div>
                <div class="a-card-body">
                    <?php if (!empty($editing['image'])): ?>
                        <div class="a-img-preview" style="margin-bottom:12px">
                            <div class="a-img-thumb">
                                <img src="../<?= e(product_image($editing['image'])) ?>" alt="">
                            </div>
                        </div>
                        <label style="display:inline-flex;align-items:center;gap:6px;font-size:.82rem;color:var(--a-muted);cursor:pointer;margin-bottom:12px">
                            <input type="checkbox" name="remove_image" value="1"> Supprimer l'image actuelle
                        </label>
                    <?php endif; ?>
                    <div class="a-dropzone">
                        <input type="file" name="image" accept="image/jpeg,image/png,image/webp">
                        <div class="a-dropzone-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                        </div>
                        <p>Glissez-déposez vos images ici ou <a>parcourir</a></p>
                        <small>JPG, PNG ou WebP • 3 Mo max par fichier • La 1ère image sera principale</small>
                    </div>
                    <div class="a-img-preview" id="new-preview"></div>
                </div>
            </div>

        </div><!-- /left col -->

        <!-- ── Right column ──────────────────── -->
        <div class="a-form-col">

            <!-- Publication status -->
            <div class="a-card">
                <div class="a-card-head"><h2>Statut de publication</h2></div>
                <div class="a-card-body">
                    <div class="a-toggle-group">
                        <input type="radio" id="pub_draft" name="publish_status" value="draft"
                               <?= $pubStatus === 'draft' ? 'checked' : '' ?>>
                        <label for="pub_draft">Brouillon</label>
                        <input type="radio" id="pub_published" name="publish_status" value="published"
                               <?= $pubStatus === 'published' ? 'checked' : '' ?>>
                        <label for="pub_published">Publié</label>
                    </div>
                    <p class="a-toggle-status-note" id="status-note">
                        <?= $pubStatus === 'published'
                            ? 'Ce produit sera visible par les clients.'
                            : 'Ce produit sera enregistré en privé et ne sera pas visible par les clients.' ?>
                    </p>
                </div>
            </div>

            <!-- Genre -->
            <div class="a-card">
                <div class="a-card-head"><h2>Genre</h2></div>
                <div class="a-card-body">
                    <div class="a-chip-group">
                        <input type="radio" id="g_mixed" name="genre" value="mixed" checked>
                        <label for="g_mixed">Mixte (Both)</label>
                        <input type="radio" id="g_men" name="genre" value="men">
                        <label for="g_men">Homme</label>
                        <input type="radio" id="g_women" name="genre" value="women">
                        <label for="g_women">Femme</label>
                    </div>
                </div>
            </div>

            <!-- Live preview -->
            <div class="a-card">
                <div class="a-card-head">
                    <h2>Aperçu client</h2>
                    <span style="font-size:.72rem;color:var(--a-muted)">Temps réel</span>
                </div>
                <div class="a-card-body" style="padding:0">
                    <div class="a-preview-box">
                        <div class="a-preview-box-header">
                            <span>Boutique</span>
                            <span class="a-preview-status <?= $pubStatus === 'published' ? 'published' : '' ?>" id="preview-badge">
                                <?= $pubStatus === 'published' ? 'Publié' : 'Brouillon' ?>
                            </span>
                        </div>
                        <div class="a-preview-img-placeholder">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                        </div>
                        <div style="padding:12px 14px">
                            <div id="preview-name" style="font-weight:600;font-size:.88rem;color:var(--a-ink)"><?= e($editing['name'] ?? 'Nom du produit') ?></div>
                            <div id="preview-price" style="color:var(--a-orange);font-weight:700;font-size:.88rem;margin-top:4px"><?= money($editing['price'] ?? 0) ?></div>
                        </div>
                    </div>
                </div>
            </div>

        </div><!-- /right col -->
    </div><!-- /form-layout -->
</form>

<!-- Sticky action bar -->
<div class="a-action-bar">
    <a href="products.php" class="a-btn a-btn-ghost">Annuler</a>
    <button form="product-form" type="submit" class="a-btn a-btn-secondary" onclick="document.querySelector('[name=publish_status][value=draft]').checked=true">
        Enregistrer en brouillon
    </button>
    <button form="product-form" type="submit" class="a-btn a-btn-primary" onclick="document.querySelector('[name=publish_status][value=published]').checked=true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        Publier le produit
    </button>
</div>

<script>
// Live preview name + price
var nameInp  = document.getElementById('name');
var priceInp = document.getElementById('price');
var prevName  = document.getElementById('preview-name');
var prevPrice = document.getElementById('preview-price');
var prevBadge = document.getElementById('preview-badge');
if(nameInp && prevName) nameInp.addEventListener('input',function(){ prevName.textContent = nameInp.value || 'Nom du produit'; });
if(priceInp && prevPrice) priceInp.addEventListener('input',function(){
    var v = parseFloat(priceInp.value)||0;
    prevPrice.textContent = v.toFixed(2).replace('.',',')+' <?= e(CURRENCY) ?>';
});
// Update badge
document.querySelectorAll('input[name=publish_status]').forEach(function(r){
    r.addEventListener('change',function(){
        if(prevBadge){
            prevBadge.textContent = r.value==='published'?'Publié':'Brouillon';
            prevBadge.className   = 'a-preview-status'+(r.value==='published'?' published':'');
        }
    });
});
</script>

<?php else: /* ── Product list ────────────── */ ?>

<!-- Page heading -->
<div class="a-page-head">
    <div>
        <h1>Produits <span style="font-size:1rem;font-weight:400;color:var(--a-muted)">(<?= count($products) ?>)</span></h1>
        <p>Gérez votre catalogue de parfums.</p>
    </div>
    <a href="products.php?new=1" class="a-btn a-btn-primary">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Ajouter un produit
    </a>
</div>

<div class="a-card">
    <div class="a-table-wrap">
        <table class="a-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Produit</th>
                    <th>Catégorie</th>
                    <th>Prix</th>
                    <th>Stock</th>
                    <th>Statut</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php if (!$products): ?>
                    <tr><td colspan="7" style="text-align:center;color:var(--a-muted);padding:28px">Aucun produit. <a href="products.php?new=1">Ajouter le premier →</a></td></tr>
                <?php endif; ?>
                <?php foreach ($products as $p): ?>
                    <tr>
                        <td style="color:var(--a-muted)"><?= (int)$p['id'] ?></td>
                        <td>
                            <div class="a-prod-cell">
                                <?php $image = product_image($p['image']); ?>
                                <?php if ($image !== ''): ?>
                                    <img class="a-prod-thumb" src="../<?= e($image) ?>" alt="">
                                <?php endif; ?>
                                <div>
                                    <div class="a-prod-name"><?= e($p['name']) ?></div>
                                    <div class="a-prod-cat"><?= e($p['cat_name']) ?></div>
                                </div>
                            </div>
                        </td>
                        <td><?= e($p['cat_name']) ?></td>
                        <td><strong><?= money($p['price']) ?></strong></td>
                        <td>
                            <?php if ((int)$p['stock'] <= 0): ?>
                                <span style="color:var(--a-red);font-weight:600">Rupture</span>
                            <?php elseif ((int)$p['stock'] <= 3): ?>
                                <span style="color:#d97706;font-weight:600"><?= (int)$p['stock'] ?> restants</span>
                            <?php else: ?>
                                <span style="color:var(--a-green)"><?= (int)$p['stock'] ?></span>
                            <?php endif; ?>
                        </td>
                        <td>
                            <?php if ($p['featured']): ?>
                                <span class="a-badge a-badge-confirmed">Publié</span>
                            <?php else: ?>
                                <span class="a-badge" style="background:#f3f4f6;color:var(--a-muted)">Brouillon</span>
                            <?php endif; ?>
                        </td>
                        <td>
                            <div style="display:flex;gap:6px;align-items:center">
                                <a href="products.php?edit=<?= (int)$p['id'] ?>" class="a-btn a-btn-secondary a-btn-sm">Modifier</a>
                                <form method="post" style="display:inline" data-confirm="Supprimer ce produit définitivement ?">
                                    <?= csrf_field() ?>
                                    <input type="hidden" name="action" value="delete">
                                    <input type="hidden" name="id" value="<?= (int)$p['id'] ?>">
                                    <button class="a-btn a-btn-danger a-btn-sm" type="submit">Supprimer</button>
                                </form>
                            </div>
                        </td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<script>
document.querySelectorAll('form[data-confirm]').forEach(function(form){
    form.addEventListener('submit',function(ev){
        if(!window.confirm(form.getAttribute('data-confirm'))) ev.preventDefault();
    });
});
</script>

<?php endif; ?>
<?php admin_footer(); ?>
