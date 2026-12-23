<?php if (!defined('RIHA')) { http_response_code(403); exit; }
$pageTitle = 'Contact';
require ROOT_DIR . '/includes/header.php';
?>

<section class="section">
    <div class="container" style="max-width:640px">
        <div class="section-title">
            <h2>Contactez-nous</h2>
            <div class="divider"><span>✦</span></div>
        </div>
        <ul style="list-style:none;display:flex;flex-direction:column;gap:14px;color:var(--muted);font-size:1rem">
            <li>📞 Téléphone : <a href="tel:<?= e(CONTACT_PHONE) ?>"><?= e(CONTACT_PHONE) ?></a></li>
            <li>✉️ E-mail : <a href="mailto:<?= e(CONTACT_EMAIL) ?>"><?= e(CONTACT_EMAIL) ?></a></li>
            <li>💬 WhatsApp : <a href="<?= e(whatsapp_link()) ?>">Nous écrire</a></li>
        </ul>
        <p style="color:var(--muted);margin-top:20px">
            Nous répondons généralement pendant les heures de travail du lundi au samedi, 9h00–19h00.
        </p>
    </div>
</section>

<?php require ROOT_DIR . '/includes/footer.php'; ?>
