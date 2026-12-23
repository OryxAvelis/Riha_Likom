<?php if (!defined('RIHA')) { http_response_code(403); exit; }
$pageTitle = 'À propos';
require ROOT_DIR . '/includes/header.php';
?>

<section class="section">
    <div class="container" style="max-width:760px">
        <div class="section-title">
            <h2>Notre histoire</h2>
            <div class="divider"><span>✦</span></div>
        </div>
        <p style="color:var(--muted);line-height:1.9;font-size:1.05rem">
            <?= e(SITE_NAME) ?> est une boutique marocaine spécialisée dans les parfums authentiques :
            oud, ambre, musc, encens et eaux florales.
        </p>
        <p style="color:var(--muted);line-height:1.9;font-size:1.05rem;margin-top:16px">
            Nous sélectionnons soigneusement nos ingrédients dans les marchés traditionnels du Maroc,
            et nous vous les livrons directement chez vous avec paiement à la livraison.
        </p>
        <p style="color:var(--muted);line-height:1.9;font-size:1.05rem;margin-top:16px">
            Notre ambition est simple : un parfum qui vous enchante, à un prix juste, avec un service
            digne de votre confiance.
        </p>
        <div style="margin-top:28px;text-align:center">
            <a class="btn btn-gold" href="<?= e(url('shop')) ?>">Découvrir nos produits</a>
        </div>
    </div>
</section>

<?php require ROOT_DIR . '/includes/footer.php'; ?>
