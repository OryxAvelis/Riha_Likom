<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';

$changed = false;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $username = trim((string)($_POST['username'] ?? $_SESSION['admin_username']));
    $newPw  = (string)($_POST['new_password'] ?? '');
    $confirm = (string)($_POST['confirm_password'] ?? '');
    if ($username === '' || mb_strlen($username) > 60) {
        flash_set('err', 'Identifiant administrateur invalide.');
    } elseif ($newPw !== '' && mb_strlen($newPw) < 8) {
        flash_set('err', 'Le mot de passe doit contenir au moins 8 caractères.');
    } elseif ($newPw !== '' && $newPw !== $confirm) {
        flash_set('err', 'Les deux mots de passe ne correspondent pas.');
    } else {
        try {
            db()->prepare('UPDATE admins SET username = ? WHERE id = ?')
                ->execute([$username, $_SESSION['admin_id']]);
            if ($newPw !== '') {
                $hash = password_hash($newPw, PASSWORD_DEFAULT);
                db()->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')
                    ->execute([$hash, $_SESSION['admin_id']]);
            }
            $_SESSION['admin_username'] = $username;
            flash_set('ok', 'Informations administrateur mises à jour.');
        } catch (Throwable $t) {
            flash_set('err', 'Cet identifiant est déjà utilisé.');
        }
    }
    header('Location: settings.php');
    exit;
}

admin_header('Paramètres');
?>

<div class="a-page-head">
    <div>
        <h1>Paramètres</h1>
        <p>Gérez votre compte administrateur.</p>
    </div>
</div>

<div class="a-form-layout" style="grid-template-columns:1fr 300px">
    <div class="a-card">
        <div class="a-card-head"><h2>Changer le mot de passe</h2></div>
        <div class="a-card-body">
            <form method="post">
                <?= csrf_field() ?>
                <div class="a-field">
                    <label for="username">Identifiant administrateur <span class="req">*</span></label>
                    <input id="username" name="username" type="text" class="a-input"
                           value="<?= e($_SESSION['admin_username'] ?? 'admin') ?>" required maxlength="60">
                </div>
                <div class="a-field">
                    <label for="new_password">Nouveau mot de passe <span class="req">*</span></label>
                    <input id="new_password" name="new_password" type="password" class="a-input"
                           placeholder="8 caractères minimum" required minlength="8">
                </div>
                <div class="a-field" style="margin-top:14px">
                    <label for="confirm_password">Confirmer le mot de passe <span class="req">*</span></label>
                    <input id="confirm_password" name="confirm_password" type="password" class="a-input"
                           placeholder="Répétez le mot de passe" required>
                </div>
                <div style="margin-top:18px">
                    <button class="a-btn a-btn-primary" type="submit">Enregistrer le nouveau mot de passe</button>
                </div>
            </form>
        </div>
    </div>

    <div class="a-card">
        <div class="a-card-head"><h2>Infos du compte</h2></div>
        <div class="a-card-body">
            <p style="font-size:.88rem;color:var(--a-muted)">Connecté en tant que :</p>
            <p style="font-weight:600;margin-top:4px"><?= e($_SESSION['admin_username'] ?? 'admin') ?></p>
            <div style="margin-top:16px">
                <a href="logout.php" class="a-btn a-btn-danger a-btn-sm">Se déconnecter</a>
            </div>
        </div>
    </div>
</div>

<?php admin_footer(); ?>
