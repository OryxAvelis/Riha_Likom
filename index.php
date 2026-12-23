<?php
declare(strict_types=1);

define('RIHA', true);

require __DIR__ . '/config.php';
require ROOT_DIR . '/includes/db.php';
require ROOT_DIR . '/includes/functions.php';

session_set_cookie_params([
    'httponly' => true,
    'samesite' => 'Lax',
    'secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'),
]);
session_start();

// ── Language switch ──────────────────────────────────
if (isset($_GET['lang']) && in_array($_GET['lang'], ['fr', 'ar'], true)) {
    $_SESSION['lang'] = $_GET['lang'];
    // redirect back without the lang param to keep URLs clean
    $params = $_GET;
    unset($params['lang']);
    $qs = http_build_query($params);
    header('Location: index.php' . ($qs ? '?' . $qs : ''));
    exit;
}

$pages = [
    'home'     => 'home.php',
    'shop'     => 'shop.php',
    'product'  => 'product.php',
    'cart'     => 'cart.php',
    'checkout' => 'checkout.php',
    'order'    => 'order.php',
    'about'    => 'about.php',
    'contact'  => 'contact.php',
    'info'     => 'info.php',
];

$page = $_GET['page'] ?? 'home';
if (!preg_match('/^[a-z]+$/', $page) || !isset($pages[$page])) {
    http_response_code(404);
    $page = 'notfound';
}
if ($page === 'notfound') {
    http_response_code(404);
    $pageTitle = 'Page introuvable';
    require ROOT_DIR . '/includes/header.php';
    echo '<section class="section"><div class="container" style="text-align:center;padding:60px 0">'
       . '<h1 style="font-size:4rem;font-weight:800;color:var(--gold)">404</h1>'
       . '<p style="font-size:1.1rem;color:var(--muted);margin:12px 0 28px">La page que vous recherchez est introuvable.</p>'
       . '<a class="btn btn-gold" href="' . e(url('home')) . '">Retour à l\'accueil</a>'
       . '</div></section>';
    require ROOT_DIR . '/includes/footer.php';
    exit;
}

require ROOT_DIR . '/pages/' . $pages[$page];
