<?php
/**
 * Riha Likom - configuration
 * This is the ONLY file you need to edit when deploying to InfinityFree.
 */

// --- Database (local XAMPP) ---
define('DB_HOST', '127.0.0.1');
define('DB_NAME', 'riha_likom');
define('DB_USER', 'riha_user');
define('DB_PASS', 'riha_pass_2025');

// --- InfinityFree (uncomment when deploying) ---
// define('DB_HOST', 'sql105.infinityfree.com');
// define('DB_NAME', 'if0_42485065_ri7a_likom');
// define('DB_USER', 'if0_42485065');
// define('DB_PASS', '2NRK6VCVX1E8ci');

// --- InfinityFree (uncomment when deploying) ---
// define('DB_HOST', 'sqlXXX.infinityfree.com');
// define('DB_NAME', 'if0_12345678_riha_likom');
// define('DB_USER', 'if0_12345678');
// define('DB_PASS', 'your-infinityfree-db-password');

// --- Site ---
define('SITE_NAME',    'Riha Likom');
define('SITE_TAGLINE', 'Parfums marocains authentiques');
define('CURRENCY',     'MAD');
define('WHATSAPP_NUMBER', '212600000000');      // digits only, country code first
define('CONTACT_PHONE',   '+212 6 00 00 00 00');
define('CONTACT_EMAIL',   'contact@rihalikom.ma');
define('DELIVERY_FEE', 30);                    // MAD, 0 to disable
define('FREE_DELIVERY_THRESHOLD', 500);        // MAD, set to 0 to disable threshold

// Social links are optional. Leave them empty until the real profiles exist.
define('INSTAGRAM_URL', '');
define('FACEBOOK_URL', '');
define('TIKTOK_URL', '');

// --- Paths ---
define('ROOT_DIR',    __DIR__);
define('UPLOAD_DIR',  ROOT_DIR . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . 'products');
define('UPLOAD_PATH', 'uploads/products');

if (!defined('RIHA')) {
    http_response_code(403);
    exit('Direct access is not allowed.');
}
