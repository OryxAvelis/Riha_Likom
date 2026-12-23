<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';

if (!empty($_SESSION['admin_id'])) { header('Location: dashboard.php'); exit; }

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $username = trim((string)($_POST['username'] ?? ''));
    $password = (string)($_POST['password'] ?? '');
    $stmt = db()->prepare('SELECT id, password_hash FROM admins WHERE username = ?');
    $stmt->execute([$username]);
    $admin = $stmt->fetch();
    if ($admin && password_verify($password, $admin['password_hash'])) {
        session_regenerate_id(true);
        $_SESSION['admin_id']       = (int)$admin['id'];
        $_SESSION['admin_username'] = $username;
        header('Location: dashboard.php');
        exit;
    }
    $error = 'Identifiant ou mot de passe incorrect.';
}

admin_header('Connexion');
?>
<div class="a-login-box">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:24px">
        <div class="a-avatar" style="width:40px;height:40px;border-radius:10px;font-size:16px">RL</div>
        <div>
            <div style="font-weight:700;font-size:1rem">Riha <span style="color:var(--a-orange)">Likom</span></div>
            <div style="font-size:.72rem;color:var(--a-muted)">Espace administration</div>
        </div>
    </div>
    <h1>Connexion</h1>
    <p>Accédez à votre tableau de bord.</p>

    <?php if ($error): ?>
        <div class="a-flash err">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <?= e($error) ?>
        </div>
    <?php endif; ?>

    <form method="post">
        <?= csrf_field() ?>
        <div class="a-login-field">
            <label for="username">Nom d'utilisateur</label>
            <input id="username" name="username" required autofocus autocomplete="username">
        </div>
        <div class="a-login-field">
            <label for="password">Mot de passe</label>
            <input id="password" name="password" type="password" required autocomplete="current-password">
        </div>
        <button class="a-btn a-btn-primary" type="submit" style="width:100%;margin-top:8px;padding:10px">
            Se connecter
        </button>
    </form>
</div>
<?php admin_footer(); ?>
