<?php if (!defined('RIHA')) { http_response_code(403); exit; }
$pdo = db();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $action = $_POST['action'] ?? '';
    if ($action === 'add' && isset($_POST['product_id'], $_POST['qty'])) {
        $productId = (int)$_POST['product_id'];
        $requested = (int)$_POST['qty'];
        $stockStmt = $pdo->prepare('SELECT stock FROM products WHERE id = ?');
        $stockStmt->execute([$productId]);
        $stock = (int)($stockStmt->fetchColumn() ?: 0);
        if ($stock <= 0) {
            flash_set('err', t('Ce produit est actuellement en rupture de stock.', 'هذا المنتج غير متوفر حالياً.'));
        } else {
            cart_add($productId, min($requested, $stock));
            flash_set('ok', t('Produit ajouté au panier.', 'تمت إضافة المنتج للسلة.'));
        }
        redirect('product', ['id' => $productId]);
    } elseif ($action === 'update') {
        foreach ($_POST['qty'] ?? [] as $pid => $q) {
            cart_set((int)$pid, (int)$q);
        }
        flash_set('ok', t('Panier mis à jour.', 'تم تحديث السلة.'));
    } elseif ($action === 'remove' && isset($_POST['product_id'])) {
        cart_set((int)$_POST['product_id'], 0);
        flash_set('ok', t('Produit retiré du panier.', 'تم حذف المنتج من السلة.'));
    } elseif ($action === 'clear') {
        cart_clear();
        flash_set('ok', t('Panier vidé.', 'تم إفراغ السلة.'));
    }
    redirect('cart');
}

$pageTitle = t('Mon panier', 'سلة المشتريات');
$rows      = cart_rows($pdo);
$subtotal  = cart_subtotal($rows);
$shippingFee = delivery_fee($subtotal);
$itemCount = array_sum(array_column($rows, 'qty'));
$shippingProgress = FREE_DELIVERY_THRESHOLD > 0
    ? min(100, ($subtotal / FREE_DELIVERY_THRESHOLD) * 100)
    : 100;
require ROOT_DIR . '/includes/header.php';
?>

<section class="section cart-section">
<div class="container cart-container">

    <!-- Page title -->
    <div class="section-title cart-page-title" style="margin-bottom:32px">
        <span class="cart-kicker"><?= t('Votre sélection', 'اختياراتك') ?></span>
        <h2 style="font-size:2rem"><?= t('Mon panier', 'سلة المشتريات') ?></h2>
        <?php if ($rows): ?>
            <p class="cart-item-count"><?= sprintf(t('%d article(s) sélectionné(s)', 'عدد المنتجات: %d'), (int)$itemCount) ?></p>
        <?php endif; ?>
        <div class="divider"><span>✦</span></div>
    </div>

    <?php if (!$rows): ?>
        <div style="text-align:center;padding:60px 0">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--sand-mid)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" style="margin:0 auto 20px"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            <p style="color:var(--muted);font-size:1.05rem;margin-bottom:24px"><?= t('Votre panier est vide.', 'سلتك فارغة.') ?></p>
            <a class="btn btn-gold" href="<?= e(url('shop')) ?>"><?= t('Découvrir notre boutique →', 'تصفح المتجر →') ?></a>
        </div>

    <?php else: ?>

    <div class="cart-shipping-banner<?= $shippingFee === 0.0 ? ' unlocked' : '' ?>">
        <div class="cart-shipping-copy">
            <span class="cart-shipping-icon" aria-hidden="true"><?= $shippingFee === 0.0 ? '✓' : '✦' ?></span>
            <div>
                <?php if ($shippingFee === 0.0): ?>
                    <strong><?= t('Livraison offerte débloquée !', 'تم تفعيل التوصيل المجاني!') ?></strong>
                    <span><?= t('Votre commande bénéficie de la livraison gratuite.', 'طلبك يستفيد من التوصيل المجاني.') ?></span>
                <?php else: ?>
                    <strong><?= t('Encore ', 'أضف ') . money(max(0, FREE_DELIVERY_THRESHOLD - $subtotal)) . t(' pour la livraison offerte', ' للحصول على التوصيل المجاني') ?></strong>
                    <span><?= t('Plus que quelques notes pour profiter de la livraison gratuite.', 'بقي القليل للاستفادة من التوصيل المجاني.') ?></span>
                <?php endif; ?>
            </div>
        </div>
        <div class="cart-shipping-track" role="progressbar"
             aria-label="<?= e(t('Progression vers la livraison gratuite', 'التقدم نحو التوصيل المجاني')) ?>"
             aria-valuemin="0" aria-valuemax="<?= (int)FREE_DELIVERY_THRESHOLD ?>"
             aria-valuenow="<?= (int)min($subtotal, FREE_DELIVERY_THRESHOLD) ?>">
            <span style="width:<?= number_format($shippingProgress, 2, '.', '') ?>%"></span>
        </div>
        <div class="cart-shipping-markers">
            <span><?= money($subtotal) ?></span>
            <span><?= money(FREE_DELIVERY_THRESHOLD) ?></span>
        </div>
    </div>

    <div class="cart-wrap">

        <!-- ── Left: items ── -->
        <div>

            <!-- Cart table -->
            <div class="cart-items-panel">
                <form method="post" id="cart-form">
                    <?= csrf_field() ?>
                    <input type="hidden" name="action" value="update">

                    <!-- Table header -->
                    <div class="cart-items-head">
                        <span style="font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)"><?= t('Produit', 'المنتج') ?></span>
                        <span style="font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)"><?= t('Prix', 'السعر') ?></span>
                        <span style="font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)"><?= t('Qté', 'الكمية') ?></span>
                        <span style="font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)"><?= t('Sous-total', 'المجموع') ?></span>
                        <span></span>
                    </div>

                    <?php foreach ($rows as $row): ?>
                    <?php $image = product_image($row['image']); ?>
                    <div class="cart-item-row">

                        <!-- Product name + image -->
                        <div class="cart-item-product">
                            <?php if ($image !== ''): ?>
                                <div style="width:60px;height:72px;border-radius:10px;overflow:hidden;background:var(--sand);flex-shrink:0;border:1px solid var(--sand-mid)">
                                    <img src="<?= e($image) ?>" alt="<?= e($row['name']) ?>"
                                         style="width:100%;height:100%;object-fit:contain;padding:4px">
                                </div>
                            <?php endif; ?>
                            <div class="cart-item-copy">
                                <a href="<?= e(url('product', ['id' => $row['id']])) ?>"
                                   class="cart-item-name">
                                    <?= e($row['name']) ?>
                                </a>
                                <span class="cart-item-type"><?= t('Eau de Parfum', 'ماء دو بارفان') ?></span>
                            </div>
                        </div>

                        <!-- Price -->
                        <div class="cart-item-unit-price"><?= money($row['price']) ?></div>

                        <!-- Qty -->
                        <div class="cart-item-quantity">
                            <input class="qty" type="number"
                                   name="qty[<?= (int)$row['id'] ?>]"
                                   value="<?= (int)$row['qty'] ?>"
                                   min="0" max="99"
                                   aria-label="<?= e(t('Quantité pour ', 'الكمية لـ ') . $row['name']) ?>">
                        </div>

                        <!-- Subtotal -->
                        <div class="cart-item-subtotal"><?= money($row['subtotal']) ?></div>

                        <!-- Remove button -->
                        <div class="cart-item-remove">
                            <button type="submit" form="remove-<?= (int)$row['id'] ?>"
                                    title="<?= t('Retirer', 'حذف') ?>">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
                            </button>
                        </div>

                    </div>
                    <?php endforeach; ?>

                    <!-- Action buttons -->
                    <div class="cart-item-actions">
                        <button class="btn btn-gold" type="submit">
                            <?= t('Mettre à jour', 'تحديث') ?>
                        </button>
                        <a class="btn btn-outline-dark" href="<?= e(url('shop')) ?>">
                            <?= t('Continuer les achats', 'مواصلة التسوق') ?>
                        </a>
                        <button type="submit" form="clear-form" class="cart-clear-button">
                            <?= t('Vider le panier', 'إفراغ السلة') ?>
                        </button>
                    </div>

                </form>
                <form id="clear-form" method="post" data-confirm="<?= t('Vider tout le panier ?', 'إفراغ السلة؟') ?>" hidden>
                    <?= csrf_field() ?>
                    <input type="hidden" name="action" value="clear">
                </form>
            </div>

            <!-- Hidden remove forms -->
            <?php foreach ($rows as $row): ?>
                <form id="remove-<?= (int)$row['id'] ?>" method="post" style="display:none">
                    <?= csrf_field() ?>
                    <input type="hidden" name="action" value="remove">
                    <input type="hidden" name="product_id" value="<?= (int)$row['id'] ?>">
                </form>
            <?php endforeach; ?>

        </div><!-- /left -->

        <!-- ── Right: summary ── -->
        <aside class="checkout-summary cart-summary">
            <span class="cart-summary-eyebrow"><?= t('Presque à vous', 'اقتربت من عطرك') ?></span>
            <h2><?= t('Récapitulatif', 'ملخص الطلب') ?></h2>

            <!-- Lines -->
            <div style="display:flex;flex-direction:column;gap:0">
                <div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--sand-mid)">
                    <span style="color:var(--muted);font-size:.92rem"><?= t('Sous-total', 'المجموع الجزئي') ?></span>
                    <span style="font-weight:600;color:var(--ink)"><?= money($subtotal) ?></span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--sand-mid)">
                    <span style="color:var(--muted);font-size:.92rem"><?= t('Livraison', 'التوصيل') ?></span>
                    <span style="font-weight:600;color:var(--ink)"><?= $shippingFee === 0.0 ? t('Offerte', 'مجانية') : money($shippingFee) ?></span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:16px 0">
                    <span style="font-size:1rem;font-weight:700;color:var(--ink)"><?= t('Total', 'المجموع الكلي') ?></span>
                    <span style="font-size:1.15rem;font-weight:800;color:var(--gold)"><?= money($subtotal + $shippingFee) ?></span>
                </div>
            </div>

            <!-- CTAs -->
            <div style="display:flex;flex-direction:column;gap:10px;margin-top:4px">
                <a href="<?= e(url('checkout')) ?>"
                   style="display:block;text-align:center;background:var(--gold);color:#fff;font-weight:700;font-size:.82rem;letter-spacing:.12em;text-transform:uppercase;padding:14px 20px;border-radius:var(--radius-sm);text-decoration:none;transition:background .2s"
                   onmouseover="this.style.background='var(--gold-light)'" onmouseout="this.style.background='var(--gold)'">
                    <?= t('Passer la commande', 'تأكيد الطلب') ?>
                </a>
                <a href="<?= e(whatsapp_link(t('Bonjour, je souhaite commander 👇', 'السلام عليكم، أريد الطلب 👇'))) ?>"
                   style="display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;background:var(--ink);color:#fff;font-weight:700;font-size:.82rem;letter-spacing:.12em;text-transform:uppercase;padding:14px 20px;border-radius:var(--radius-sm);text-decoration:none;transition:background .2s"
                   onmouseover="this.style.background='#2a2218'" onmouseout="this.style.background='var(--ink)'">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.998 2.003A9.998 9.998 0 002 12c0 1.76.46 3.413 1.263 4.845L2 22l5.335-1.24A9.998 9.998 0 1011.998 2.003z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
                    <?= t('Commander par WhatsApp', 'طلب عبر واتساب') ?>
                </a>
            </div>

            <!-- Trust note -->
            <p style="text-align:center;font-size:.75rem;color:var(--muted);margin-top:16px;line-height:1.6">
                <?= t('✔ Paiement à la livraison &nbsp;·&nbsp; Livraison partout au Maroc', '✔ الدفع عند الاستلام &nbsp;·&nbsp; توصيل لجميع المدن') ?>
            </p>
        </aside>

    </div><!-- /cart-wrap -->

    <?php endif; ?>

</div>
</section>

<?php require ROOT_DIR . '/includes/footer.php'; ?>
