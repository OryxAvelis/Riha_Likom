<?php
declare(strict_types=1);

if (!defined('RIHA')) {
    define('RIHA', true);
    require dirname(__DIR__) . '/config.php';
    require ROOT_DIR . '/includes/db.php';
    require ROOT_DIR . '/includes/functions.php';

    session_set_cookie_params([
        'httponly' => true,
        'samesite' => 'Lax',
        'secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'),
    ]);
    session_start();

    $script = basename($_SERVER['SCRIPT_NAME']);
    if ($script !== 'index.php' && empty($_SESSION['admin_id'])) {
        header('Location: index.php');
        exit;
    }
}

/* ── Page shell helpers ─────────────────────────── */

function _admin_page(): string
{
    return basename($_SERVER['SCRIPT_NAME'], '.php');
}

function admin_header(string $title, bool $hasActionBar = false): void
{
    $page     = _admin_page();
    $loggedIn = !empty($_SESSION['admin_id']);
    $user     = e($_SESSION['admin_username'] ?? 'Admin');
    $initials = strtoupper(substr($user, 0, 2));
    $newOrders = 0;
    if ($loggedIn) {
        try {
            $newOrders = (int)db()->query("SELECT COUNT(*) FROM orders WHERE status='new'")->fetchColumn();
        } catch (Throwable $_) {}
    }

    echo '<!DOCTYPE html>'
       . '<html lang="fr">'
       . '<head>'
       . '<meta charset="UTF-8">'
       . '<meta name="viewport" content="width=device-width, initial-scale=1">'
       . '<title>' . e($title) . ' — Administration</title>'
       . '<link rel="stylesheet" href="../assets/css/admin.css">'
       . '<link rel="preconnect" href="https://fonts.googleapis.com">'
       . '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">'
       . '</head>'
       . '<body>';

    if (!$loggedIn) {
        // Login page — no shell
        echo '<div class="a-login-wrap">';
        return;
    }

    echo '<div class="a-shell">';

    // ── Sidebar ──────────────────────────────────
    echo '<aside class="a-sidebar" id="sidebar">';
    echo '<a class="a-sidebar-logo" href="../index.php?page=home">'
       .   '<div class="a-sidebar-logo-mark">RL</div>'
       .   '<span class="a-sidebar-logo-name">Riha <span>Likom</span></span>'
       .   '<button class="a-sidebar-toggle" onclick="toggleSidebar()" title="Fermer">✕</button>'
       . '</a>';

    echo '<nav class="a-nav">';
    echo '<span class="a-nav-section">Menu principal</span>';

    $navItems = [
        ['dashboard', 'dashboard.php', 'Vue d\'ensemble',
         '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
         0],
        ['products', 'products.php', 'Produits',
         '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
         0],
        ['orders', 'orders.php', 'Commandes',
         '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>',
         $newOrders],
    ];

    foreach ($navItems as [$key, $href, $label, $icon, $badge]) {
        $active = ($page === $key) ? ' active' : '';
        echo '<a class="a-nav-item' . $active . '" href="' . $href . '">'
           . $icon . $label;
        if ($badge > 0) {
            echo '<span class="a-nav-badge">' . (int)$badge . '</span>';
        }
        echo '</a>';
    }

    echo '<span class="a-nav-section" style="margin-top:8px">Paramètres</span>';
    echo '<a class="a-nav-item' . ($page === 'settings' ? ' active' : '') . '" href="settings.php">'
       . '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>'
       . 'Paramètres</a>';
    echo '</nav>';

    echo '<div class="a-sidebar-footer">'
       . '<div class="a-sidebar-status">Boutique en ligne active</div>'
       . '</div>';
    echo '</aside>';

    // ── Topbar ───────────────────────────────────
    echo '<div class="a-topbar">'
       . '<button class="a-btn a-btn-ghost a-btn-icon" style="display:none" id="mob-menu-btn" onclick="toggleSidebar()">'
       .   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>'
       . '</button>'
       . '<div class="a-topbar-search">'
       .   '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
       .   '<input type="search" placeholder="Rechercher des produits...">'
       . '</div>'
       . '<div class="a-topbar-actions">'
       .   '<a href="../index.php?page=home" class="a-icon-btn" title="Voir le site">'
       .     '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
       .   '</a>'
       .   '<div class="a-icon-btn" title="Notifications">'
       .     '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>'
       .     ($newOrders > 0 ? '<span class="a-notif-dot"></span>' : '')
       .   '</div>'
       .   '<a href="logout.php" class="a-user-chip" title="Déconnexion">'
       .     '<div class="a-avatar">' . $initials . '</div>'
       .     '<div class="a-user-info">'
       .       '<div class="a-user-name">' . $user . ' Admin</div>'
       .       '<div class="a-user-role">Administrateur</div>'
       .     '</div>'
       .   '</a>'
       . '</div>'
       . '</div>';

    // ── Main ─────────────────────────────────────
    $mainClass = 'a-main' . ($hasActionBar ? ' has-action-bar' : '');
    echo '<main class="' . $mainClass . '">';

    // Flash messages
    foreach (flash_take() as $flash) {
        $icon = $flash['type'] === 'ok'
            ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
            : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
        echo '<div class="a-flash ' . e($flash['type']) . '">' . $icon . e($flash['message']) . '</div>';
    }
}

function admin_footer(): void
{
    $loggedIn = !empty($_SESSION['admin_id']);
    echo '</main>';          // close a-main
    if ($loggedIn) {
        echo '</div>';       // close a-shell
    } else {
        echo '</div>';       // close a-login-wrap
    }
    echo '<script>
function toggleSidebar(){
    document.getElementById("sidebar").classList.toggle("open");
}
// show mobile menu button on small screens
if(window.innerWidth<=768){
    var btn=document.getElementById("mob-menu-btn");
    if(btn) btn.style.display="flex";
}
// drag-over dropzone
document.querySelectorAll(".a-dropzone").forEach(function(z){
    z.addEventListener("dragover",function(e){e.preventDefault();z.classList.add("dragover");});
    z.addEventListener("dragleave",function(){z.classList.remove("dragover");});
    z.addEventListener("drop",function(e){e.preventDefault();z.classList.remove("dragover");
        var f=e.dataTransfer.files[0];
        if(f){var inp=z.querySelector("input[type=file]");if(inp){var dt=new DataTransfer();dt.items.add(f);inp.files=dt.files;showThumb(inp);}}
    });
    var inp=z.querySelector("input[type=file]");
    if(inp) inp.addEventListener("change",function(){showThumb(inp);});
});
function showThumb(inp){
    if(!inp.files||!inp.files[0]) return;
    var reader=new FileReader();
    reader.onload=function(e){
        var prev=inp.closest(".a-dropzone").parentNode.querySelector(".a-img-preview");
        if(prev){prev.innerHTML=\'<div class="a-img-thumb"><img src="\'+e.target.result+\'" alt=""><button type="button" class="a-img-remove" onclick="this.parentNode.parentNode.innerHTML=\'\'">✕</button></div>\';}
    };
    reader.readAsDataURL(inp.files[0]);
}
// char counter for description
var desc=document.getElementById("description");
var cnt=document.getElementById("desc-count");
if(desc&&cnt){
    cnt.textContent=desc.value.length+"/600";
    desc.addEventListener("input",function(){cnt.textContent=desc.value.length+"/600";});
}
// publish status note
var radios=document.querySelectorAll("input[name=publish_status]");
var note=document.getElementById("status-note");
if(note) radios.forEach(function(r){r.addEventListener("change",function(){
    note.textContent=r.value==="published"?"Ce produit sera visible par les clients.":"Ce produit sera enregistré en privé et ne sera pas visible par les clients.";
});});
</script>'
   . '</body></html>';
}

/* ── Upload helpers ─────────────────────────────── */

function admin_store_upload(array $file): ?string
{
    if (!isset($file['tmp_name']) || $file['error'] === UPLOAD_ERR_NO_FILE) return null;
    if ($file['error'] !== UPLOAD_ERR_OK) throw new RuntimeException('Échec du téléchargement de l\'image.');
    if ($file['size'] > 3 * 1024 * 1024) throw new RuntimeException('L\'image dépasse 3 Mo.');
    $finfo   = new finfo(FILEINFO_MIME_TYPE);
    $mime    = $finfo->file($file['tmp_name']);
    $allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
    if (!isset($allowed[$mime])) throw new RuntimeException('Format non supporté (JPG, PNG ou WebP uniquement).');
    if (!is_dir(UPLOAD_DIR)) mkdir(UPLOAD_DIR, 0755, true);
    $name = bin2hex(random_bytes(12)) . '.' . $allowed[$mime];
    if (!move_uploaded_file($file['tmp_name'], UPLOAD_DIR . DIRECTORY_SEPARATOR . $name))
        throw new RuntimeException('Impossible de sauvegarder l\'image.');
    return $name;
}

function admin_delete_image(?string $image): void
{
    if ($image && $image !== '' && $image !== '.' && $image !== '..'
        && strpos($image, '/') === false && strpos($image, '\\') === false) {
        $path = UPLOAD_DIR . DIRECTORY_SEPARATOR . $image;
        if (is_file($path)) @unlink($path);
    }
}
