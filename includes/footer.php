<?php if (!defined('RIHA')) { http_response_code(403); exit; } ?>
</main>

<footer class="site-footer">
    <div class="footer-grid">

        <!-- Brand -->
        <div class="footer-brand">
            <span class="brand-name">Riha <span style="color:var(--gold)">Likom</span></span>
            <p>Parfums marocains authentiques élaborés à partir des meilleures matières naturelles — oud, ambre, musc et fleurs. Livraison partout au Maroc, paiement à la livraison.</p>
            <div class="social-links">
                <a href="<?= e(whatsapp_link()) ?>" title="WhatsApp">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.998 2.003A9.998 9.998 0 002 12c0 1.76.46 3.413 1.263 4.845L2 22l5.335-1.24A9.998 9.998 0 1011.998 2.003z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
                </a>
                <?php if (INSTAGRAM_URL): ?>
                <a href="<?= e(INSTAGRAM_URL) ?>" title="Instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
                <?php endif; ?>
                <?php if (FACEBOOK_URL): ?>
                <a href="<?= e(FACEBOOK_URL) ?>" title="Facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
                <?php endif; ?>
                <?php if (TIKTOK_URL): ?>
                <a href="<?= e(TIKTOK_URL) ?>" title="TikTok" target="_blank" rel="noopener noreferrer">TikTok</a>
                <?php endif; ?>
            </div>
        </div>

        <!-- À propos -->
        <div class="footer-col">
            <h4>À propos</h4>
            <ul>
                <li><a href="<?= e(url('about')) ?>">Notre histoire</a></li>
                <li><a href="<?= e(url('info', ['topic' => 'privacy'])) ?>">Politique de confidentialité</a></li>
                <li><a href="<?= e(url('info', ['topic' => 'terms'])) ?>">Conditions générales</a></li>
                <li><a href="<?= e(url('contact')) ?>">Contactez-nous</a></li>
            </ul>
        </div>

        <!-- Boutique -->
        <div class="footer-col">
            <h4>Boutique</h4>
            <ul>
                <li><a href="<?= e(url('shop')) ?>">Tous les parfums</a></li>
                <li><a href="<?= e(url('shop', ['cat' => 'oud'])) ?>">Oud</a></li>
                <li><a href="<?= e(url('shop', ['cat' => 'amber'])) ?>">Ambre</a></li>
                <li><a href="<?= e(url('shop', ['cat' => 'musk'])) ?>">Musc</a></li>
                <li><a href="<?= e(url('shop', ['cat' => 'bakhoor'])) ?>">Encens</a></li>
            </ul>
        </div>

        <!-- Service client -->
        <div class="footer-col">
            <h4>Service client</h4>
            <ul>
                <li><a href="<?= e(url('info', ['topic' => 'shipping'])) ?>">Livraison &amp; expédition</a></li>
                <li><a href="<?= e(url('info', ['topic' => 'returns'])) ?>">Retours &amp; échanges</a></li>
                <li><a href="<?= e(url('order')) ?>">Suivre ma commande</a></li>
                <li><a href="<?= e(url('info', ['topic' => 'faq'])) ?>">FAQ</a></li>
            </ul>
        </div>

        <!-- Newsletter -->
        <div class="footer-col">
            <h4>Newsletter</h4>
            <p style="color:var(--ink-mid);font-size:.88rem;margin-bottom:14px;line-height:1.6">Inscrivez-vous et recevez nos offres exclusives et nouveautés.</p>
            <a class="btn btn-sm" href="<?= e(whatsapp_link('Bonjour, inscrivez-moi aux actualités de Riha Likom')) ?>" style="background:var(--gold);color:#fff!important;text-align:center">Recevoir les actualités</a>
        </div>

    </div>

    <div class="footer-bottom">
        <p>&copy; <?= date('Y') ?> <?= e(SITE_NAME) ?> &mdash; Tous droits réservés.</p>
        <div class="payment-badges">
            <span>Paiement à la livraison</span>
            <span>VISA</span>
            <span>Mastercard</span>
        </div>
    </div>
</footer>

<a class="fab-whatsapp" href="<?= e(whatsapp_link('Bonjour, j\'ai une question sur vos parfums 🌸')) ?>">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.998 2.003A9.998 9.998 0 002 12c0 1.76.46 3.413 1.263 4.845L2 22l5.335-1.24A9.998 9.998 0 1011.998 2.003z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
    Besoin d'aide ?
</a>

<script src="assets/js/main.js"></script>
</body>
</html>
