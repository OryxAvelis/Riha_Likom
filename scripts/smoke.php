<?php
/**
 * End-to-end smoke test against the running dev server (php -S localhost:8000).
 * Usage: php scripts/smoke.php
 */
$base   = 'http://localhost:8000/';
$cookie = null;

function request(string $url, ?array $post = null): array
{
    global $cookie;
    $opts = ['http' => [
        'method'        => $post ? 'POST' : 'GET',
        'header'        => "Connection: close\r\n"
            . ($cookie ? "Cookie: $cookie\r\n" : '')
            . ($post ? "Content-Type: application/x-www-form-urlencoded\r\n" : ''),
        'content'       => $post ? http_build_query($post) : null,
        'ignore_errors' => true,
        'timeout'       => 15,
    ]];
    $ctx  = stream_context_create($opts);
    $body = file_get_contents($url, false, $ctx);
    foreach ($http_response_header ?? [] as $h) {
        if (preg_match('#^HTTP/\S+\s+(\d+)#', $h, $m)) $GLOBALS['last_status'] = (int)$m[1];
        if (preg_match('#^Set-Cookie:\s*PHPSESSID=([a-z0-9,-]+)#i', $h, $m)) {
            $GLOBALS['sess'] = $m[1];
            $GLOBALS['cookie'] = $cookie = 'PHPSESSID=' . $m[1];
        }
    }
    return [$GLOBALS['last_status'] ?? 0, (string)$body];
}

$results = [];
$check = function (string $label, bool $ok) use (&$results) {
    $results[] = [$label, $ok];
};

// ── Public pages ────────────────────────────────────────
[$st, $body] = request($base . 'index.php?page=home');
$check('home 200',           $st === 200);
$check('home shows brand',   strpos($body, 'Riha') !== false);
$check('home shows featured', strpos($body, 'Produits en vedette') !== false);

[$st, $body] = request($base . 'index.php?page=shop&cat=oud');
$check('shop category filter', $st === 200 && strpos($body, 'Notre boutique') !== false);

[$st, $body] = request($base . 'index.php?page=shop&q=musc');
$check('shop search', $st === 200 && strpos($body, 'Musc') !== false);

[$st, $body] = request($base . 'index.php?page=product&id=1');
$check('product page', $st === 200 && strpos($body, 'Ajouter au panier') !== false);
preg_match('/name="csrf" value="([0-9a-f]+)"/', $body, $m);
$csrf = $m[1] ?? '';
$check('csrf token present', $csrf !== '');

// ── Cart & checkout ─────────────────────────────────────
[$st, $body] = request($base . 'index.php?page=cart', ['action' => 'add', 'product_id' => 1, 'qty' => 2, 'csrf' => $csrf]);
[$st, $body] = request($base . 'index.php?page=cart');
$check('cart lists product', $st === 200 && strpos($body, 'Produit') !== false);
$check('cart totals',        strpos($body, 'Total') !== false);

[$st, $body] = request($base . 'index.php?page=checkout', [
    'customer_name' => 'Jean Dupont',
    'phone'         => '0600112233',
    'city'          => 'Casablanca',
    'address'       => '12 rue Mohammed V, Casablanca',
    'notes'         => '',
    'csrf'          => $csrf,
]);
$check('checkout accepted', $st === 200 && strpos($body, 'Merci') !== false);

// ── CSRF guard ───────────────────────────────────────────
[$st] = request($base . 'index.php?page=cart', ['action' => 'clear']);
$check('csrf rejects unsigned post', $st === 403);

// ── Admin ────────────────────────────────────────────────
[$st, $body] = request($base . 'admin/index.php');
preg_match('/name="csrf" value="([0-9a-f]+)"/', $body, $m);
$adminCsrf = $m[1] ?? '';
[$st, $body] = request($base . 'admin/index.php', ['username' => 'admin', 'password' => 'admin123', 'csrf' => $adminCsrf]);
$check('admin login redirects', in_array($st, [200, 302], true));
[$st, $body] = request($base . 'admin/dashboard.php');
$check('admin dashboard',      $st === 200 && strpos($body, "Vue d'ensemble") !== false);
[$st, $body] = request($base . 'admin/products.php');
$check('admin products page',  $st === 200 && strpos($body, 'Ajouter un produit') !== false);
[$st, $body] = request($base . 'admin/orders.php');
$check('admin orders show new order', $st === 200 && strpos($body, 'Jean Dupont') !== false);

// ── Security ─────────────────────────────────────────────
[$st, $body] = request($base . 'config.php');
$check('config.php refuses direct access', $st === 403 && strpos($body, 'Direct access') !== false);

// ── Summary ──────────────────────────────────────────────
$pass = $fail = 0;
foreach ($results as [$label, $ok]) {
    echo ($ok ? 'PASS ' : 'FAIL '), $label, PHP_EOL;
    $ok ? $pass++ : $fail++;
}
echo "passed=$pass failed=$fail", PHP_EOL;
exit($fail ? 1 : 0);
