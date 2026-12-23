<?php if (!defined('RIHA')) { http_response_code(403); exit; }
$topic = $_GET['topic'] ?? '';
$content = [
    'privacy' => [
        'title' => 'Politique de confidentialité',
        'paragraphs' => [
            'Nous utilisons les informations nécessaires au traitement des commandes : nom, téléphone, adresse et détails du panier.',
            'Ces données ne sont pas revendues. Elles sont utilisées uniquement pour confirmer, préparer et livrer les commandes.',
            'Pour toute demande de modification ou suppression de vos données, contactez-nous via la page Contact.'
        ],
    ],
    'terms' => [
        'title' => 'Conditions générales',
        'paragraphs' => [
            'Les prix affichés sont en dirhams marocains. La livraison est calculée séparément lorsqu’elle est applicable.',
            'Une commande est confirmée après contact avec notre service client.',
            'Les couleurs, descriptions et disponibilités peuvent varier légèrement selon les matières naturelles.'
        ],
    ],
    'shipping' => [
        'title' => 'Livraison & expédition',
        'paragraphs' => [
            'Nous livrons partout au Maroc. Le délai est généralement confirmé lors du contact téléphonique.',
            'Les frais de livraison sont indiqués dans le récapitulatif avant confirmation.',
            'Le paiement est effectué à la livraison.'
        ],
    ],
    'returns' => [
        'title' => 'Retours & échanges',
        'paragraphs' => [
            'Pour toute question concernant un produit, contactez-nous rapidement après réception.',
            'Les retours sont examinés au cas par cas afin de vérifier l’intégrité du produit et son emballage.'
        ],
    ],
    'faq' => [
        'title' => 'Questions fréquentes',
        'paragraphs' => [
            'Comment passer commande ? Ajoutez les produits au panier puis confirmez vos coordonnées sur la page de commande.',
            'Quand vais-je recevoir ma confirmation ? Notre équipe vous contacte après l’enregistrement de la commande.',
            'Puis-je commander par WhatsApp ? Oui, utilisez le bouton WhatsApp disponible sur le site.'
        ],
    ],
];
if (!isset($content[$topic])) {
    http_response_code(404);
    redirect('home');
}
$pageTitle = $content[$topic]['title'];
require ROOT_DIR . '/includes/header.php';
?>
<section class="section">
    <div class="container" style="max-width:760px">
        <div class="section-title">
            <h2><?= e($pageTitle) ?></h2>
            <div class="divider"><span>✦</span></div>
        </div>
        <?php foreach ($content[$topic]['paragraphs'] as $paragraph): ?>
            <p style="color:var(--muted);line-height:1.9;font-size:1.02rem;margin:0 0 16px"><?= e($paragraph) ?></p>
        <?php endforeach; ?>
    </div>
</section>
<?php require ROOT_DIR . '/includes/footer.php'; ?>
