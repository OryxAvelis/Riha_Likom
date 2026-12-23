<?php if (!defined('RIHA')) { http_response_code(403); exit; }
$cartCount   = array_sum(cart());
$currentPage = $_GET['page'] ?? 'home';
$isAr        = is_ar();
$htmlLang    = $isAr ? 'ar' : 'fr';
$htmlDir     = $isAr ? ' dir="rtl"' : '';

// Build switch URLs — keep all current GET params, just change lang
$switchToAr  = 'index.php?' . http_build_query(array_merge(array_diff_key($_GET, ['lang'=>'']), ['lang'=>'ar']));
$switchToFr  = 'index.php?' . http_build_query(array_merge(array_diff_key($_GET, ['lang'=>'']), ['lang'=>'fr']));
?>
<!DOCTYPE html>
<html lang="<?= $htmlLang ?>"<?= $htmlDir ?>>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($pageTitle ?? SITE_NAME) ?> | <?= e(SITE_NAME) ?></title>
<meta name="description" content="<?= e(SITE_TAGLINE) ?> — Oud, ambre, musc et fleurs livrés partout au Maroc.">
<link rel="stylesheet" href="assets/css/style.css">
<?php if ($isAr): ?>
<style>
    body { direction: rtl; text-align: right; }
    .hero-left { align-items: flex-end; text-align: right; }
    .hero-subtitle { border-left: none; border-right: 2px solid var(--gold); padding-left: 0; padding-right: 16px; }
    .site-nav { justify-self: end; }
    .header-icons { justify-content: flex-start; }
    .footer-grid { direction: rtl; }
</style>
<?php endif; ?>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Inter:wght@300;400;500;600&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>

<!-- Topbar -->
<div class="topbar">
    <?= t(
        'Livraison gratuite dès ' . money(FREE_DELIVERY_THRESHOLD) . '&nbsp;&nbsp;|&nbsp;&nbsp;Échantillon offert à chaque commande',
        'توصيل مجاني من ' . number_format(FREE_DELIVERY_THRESHOLD, 0, ',', ' ') . ' درهم&nbsp;&nbsp;|&nbsp;&nbsp;عينة مجانية مع كل طلب'
    ) ?>
</div>

<!-- Header -->
<header class="site-header">
    <div class="header-inner">

        <!-- Nav -->
        <nav class="site-nav">
            <a href="<?= e(url('home')) ?>"    class="<?= $currentPage === 'home'    ? 'active' : '' ?>"><?= t('Accueil',   'الرئيسية') ?></a>
            <a href="<?= e(url('shop')) ?>"    class="<?= $currentPage === 'shop'    ? 'active' : '' ?>"><?= t('Boutique',  'المتجر') ?></a>
            <a href="<?= e(url('about')) ?>"   class="<?= $currentPage === 'about'   ? 'active' : '' ?>"><?= t('À propos',  'من نحن') ?></a>
            <a href="<?= e(url('contact')) ?>" class="<?= $currentPage === 'contact' ? 'active' : '' ?>"><?= t('Contact',   'اتصل بنا') ?></a>
        </nav>

        <!-- Logo center -->
        <a class="brand" href="<?= e(url('home')) ?>">
            <span class="brand-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
                    <path d="M24 4v40M4 24h40M9.9 9.9l28.2 28.2M9.9 38.1L38.1 9.9"/>
                    <path d="M24 4l4 5-4 5-4-5zM24 34l4 5-4 5-4-5zM4 24l5-4 5 4-5 4zM34 24l5-4 5 4-5 4z"/>
                    <circle cx="24" cy="24" r="5.5"/>
                </svg>
            </span>
            <span class="brand-name">Riha <span>Likom</span></span>
            <span class="brand-sub"><?= t('Parfums marocains', 'عطور مغربية') ?></span>
        </a>

        <!-- Icons right -->
        <div class="header-icons">

            <!-- Search -->
            <a href="<?= e(url('shop')) ?>" title="<?= t('Rechercher', 'بحث') ?>">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </a>

            <!-- Cart -->
            <a href="<?= e(url('cart')) ?>" title="<?= t('Panier', 'السلة') ?>" style="position:relative">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                <?php if ($cartCount > 0): ?>
                    <span class="cart-count"><?= (int)$cartCount ?></span>
                <?php endif; ?>
            </a>

            <!-- Language switcher — real links -->
            <div class="lang-switch">
                <?php if ($isAr): ?>
                    <a href="<?= e($switchToFr) ?>" title="Français">FR</a>
                    <span class="sep">|</span>
                    <strong>AR</strong>
                <?php else: ?>
                    <strong>FR</strong>
                    <span class="sep">|</span>
                    <a href="<?= e($switchToAr) ?>" title="العربية">AR</a>
                <?php endif; ?>
            </div>

            <!-- Mobile menu toggle -->
            <button class="mobile-menu-btn" onclick="document.querySelector('.site-nav').classList.toggle('open')" aria-label="Menu">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>

        </div>

    </div>
</header>

<main>
<?php foreach (flash_take() as $flash): ?>
    <div class="container" style="padding-top:12px">
        <div class="flash <?= e($flash['type']) ?>"><?= e($flash['message']) ?></div>
    </div>
<?php endforeach; ?>
