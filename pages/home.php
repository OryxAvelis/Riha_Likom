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
     HERO — Orbital product showcase
═══════════════════════════════ -->
<section class="hero" id="hero-orbital">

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
                <?= t('Sélection authentique', 'اختيار أصيل') ?>
            </div>
        </div>
    </div>

    <!-- ── RIGHT: orbital showcase ── -->
    <div class="orb-stage" id="orb-stage">

        <!-- Decorative rings (CSS animated, no JS) -->
        <div class="orb-ring orb-ring-1"></div>
        <div class="orb-ring orb-ring-2"></div>
        <div class="orb-ring-3"></div>

        <!-- Orbit cards — positioned purely by JS sin/cos, never rotated -->
        <div class="orb-card" id="orb-card-0">
            <img src="assets/img/prod-qasas-red.webp" alt="Qasas Only One">
            <span class="orb-card-name">Qasas Only One</span>
        </div>
        <div class="orb-card" id="orb-card-1">
            <img src="assets/img/prod-qasas-gold.webp" alt="Qasas Hudson">
            <span class="orb-card-name">Qasas Hudson</span>
        </div>

        <!-- Center card — fixed in place, content swaps -->
        <div class="orb-center" id="orb-center">
            <div class="orb-center-img">
                <img id="orb-center-img" src="assets/img/prod-oud.webp" alt="Makhsouse Oud">
            </div>
            <div class="orb-center-info">
                <span class="orb-tag"   id="orb-center-tag">Oud</span>
                <span class="orb-name"  id="orb-center-name">Makhsouse Oud</span>
                <span class="orb-price" id="orb-center-price">890,00 MAD</span>
                <a href="<?= e(url('shop')) ?>" class="btn btn-gold" style="margin-top:10px;font-size:.75rem;padding:8px 20px;letter-spacing:.06em">Voir le produit</a>
            </div>
        </div>

    </div><!-- /orb-stage -->

    <!-- Scroll indicator -->
    <div class="hero-scroll">
        <div class="hero-scroll-line"></div>
        <span>Défiler ↓</span>
    </div>

</section>

<script>
(function () {
    /* ── Products ── */
    var products = [
        { id: 1, img: 'assets/img/prod-oud.webp',        name: 'Makhsouse Oud',  tag: 'Oud',          price: '890,00 MAD' },
        { id: 2, img: 'assets/img/prod-qasas-red.webp',  name: 'Qasas Only One', tag: 'Floral & Rose', price: '750,00 MAD' },
        { id: 3, img: 'assets/img/prod-qasas-gold.webp', name: 'Qasas Hudson',   tag: 'Oud & Ambre',   price: '820,00 MAD' }
    ];

    /* ── State ── */
    var centerIdx = 0;
    var angle     = 0;        // current orbit angle in radians
    var speed     = 0.004;    // radians per frame (~14°/sec)
    var rafId;
    var autoTimer;
    var animating = false;

    /* ── Elements ── */
    var stage      = document.getElementById('orb-stage');
    var centerEl   = document.getElementById('orb-center');
    var centerImg  = document.getElementById('orb-center-img');
    var centerName = document.getElementById('orb-center-name');
    var centerTag  = document.getElementById('orb-center-tag');
    var centerPrice= document.getElementById('orb-center-price');
    var cards      = [
        document.getElementById('orb-card-0'),
        document.getElementById('orb-card-1')
    ];

    /* ── Orbit radius: 56% of the smaller dimension, minimum 180px ── */
    function getR() {
        return Math.max(160, Math.min(stage.offsetWidth, stage.offsetHeight) * 0.38);
    }

    /* ── Place the two orbit cards using sin/cos — never rotated ── */
    function placeCards() {
        if (!stage) return;
        var cx = stage.offsetWidth  / 2;
        var cy = stage.offsetHeight / 2;
        var r  = getR();
        /* cards are 180° apart so they're always on opposite sides */
        for (var i = 0; i < 2; i++) {
            var a = angle + i * Math.PI;   // 0° and 180°
            var x = cx + r * Math.cos(a);
            var y = cy + r * Math.sin(a);
            /* translate(-50%,-50%) keeps the card centered on (x,y) */
            cards[i].style.left      = x + 'px';
            cards[i].style.top       = y + 'px';
            cards[i].style.transform = 'translate(-50%, -50%)';
        }
    }

    /* ── Animation loop ── */
    function loop() {
        angle += speed;
        placeCards();
        rafId = requestAnimationFrame(loop);
    }

    /* ── Swap the center product ── */
    function swapCenter(newIdx) {
        if (animating || newIdx === centerIdx) return;
        animating = true;
        centerIdx = newIdx;
        var p = products[newIdx];

        centerEl.classList.add('orb-center-out');
        setTimeout(function () {
            centerImg.src           = p.img;
            centerImg.alt           = p.name;
            centerName.textContent  = p.name;
            centerTag.textContent   = p.tag;
            centerPrice.textContent = p.price;
            var centerLink = centerEl.querySelector('a');
            if (centerLink) centerLink.href = 'index.php?page=product&id=' + p.id;

            /* update the two orbit cards with the other two products */
            var others = [];
            for (var i = 0; i < products.length; i++) {
                if (i !== newIdx) others.push(products[i]);
            }
            cards[0].querySelector('img').src                = others[0].img;
            cards[0].querySelector('.orb-card-name').textContent = others[0].name;
            cards[1].querySelector('img').src                = others[1].img;
            cards[1].querySelector('.orb-card-name').textContent = others[1].name;

            centerEl.classList.remove('orb-center-out');
            centerEl.classList.add('orb-center-in');
            setTimeout(function () {
                centerEl.classList.remove('orb-center-in');
                animating = false;
            }, 600);
        }, 340);
    }

    /* ── Auto-advance every 5 s ── */
    function advance() {
        swapCenter((centerIdx + 1) % products.length);
    }
    function resetAutoTimer() {
        clearInterval(autoTimer);
        autoTimer = setInterval(advance, 5000);
    }

    /* ── Click orbit card → bring to center ── */
    cards.forEach(function (card) {
        card.addEventListener('click', function () {
            var src = card.querySelector('img').src;
            for (var i = 0; i < products.length; i++) {
                if (src.indexOf(products[i].img.split('/').pop().split('.')[0]) !== -1 && i !== centerIdx) {
                    swapCenter(i);
                    resetAutoTimer();
                    break;
                }
            }
        });
    });

    /* ── Hover: pause auto-swap, orbit keeps spinning ── */
    var hero = document.getElementById('hero-orbital');
    if (hero) {
        hero.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
        hero.addEventListener('mouseleave', resetAutoTimer);
    }

    /* ── Init ── */
    swapCenter(0);
    loop();
    resetAutoTimer();
    window.addEventListener('resize', placeCards);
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
