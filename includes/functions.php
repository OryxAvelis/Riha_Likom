<?php
if (!defined('RIHA')) { http_response_code(403); exit('Direct access is not allowed.'); }

/* ---------- Output helpers ---------- */

function e(?string $value): string
{
    return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
}

/** Format a price in MAD, e.g. 249.5 -> "249,50 MAD" */
function money($amount): string
{
    return number_format((float)$amount, 2, ',', ' ') . ' ' . CURRENCY;
}

/** Build a site URL: index.php?page=shop&cat=oud — defined below with lang support */

function redirect(string $page, array $params = []): void
{
    header('Location: ' . url($page, $params));
    exit;
}

/* ---------- Flash messages ---------- */

function flash_set(string $type, string $message): void
{
    $_SESSION['flash'][] = ['type' => $type, 'message' => $message];
}

function flash_take(): array
{
    $items = $_SESSION['flash'] ?? [];
    unset($_SESSION['flash']);
    return $items;
}

/* ---------- CSRF ---------- */

function csrf_token(): string
{
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

function csrf_field(): string
{
    return '<input type="hidden" name="csrf" value="' . e(csrf_token()) . '">';
}

function csrf_check(): void
{
    if (!hash_equals(csrf_token(), $_POST['csrf'] ?? '')) {
        http_response_code(403);
        exit('Requête invalide. Veuillez réessayer.');
    }
}

/* ---------- Cart ---------- */

function cart(): array
{
    return $_SESSION['cart'] ?? [];
}

function cart_add(int $productId, int $qty = 1): void
{
    $qty = max(1, min(99, $qty));
    $_SESSION['cart'][$productId] = min(99, ($_SESSION['cart'][$productId] ?? 0) + $qty);
}

function cart_set(int $productId, int $qty): void
{
    if ($qty <= 0) {
        unset($_SESSION['cart'][$productId]);
    } else {
        $_SESSION['cart'][$productId] = min(99, $qty);
    }
}

function cart_clear(): void
{
    unset($_SESSION['cart']);
}

function cart_rows(PDO $pdo): array
{
    $rows = [];
    if (cart()) {
        $ids  = array_map('intval', array_keys(cart()));
        $in   = implode(',', array_fill(0, count($ids), '?'));
        $stmt = $pdo->prepare("SELECT id, name, price, image FROM products WHERE id IN ($in)");
        $stmt->execute($ids);
        $products = [];
        foreach ($stmt->fetchAll() as $p) {
            $products[(int)$p['id']] = $p;
        }
        foreach (cart() as $id => $qty) {
            if (isset($products[$id])) {
                $p = $products[$id];
                $rows[] = [
                    'id'       => (int)$p['id'],
                    'name'     => $p['name'],
                    'image'    => $p['image'],
                    'price'    => (float)$p['price'],
                    'qty'      => (int)$qty,
                    'subtotal' => (float)$p['price'] * (int)$qty,
                ];
            }
        }
    }
    return $rows;
}

function cart_subtotal(array $rows): float
{
    return array_sum(array_column($rows, 'subtotal'));
}

function delivery_fee(float $subtotal): float
{
    if (FREE_DELIVERY_THRESHOLD > 0 && $subtotal >= FREE_DELIVERY_THRESHOLD) {
        return 0.0;
    }
    return (float)DELIVERY_FEE;
}

function cart_total(array $rows): float
{
    $subtotal = cart_subtotal($rows);
    return $subtotal + delivery_fee($subtotal);
}

function product_image(?string $image): string
{
    if ($image && preg_match('/^seed-\d+\.svg$/i', $image)) {
        return '';
    }
    if ($image && is_file(ROOT_DIR . '/' . UPLOAD_PATH . '/' . $image)) {
        return UPLOAD_PATH . '/' . rawurlencode($image);
    }
    return 'assets/img/placeholder.svg';
}

function whatsapp_link(string $message = ''): string
{
    return 'https://wa.me/' . WHATSAPP_NUMBER . ($message !== '' ? '?text=' . rawurlencode($message) : '');
}

/* ---------- Language ---------- */

function lang(): string
{
    return $_SESSION['lang'] ?? 'fr';
}

function is_ar(): bool
{
    return lang() === 'ar';
}

/**
 * Returns $fr when language is French, $ar when Arabic.
 * Usage: t('Accueil', 'الرئيسية')
 */
function t(string $fr, string $ar): string
{
    return is_ar() ? $ar : $fr;
}

/** Build a URL preserving the current language */
function url(string $page, array $params = []): string
{
    $base = array_merge(['page' => $page], $params);
    if (lang() === 'ar') {
        $base['lang'] = 'ar';
    }
    return 'index.php?' . http_build_query($base);
}
