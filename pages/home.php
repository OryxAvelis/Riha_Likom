<?php if (!defined('RIHA')) { http_response_code(403); exit; }
$pageTitle = 'Accueil';
$pdo = db();

$categories = $pdo->query('SELECT c.id, c.slug, c.name, COUNT(p.id) AS n
    FROM categories c LEFT JOIN products p ON p.category_id = c.id
    GROUP BY c.id ORDER BY c.id')->fetchAll();

$featured = $pdo->query('SELECT p.*, c.name AS cat_name
    FROM products p JOIN categories c ON c.id = p.category_id
    WHERE p.featured = 1 ORDER BY p.id DESC LIMIT 6')->fetchAll();

$flashSale = $pdo->query('SELECT p.*, c.name AS cat_name
    FROM products p JOIN categories c ON c.id = p.category_id
    ORDER BY p.id LIMIT 6')->fetchAll();

require ROOT_DIR . '/includes/header.php';
?>

<!-- ═══════════════════════════════
     HERO — 3D Card Carousel
═══════════════════════════════ -->
<section class="hero" id="hero-section">

    <!-- ── LEFT: text ── -->
    <div class="hero-left">
        <span class="hero-badge">•&nbsp;Nouvelle collection&nbsp;•</span>
        <span class="hero-eyebrow">Là où le parfum rencontre l'émotion</span>
        <h1 class="hero-title">
            Parfums<br>
            <span class="hero-title-gold">marocains</span><br>
            authentiques
        </h1>
        <p class="hero-subtitle">
            Oud, ambre, musc et fleurs soigneusement sélectionnés au cœur du Maroc —
            livrés à votre porte, paiement à la livraison.
        </p>
        <div class="hero-ctas">
            <a class="btn btn-gold" href="<?= e(url('shop')) ?>">Acheter maintenant&nbsp;→</a>
            <a class="btn btn-outline-dark" href="<?= e(url('about')) ?>">Notre histoire</a>
        </div>
        <div class="hero-trust">
            <div class="hero-trust-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Livraison partout au Maroc
            </div>
            <div class="hero-trust-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Paiement à la livraison
            </div>
            <div class="hero-trust-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                100 % naturel
            </div>
        </div>
    </div>

    <!-- ── RIGHT: 3D card carousel ── -->
    <div class="crs-stage" id="crs-stage">

        <!-- Prev / Next arrows -->
        <button class="crs-arrow crs-prev" id="crs-prev" aria-label="Précédent">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button class="crs-arrow crs-next" id="crs-next" aria-label="Suivant">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>

        <!-- Cards -->
        <div class="crs-track" id="crs-track">
            <div class="crs-card" data-index="0">
                <div class="crs-card-img">
                    <img src="assets/img/prod-oud.webp" alt="Makhsouse Oud">
                </div>
                <div class="crs-card-info">
                    <span class="crs-card-tag">Oud</span>
                    <span class="crs-card-name">Makhsouse Oud</span>
                    <span class="crs-card-price">890,00 MAD</span>
                </div>
            </div>
            <div class="crs-card" data-index="1">
                <div class="crs-card-img">
                    <img src="assets/img/prod-qasas-red.webp" alt="Qasas Only One">
                </div>
                <div class="crs-card-info">
                    <span class="crs-card-tag">Floral & Rose</span>
                    <span class="crs-card-name">Qasas Only One</span>
                    <span class="crs-card-price">750,00 MAD</span>
                </div>
            </div>
            <div class="crs-card" data-index="2">
                <div class="crs-card-img">
                    <img src="assets/img/prod-qasas-gold.webp" alt="Qasas Hudson">
                </div>
                <div class="crs-card-info">
                    <span class="crs-card-tag">Oud & Ambre</span>
                    <span class="crs-card-name">Qasas Hudson</span>
                    <span class="crs-card-price">820,00 MAD</span>
                </div>
            </div>
        </div>

        <!-- Dot indicators -->
        <div class="crs-dots" id="crs-dots">
            <button class="crs-dot active" data-goto="0"></button>
            <button class="crs-dot" data-goto="1"></button>
            <button class="crs-dot" data-goto="2"></button>
        </div>

    </div><!-- /crs-stage -->

    <!-- Scroll indicator -->
    <div class="hero-scroll">
        <div class="hero-scroll-line"></div>
        <span>Défiler ↓</span>
    </div>

</section>

<script>
(function () {
    var cards     = Array.from(document.querySelectorAll('.crs-card'));
    var dots      = Array.from(document.querySelectorAll('.crs-dot'));
    var total     = cards.length;
    var current   = 0;
    var animating = false;
    var autoTimer;

    /* ── Apply 3D positions based on offset from current ── */
    function render() {
        cards.forEach(function (card, i) {
            var offset = i - current;
            /* wrap around: -1, 0, 1 for 3 cards */
            if (offset > Math.floor(total / 2))  offset -= total;
            if (offset < -Math.floor(total / 2)) offset += total;

            var isCenter = offset === 0;
            var isLeft   = offset === -1;
            var isRight  = offset === 1;
            var isHidden = Math.abs(offset) > 1;

            card.classList.remove('crs-center','crs-left','crs-right','crs-hidden');

            if (isCenter) {
                card.classList.add('crs-center');
            } else if (isLeft) {
                card.classList.add('crs-left');
            } else if (isRight) {
                card.classList.add('crs-right');
            } else {
                card.classList.add('crs-hidden');
            }
        });

        /* update dots */
        dots.forEach(function (dot, i) {
            dot.classList.toggle('active', i === current);
        });
    }

    /* ── Go to a specific slide ── */
    function goTo(idx, dir) {
        if (animating) return;
        animating = true;
        current   = ((idx % total) + total) % total;
        render();
        setTimeout(function () { animating = false; }, 700);
    }

    /* ── Navigation ── */
    document.getElementById('crs-prev').addEventListener('click', function () {
        goTo(current - 1);
        resetTimer();
    });
    document.getElementById('crs-next').addEventListener('click', function () {
        goTo(current + 1);
        resetTimer();
    });
    dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
            goTo(parseInt(dot.getAttribute('data-goto')));
            resetTimer();
        });
    });

    /* ── Click side card → bring to center ── */
    cards.forEach(function (card) {
        card.addEventListener('click', function () {
            var idx = parseInt(card.getAttribute('data-index'));
            if (idx !== current) {
                goTo(idx);
                resetTimer();
            }
        });
    });

    /* ── Auto-advance ── */
    function resetTimer() {
        clearInterval(autoTimer);
        autoTimer = setInterval(function () { goTo(current + 1); }, 5000);
    }

    /* ── Pause on hover ── */
    var stage = document.getElementById('hero-section');
    if (stage) {
        stage.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
        stage.addEventListener('mouseleave', resetTimer);
    }

    /* ── Touch / swipe support ── */
    var touchStartX = 0;
    var stageEl = document.getElementById('crs-stage');
    if (stageEl) {
        stageEl.addEventListener('touchstart', function (e) {
            touchStartX = e.touches[0].clientX;
        }, { passive: true });
        stageEl.addEventListener('touchend', function (e) {
            var diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 40) {
                goTo(diff > 0 ? current + 1 : current - 1);
                resetTimer();
            }
        }, { passive: true });
    }

    /* ── Init ── */
    render();
    resetTimer();
})();
</script>

<!-- ═══════════════════════════════
     ALL SCENTS + CATEGORY CARDS
═══════════════════════════════ -->
<section class="section-sm" style="background:var(--cream-light)">
    <div class="container">
        <div class="allscents-section">

            <div class="allscents-text" style="padding-top:8px">
                <h2>Tous les parfums</h2>
                <p>Découvrez notre collection de parfums naturels inspirés des traditions marocaines.</p>
                <a class="btn btn-outline btn-sm" href="<?= e(url('shop')) ?>"
                   style="color:var(--ink)!important;border-color:var(--ink);font-size:.8rem">Découvrir</a>
            </div>

            <div class="cat-strip">
                <?php foreach ($categories as $cat): ?>
                    <a class="cat-card" href="<?= e(url('shop', ['cat' => $cat['slug']])) ?>">
                        <img src="assets/img/placeholder.svg" alt="<?= e($cat['name']) ?>">
                        <div class="cat-card-overlay">
                            <span><?= e($cat['name']) ?></span>
                            <small><?= (int)$cat['n'] ?> produit<?= (int)$cat['n'] > 1 ? 's' : '' ?></small>
                        </div>
                    </a>
                <?php endforeach; ?>
            </div>

        </div>
    </div>
</section>

<!-- ═══════════════════════════════
     SCENT DUO BANNERS
═══════════════════════════════ -->
<section class="section-sm" style="background:var(--cream)">
    <div class="container">
        <p style="text-align:center;color:var(--muted);font-size:.95rem;margin-bottom:20px">
            Un parfum unique qui vous démarque à chaque occasion
        </p>
        <div class="scent-duo">
            <div class="scent-banner">
                <img src="assets/img/placeholder.svg" alt="Parfum délicat">
                <div class="scent-banner-overlay" style="background:linear-gradient(to top,rgba(10,30,15,.8),rgba(0,0,0,.2) 60%,transparent)">
                    <h3>Parfum délicat</h3>
                    <a class="btn btn-outline btn-sm" href="<?= e(url('shop', ['cat' => 'musk'])) ?>">Acheter</a>
                </div>
            </div>
            <div class="scent-banner">
                <img src="assets/img/placeholder.svg" alt="Parfum envoûtant">
                <div class="scent-banner-overlay" style="background:linear-gradient(to top,rgba(30,10,10,.8),rgba(0,0,0,.2) 60%,transparent)">
                    <h3>Parfum envoûtant</h3>
                    <a class="btn btn-outline btn-sm" href="<?= e(url('shop', ['cat' => 'oud'])) ?>">Acheter</a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ═══════════════════════════════
     PROMO BANNER
═══════════════════════════════ -->
<section class="section-sm">
    <div class="container">
        <div class="promo-banner">
            <div class="promo-content">
                <div class="promo-eyebrow">Eau de Parfum</div>
                <h2>Parfums d'exception</h2>
                <p>Conçus pour laisser une impression durable — un luxe authentique créé pour vous.</p>
                <a class="btn btn-gold" href="<?= e(url('shop')) ?>">Commander maintenant</a>
            </div>
        </div>
    </div>
</section>

<!-- ═══════════════════════════════
     FLASH SALE
═══════════════════════════════ -->
<section class="section" style="background:var(--cream-light)">
    <div class="container">
        <div class="section-title">
            <div class="flash-sale-label">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                Offres spéciales
            </div>
            <h2>Produits en vedette</h2>
            <div class="divider"><span>✦</span></div>
        </div>

        <div class="products-grid">
            <?php foreach ($flashSale as $i => $p): ?>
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
                               style="background:var(--dark);color:#fff!important;border-radius:6px;text-align:center">Voir le produit</a>
                        </div>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>

        <div style="text-align:center;margin-top:32px">
            <a class="btn btn-gold" href="<?= e(url('shop')) ?>">Voir tous les produits</a>
        </div>
    </div>
</section>

<!-- ═══════════════════════════════
     STYLE GRID
═══════════════════════════════ -->
<section class="section-sm" style="background:var(--cream)">
    <div class="container">
        <div class="section-title">
            <h2>Quel style vous inspire ?</h2>
            <div class="divider"><span>✦</span></div>
        </div>
        <div class="style-grid">
            <?php for ($i = 0; $i < 4; $i++): ?>
                <div class="style-grid-item">
                    <img src="assets/img/placeholder.svg" alt="style <?= $i+1 ?>" loading="lazy">
                    <div class="style-grid-center">Explorer</div>
                </div>
            <?php endfor; ?>
        </div>
    </div>
</section>

<!-- ═══════════════════════════════
     FEATURED PRODUCTS
═══════════════════════════════ -->
<?php if ($featured): ?>
<section class="section" style="background:var(--cream-light)">
    <div class="container">
        <div class="section-title">
            <h2>Sélection du moment</h2>
            <div class="divider"><span>✦</span></div>
            <p>Soigneusement choisis pour chaque goût</p>
        </div>
        <div class="products-grid">
            <?php foreach ($featured as $p): ?>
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
<?php endif; ?>

<?php require ROOT_DIR . '/includes/footer.php'; ?>
